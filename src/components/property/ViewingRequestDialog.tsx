import { useEffect, useRef, useState } from "react";
import type { Property } from "../../data/properties";
import { Button } from "../ui/Button";
import { CheckIcon, CloseIcon } from "../ui/Icon";

type ViewingRequestDialogProps = {
  property: Property;
  open: boolean;
  onClose: () => void;
};

const inputClasses =
  "h-12 w-full rounded-xl border border-ink/12 bg-white px-4 text-[14px] text-ink placeholder:text-ink/35 transition-colors duration-300 hover:border-ink/25 focus:border-ink/40 focus:outline-none";

export default function ViewingRequestDialog({ property, open, onClose }: ViewingRequestDialogProps) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const firstFieldRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    firstFieldRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setSubmitted(false);
      setName("");
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewing-dialog-title"
      className="animate-fade-in fixed inset-0 z-[80] flex items-end justify-center bg-ink/55 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="animate-fade-up max-h-[92svh] w-full max-w-lg overflow-y-auto rounded-t-[1.5rem] bg-white p-6 shadow-[0_40px_120px_-40px_rgba(10,22,38,0.6)] sm:rounded-[1.5rem] sm:p-8">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="eyebrow text-champagne">Private viewing</p>
            <h2 id="viewing-dialog-title" className="mt-3 font-display text-[1.6rem] leading-snug">
              {property.name}
            </h2>
            <p className="mt-1.5 text-[13px] text-ink/50">{property.location.label}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close viewing request"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/12 text-ink/60 transition-colors duration-300 hover:border-ink/40 hover:text-ink"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-8 flex flex-col items-center rounded-[1.15rem] border border-champagne/40 bg-ivory px-6 py-10 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-champagne text-ink">
              <CheckIcon className="h-5 w-5" />
            </span>
            <p className="mt-5 font-display text-[1.35rem] text-ink">Request received{name ? `, ${name.split(" ")[0]}` : ""}</p>
            <p className="mt-2.5 max-w-xs text-[13.5px] leading-[1.75] text-ink/55">
              Your advisor will confirm the viewing time by email within one business day.
            </p>
            <Button variant="primary" size="md" className="mt-6" onClick={onClose}>
              Close
            </Button>
          </div>
        ) : (
          <form
            className="mt-7 grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="eyebrow mb-2.5 block text-ink/40">Full name</span>
                <input
                  ref={firstFieldRef}
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                  placeholder="Jane Ellis"
                  className={inputClasses}
                />
              </label>
              <label className="block">
                <span className="eyebrow mb-2.5 block text-ink/40">Phone</span>
                <input
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="(555) 000-0000"
                  className={inputClasses}
                />
              </label>
            </div>

            <label className="block">
              <span className="eyebrow mb-2.5 block text-ink/40">Email</span>
              <input type="email" required autoComplete="email" placeholder="jane@email.com" className={inputClasses} />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="eyebrow mb-2.5 block text-ink/40">Preferred date</span>
                <input type="date" required className={inputClasses} />
              </label>
              <label className="block">
                <span className="eyebrow mb-2.5 block text-ink/40">Preferred time</span>
                <select className={inputClasses} defaultValue="Morning">
                  <option>Morning</option>
                  <option>Afternoon</option>
                  <option>Evening</option>
                </select>
              </label>
            </div>

            <label className="block">
              <span className="eyebrow mb-2.5 block text-ink/40">Anything we should know?</span>
              <textarea
                rows={3}
                placeholder="Optional"
                className="w-full rounded-xl border border-ink/12 bg-white px-4 py-3 text-[14px] text-ink placeholder:text-ink/35 transition-colors duration-300 hover:border-ink/25 focus:border-ink/40 focus:outline-none"
              />
            </label>

            <Button type="submit" variant="primary" size="lg" className="mt-2 w-full">
              Request viewing
            </Button>
            <p className="text-center text-[11.5px] leading-relaxed text-ink/40">
              We reply within one business day. Your details are never shared.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
