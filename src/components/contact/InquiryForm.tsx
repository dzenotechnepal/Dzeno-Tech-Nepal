import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Check, Loader2, AlertCircle } from "lucide-react";
import { servicePages, company } from "@/content/site";
import { apiUrl } from "@/lib/api";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { fieldAria as aria, inputCls, MIN_FILL_MS } from "@/lib/form";
import { Field } from "@/components/forms/Field";

const serviceOptions = [...servicePages.map((s) => s.name), "Something else / not sure yet"];

const budgetOptions = [
  "Under US$10,000",
  "US$10,000 – 25,000",
  "US$25,000 – 50,000",
  "US$50,000 – 100,000",
  "Over US$100,000",
  "Not sure yet",
];

const contactOptions = ["Email", "Video call", "Phone or WhatsApp"] as const;

const schema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name").max(100),
    email: z.string().trim().email("Please enter a valid email address").max(200),
    company: z.string().trim().max(150).optional(),
    country: z.string().trim().min(2, "Please tell us where you're based").max(80),
    phone: z.string().trim().max(40).optional(),
    service: z.string().min(1, "Please choose a service"),
    budget: z.string().min(1, "Please choose a budget range"),
    message: z
      .string()
      .trim()
      .min(20, "A couple of sentences helps us prepare (at least 20 characters)")
      .max(5000),
    preferredContact: z.enum(contactOptions),
    website: z.string().max(0).optional(), // honeypot
  })
  .refine((d) => d.preferredContact !== "Phone or WhatsApp" || (d.phone && d.phone.length >= 6), {
    message: "Please add a phone number so we can call you",
    path: ["phone"],
  });

type Values = z.infer<typeof schema>;

export function InquiryForm({ initialService }: { initialService?: string | undefined }) {
  const startedAt = useRef(Date.now());
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const tracked = useRef(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      service: initialService && serviceOptions.includes(initialService) ? initialService : "",
      budget: "",
      preferredContact: "Email",
    },
  });

  // Report the first interaction once, for funnel analytics
  useEffect(() => {
    const sub = watch(() => {
      if (!tracked.current) {
        tracked.current = true;
        trackEvent("form_start", { form: "contact" });
      }
    });
    return () => sub.unsubscribe();
  }, [watch]);

  const preferred = watch("preferredContact");

  const onSubmit = async (v: Values) => {
    if (v.website) return; // bot filled the honeypot: silently ignore
    setStatus("sending");
    setServerError("");
    // Very fast autofill is legitimate; wait out the minimum rather than reject it
    const wait = MIN_FILL_MS - (Date.now() - startedAt.current);
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    try {
      const res = await fetch(`${apiUrl()}/submissions/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...v,
          website: "",
          elapsedMs: Date.now() - startedAt.current,
          source: typeof window !== "undefined" ? window.location.href : "",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) throw new Error(data.message || "Request failed");
      setStatus("sent");
      trackEvent("generate_lead", { form: "contact", service: v.service, budget: v.budget });
      reset();
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Request failed");
      trackEvent("form_error", { form: "contact" });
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
          Thanks, we've received your inquiry
        </h2>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted-foreground">
          An engineer will review your project and reply within one business day. A confirmation has
          been sent to your email.
        </p>
        <button
          type="button"
          onClick={() => {
            startedAt.current = Date.now();
            setStatus("idle");
          }}
          className="btn-ghost mt-8 inline-flex rounded-full px-6 py-3 text-sm font-medium"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="card-surface rounded-2xl p-6 md:p-10"
      aria-label="Project inquiry"
    >
      <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name?.message}>
          <input
            id="name"
            autoComplete="name"
            className={inputCls(!!errors.name)}
            {...aria("name", errors.name)}
            {...register("name")}
          />
        </Field>
        <Field id="email" label="Work email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputCls(!!errors.email)}
            {...aria("email", errors.email)}
            {...register("email")}
          />
        </Field>
        <Field id="company" label="Company" optional error={errors.company?.message}>
          <input
            id="company"
            autoComplete="organization"
            className={inputCls(!!errors.company)}
            {...register("company")}
          />
        </Field>
        <Field id="country" label="Country" error={errors.country?.message}>
          <input
            id="country"
            autoComplete="country-name"
            className={inputCls(!!errors.country)}
            {...aria("country", errors.country)}
            {...register("country")}
          />
        </Field>
        <Field id="service" label="What do you need help with?" error={errors.service?.message}>
          <select
            id="service"
            className={cn(inputCls(!!errors.service), "cursor-pointer")}
            {...aria("service", errors.service)}
            {...register("service")}
          >
            <option value="" disabled>
              Choose a service
            </option>
            {serviceOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field id="budget" label="Estimated budget" error={errors.budget?.message}>
          <select
            id="budget"
            className={cn(inputCls(!!errors.budget), "cursor-pointer")}
            {...aria("budget", errors.budget)}
            {...register("budget")}
          >
            <option value="" disabled>
              Choose a range
            </option>
            {budgetOptions.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field id="message" label="Tell us about your project" error={errors.message?.message}>
            <textarea
              id="message"
              rows={6}
              placeholder="What are you building, who is it for, and what does success look like? Any deadlines or existing systems we should know about?"
              className={cn(inputCls(!!errors.message), "h-auto resize-y py-3")}
              {...aria("message", errors.message)}
              {...register("message")}
            />
          </Field>
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-medium text-foreground">
            How would you prefer we reply?
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {contactOptions.map((o) => (
              <label
                key={o}
                className={cn(
                  "cursor-pointer rounded-full border px-4 py-2 text-sm transition-all duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                  preferred === o
                    ? "border-primary bg-accent text-primary"
                    : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                )}
              >
                <input
                  type="radio"
                  value={o}
                  className="sr-only"
                  {...register("preferredContact")}
                />
                {o}
              </label>
            ))}
          </div>
        </fieldset>

        <div
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-500 sm:col-span-2",
            preferred === "Phone or WhatsApp"
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0",
          )}
          aria-hidden={preferred !== "Phone or WhatsApp"}
        >
          <div className="overflow-hidden">
            <Field id="phone" label="Phone number, with country code" error={errors.phone?.message}>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                tabIndex={preferred === "Phone or WhatsApp" ? 0 : -1}
                className={inputCls(!!errors.phone)}
                {...aria("phone", errors.phone)}
                {...register("phone")}
              />
            </Field>
          </div>
        </div>

        {/* Honeypot: hidden from people and assistive tech, tempting to bots */}
        <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
        </div>
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="mt-6 flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            Your inquiry couldn't be sent{serverError ? ` (${serverError})` : ""}. Please try again,
            or email us directly at{" "}
            <a href={`mailto:${company.email}`} className="font-medium underline">
              {company.email}
            </a>
            .
          </span>
        </p>
      )}

      <div className="mt-8 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
          We use your details only to respond to this inquiry. See our{" "}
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
              Sending inquiry
            </>
          ) : (
            <>
              Send inquiry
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
