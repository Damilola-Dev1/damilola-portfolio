import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  CheckCircle,
  EnvelopeSimple,
  FacebookLogo,
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  TiktokLogo,
  WhatsappLogo,
  XLogo,
} from "@phosphor-icons/react";

// ---------------------------------------------------------------------------
// FILL THESE IN. Anything you leave empty ("") is simply hidden.
//
// EMAIL          your public email, e.g. "you@gmail.com"
// WHATSAPP       your number with country code, digits only, no + or spaces
// FORM_ENDPOINT  your Formspree link (https://formspree.io/f/xxxxxxxx). While
//                it is empty, "Send message" opens the visitor's email app.
// ---------------------------------------------------------------------------
const EMAIL: string = "";
const WHATSAPP: string = "2349063667585";
const GITHUB: string = "https://github.com/Damilola-Dev1";
const LINKEDIN: string =
  "https://www.linkedin.com/in/damilola-frontend-developer";
const INSTAGRAM: string = "https://www.instagram.com/theglobaldeveloper";
const X_TWITTER: string = "https://x.com/the_damilola123";
const TIKTOK: string = "https://www.tiktok.com/@theglobaldeveloper";
const FACEBOOK: string = "";
const FORM_ENDPOINT: string = "https://formspree.io/f/moeebojz";

const iconProps = { size: 20, weight: "fill" as const, "aria-hidden": true };

const ALL_LINKS = [
  {
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    external: false,
    icon: <EnvelopeSimple {...iconProps} />,
  },
  {
    label: "WhatsApp",
    value: WHATSAPP,
    href: `https://wa.me/${WHATSAPP}`,
    external: true,
    icon: <WhatsappLogo {...iconProps} />,
  },
  {
    label: "Instagram",
    value: INSTAGRAM,
    href: INSTAGRAM,
    external: true,
    icon: <InstagramLogo {...iconProps} />,
  },
  {
    label: "Facebook",
    value: FACEBOOK,
    href: FACEBOOK,
    external: true,
    icon: <FacebookLogo {...iconProps} />,
  },
  {
    label: "X",
    value: X_TWITTER,
    href: X_TWITTER,
    external: true,
    icon: <XLogo {...iconProps} />,
  },
  {
    label: "GitHub",
    value: GITHUB,
    href: GITHUB,
    external: true,
    icon: <GithubLogo {...iconProps} />,
  },
  {
    label: "TikTok",
    value: TIKTOK,
    href: TIKTOK,
    external: true,
    icon: <TiktokLogo {...iconProps} />,
  },
  {
    label: "LinkedIn",
    value: LINKEDIN,
    href: LINKEDIN,
    external: true,
    icon: <LinkedinLogo {...iconProps} />,
  },
];

const LINKS = ALL_LINKS.filter((l) => l.value);

// The two tap-to-answer questions
const reasons = [
  { label: "Hiring a developer", hint: "Full-time, contract or freelance" },
  { label: "Website for my business", hint: "A new site or a redesign" },
  { label: "Something else", hint: "Collaboration, a question, or just hi" },
];

const timelines = [
  { label: "ASAP", hint: "I'm ready to start now" },
  { label: "This month", hint: "Within the next few weeks" },
  { label: "Just exploring", hint: "No rush, getting ideas" },
];

const countryCodes = [
  { code: "234", label: "NG +234" },
  { code: "233", label: "GH +233" },
  { code: "254", label: "KE +254" },
  { code: "27", label: "ZA +27" },
  { code: "44", label: "UK +44" },
  { code: "1", label: "US/CA +1" },
  { code: "971", label: "AE +971" },
];

type Status = "idle" | "sending" | "sent" | "error" | "opened" | "demo";

const field =
  "block w-full rounded-2xl border border-ink/55 bg-transparent px-4 py-3 text-base text-ink placeholder:text-ink/65";

const choice =
  "w-full cursor-pointer rounded-2xl border px-5 py-4 text-left text-base font-semibold transition-colors";

