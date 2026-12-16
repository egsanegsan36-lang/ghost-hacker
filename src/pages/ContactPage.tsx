import { useState } from "react";
import { PageHeader } from "../components/layout/PageHeader";
import { Reveal } from "../components/ui/Reveal";
import { Check, Mail, MapPin, Phone } from "../components/ui/Icons";
import { firm } from "../data/team";
import { saveEnquiry } from "../lib/enquiries";
import "./pages.css";

type Fields = { name: string; email: string; phone: string; message: string };

const empty: Fields = { name: "", email: "", phone: "", message: "" };

const ContactForm = () => {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");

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
    if (fields.phone.replace(/\D/g, "").length < 7) next.phone = "Please enter a contact number.";
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }

    setState("sending");
    await saveEnquiry({
      kind: "contact",
      name: fields.name.trim(),
      email: fields.email.trim(),
      phone: fields.phone.trim(),
      message: fields.message.trim(),
    });
    setState("sent");
  };

  if (state === "sent") {
    return (
      <div className="contact__sent" role="status">
        <span className="contact__sent-icon">
          <Check size={22} />
        </span>
        <h3 className="contact__sent-title">Thank you, {fields.name.split(" ")[0]}.</h3>
        <p className="contact__sent-text">
          Your message has reached our team. An advisor will reply within one business day.
        </p>
        <button
          type="button"
          className="btn btn--ghost-paper"
          onClick={() => {
            setFields(empty);
            setState("idle");
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="contact__form" onSubmit={submit} noValidate>
      <div className="contact__row">
        <label className="field">
          <span>Full name</span>
          <input
            type="text"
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
            autoComplete="email"
            value={fields.email}
            onChange={(event) => set("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            placeholder="jane@email.com"
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </label>
      </div>

      <label className="field">
        <span>Phone</span>
        <input
          type="tel"
          autoComplete="tel"
          value={fields.phone}
          onChange={(event) => set("phone", event.target.value)}
          aria-invalid={Boolean(errors.phone)}
          placeholder="(555) 000-0000"
        />
        {errors.phone && <span className="form-error">{errors.phone}</span>}
      </label>

      <label className="field">
        <span>How can we help?</span>
        <textarea
          value={fields.message}
          onChange={(event) => set("message", event.target.value)}
          placeholder="I'm looking for a waterfront home in the $3–4M range."
        />
      </label>

      <div className="contact__actions">
        <button type="submit" className="btn btn--ink" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send message"}
        </button>
        <p className="contact__note">We reply within one business day. Your details are never shared.</p>
      </div>
    </form>
  );
};

export const ContactPage = () => (
  <>
    <PageHeader
      eyebrow="Contact"
      title={
        <>
          Let&rsquo;s talk about <em>property</em>
        </>
      }
      lede="Tell us what you are looking for — a home, an investment, or simply a view on the market. An advisor will reply within one business day."
    />

    <section className="section section--paper contact" aria-labelledby="contact-title">
      <div className="shell contact__grid">
        <Reveal className="contact__details">
          <p className="eyebrow">Get in touch</p>
          <h2 className="section-title" id="contact-title">
            Direct, private, unhurried.
          </h2>
          <ul className="contact__list">
            <li>
              <span className="contact__icon">
                <Phone size={16} />
              </span>
              <div>
                <span className="contact__label">Telephone</span>
                <a href={firm.phoneHref}>{firm.phone}</a>
              </div>
            </li>
            <li>
              <span className="contact__icon">
                <Mail size={16} />
              </span>
              <div>
                <span className="contact__label">Email</span>
                <a href={`mailto:${firm.email}`}>{firm.email}</a>
              </div>
            </li>
            <li>
              <span className="contact__icon">
                <MapPin size={16} />
              </span>
              <div>
                <span className="contact__label">Office</span>
                <p>
                  {firm.address}
                  <br />
                  {firm.city}
                </p>
              </div>
            </li>
          </ul>
          <p className="contact__hours">{firm.hours}</p>
        </Reveal>

        <Reveal className="contact__panel on-paper" delay={100}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  </>
);
