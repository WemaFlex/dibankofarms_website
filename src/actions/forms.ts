export interface ContactFormData {
  form: "contact";
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  website: string;
}

export interface NewsletterFormData {
  form: "newsletter";
  email: string;
  website: string;
}

export class FormSubmitError extends Error {
  constructor(public readonly fields: string[]) {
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

  const body: { fields?: string[] } = await res.json().catch(() => ({}));
  throw new FormSubmitError(body.fields ?? []);
};
