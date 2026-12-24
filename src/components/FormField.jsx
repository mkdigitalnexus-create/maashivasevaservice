"use client";

import React from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useLang } from "../lib/i18n";

export function FieldShell({ id, label, required, error, hint, children, className = "" }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
        {required ? <span className="ml-1 text-maroon" aria-hidden="true">*</span> : null}
      </label>
      {children}
      {hint && !error ? <p className="mt-1 text-[10px] leading-4 text-muted">{hint}</p> : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1 flex items-start gap-1.5 text-[10px] font-medium leading-4 text-[#9d1730]">
          <AlertCircle size={11} className="mt-0.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextInput({ id, label, required, error, hint, className = "", ...props }) {
  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint} className={className}>
      <input
        id={id}
        name={id}
        className="field"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        required={required}
        {...props}
      />
    </FieldShell>
  );
}

export function TextArea({ id, label, required, error, hint, className = "", rows = 5, ...props }) {
  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint} className={className}>
      <textarea
        id={id}
        name={id}
        rows={rows}
        className="field resize-y"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        required={required}
        {...props}
      />
    </FieldShell>
  );
}

export function SelectInput({ id, label, required, error, hint, className = "", children, ...props }) {
  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint} className={className}>
      <select
        id={id}
        name={id}
        className="field"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        required={required}
        {...props}
      >
        {children}
      </select>
    </FieldShell>
  );
}

export function CheckboxField({ id, checked, onChange, error, children, className = "" }) {
  return (
    <div className={className}>
      <div className="flex items-start gap-2.5">
        <input
          id={id}
          name={id}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#d4af37]"
        />
        <label htmlFor={id} className="cursor-pointer text-[11px] leading-5 text-muted">{children}</label>
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1 flex items-start gap-1.5 text-[10px] font-medium leading-4 text-[#9d1730]">
          <AlertCircle size={11} className="mt-0.5 shrink-0" aria-hidden="true" /> {error}
        </p>
      ) : null}
    </div>
  );
}

export function FormErrorSummary({ message, errors }) {
  const { pick } = useLang();
  if (!message) return null;
  const errorCount = Object.keys(errors || {}).length;
  return (
    <div role="alert" className="border border-maroon/30 bg-[#fbf2ee] p-4 text-maroon">
      <p className="flex items-center gap-2 text-[12px] font-semibold">
        <AlertCircle size={15} aria-hidden="true" /> {message}
      </p>
      {errorCount ? (
        <p className="mt-1 text-[10px] opacity-80">
          {pick({
            en: `${errorCount} field${errorCount === 1 ? "" : "s"} need attention.`,
            hi: `${errorCount} फ़ील्ड पर ध्यान देने की आवश्यकता है।`,
          })}
        </p>
      ) : null}
    </div>
  );
}

export function SuccessPanel({ title, children, onReset, resetLabel, tone = "navy" }) {
  return (
    <div className={`border p-6 sm:p-8 ${tone === "gold" ? "border-gold/50 bg-ivory" : "border-gold/40 bg-navy text-ivory"}`}>
      <span className={`flex h-12 w-12 items-center justify-center rounded-full border ${tone === "gold" ? "border-gold-dark/40 text-gold-dark" : "border-gold/50 text-gold"}`}>
        <CheckCircle2 size={22} strokeWidth={1.7} aria-hidden="true" />
      </span>
      <h3 className={`mt-5 font-display text-2xl leading-tight ${tone === "gold" ? "text-navy" : "text-ivory"}`}>{title}</h3>
      <div className={`mt-3 space-y-2 text-[0.84rem] leading-6 ${tone === "gold" ? "text-muted" : "text-ivory/65"}`}>{children}</div>
      {onReset ? (
        <button type="button" onClick={onReset} className={`mt-5 inline-flex items-center gap-2 border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.12em] ${tone === "gold" ? "border-navy text-navy" : "border-gold/50 text-gold"}`}>
          {resetLabel}
        </button>
      ) : null}
    </div>
  );
}
