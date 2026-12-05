export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/** "invalid" = missing or too short; "tooLong" = over the limit. Messages come from the dictionary. */
export type ContactErrorCode = "invalid" | "tooLong";
export type ContactErrors = Partial<Record<keyof ContactInput, ContactErrorCode>>;

export const contactLimits = { name: 80, email: 254, subject: 120, message: 4000 } as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Checks the contact form before it is sent. */
export function parseContact(source: Record<string, unknown>) {
  const read = (key: keyof ContactInput) => {
    const value = source[key];
    return typeof value === "string" ? value.trim() : "";
  };
  const data: ContactInput = {
    name: read("name"),
    email: read("email"),
    subject: read("subject").replace(/[\r\n]+/g, " "),
    message: read("message"),
  };

  const errors: ContactErrors = {};
  if (data.name.length < 2) errors.name = "invalid";
  if (!EMAIL.test(data.email)) errors.email = "invalid";
  if (data.subject.length < 3) errors.subject = "invalid";
  if (data.message.length < 10) errors.message = "invalid";
  for (const key of Object.keys(contactLimits) as (keyof ContactInput)[]) {
    if (data[key].length > contactLimits[key]) errors[key] = "tooLong";
  }

  return { data, errors, valid: Object.keys(errors).length === 0 };
}
