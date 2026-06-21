"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { FormField, SelectInput, TextArea, TextInput } from "@/components/FormField";
import { validatePayload, type Schema } from "@/lib/validation";

type FormState = "idle" | "submitting" | "success" | "error";

async function submitForm(
  event: FormEvent<HTMLFormElement>,
  endpoint: string,
  schema: Schema,
  setStatus: (status: FormState) => void,
  setErrors: (errors: Record<string, string>) => void,
) {
  event.preventDefault();
  const form = event.currentTarget;
  const payload = Object.fromEntries(new FormData(form).entries());
  const validation = validatePayload(payload, schema);

  if (!validation.ok) {
    setErrors(validation.errors);
    setStatus("error");
    return;
  }

  setErrors({});
  setStatus("submitting");

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      setStatus("error");
      return;
    }

    form.reset();
    setStatus("success");
  } catch {
    setStatus("error");
  }
}

function FieldError({ name, errors }: { name: string; errors: Record<string, string> }) {
  return errors[name] ? (
    <p className="mt-1 text-xs font-bold text-saffron-deep">{errors[name]}</p>
  ) : null;
}

const retailerSchema: Schema = {
  businessName: { required: true },
  contactPerson: { required: true },
  phone: { required: true, phone: true },
  email: { required: true, email: true },
  cityState: { required: true },
  businessType: { required: true },
  monthlyVolume: { required: true },
  message: {},
};

const supplierSchema: Schema = {
  supplierName: { required: true },
  contactPerson: { required: true },
  phone: { required: true, phone: true },
  email: { required: true, email: true },
  location: { required: true },
  produceType: { required: true },
  annualVolume: { required: true },
  message: {},
};

const contactSchema: Schema = {
  name: { required: true },
  email: { required: true, email: true },
  subject: { required: true },
  message: { required: true },
};

export function RetailerInquiryForm() {
  const [status, setStatus] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  return (
    <form
      className="grid gap-5 rounded-md border border-navy/10 bg-cream p-6 shadow-brand"
      onSubmit={(event) =>
        submitForm(event, "/api/retailer-inquiry", retailerSchema, setStatus, setErrors)
      }
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Business name">
          <TextInput name="businessName" required />
          <FieldError name="businessName" errors={errors} />
        </FormField>
        <FormField label="Contact person">
          <TextInput name="contactPerson" required />
          <FieldError name="contactPerson" errors={errors} />
        </FormField>
        <FormField label="Phone">
          <TextInput name="phone" required inputMode="tel" />
          <FieldError name="phone" errors={errors} />
        </FormField>
        <FormField label="Email">
          <TextInput name="email" required type="email" />
          <FieldError name="email" errors={errors} />
        </FormField>
        <FormField label="City / State">
          <TextInput name="cityState" required />
          <FieldError name="cityState" errors={errors} />
        </FormField>
        <FormField label="Business type">
          <SelectInput name="businessType" required defaultValue="">
            <option value="" disabled>Select one</option>
            <option>Kirana</option>
            <option>Supermarket</option>
            <option>Distributor</option>
            <option>Wholesaler</option>
          </SelectInput>
          <FieldError name="businessType" errors={errors} />
        </FormField>
      </div>
      <FormField label="Estimated monthly volume">
        <TextInput name="monthlyVolume" required placeholder="Example: 200 bags / month" />
        <FieldError name="monthlyVolume" errors={errors} />
      </FormField>
      <FormField label="Message">
        <TextArea name="message" />
      </FormField>
      <Button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Submitting..." : "Submit inquiry"}
      </Button>
      <FormStatus status={status} success="Inquiry received. Sales follow-up is stubbed for this build." />
    </form>
  );
}

export function SupplierRegisterForm() {
  const [status, setStatus] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  return (
    <form
      className="grid gap-5 rounded-md border border-navy/10 bg-cream p-6 shadow-brand"
      onSubmit={(event) =>
        submitForm(event, "/api/procurement-register", supplierSchema, setStatus, setErrors)
      }
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Supplier / farm name">
          <TextInput name="supplierName" required />
          <FieldError name="supplierName" errors={errors} />
        </FormField>
        <FormField label="Contact person">
          <TextInput name="contactPerson" required />
          <FieldError name="contactPerson" errors={errors} />
        </FormField>
        <FormField label="Phone">
          <TextInput name="phone" required inputMode="tel" />
          <FieldError name="phone" errors={errors} />
        </FormField>
        <FormField label="Email">
          <TextInput name="email" required type="email" />
          <FieldError name="email" errors={errors} />
        </FormField>
        <FormField label="Location (district / state)">
          <TextInput name="location" required />
          <FieldError name="location" errors={errors} />
        </FormField>
        <FormField label="Crop / produce type">
          <SelectInput name="produceType" required defaultValue="">
            <option value="" disabled>Select one</option>
            <option>Wheat</option>
            <option>Soy</option>
            <option>Chana</option>
          </SelectInput>
          <FieldError name="produceType" errors={errors} />
        </FormField>
      </div>
      <FormField label="Estimated annual volume">
        <TextInput name="annualVolume" required placeholder="Example: 20 metric tonnes" />
        <FieldError name="annualVolume" errors={errors} />
      </FormField>
      <FormField label="Message">
        <TextArea name="message" />
      </FormField>
      <Button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Submitting..." : "Register supplier interest"}
      </Button>
      <FormStatus status={status} success="Registration received. Procurement follow-up is stubbed for this build." />
    </form>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  return (
    <form
      className="grid gap-5 rounded-md border border-navy/10 bg-cream p-6 shadow-brand"
      onSubmit={(event) =>
        submitForm(event, "/api/contact", contactSchema, setStatus, setErrors)
      }
    >
      <FormField label="Name">
        <TextInput name="name" required />
        <FieldError name="name" errors={errors} />
      </FormField>
      <FormField label="Email">
        <TextInput name="email" required type="email" />
        <FieldError name="email" errors={errors} />
      </FormField>
      <FormField label="Subject">
        <TextInput name="subject" required />
        <FieldError name="subject" errors={errors} />
      </FormField>
      <FormField label="Message">
        <TextArea name="message" required />
        <FieldError name="message" errors={errors} />
      </FormField>
      <Button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : "Send message"}
      </Button>
      <FormStatus status={status} success="Message received. Email delivery is stubbed for this build." />
    </form>
  );
}

function FormStatus({ status, success }: { status: FormState; success: string }) {
  if (status === "success") {
    return <p className="rounded-md bg-leaf/10 px-4 py-3 text-sm font-bold text-leaf">{success}</p>;
  }

  if (status === "error") {
    return <p className="rounded-md bg-saffron/10 px-4 py-3 text-sm font-bold text-saffron-deep">Please check the highlighted fields and try again.</p>;
  }

  return null;
}
