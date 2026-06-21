import { NextResponse } from "next/server";
import { readJsonPayload, validatePayload } from "@/lib/validation";

const schema = {
  businessName: { required: true },
  contactPerson: { required: true },
  phone: { required: true, phone: true },
  email: { required: true, email: true },
  cityState: { required: true },
  businessType: { required: true },
  monthlyVolume: { required: true },
  message: {},
};

export async function POST(request: Request) {
  const payload = await readJsonPayload(request);
  const validation = validatePayload(payload, schema);

  if (!validation.ok) {
    return NextResponse.json({ success: false, errors: validation.errors }, { status: 400 });
  }

  console.log("Retailer inquiry payload", payload);
  // TODO: integrate with CRM/email service (e.g. SendGrid, HubSpot) before production
  return NextResponse.json({ success: true, message: "Retailer inquiry received." });
}
