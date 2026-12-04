export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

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
  if (data.name.length < 2) errors.name = "Enter your name.";
  if (!EMAIL.test(data.email)) errors.email = "Enter a valid email address.";
  if (data.subject.length < 3) errors.subject = "Enter a subject of at least 3 characters.";
  if (data.message.length < 10) errors.message = "Enter a message of at least 10 characters.";
  for (const key of Object.keys(contactLimits) as (keyof ContactInput)[]) {
    if (data[key].length > contactLimits[key]) errors[key] = `Keep this under ${contactLimits[key]} characters.`;
  }

  return { data, errors, valid: Object.keys(errors).length === 0 };
}