export default function Contact() {
  const [step, setStep] = useState(0);
  const [reason, setReason] = useState("");
  const [timeline, setTimeline] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("234");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // The success popup is open whenever the form has just been sent
  const modalOpen = status === "sent";

  const closeModal = () => setStatus("idle");

  // Move focus to each new question so keyboard and screen reader users follow
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  // The chat in the Reviews section can send a typed message down to here.
  // Jump to the last step, where the message box appears.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const text = (e as CustomEvent<string>).detail;
      setMessage((m) => (m.trim() ? `${m}\n${text}` : text));
      setStep(2);
    };
    window.addEventListener("prefill-message", onPrefill);
    return () => window.removeEventListener("prefill-message", onPrefill);
  }, []);

  // Popup behaviour: focus the close button, close on Escape, keep Tab inside
  // the popup, stop the page behind it from scrolling, and hand focus back
  // to the form when it closes.
  useEffect(() => {
    if (!modalOpen) return;

    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setStatus("idle");
      } else if (e.key === "Tab") {
        // The close button is the only thing to focus, so keep focus on it
        e.preventDefault();
        closeBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      headingRef.current?.focus();
    };
  }, [modalOpen]);

  const pickReason = (value: string) => {
    setReason(value);
    setStep(1);
  };

  const pickTimeline = (value: string) => {
    setTimeline(value);
    setStep(2);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setErrorText("");

    // Honeypot: real visitors never fill this in
    const trap = new FormData(e.currentTarget).get("_gotcha");
    if (trap) {
      setStatus("sent");
      return;
    }

    // The number is optional, but if it is given it must look right
    const digits = phone.replace(/\D/g, "").replace(/^0+/, "");
    if (digits && (digits.length < 7 || digits.length > 15)) {
      setPhoneError("Enter a valid phone number, digits only (7 to 15).");
      return;
    }
    setPhoneError("");
    const whatsapp = digits ? `+${country}${digits}` : "";

    // No form service set up: open the visitor's email app instead
    if (!FORM_ENDPOINT) {
      if (EMAIL) {
        const subject = encodeURIComponent(`Message from ${name}`);
        const body = encodeURIComponent(
          `Reason: ${reason}\nTimeline: ${timeline}\n\n${message}\n\n${name}\n${email}\n${whatsapp}`,
        );
        window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
        setStatus("opened");
      } else {
        setStatus("demo");
      }
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          reason,
          timeline,
          name,
          email,
          whatsapp,
          message,
          source: "portfolio",
          page: window.location.href,
        }),
      });
      if (res.ok) {
        setStatus("sent");
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
        setReason("");
        setTimeline("");
        setStep(0);
      } else {
        // Formspree explains what went wrong, e.g. { errors: [{ message }] }
        let detail = "";
        try {
          const data = await res.json();
          if (Array.isArray(data?.errors) && data.errors[0]?.message) {
            detail = String(data.errors[0].message);
          }
        } catch {
          // ignore: fall back to the general message
        }
        setErrorText(
          detail ||
            "The message could not be sent. Please check your details and try again.",
        );
        setStatus("error");
      }
    } catch {
      setErrorText(
        "Could not reach the server. Please check your internet connection and try again.",
      );
      setStatus("error");
    }
  };

  const heading =
    "mb-5 text-2xl font-extrabold leading-tight tracking-tight outline-none";

  return (
    <section
      id="contact"
      className="rounded-t-[2.5rem] bg-paper px-6 py-20 text-ink md:rounded-t-[4rem] md:px-10 md:py-32"
    >
      <style>{`
        @keyframes contact-step-in {
          from { opacity: 0; transform: translateX(24px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .contact-step { animation: contact-step-in 0.28s ease-out; }
        @media (prefers-reduced-motion: reduce) {
          .contact-step { animation: none; }
        }
      `}</style>

      <div className="mx-auto max-w-xl text-center">
        <h2 className="font-display text-5xl font-extrabold leading-none tracking-tight md:text-7xl">
          Let's work together.
        </h2>
        <p className="mt-4 text-base text-ink/85 md:text-xl">
          Hiring a frontend developer, or need a website for your business? Send
          me a message.
        </p>

        <form onSubmit={onSubmit} className="mt-10 text-left">
          {/* Progress */}
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm font-medium text-ink/70">
              Step {step + 1} of 3
            </p>
            <div className="flex gap-2" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={`h-2.5 w-2.5 rounded-full ${
                    i <= step ? "bg-forest" : "bg-ink/20"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Step 1 */}
          {step === 0 && (
            <div key="step-0" className="contact-step">
              <h3 ref={headingRef} tabIndex={-1} className={heading}>
                What brings you here?
              </h3>
              <div className="flex flex-col gap-3">
                {reasons.map((o) => (
                  <button
                    key={o.label}
                    type="button"
                    onClick={() => pickReason(o.label)}
                    className={`${choice} ${
                      reason === o.label
                        ? "border-forest bg-forest text-paper"
                        : "border-ink/55 hover:border-forest"
                    }`}
                  >
                    {o.label}
                    <span className="mt-0.5 block text-sm font-normal opacity-75">
                      {o.hint}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 1 && (
            <div key="step-1" className="contact-step">
              <h3 ref={headingRef} tabIndex={-1} className={heading}>
                When do you need this?
              </h3>
              <div className="flex flex-col gap-3">
                {timelines.map((o) => (
                  <button
                    key={o.label}
                    type="button"
                    onClick={() => pickTimeline(o.label)}
                    className={`${choice} ${
                      timeline === o.label
                        ? "border-forest bg-forest text-paper"
                        : "border-ink/55 hover:border-forest"
                    }`}
                  >
                    {o.label}
                    <span className="mt-0.5 block text-sm font-normal opacity-75">
                      {o.hint}
                    </span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setStep(0)}
                className="mt-5 cursor-pointer text-sm font-medium underline underline-offset-2"
              >
                Back
              </button>
            </div>
          )}

          {/* Step 3 */}
          {step === 2 && (
            <div key="step-2" className="contact-step">
              <h3 ref={headingRef} tabIndex={-1} className={heading}>
                Where should I reach you?
              </h3>

              <div className="flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label>
                    <span className="sr-only">Your name</span>
                    <input
                      type="text"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={field}
                    />
                  </label>
                  <label>
                    <span className="sr-only">Your email</span>
                    <input
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      placeholder="Your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={field}
                    />
                  </label>
                </div>

                <div>
                  <div className="flex gap-2">
                    <select
                      name="country"
                      aria-label="Country code"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="rounded-2xl border border-ink/55 bg-transparent px-3 py-3 text-base text-ink"
                    >
                      {countryCodes.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <label className="block min-w-0 flex-1">
                      <span className="sr-only">
                        WhatsApp number (optional)
                      </span>
                      <input
                        type="tel"
                        name="phone"
                        inputMode="tel"
                        autoComplete="tel-national"
                        placeholder="WhatsApp number (optional)"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        aria-invalid={phoneError ? true : undefined}
                        aria-describedby={
                          phoneError ? "phone-error" : undefined
                        }
                        className={field}
                      />
                    </label>
                  </div>
                  <p
                    id="phone-error"
                    role="alert"
                    className="mt-1.5 min-h-[20px] text-sm text-ink"
                  >
                    {phoneError}
                  </p>
                </div>

                {/* Only shown when the Reviews chat sent a message down */}
                {message && (
                  <label className="block">
                    <span className="sr-only">Your message</span>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Your message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className={`${field} resize-y`}
                    />
                  </label>
                )}

                {/* Honeypot spam trap */}
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                />

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-2 w-full self-center rounded-full bg-forest px-10 py-3.5 text-base font-semibold text-paper transition-transform hover:-translate-y-0.5 disabled:opacity-60 sm:w-auto"
                >
                  {status === "sending" ? "Sending…" : "Send message"}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setStep(1)}
                className="mt-5 cursor-pointer text-sm font-medium underline underline-offset-2"
              >
                Back
              </button>
            </div>
          )}

          {/* Errors: shown clearly, with another way to reach me */}
          {status === "error" && (
            <div
              role="alert"
              className="mt-4 w-full rounded-2xl border border-ink/30 bg-ink/5 px-4 py-3 text-center text-sm text-ink"
            >
              <p className="font-semibold">Your message was not sent.</p>
              <p className="mt-1 text-ink/85">{errorText}</p>
              {WHATSAPP && (
                <p className="mt-1 text-ink/85">
                  You can also{" "}
                  <a
                    href={`https://wa.me/${WHATSAPP}`}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold underline underline-offset-2"
                  >
                    message me on WhatsApp
                  </a>
                  .
                </p>
              )}
            </div>
          )}

          {(status === "opened" || status === "demo") && (
            <p
              role="status"
              className="mx-auto mt-4 max-w-sm text-center text-sm text-ink/85"
            >
              {status === "opened" &&
                "Your email app should open with the message ready to send."}
              {status === "demo" &&
                "This form isn't connected yet. Please use one of the links below."}
            </p>
          )}
        </form>

        {LINKS.length > 0 && (
          <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
            {LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-ink/10 text-ink transition-colors hover:bg-ink/20"
                >
                  {l.icon}
                  <span className="sr-only">
                    {l.label}
                    {l.external ? " (opens in a new tab)" : ""}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Success popup */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/70 px-6 py-6"
          onMouseDown={(e) => {
            // Click (or tap) on the dark area outside the card closes it
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sent-title"
            aria-describedby="sent-desc"
            className="w-full max-w-sm rounded-3xl bg-paper p-7 text-center text-ink shadow-2xl"
          >
            <CheckCircle
              size={56}
              weight="fill"
              aria-hidden="true"
              className="mx-auto text-forest"
            />
            <h3
              id="sent-title"
              className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight"
            >
              Got it, thank you!
            </h3>
            <p
              id="sent-desc"
              className="mx-auto mt-3 max-w-[300px] text-balance text-base text-ink/85"
            >
              I'll get back to you within 24 hours to talk through your project.
            </p>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeModal}
              className="mt-6 w-full rounded-full bg-forest px-10 py-3.5 text-base font-semibold text-paper transition-transform hover:-translate-y-0.5"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
