"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validation/contact";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/fx/Magnetic";
import { track } from "@/lib/analytics";
import { site } from "@/content/site";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [website, setWebsite] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus("submitting");
    setServerError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setServerError(
          payload.error ??
            `Something went wrong. Email me directly at ${site.email}.`,
        );
        track("contact_submit", { status: "error" });
        return;
      }

      setStatus("success");
      track("contact_submit", { status: "success" });
      reset();
    } catch {
      setStatus("error");
      setServerError(
        `Network error. Email me directly at ${site.email}.`,
      );
      track("contact_submit", { status: "error" });
    }
  };

  const resetForm = () => {
    setStatus("idle");
    setServerError("");
    setWebsite("");
    reset();
  };

  if (status === "success") {
    return (
      <div
        className="flex min-h-[320px] flex-col items-start justify-center rounded-2xl border border-line bg-surface p-8"
        aria-live="polite"
      >
        <span className="flex size-11 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--success)_12%,transparent)] text-success">
          <CheckCircle2 size={22} />
        </span>
        <h3 className="mt-5 text-lg font-semibold text-ink">Message sent</h3>
        <p className="mt-2 max-w-sm text-sm leading-6 text-ink-2">
          Thanks for reaching out. I&apos;ll get back to you within 24 hours.
        </p>
        <button
          type="button"
          onClick={resetForm}
          data-cursor="link"
          className="mt-6 text-sm font-semibold text-accent transition-colors hover:text-ink"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="relative"
      aria-label="Contact form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label-mono">
            Name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className="input mt-2"
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          {errors.name ? (
            <p id="name-error" className="mt-1.5 text-[12.1px] text-danger">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="label-mono">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            className="input mt-2"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email ? (
            <p id="email-error" className="mt-1.5 text-[12.1px] text-danger">
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="message" className="label-mono">
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell me about the dataset or decision you're stuck on."
          className="input mt-2 min-h-[112px] resize-y"
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-[12.1px] text-danger">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Magnetic>
          <Button
            type="submit"
            disabled={status === "submitting"}
            className="w-full sm:w-auto"
          >
            {status === "submitting" ? (
              <>
                Sending
                <Loader2 size={15} className="animate-spin" />
              </>
            ) : (
              <>
                Send message
                <ArrowRight size={15} className="btn-arrow" />
              </>
            )}
          </Button>
        </Magnetic>
        <p className="flex items-center gap-2 text-[12.1px] text-ink-2">
          <span className="size-1.5 rounded-full bg-success" />
          Usually replies within 24 hours
        </p>
      </div>

      {status === "error" && serverError ? (
        <p role="alert" className="mt-4 text-xs leading-5 text-danger">
          {serverError}
        </p>
      ) : null}

      {/* Honeypot: hidden from people, tempting to bots. */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>
    </form>
  );
}
