import { NextResponse } from "next/server";
import { readJsonPayload, validatePayload } from "@/lib/validation";

const schema = {
  name: { required: true },
  email: { required: true, email: true },
  subject: { required: true },
  message: { required: true },
};

export async function POST(request: Request) {
  const payload = await readJsonPayload(request);
  const validation = validatePayload(payload, schema);

  if (!validation.ok) {
    return NextResponse.json({ success: false, errors: validation.errors }, { status: 400 });
  }

  console.log("Contact payload", payload);
  // TODO: integrate with CRM/email service (e.g. SendGrid, HubSpot) before production
  return NextResponse.json({ success: true, message: "Contact message received." });
}
