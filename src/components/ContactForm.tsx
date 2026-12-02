import { useState, useEffect } from "react";
import posthog from "posthog-js";
import type { ContactPath } from "@/lib/scroll";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xlgwgkpr";

const inputClass =
  "mt-1 block w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500";
const inputErrorClass =
  "mt-1 block w-full rounded-md border-red-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500";
const labelClass = "block text-sm font-medium text-zinc-700";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getEmailError(email: string): string | undefined {
  const trimmed = email.trim();
  if (!trimmed) return "Email is required.";
  if (!EMAIL_REGEX.test(trimmed)) return "Please enter a valid email address.";
  return undefined;
}

function getNameError(name: string): string | undefined {
  const trimmed = name.trim();
  if (!trimmed) return "Name is required.";
  if (trimmed.length < 2) return "Name must be at least 2 characters.";
  if (/\d/.test(trimmed)) return "Name should not contain numbers.";
  return undefined;
}

type FormData = {
  path: ContactPath;
  name: string;
  email: string;
  company: string;
  role: string;
  funding: string;
  budget: string;
  timeline: string;
  businessDescription: string;
  biggestUncertainty: string;
  whatBlocking: string;
  projectDescription: string;
  technicalChallenge: string;
  successOutcome: string;
};

const getInitialData = (path: ContactPath): FormData => ({
  path,
  name: "",
  email: "",
  company: "",
  role: "",
  funding: "",
  budget: "",
  timeline: "",
  businessDescription: "",
  biggestUncertainty: "",
  whatBlocking: "",
  projectDescription: "",
  technicalChallenge: "",
  successOutcome: "",
});

type StepConfig = { id: string; title: string; fields: (keyof FormData)[] };

const STRATEGY_STEPS: StepConfig[] = [
  { id: "basics", title: "Let's start with the basics", fields: ["name", "email"] },
  {
    id: "business",
    title: "Tell us about your business",
    fields: ["company", "role", "businessDescription"],
  },
  {
    id: "explore",
    title: "What's holding you back?",
    fields: ["biggestUncertainty", "whatBlocking"],
  },
  {
    id: "context",
    title: "Optional context",
    fields: ["funding"],
  },
];

const REVIEW_STEPS: StepConfig[] = [
  { id: "basics", title: "Let's start with the basics", fields: ["name", "email"] },
  {
    id: "context",
    title: "Tell us about your company",
    fields: ["company", "role"],
  },
  {
    id: "qualifying",
    title: "Funding, budget & timeline",
    fields: ["funding", "budget", "timeline"],
  },
  {
    id: "project",
    title: "Describe your project or need",
    fields: ["projectDescription", "technicalChallenge", "successOutcome"],
  },
];

type FieldErrors = Partial<Record<keyof FormData, string>>;

type ContactFormProps = {
  path: ContactPath;
};

