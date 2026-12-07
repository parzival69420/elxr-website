"use client";

import { useState } from "react";
import { bookingIsExternal, contact, links } from "@/lib/content";
import CyberSection, { CyberTitle, SpecList } from "./cyber/CyberSection";
import { GlassWire } from "./cyber/Wireframes";
import { IconArrow, IconCalendar, IconMail, IconPin } from "./cyber/Icons";

type Status = "idle" | "sending" | "success" | "drafted" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const brand = String(data.get("brand") ?? "");
    const email = String(data.get("email") ?? "");
    const problem = String(data.get("problem") ?? "");
    // Hidden honeypot: real people never fill it, most bots do.
    if (data.get("botcheck")) return;

    setStatus("sending");

    // With a Web3Forms key the enquiry lands straight in the inbox.
    if (links.web3formsKey) {
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: links.web3formsKey,
            subject: `New enquiry from ${name}${brand ? ` (${brand})` : ""}, ELXR site`,
            from_name: "ELXR website",
            replyto: email,
            name,
            brand,
            email,
            message: problem,
          }),
        });
        const json = await res.json().catch(() => ({}));
        if (res.ok && json.success !== false) {
          setStatus("success");
          form.reset();
        } else {
          setStatus("error");
        }
      } catch {
        setStatus("error");
      }
      return;
    }

    // No key yet: open a pre-filled email and say so honestly,
    // instead of claiming the message was received.
    const body = encodeURIComponent(
      `Name: ${name}\nBrand: ${brand}\nEmail: ${email}\n\nWhat's not growing:\n${problem}`,
    );
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent("New enquiry, ELXR site")}&body=${body}`;
    setStatus("drafted");
  };

  const field = (name: string, label: string, props: Record<string, unknown> = {}) => (
    <label className="cyber-field">
      <span>{label}</span>
      <input name={name} {...props} />
    </label>
  );

  const emailLink = <a href={`mailto:${contact.email}`}>{contact.email}</a>;

  return (
    <CyberSection
      id="contact"
      label={contact.eyebrow}
      wireframe={<GlassWire />}
      className="cyber-contact"
      labelledBy="contact-title"
    >
      <span id="book" aria-hidden="true" />
      <div className="cyber-contact-grid">
        <div>
          <CyberTitle id="contact-title" size="lg">
            {contact.heading}
          </CyberTitle>
          <p className="cyber-lead">{contact.body}</p>
          <SpecList
            items={[
              { icon: <IconMail />, label: "Email", value: emailLink },
              // Only offer "Book a call" here once it opens a real booking page.
              // Until then it would just point back at this section.
              bookingIsExternal
                ? {
                    icon: <IconCalendar />,
                    label: "Call",
                    value: (
                      <a href={contact.primaryCta.href} target="_blank" rel="noopener noreferrer">
                        {contact.primaryCta.label}
                      </a>
                    ),
                  }
                : { icon: <IconCalendar />, label: "Reply", value: contact.reply },
              { icon: <IconPin />, label: "Based", value: contact.line },
            ]}
          />
        </div>
        <form onSubmit={onSubmit} className="cyber-form">
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ display: "none" }}
          />
          <div className="cyber-form-row">
            {field("name", contact.form.fields.name, { required: true, autoComplete: "name" })}
            {field("brand", contact.form.fields.brand, { autoComplete: "organization" })}
          </div>
          <label className="cyber-field">
            <span>{contact.form.fields.problem}</span>
            <textarea name="problem" rows={4} required />
          </label>
          {field("email", contact.form.fields.email, { type: "email", required: true, autoComplete: "email" })}
          <div className="cyber-actions">
            <button type="submit" disabled={status === "sending"} className="cyber-btn">
              {status === "sending" ? contact.form.sending : contact.form.submit} <IconArrow />
            </button>
            <a href={`mailto:${contact.email}`} className="cyber-link">
              Or email us
            </a>
          </div>
          <p role="status" aria-live="polite" className="cyber-status">
            {status === "success" && <span className="is-ok">{contact.form.success}</span>}
            {status === "drafted" && (
              <span className="is-ok">
                {contact.form.drafted} {emailLink}.
              </span>
            )}
            {status === "error" && (
              <span className="is-error">
                {contact.form.error} {emailLink}.
              </span>
            )}
          </p>
        </form>
      </div>
    </CyberSection>
  );
}
