import { NextResponse } from "next/server";
import { readJsonPayload, validatePayload } from "@/lib/validation";

const schema = {
  supplierName: { required: true },
  contactPerson: { required: true },
  phone: { required: true, phone: true },
  email: { required: true, email: true },
  location: { required: true },
  produceType: { required: true },
  annualVolume: { required: true },
  message: {},
};

export async function POST(request: Request) {
  const payload = await readJsonPayload(request);
  const validation = validatePayload(payload, schema);

  if (!validation.ok) {
    return NextResponse.json({ success: false, errors: validation.errors }, { status: 400 });
  }

  console.log("Procurement registration payload", payload);
  // TODO: integrate with CRM/email service (e.g. SendGrid, HubSpot) before production
  return NextResponse.json({ success: true, message: "Supplier registration received." });
}
