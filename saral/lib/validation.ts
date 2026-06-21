export type FieldRule = {
  required?: boolean;
  email?: boolean;
  phone?: boolean;
};

export type Schema = Record<string, FieldRule>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+()\-\s0-9]{7,16}$/;

export function validatePayload(
  payload: Record<string, unknown>,
  schema: Schema,
) {
  const errors: Record<string, string> = {};

  for (const [field, rule] of Object.entries(schema)) {
    const value = payload[field];
    const text = typeof value === "string" ? value.trim() : "";

    if (rule.required && !text) {
      errors[field] = "This field is required.";
      continue;
    }

    if (text && rule.email && !emailPattern.test(text)) {
      errors[field] = "Enter a valid email address.";
    }

    if (text && rule.phone && !phonePattern.test(text)) {
      errors[field] = "Enter a valid phone number.";
    }
  }

  return {
    ok: Object.keys(errors).length === 0,
    errors,
  };
}

export async function readJsonPayload(request: Request) {
  try {
    const payload = await request.json();
    return typeof payload === "object" && payload !== null
      ? (payload as Record<string, unknown>)
      : {};
  } catch {
    return {};
  }
}
