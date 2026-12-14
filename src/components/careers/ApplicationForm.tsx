import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertCircle, ArrowRight, Check, Loader2 } from "lucide-react";
import { Field } from "@/components/forms/Field";
import { fieldAria as aria, inputCls, MIN_FILL_MS } from "@/lib/form";
import { apiUrl } from "@/lib/api";
import { trackEvent } from "@/lib/analytics";
import { company } from "@/content/site";
import { cn } from "@/lib/utils";

const applicationTypes = [
  "Full-time",
  "Part-time / Contract",
  "Internship",
  "General Application",
] as const;

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(200),
  phone: z.string().trim().max(40).optional(),
  portfolio: z
    .string()
    .trim()
    .max(300)
    .refine(
      (v) => !v || /^https?:\/\/\S+\.\S+/.test(v),
      "Please enter a full link starting with https://",
    )
    .optional(),
  position: z.string().trim().min(2, "Please tell us which role you're applying for").max(120),
  applicationType: z.enum(applicationTypes, {
    errorMap: () => ({ message: "Please choose an application type" }),
  }),
  message: z
    .string()
    .trim()
    .min(
      50,
      "Tell us a little more: your experience, skills and what you've built (at least 50 characters)",
    )
    .max(5000),
  website: z.string().max(0).optional(), // honeypot
});

type Values = z.infer<typeof schema>;

export function ApplicationForm({ position }: { position: string }) {
  const startedAt = useRef(Date.now());
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const defaultType = position === "General Application" ? "General Application" : undefined;
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { position, ...(defaultType ? { applicationType: defaultType } : {}) },
  });

  // Keep the role in sync when arriving from a different opening
  useEffect(() => setValue("position", position), [position, setValue]);

  const onSubmit = async (v: Values) => {
    if (v.website) return;
    setStatus("sending");
    setServerError("");
    const wait = MIN_FILL_MS - (Date.now() - startedAt.current);
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    try {
      const res = await fetch(`${apiUrl()}/submissions/applications`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, website: "", elapsedMs: Date.now() - startedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) throw new Error(data.message || "Request failed");
      setStatus("sent");
      trackEvent("job_application", { form: "careers", application_type: v.applicationType });
      reset({ position });
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Request failed");
      trackEvent("form_error", { form: "careers" });
    }
  };

  if (status === "sent") {
    return (
      <div
        role="status"
        className="card-surface rounded-2xl p-8 text-center md:p-12"
        style={{ animation: "panel-in 0.5s var(--ease-out)" }}
      >
        <span
          className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-success text-white"
          style={{ animation: "pop-in 0.5s var(--ease-out) 0.15s both" }}
        >
          <Check className="size-7" strokeWidth={2.5} aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-foreground">
          Thanks, your application is in
        </h2>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted-foreground">
          Our team reviews every application and contacts shortlisted candidates within 5–7 business
          days. A confirmation has been sent to your email.
        </p>
        <Link
          to="/careers"
          hash="openings"
          className="btn-ghost mt-8 inline-flex rounded-full px-6 py-3 text-sm font-medium"
        >
          Back to open roles
        </Link>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="card-surface rounded-2xl p-6 md:p-10"
      aria-label="Job application"
    >
      <fieldset>
        <legend className="text-lg font-semibold tracking-tight text-foreground">About you</legend>
        <div className="mt-5 grid gap-x-5 gap-y-6 sm:grid-cols-2">
          <Field id="name" label="Full name" error={errors.name?.message}>
            <input
              id="name"
              autoComplete="name"
              className={inputCls(!!errors.name)}
              {...aria("name", errors.name)}
              {...register("name")}
            />
          </Field>
          <Field id="email" label="Email" error={errors.email?.message}>
            <input
              id="email"
              type="email"
              autoComplete="email"
              className={inputCls(!!errors.email)}
              {...aria("email", errors.email)}
              {...register("email")}
            />
          </Field>
          <Field id="phone" label="Phone" optional error={errors.phone?.message}>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              className={inputCls(!!errors.phone)}
              {...register("phone")}
            />
          </Field>
          <Field
            id="portfolio"
            label="Portfolio, GitHub or LinkedIn"
            optional
            error={errors.portfolio?.message}
          >
            <input
              id="portfolio"
              type="url"
              inputMode="url"
              placeholder="https://"
              className={inputCls(!!errors.portfolio)}
              {...aria("portfolio", errors.portfolio)}
              {...register("portfolio")}
            />
          </Field>
        </div>
      </fieldset>

      <div className="mt-10 border-t border-border pt-8">
        <fieldset>
          <legend className="text-lg font-semibold tracking-tight text-foreground">The role</legend>
          <div className="mt-5 grid gap-x-5 gap-y-6 sm:grid-cols-2">
            <Field id="position" label="Position" error={errors.position?.message}>
              <input
                id="position"
                className={inputCls(!!errors.position)}
                {...aria("position", errors.position)}
                {...register("position")}
              />
            </Field>
            <Field
              id="applicationType"
              label="Application type"
              error={errors.applicationType?.message}
            >
              <select
                id="applicationType"
                defaultValue={defaultType ?? ""}
                className={cn(inputCls(!!errors.applicationType), "cursor-pointer")}
                {...aria("applicationType", errors.applicationType)}
                {...register("applicationType")}
              >
                <option value="" disabled>
                  Choose a type
                </option>
                {applicationTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
            <div className="sm:col-span-2">
              <Field
                id="message"
                label="Tell us about yourself"
                hint="Your experience, the skills you're strongest in, projects you're proud of, and what you'd like to work on."
                error={errors.message?.message}
              >
                <textarea
                  id="message"
                  rows={7}
                  className={cn(inputCls(!!errors.message), "h-auto resize-y py-3")}
                  {...aria("message", errors.message)}
                  {...register("message")}
                />
              </Field>
            </div>
          </div>
        </fieldset>
      </div>

      {/* Honeypot: hidden from people and assistive tech, tempting to bots */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="mt-6 flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            Your application couldn't be sent{serverError ? ` (${serverError})` : ""}. Please try
            again, or email it to{" "}
            <a href={`mailto:${company.email}`} className="font-medium underline">
              {company.email}
            </a>
            .
          </span>
        </p>
      )}

      <div className="mt-8 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
          We use your details only to assess your application. See our{" "}
          <Link to="/privacy" className="underline hover:text-foreground">
            privacy policy
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn-primary group inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Sending application
            </>
          ) : (
            <>
              Send application
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
