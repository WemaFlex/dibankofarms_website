interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  CONTACT_TO_EMAIL: string;
  CONTACT_FROM_EMAIL: string;
  RESEND_API_KEY?: string;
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
