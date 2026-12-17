"use client";

import { useState, type FormEvent } from "react";

export function TransactionLookupForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Transaction lookup is not connected in this preview. No record was requested or verified.");
  }

  return (
    <form className="form-panel" onSubmit={handleSubmit}>
      <label className="field" htmlFor="transaction-id">
        <span>Transaction ID</span>
        <input id="transaction-id" name="transactionId" autoComplete="off" placeholder="Enter the ID shown on your confirmation" required maxLength={120} />
      </label>
      <p className="form-note">The ID format and public record source have not yet been supplied. This form does not send the value anywhere.</p>
      <div className="form-actions">
        <button className="button" type="submit">Check public record <span aria-hidden="true">↗</span></button>
      </div>
      {message ? <p className="form-message" role="status" aria-live="polite">{message}</p> : null}
    </form>
  );
}

export function AccountPreviewForm({ mode }: { mode: "login" | "register" | "reset" }) {
  const [message, setMessage] = useState("");
  const titles = {
    login: "Log in",
    register: "Create an account",
    reset: "Reset your password",
  };

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Account services are not connected. No information was sent or saved. Do not use real credentials in this preview.");
  }

  return (
    <form className="form-panel" onSubmit={handleSubmit}>
      <div className="form-grid">
        {mode === "register" ? (
          <label className="field">
            <span>Full name <small>Preview field</small></span>
            <input name="name" autoComplete="off" placeholder="Enter a name for layout review" />
          </label>
        ) : null}
        <label className="field">
          <span>Email address</span>
          <input type="email" name="email" autoComplete="off" placeholder="name@example.com" required />
        </label>
        {mode !== "reset" ? (
          <label className="field">
            <span>Password</span>
            <input type="password" name="password" autoComplete="new-password" placeholder="Do not enter a real password" required minLength={6} />
          </label>
        ) : null}
      </div>
      <p className="form-note">This is a visual form demonstration only. Do not enter real personal information or account credentials.</p>
      <div className="form-actions">
        <button className="button" type="submit">{titles[mode]} <span aria-hidden="true">↗</span></button>
      </div>
      {message ? <p className="form-message" role="status" aria-live="polite">{message}</p> : null}
    </form>
  );
}

const steps = [
  {
    title: "Owner identity",
    intro: "Tell us who owns the property and who is submitting the listing.",
    fields: ["Owner type", "Owner's full name / registered entity", "Submitting as", "Relationship to owner"],
  },
  {
    title: "Property identification",
    intro: "Provide the information needed to identify the property.",
    fields: ["Property name / reference", "Country", "State / region", "City", "Full address", "Postal code"],
  },
  {
    title: "Property details",
    intro: "Describe the property and its current condition.",
    fields: ["Property type", "Land area", "Built-up area", "Unit configuration", "Condition", "Property description"],
  },
  {
    title: "Legal and encumbrance",
    intro: "Provide the available ownership, title and encumbrance information.",
    fields: ["Name of title holder", "Type of title / ownership record", "Title reference", "Encumbrances / charges", "Pending disputes or restrictions"],
  },
  {
    title: "Property valuation",
    intro: "Add the valuation information and the document that supports it.",
    fields: ["Valuation amount", "Currency", "Valuation date", "Valuer / organisation", "Valuation basis"],
  },
  {
    title: "Investment / allocation details",
    intro: "Provide investment information only where the structure and terms have been approved.",
    fields: ["Proposed investment structure", "Issuer / entity", "Total allocation", "Unit / interest type", "Unit count", "Price per unit"],
  },
  {
    title: "Declarations and review",
    intro: "Review the information entered and the declarations required for this property.",
    fields: ["Declaration text", "Supporting notes", "Additional information"],
  },
];

