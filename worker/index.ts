interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  CONTACT_TO_EMAIL: string;
  CONTACT_FROM_EMAIL: string;
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  FORM_RATE_LIMITER: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

interface FieldRule {
  max: number;
  required: boolean;
  multiline?: boolean;
}

const EMAIL_PATTERN = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/;

const EMAIL_RULE: FieldRule = { max: 254, required: true };
const FORM_RULES = new Map<unknown, Record<string, FieldRule>>([
  [
    "contact",
    {
      name: { max: 100, required: true },
      email: EMAIL_RULE,
      phone: { max: 30, required: false },
      subject: { max: 150, required: true },
      message: { max: 5000, required: true, multiline: true },
    },
  ],
  ["newsletter", { email: EMAIL_RULE }],
]);

const json = (status: number, body: object) => Response.json(body, { status });

function validate(input: Record<string, unknown>, rules: Record<string, FieldRule>) {
  const values: Record<string, string> = {};
  const invalid: string[] = [];

  for (const [field, rule] of Object.entries(rules)) {
    const raw = input[field] ?? "";
    if (typeof raw !== "string") {
      invalid.push(field);
      continue;
    }
    const value = (rule.multiline ? raw : raw.replace(/[\r\n]+/g, " ")).trim();
    const isMissing = rule.required && !value;
    const isTooLong = value.length > rule.max;
    // The pattern is slow on very long input, so it only runs within the length limit.
    const isBadEmail = field === "email" && !isTooLong && !EMAIL_PATTERN.test(value);
    if (isMissing || isTooLong || isBadEmail) invalid.push(field);
    values[field] = value;
  }

  return { values, invalid };
}

function buildEmail(form: unknown, values: Record<string, string>, env: Env) {
  const from = `Dibanko Salifu Farms Website <${env.CONTACT_FROM_EMAIL}>`;
  const to = env.CONTACT_TO_EMAIL;

  if (form === "newsletter") {
    return {
      from,
      to,
      subject: "Newsletter signup",
      text: `New newsletter signup: ${values.email}`,
    };
  }

  return {
    from,
    to,
    reply_to: values.email,
    subject: `Website enquiry: ${values.subject}`,
    text: [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone || "Not given"}`,
      `Subject: ${values.subject}`,
      "",
      values.message,
    ].join("\n"),
  };
}

const MAX_TOKEN_LENGTH = 2048;
// Failures the visitor can fix by redoing the check. Any other failure is on our side or Cloudflare's.
const TOKEN_ERRORS = ["missing-input-response", "invalid-input-response", "timeout-or-duplicate"];

interface SiteverifyResult {
  success: boolean;
  action?: string;
  "error-codes"?: string[];
  metadata?: { result_with_testing_key?: boolean };
}

async function checkToken(
  token: string,
  form: unknown,
  secret: string
): Promise<"passed" | "rejected" | "unavailable"> {
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token }),
      signal: AbortSignal.timeout(10_000),
    });
    const result: SiteverifyResult = await res.json();
    // Cloudflare's test keys return no action. A real secret never sets this flag.
    const isRightForm = result.action === form || result.metadata?.result_with_testing_key === true;
    if (result.success === true && isRightForm) return "passed";
    const codes = result["error-codes"] ?? [];
    console.error("forms: Turnstile did not accept the token", codes);
    const isBadToken = codes.length > 0 && codes.every((code) => TOKEN_ERRORS.includes(code));
    return result.success === true || isBadToken ? "rejected" : "unavailable";
  } catch {
    console.error("forms: Turnstile could not be reached");
    return "unavailable";
  }
}

async function sendEmail(email: object, apiKey: string): Promise<boolean> {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "User-Agent": "dibankofarms-website/1.0",
      },
      body: JSON.stringify(email),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error("forms: Resend rejected the email", res.status);
    return res.ok;
  } catch {
    console.error("forms: Resend could not be reached");
    return false;
  }
}

async function handleForm(request: Request, env: Env): Promise<Response> {
  const visitor = request.headers.get("CF-Connecting-IP") ?? "unknown";
  const { success: isWithinLimit } = await env.FORM_RATE_LIMITER.limit({ key: visitor });
  if (!isWithinLimit) return json(429, { ok: false, reason: "rate-limit" });

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return json(400, { ok: false, fields: [] });
  }
  if (typeof input !== "object" || input === null) {
    return json(400, { ok: false, fields: [] });
  }

  const body = input as Record<string, unknown>;
  const rules = FORM_RULES.get(body.form);
  if (!rules) return json(400, { ok: false, fields: [] });

  // Only bots fill the hidden field, so report success without sending.
  if (body.website) return json(200, { ok: true });

  const { values, invalid } = validate(body, rules);
  if (invalid.length > 0) return json(400, { ok: false, fields: invalid });

  if (!env.RESEND_API_KEY) {
    console.error("forms: RESEND_API_KEY is not set");
    return json(500, { ok: false });
  }
  if (!env.TURNSTILE_SECRET_KEY) {
    console.error("forms: TURNSTILE_SECRET_KEY is not set");
    return json(500, { ok: false });
  }

  const { token } = body;
  if (typeof token !== "string" || !token || token.length > MAX_TOKEN_LENGTH) {
    return json(403, { ok: false, reason: "security" });
  }
  const check = await checkToken(token, body.form, env.TURNSTILE_SECRET_KEY);
  if (check === "unavailable") return json(502, { ok: false });
  if (check === "rejected") return json(403, { ok: false, reason: "security" });

  const sent = await sendEmail(buildEmail(body.form, values, env), env.RESEND_API_KEY);
  return sent ? json(200, { ok: true }) : json(502, { ok: false });
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (!pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    if (pathname !== "/api/forms") return json(404, { ok: false });
    if (request.method !== "POST") return json(405, { ok: false });
    return handleForm(request, env);
  },
};

export default worker;
