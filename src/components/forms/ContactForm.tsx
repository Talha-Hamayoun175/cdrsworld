"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { sendContact } from "@/app/actions/contact";
import type { ContactPayload } from "@/lib/contact";

const empty: ContactPayload = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactPayload, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");

  function update(field: keyof ContactPayload, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof ContactPayload, string>> = {};
    if (!values.firstName.trim()) nextErrors.firstName = "First name is required.";
    if (!values.lastName.trim()) nextErrors.lastName = "Last name is required.";
    if (!values.email.trim()) nextErrors.email = "Email is required.";
    else if (!isEmail(values.email)) nextErrors.email = "Enter a valid email address.";
    if (!values.message.trim()) nextErrors.message = "Message is required.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("loading");
    setServerError("");
    const result = await sendContact(values);
    if (result.ok) {
      setStatus("success");
      setValues(empty);
      return;
    }
    setStatus("error");
    setServerError(result.error);
  }

  if (status === "success") {
    return (
      <div className="rounded-lg border border-line bg-surface p-8" role="status">
        <h2 className="font-display text-2xl text-ink">Thank you</h2>
        <p className="mt-3 text-ink-secondary">
          Your message has been received. If you need an immediate response, call our Pakistan or US office listed on this page.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-lg border border-line bg-surface p-6 md:p-8" noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        <Field
          label="First name"
          name="firstName"
          value={values.firstName}
          error={errors.firstName}
          onChange={(value) => update("firstName", value)}
        />
        <Field
          label="Last name"
          name="lastName"
          value={values.lastName}
          error={errors.lastName}
          onChange={(value) => update("lastName", value)}
        />
        <Field
          label="Email"
          name="email"
          type="email"
          value={values.email}
          error={errors.email}
          onChange={(value) => update("email", value)}
        />
        <Field
          label="Phone"
          name="phone"
          type="tel"
          value={values.phone ?? ""}
          optional
          onChange={(value) => update("phone", value)}
        />
      </div>
      <div className="mt-5">
        <label htmlFor="message" className="block text-sm font-semibold text-ink">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          onChange={(event) => update("message", event.target.value)}
          className="mt-2 w-full rounded-md border border-line bg-canvas px-3 py-2 text-ink"
        />
        {errors.message ? (
          <p id="message-error" className="mt-1 text-sm text-error">
            {errors.message}
          </p>
        ) : null}
      </div>
      {status === "error" ? (
        <p className="mt-4 text-sm text-error" role="alert">
          {serverError}
        </p>
      ) : null}
      <Button type="submit" className="mt-6" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  optional,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  optional?: boolean;
}) {
  const errorId = `${name}-error`;
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold text-ink">
        {label}
        {optional ? <span className="font-normal text-ink-muted"> (optional)</span> : null}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-md border border-line bg-canvas px-3 py-2 text-ink"
      />
      {error ? (
        <p id={errorId} className="mt-1 text-sm text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
