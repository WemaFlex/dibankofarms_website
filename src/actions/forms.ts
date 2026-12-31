export interface ContactFormData {
  form: "contact";
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  website: string;
  token: string;
}

export interface NewsletterFormData {
  form: "newsletter";
  email: string;
  website: string;
  token: string;
}

export const SECURITY_MESSAGE = "Please complete the security check and try again.";
export const RATE_LIMIT_MESSAGE = "Too many attempts. Please wait a minute and try again.";

export class FormSubmitError extends Error {
  constructor(
    public readonly fields: string[],
    public readonly reason?: "security" | "rate-limit"
  ) {
    super("The form could not be submitted");
  }
}

export const submitForm = async (
  data: ContactFormData | NewsletterFormData
): Promise<void> => {
  const res = await fetch("/api/forms", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (res.ok) return;

  const body: { fields?: string[]; reason?: FormSubmitError["reason"] } = await res
    .json()
    .catch(() => ({}));
  throw new FormSubmitError(body.fields ?? [], body.reason);
};
