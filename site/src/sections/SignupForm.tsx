import { useState, type FormEvent } from "react";
import { buildSubscribeBody, KIT_FORM_ID } from "../subscribePayload";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fieldClass =
  "w-full rounded-[6px] border border-[#E2E2E2] bg-white px-4 py-3 text-[16px] font-medium text-[#262626] placeholder:text-[#B5B5B5] transition-colors duration-150 hover:border-[#C9C9C9] focus:border-[#FF914D] focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF914D] focus-visible:ring-offset-1";

const labelClass =
  "font-data block text-[12px] font-bold uppercase tracking-[1.5px] text-[#767676]";

type Status = "idle" | "sending" | "success" | "error";

export function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [question, setQuestion] = useState("");
  const [emailError, setEmailError] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setEmailError("Enter a valid email address.");
      return;
    }
    setEmailError("");
    setStatus("sending");
    try {
      const response = await fetch(
        `https://api.convertkit.com/v3/forms/${KIT_FORM_ID}/subscribe`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(buildSubscribeBody({ email, firstName: name, question })),
        },
      );
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-[10px] bg-[#F5F5F5] p-8 md:p-10" aria-live="polite">
        <div className="flex items-start gap-5">
          <svg
            className="mt-1 h-9 w-9 shrink-0 text-[#FF914D]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="m8 12.5 2.7 2.7L16.5 9" />
          </svg>
          <div>
            <p className="text-[26px] font-extrabold leading-[1.05] tracking-[-0.5px] text-[#262626] md:text-[32px]">
              You're on the list for the February cohort.
            </p>
            <p className="mt-3 max-w-[52ch] text-[16px] leading-[1.5] text-[#5C5C5C]">
              We'll email you before seats open.
            </p>
            <p className="font-data mt-6 text-[12px] font-bold uppercase tracking-[1.5px] text-[#FF914D]">
              February 2027 · 8 seats
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-[10px] bg-[#F5F5F5] p-6 md:p-10"
      aria-label="Reserve a spot for February"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="wl-name" className={labelClass}>
            Name <span className="font-medium normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="wl-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ana"
            className={`${fieldClass} mt-2`}
          />
        </div>
        <div>
          <label htmlFor="wl-email" className={labelClass}>
            Email
          </label>
          <input
            id="wl-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@studio.com"
            aria-invalid={emailError ? "true" : "false"}
            aria-describedby={emailError ? "wl-email-error" : undefined}
            className={`${fieldClass} mt-2`}
          />
          {emailError ? (
            <p
              id="wl-email-error"
              role="alert"
              className="font-data mt-2 text-[13px] font-bold text-[#262626]"
            >
              ↑ {emailError}
            </p>
          ) : null}
        </div>
      </div>
      <div className="mt-6">
        <label htmlFor="wl-question" className={labelClass}>
          The one question
        </label>
        <p className="mt-2 text-[17px] font-bold leading-[1.35] text-[#262626]">
          What's the one thing you would want to learn from the top games' playbook?
        </p>
        <textarea
          id="wl-question"
          name="question"
          rows={4}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Retention curves for live events? Offer cadence? Ask it here. It shapes the syllabus."
          className={`${fieldClass} mt-3 resize-y`}
        />
      </div>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[6px] bg-[#FF914D] px-5 py-3 text-center text-[16px] font-extrabold leading-snug text-white transition-colors duration-150 hover:bg-[#262626] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#262626] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:shrink-0 sm:whitespace-nowrap sm:px-8 sm:text-[17px]"
        >
          {status === "sending" ? "Reserving your spot…" : "Reserve my spot for February"}
        </button>
        <p className="font-data text-[12px] font-medium uppercase tracking-[1px] text-[#767676]">
          No spam · Session dates only · Unsubscribe anytime
        </p>
      </div>
      {status === "error" ? (
        <p role="alert" className="mt-4 text-[15px] font-bold leading-[1.4] text-[#262626]">
          Something went wrong sending that. Check your connection and hit the button again. Your
          answers are still here.
        </p>
      ) : null}
    </form>
  );
}
