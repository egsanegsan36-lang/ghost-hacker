import { useEffect, useRef, useState } from "react";
import type { Property } from "../../data/properties";
import { saveEnquiry } from "../../lib/enquiries";
import { useEscapeKey, useLockBodyScroll } from "../../lib/hooks";
import { Calendar, Check, Close, Phone } from "../ui/Icons";
import "./modal.css";

interface EnquiryModalProps {
  open: boolean;
  onClose: () => void;
  kind?: "contact" | "viewing";
  property?: Property;
  agentName?: string;
}

type Fields = { name: string; email: string; phone: string; date: string; message: string };

const empty: Fields = { name: "", email: "", phone: "", date: "", message: "" };

export const EnquiryModal = ({
  open,
  onClose,
  kind = "contact",
  property,
  agentName,
}: EnquiryModalProps) => {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const firstFieldRef = useRef<HTMLInputElement>(null);

  useLockBodyScroll(open);
  useEscapeKey(onClose, open);

  useEffect(() => {
    if (!open) return;
    setFields(empty);
    setErrors({});
    setState("idle");
    const timer = window.setTimeout(() => firstFieldRef.current?.focus(), 120);
    return () => window.clearTimeout(timer);
  }, [open]);

  if (!open) return null;

  const set = (key: keyof Fields, value: string) => {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const next: Partial<Record<keyof Fields, string>> = {};
    if (fields.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim()))
      next.email = "Please enter a valid email address.";
    if (fields.phone.replace(/\D/g, "").length < 7)
      next.phone = "Please enter a contact number.";
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }

    setState("sending");
    await saveEnquiry({
      kind,
      property: property?.name,
      agent: agentName,
      name: fields.name.trim(),
      email: fields.email.trim(),
      phone: fields.phone.trim(),
      message: fields.message.trim(),
      date: fields.date || undefined,
    });
    setState("sent");
  };

  const title =
    kind === "viewing" ? "Schedule a viewing" : property ? "Contact agent" : "Send an enquiry";

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal__panel">
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
          <Close size={18} />
        </button>

        {state === "sent" ? (
          <div className="modal__done" role="status">
            <span className="modal__done-icon">
              <Check size={22} />
            </span>
            <h2 className="modal__title" id="enquiry-title">
              Thank you, {fields.name.split(" ")[0]}.
            </h2>
            <p className="modal__text">
              {kind === "viewing"
                ? `Your viewing request for ${property?.name} has been received. ${agentName ?? "Your advisor"} will confirm a time within one business day.`
                : `Your message has reached ${agentName ?? "our team"}. We reply to every enquiry within one business day.`}
            </p>
            <button type="button" className="btn btn--gold" onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <>
            <p className="eyebrow">{kind === "viewing" ? "Private viewing" : "Enquiry"}</p>
            <h2 className="modal__title" id="enquiry-title">
              {title}
            </h2>
            <p className="modal__text">
              {property
                ? `${property.name} · ${property.city}, ${property.region}`
                : "Tell us what you are looking for and an advisor will be in touch."}
            </p>

            <form className="modal__form" onSubmit={submit} noValidate>
              <label className="field">
                <span>Full name</span>
                <input
                  ref={firstFieldRef}
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={fields.name}
                  onChange={(event) => set("name", event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  placeholder="Jane Whitfield"
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </label>

              <label className="field">
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={fields.email}
                  onChange={(event) => set("email", event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="jane@email.com"
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </label>

              <label className="field">
                <span>Phone</span>
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  value={fields.phone}
                  onChange={(event) => set("phone", event.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  placeholder="(555) 000-0000"
                />
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </label>

              {kind === "viewing" && (
                <label className="field">
                  <span>Preferred date</span>
                  <input
                    type="date"
                    name="date"
                    value={fields.date}
                    min={new Date().toISOString().slice(0, 10)}
                    onChange={(event) => set("date", event.target.value)}
                  />
                </label>
              )}

              <label className="field modal__field--wide">
                <span>{kind === "viewing" ? "Anything we should know?" : "Message"}</span>
                <textarea
                  name="message"
                  value={fields.message}
                  onChange={(event) => set("message", event.target.value)}
                  placeholder="I'd like to arrange a private viewing this week."
                />
              </label>

              <div className="modal__actions modal__field--wide">
                <button type="submit" className="btn btn--gold" disabled={state === "sending"}>
                  {state === "sending"
                    ? "Sending…"
                    : kind === "viewing"
                      ? "Request viewing"
                      : "Send enquiry"}
                  {kind === "viewing" ? <Calendar size={15} /> : <Phone size={15} />}
                </button>
                <p className="modal__note">
                  We reply within one business day. Your details are never shared.
                </p>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
