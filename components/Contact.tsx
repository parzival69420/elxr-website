"use client";

import { useState } from "react";
import { contact } from "@/lib/content";
import CyberSection, { CyberTitle, SpecList } from "./cyber/CyberSection";
import { GlassWire } from "./cyber/Wireframes";
import { IconArrow, IconCalendar, IconMail, IconPin } from "./cyber/Icons";

export default function Contact() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "saved" | "error"
  >("idle");

  const [today, setToday] = useState("");
  const updateDate = () => setToday(new Intl.DateTimeFormat("sv-SE", {timeZone:"America/New_York"}).format(new Date()));
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok || !(await response.json()).saved) throw new Error();
      form.reset();
      (form.elements.namedItem("date") as HTMLInputElement).required = false;
      setStatus("saved");
    } catch {
      setStatus("error");
    }
  };

  const field = (name: string, label: string, props: Record<string, unknown> = {}) => (
    <label className="cyber-field">
      <span>{label}</span>
      <input maxLength={254} name={name} {...props} />
    </label>
  );

  return (
    <CyberSection
      id="contact"
      label={contact.eyebrow}
      wireframe={<GlassWire />}
      className="cyber-contact"
      labelledBy="contact-title"
    >

      <div className="cyber-contact-grid">
        <div>
          <CyberTitle id="contact-title" size="lg">
            {contact.heading}
          </CyberTitle>
          <p className="cyber-lead">{contact.body}</p>
          <SpecList
            items={[
              {
                icon: <IconMail />,
                label: "Email",
                value: <a href={`mailto:${contact.email}`}>{contact.email}</a>,
              },
              {
                icon: <IconCalendar />,
                label: "Call",
                value: <a href={contact.primaryCta.href}>{contact.primaryCta.label}</a>,
              },
              { icon: <IconPin />, label: "Based", value: contact.line },
            ]}
          />
        </div>
        <form method="post" id="book" style={{scrollMarginTop:100}} onChange={()=>setStatus("idle")} onSubmit={onSubmit} className="cyber-form">
          <input type="hidden" name="website" defaultValue="" />
          <p>Can’t find a slot? Suggest another time in New York. We’ll confirm by email.</p>
          <div className="cyber-form-row">
            {field("date", "Preferred date (optional)", {type:"date", min:today, onFocus:updateDate})}
            {field("time", "Time (Eastern)", {type:"time", onChange:(e: React.ChangeEvent<HTMLInputElement>)=>{
              const date = e.target.form?.elements.namedItem("date") as HTMLInputElement;
              date.required = !!e.target.value;
            }})}
          </div>
          <div className="cyber-form-row">
            {field("name", contact.form.fields.name, { required: true, autoComplete: "name" })}
            {field("brand", contact.form.fields.brand)}
          </div>
          <label className="cyber-field">
            <span>{contact.form.fields.problem}</span>
            <textarea name="problem" maxLength={700} rows={4} required />
          </label>
          {field("email", contact.form.fields.email, { type: "email", required: true, autoComplete: "email" })}
          <small>We’ll use your details to respond to your inquiry. Please leave out sensitive information.</small>
          <div className="cyber-actions">
            <button type="submit" disabled={status === "sending"} className="cyber-btn">
              {status === "sending" ? "Sending…" : contact.form.submit} <IconArrow />
            </button>
            <a href={`mailto:${contact.email}`} className="cyber-link">
              Or email us
            </a>
          </div>
          <p role="status" aria-live="polite" className="cyber-status">
            {status === "saved" && <span className="is-ok">{contact.form.success}</span>}
            {status === "error" && <span className="is-error">{contact.form.error}</span>}
          </p>
        </form>
      </div>
    </CyberSection>
  );
}