export function ContactForm({ path }: ContactFormProps) {
  const [data, setData] = useState<FormData>(() => getInitialData(path));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  useEffect(() => {
    setData((prev) => ({ ...prev, path }));
    setStep(0);
    setErrors({});
  }, [path]);

  const STEPS = path === "strategy" ? STRATEGY_STEPS : REVIEW_STEPS;
  const totalSteps = STEPS.length;
  const currentStepConfig = STEPS[step];
  const isLastStep = step === totalSteps - 1;

  function updateField(field: keyof FormData, value: string) {
    setData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validateStep(): FieldErrors {
    const stepErrors: FieldErrors = {};
    for (const f of currentStepConfig.fields) {
      const val = data[f];
      if (f === "name") {
        const err = getNameError(val);
        if (err) stepErrors.name = err;
      } else if (f === "email") {
        const err = getEmailError(val);
        if (err) stepErrors.email = err;
      }
    }
    return stepErrors;
  }

  function canProceed(): boolean {
    const stepErrors = validateStep();
    return Object.keys(stepErrors).length === 0;
  }

  function goNext() {
    const stepErrors = validateStep();
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    if (isLastStep) return;
    if (step === 0) posthog.capture("contact_form_started", { contact_path: data.path });
    setStep((s) => Math.min(s + 1, totalSteps - 1));
  }

  function goBack() {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
  }

  async function handleSubmit() {
    const stepErrors = validateStep();
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setStatus("submitting");

    const formData = new FormData();
    formData.append("_subject", `Vyral: ${path === "strategy" ? "Strategy Call" : "Technical Review"} Request`);
    formData.append("_honey", "");
    formData.append("path", path);
    formData.append("interest", path === "strategy" ? "Strategy Call" : "Technical Review");

    const flat: Record<string, string> = {
      name: data.name,
      email: data.email,
      company: data.company,
      role: data.role,
      funding: data.funding,
      budget: data.budget,
      timeline: data.timeline,
      businessDescription: data.businessDescription,
      biggestUncertainty: data.biggestUncertainty,
      whatBlocking: data.whatBlocking,
      projectDescription: data.projectDescription,
      technicalChallenge: data.technicalChallenge,
      successOutcome: data.successOutcome,
    };
    Object.entries(flat).forEach(([k, v]) => v && formData.append(k, v));

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        // Lead conversion event. Qualifying fields only — never name/email.
        posthog.capture("contact_form_submitted", {
          contact_path: data.path,
          funding: data.funding || undefined,
          budget: data.budget || undefined,
          timeline: data.timeline || undefined,
        });
        setStatus("success");
        setData(getInitialData(path));
        setErrors({});
        setStep(0);
      } else {
        posthog.capture("contact_form_failed", { contact_path: data.path, status: res.status });
        setStatus("error");
      }
    } catch {
      posthog.capture("contact_form_failed", { contact_path: data.path, status: "network" });
      setStatus("error");
    }
  }

  const successMessage =
    path === "strategy"
      ? { title: "Thanks — we'll be in touch.", subtitle: "We'll reach out to schedule a call and talk through your situation." }
      : { title: "Thanks — we've received your request.", subtitle: "We'll review and send a technical assessment shortly." };

  if (status === "success") {
    return (
      <div className="rounded-lg border border-zinc-200 bg-white p-8 text-center">
        <p className="text-lg font-medium text-zinc-900">{successMessage.title}</p>
        <p className="mt-2 text-sm text-zinc-600">{successMessage.subtitle}</p>
      </div>
    );
  }

  return (
    <div className="relative mx-auto max-w-2xl rounded-lg border border-zinc-200 bg-white p-8">
      {/* Step indicator */}
      <div className="mb-8 flex justify-between gap-2">
        {STEPS.map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full ${i <= step ? "bg-zinc-900" : "bg-zinc-200"}`}
            aria-hidden
          />
        ))}
      </div>
      <p className="mb-6 text-sm text-zinc-500">
        Step {step + 1} of {totalSteps}
      </p>

      <h3 className="font-serif text-lg font-semibold text-zinc-900">
        {currentStepConfig.title}
      </h3>

      <div className="mt-6 space-y-6">
        {currentStepConfig.fields.includes("name") && (
          <div>
            <label htmlFor="name" className={labelClass}>Name *</label>
            <input
              id="name"
              type="text"
              value={data.name}
              onChange={(e) => updateField("name", e.target.value)}
              onBlur={() => {
                const err = getNameError(data.name);
                setErrors((e) => (err ? { ...e, name: err } : { ...e, name: undefined }));
              }}
              required
              className={errors.name ? inputErrorClass : inputClass}
              placeholder="Your name"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <p id="name-error" className="mt-1 text-sm text-red-600" role="alert">
                {errors.name}
              </p>
            )}
          </div>
        )}

        {currentStepConfig.fields.includes("email") && (
          <div>
            <label htmlFor="email" className={labelClass}>Email *</label>
            <input
              id="email"
              type="email"
              value={data.email}
              onChange={(e) => updateField("email", e.target.value)}
              onBlur={() => {
                const err = getEmailError(data.email);
                setErrors((e) => (err ? { ...e, email: err } : { ...e, email: undefined }));
              }}
              required
              className={errors.email ? inputErrorClass : inputClass}
              placeholder="you@company.com"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <p id="email-error" className="mt-1 text-sm text-red-600" role="alert">
                {errors.email}
              </p>
            )}
          </div>
        )}

        {currentStepConfig.fields.includes("company") && (
          <div>
            <label htmlFor="company" className={labelClass}>Company / Project</label>
            <input
              id="company"
              type="text"
              value={data.company}
              onChange={(e) => updateField("company", e.target.value)}
              className={inputClass}
              placeholder="Company or project name"
            />
          </div>
        )}

        {currentStepConfig.fields.includes("role") && (
          <div>
            <label htmlFor="role" className={labelClass}>Your role</label>
            <input
              id="role"
              type="text"
              value={data.role}
              onChange={(e) => updateField("role", e.target.value)}
              className={inputClass}
              placeholder="e.g. Founder, COO, Head of Ops"
            />
          </div>
        )}

        {currentStepConfig.fields.includes("businessDescription") && (
          <div>
            <label htmlFor="businessDescription" className={labelClass}>
              Describe your business in a few sentences
            </label>
            <textarea
              id="businessDescription"
              value={data.businessDescription}
              onChange={(e) => updateField("businessDescription", e.target.value)}
              rows={3}
              className={inputClass}
              placeholder="What does your company do? Who do you serve?"
            />
          </div>
        )}

        {currentStepConfig.fields.includes("biggestUncertainty") && (
          <div>
            <label htmlFor="biggestUncertainty" className={labelClass}>
              What&apos;s the biggest technology-related uncertainty you&apos;re facing?
            </label>
            <textarea
              id="biggestUncertainty"
              value={data.biggestUncertainty}
              onChange={(e) => updateField("biggestUncertainty", e.target.value)}
              rows={3}
              className={inputClass}
              placeholder="What decision or direction feels unclear?"
            />
          </div>
        )}

        {currentStepConfig.fields.includes("whatBlocking") && (
          <div>
            <label htmlFor="whatBlocking" className={labelClass}>
              What&apos;s blocking you from moving forward?
            </label>
            <textarea
              id="whatBlocking"
              value={data.whatBlocking}
              onChange={(e) => updateField("whatBlocking", e.target.value)}
              rows={3}
              className={inputClass}
              placeholder="Resources, clarity, expertise, timing?"
            />
          </div>
        )}

        {currentStepConfig.fields.includes("funding") && (
          <div>
            <label htmlFor="funding" className={labelClass}>Funding / stage</label>
            <select
              id="funding"
              value={data.funding}
              onChange={(e) => updateField("funding", e.target.value)}
              className={inputClass}
            >
              <option value="">Select…</option>
              <option value="Bootstrapped">Bootstrapped</option>
              <option value="Pre-seed">Pre-seed</option>
              <option value="Seed">Seed</option>
              <option value="Series A or later">Series A or later</option>
              <option value="Enterprise / established">Enterprise / established</option>
              <option value="Not applicable">Not applicable</option>
            </select>
          </div>
        )}

        {currentStepConfig.fields.includes("budget") && (
          <div>
            <label htmlFor="budget" className={labelClass}>
              Budget range (project or engagement)
            </label>
            <select
              id="budget"
              value={data.budget}
              onChange={(e) => updateField("budget", e.target.value)}
              className={inputClass}
            >
              <option value="">Select…</option>
              <option value="Under 50k">Under $50K</option>
              <option value="50k-100k">$50K – $100K</option>
              <option value="100k-250k">$100K – $250K</option>
              <option value="250k-500k">$250K – $500K</option>
              <option value="500k+">$500K+</option>
              <option value="TBD">TBD / exploring</option>
            </select>
          </div>
        )}

        {currentStepConfig.fields.includes("timeline") && (
          <div>
            <label htmlFor="timeline" className={labelClass}>Timeline</label>
            <select
              id="timeline"
              value={data.timeline}
              onChange={(e) => updateField("timeline", e.target.value)}
              className={inputClass}
            >
              <option value="">Select…</option>
              <option value="ASAP">ASAP (within 1–2 months)</option>
              <option value="3-6 months">3–6 months</option>
              <option value="6-12 months">6–12 months</option>
              <option value="12+ months">12+ months</option>
              <option value="Exploring">Just exploring</option>
            </select>
          </div>
        )}

        {currentStepConfig.fields.includes("projectDescription") && (
          <div>
            <label htmlFor="projectDescription" className={labelClass}>
              Describe the project or system you want reviewed
            </label>
            <textarea
              id="projectDescription"
              value={data.projectDescription}
              onChange={(e) => updateField("projectDescription", e.target.value)}
              rows={4}
              className={inputClass}
              placeholder="What are you building or evaluating? What's the context?"
            />
          </div>
        )}

        {currentStepConfig.fields.includes("technicalChallenge") && (
          <div>
            <label htmlFor="technicalChallenge" className={labelClass}>
              What&apos;s the specific technical challenge or question?
            </label>
            <textarea
              id="technicalChallenge"
              value={data.technicalChallenge}
              onChange={(e) => updateField("technicalChallenge", e.target.value)}
              rows={3}
              className={inputClass}
              placeholder="Architecture, stack, feasibility, risk?"
            />
          </div>
        )}

        {currentStepConfig.fields.includes("successOutcome") && (
          <div>
            <label htmlFor="successOutcome" className={labelClass}>
              What would a successful outcome look like?
            </label>
            <textarea
              id="successOutcome"
              value={data.successOutcome}
              onChange={(e) => updateField("successOutcome", e.target.value)}
              rows={2}
              className={inputClass}
              placeholder="What would make this review valuable to you?"
            />
          </div>
        )}
      </div>

      {status === "error" && (
        <p className="mt-6 text-sm text-red-600">
          Something went wrong. Please email us directly at vyralteam@vyral.info.
        </p>
      )}

      <div className="mt-8 flex gap-4">
        {step > 0 && (
          <button
            type="button"
            onClick={goBack}
            className="inline-flex h-11 flex-1 items-center justify-center rounded-md border border-zinc-300 bg-transparent px-6 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2"
          >
            Back
          </button>
        )}
        {isLastStep ? (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={status === "submitting"}
            className="inline-flex h-11 flex-1 items-center justify-center rounded-md bg-zinc-900 px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 disabled:opacity-50"
          >
            {status === "submitting" ? "Sending…" : "Send"}
          </button>
        ) : (
          <button
            type="button"
            onClick={goNext}
            disabled={!canProceed()}
            className="inline-flex h-11 flex-1 items-center justify-center rounded-md bg-zinc-900 px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
}