export function PropertyWizard() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Record<string, string>>({});
  const [fileNames, setFileNames] = useState<Record<string, string>>({});
  const [review, setReview] = useState(false);

  const current = steps[step];

  function updateValue(key: string, value: string) {
    setValues((previous) => ({ ...previous, [key]: value }));
  }

  function handleFile(key: string, file?: File) {
    if (!file) return;
    setFileNames((previous) => ({ ...previous, [key]: file.name }));
  }

  return (
    <div className="wizard-shell">
      <div className="wizard-heading">
        <span className="preview-badge">Preview wizard</span>
        <p className="form-note">Seven-step layout demonstration. The final intake checklist, mandatory fields and file rules are awaiting client approval.</p>
      </div>
      <div className="stepper" aria-label={"Step " + (step + 1) + " of 7"}>
        {steps.map((item, index) => (
          <div key={item.title} className={"stepper__item" + (index === step ? " is-current" : index < step ? " is-complete" : "")}>
            <div className="stepper__bar" />
            <span>{index + 1}. {item.title}</span>
          </div>
        ))}
      </div>

      {!review ? (
        <>
          <p className="eyebrow">Step {step + 1} of 7</p>
          <h2>{current.title}</h2>
          <p>{current.intro}</p>
          <div className="wizard-fields">
            {current.fields.map((field) => {
              const key = "step-" + step + "-" + field;
              const isLong = /description|notes|declaration/i.test(field);
              return (
                <label className="field" key={field}>
                  <span>{field} <small>Proposed field</small></span>
                  {isLong ? (
                    <textarea value={values[key] || ""} onChange={(event) => updateValue(key, event.target.value)} placeholder="For layout review only" />
                  ) : (
                    <input value={values[key] || ""} onChange={(event) => updateValue(key, event.target.value)} placeholder="For layout review only" />
                  )}
                </label>
              );
            })}
          </div>
          {step === 2 || step === 3 || step === 4 || step === 6 ? (
            <div className="field" style={{ marginTop: 20 }}>
              <span>Supporting document <small>Example upload control</small></span>
              <input type="file" onChange={(event) => handleFile("step-" + step, event.target.files?.[0])} />
              {fileNames["step-" + step] ? <p className="form-note">Selected locally: {fileNames["step-" + step]}. Nothing has been uploaded.</p> : <p className="form-note">File selection is local to this browser preview. No upload service is connected.</p>}
            </div>
          ) : null}
          <div className="form-actions">
            <button className="button button--secondary" type="button" onClick={() => { setReview(false); setStep((value) => Math.max(0, value - 1)); }} disabled={step === 0}>Back</button>
            {step < steps.length - 1 ? (
              <button className="button" type="button" onClick={() => setStep((value) => Math.min(steps.length - 1, value + 1))}>Continue <span aria-hidden="true">→</span></button>
            ) : (
              <button className="button" type="button" onClick={() => setReview(true)}>Review entered fields <span aria-hidden="true">→</span></button>
            )}
          </div>
        </>
      ) : (
        <>
          <p className="eyebrow">Final review</p>
          <h2>Review the information entered</h2>
          <p>This is a local, temporary summary for layout review. It has not been saved or submitted.</p>
          <div className="wizard-review">
            {Object.entries(values).filter((entry) => entry[1].trim()).map(([key, value]) => (
              <div className="wizard-review__item" key={key}>
                <span>{key.replace(/^step-\d+-/, "")}</span>
                <strong>{value}</strong>
              </div>
            ))}
            {Object.entries(fileNames).map(([key, value]) => (
              <div className="wizard-review__item" key={key}>
                <span>Selected file</span><strong>{value}</strong>
              </div>
            ))}
            {!Object.values(values).some((value) => value.trim()) && Object.keys(fileNames).length === 0 ? (
              <p>No preview fields have been filled in.</p>
            ) : null}
          </div>
          <div className="form-actions">
            <button className="button button--secondary" type="button" onClick={() => { setReview(false); setStep(6); }}>Back to declarations</button>
            <button className="button" type="button" disabled>Submit for review — not connected</button>
          </div>
          <p className="form-note">No property listing has been created, saved or submitted.</p>
        </>
      )}
    </div>
  );
}