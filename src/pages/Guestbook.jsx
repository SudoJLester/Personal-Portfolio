import { forwardRef, useEffect, useRef, useState } from "react";
import withLogger from "../hoc/withLogger";

const PURPOSES = ["Recruiter", "Classmate", "Professor", "Fellow Developer"];
const SECTIONS = ["Profile & Skills", "Picture Gallery", "Overall Design"];
const EMPTY_FORM = { name: "", message: "", purpose: "", section: "", confirmed: false };

function validate({ name, message, purpose, section, confirmed }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = "Enter your name (at least 2 characters).";
  if (message.trim().length < 10) errors.message = "Write a message of at least 10 characters.";
  if (!purpose) errors.purpose = "Choose what brings you here.";
  if (!section) errors.section = "Pick your favorite section.";
  if (!confirmed) errors.confirmed = "Tick the box to confirm your entry is ready.";
  return errors;
}

// Wraps label, input, and error text while still handing the raw <input> ref to the parent.
const FormInput = forwardRef(function FormInput({ id, label, error, ...inputProps }, ref) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        ref={ref}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...inputProps}
      />
      {error && <p id={`${id}-error`} className="field-error">{error}</p>}
    </div>
  );
});

function Guestbook() {
  const nameRef = useRef(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    nameRef.current?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    alert(
      `Thanks for signing the guestbook, ${form.name.trim()}!\n\n` +
        `Visit purpose: ${form.purpose}\n` +
        `Favorite section: ${form.section}\n` +
        `Message: ${form.message.trim()}\n\n` +
        "This is a preview only. Nothing was saved or sent."
    );
    resetForm();
  };

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <>
      <div className="page-intro">
        <h1>Guestbook</h1>
        <p className="muted">Leave a note about the site. Your entry is shown back to you in a preview and is not stored anywhere.</p>
      </div>

      <form className="form-card" onSubmit={handleSubmit} noValidate>
        {errorCount > 0 && (
          <p className="form-alert" role="alert">
            Fix {errorCount} {errorCount === 1 ? "field" : "fields"} below to preview your entry.
          </p>
        )}

        <FormInput
          ref={nameRef}
          id="guest-name"
          label="Your name"
          type="text"
          name="name"
          autoComplete="name"
          maxLength={60}
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />

        <div className="field">
          <label htmlFor="guest-message">Message</label>
          <textarea
            id="guest-message"
            name="message"
            rows={5}
            maxLength={500}
            value={form.message}
            onChange={handleChange}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "guest-message-error" : undefined}
          />
          {errors.message && <p id="guest-message-error" className="field-error">{errors.message}</p>}
        </div>

        <div className="field">
          <label htmlFor="guest-purpose">What brings you here?</label>
          <select
            id="guest-purpose"
            name="purpose"
            value={form.purpose}
            onChange={handleChange}
            aria-invalid={errors.purpose ? true : undefined}
            aria-describedby={errors.purpose ? "guest-purpose-error" : undefined}
          >
            <option value="">Choose one</option>
            {PURPOSES.map((purpose) => (
              <option key={purpose} value={purpose}>{purpose}</option>
            ))}
          </select>
          {errors.purpose && <p id="guest-purpose-error" className="field-error">{errors.purpose}</p>}
        </div>

        <fieldset className="field" aria-describedby={errors.section ? "guest-section-error" : undefined}>
          <legend>Favorite section</legend>
          {SECTIONS.map((section) => (
            <label key={section} className="choice">
              <input type="radio" name="section" value={section} checked={form.section === section} onChange={handleChange} />
              {section}
            </label>
          ))}
          {errors.section && <p id="guest-section-error" className="field-error">{errors.section}</p>}
        </fieldset>

        <div className="field">
          <label className="choice">
            <input
              type="checkbox"
              name="confirmed"
              checked={form.confirmed}
              onChange={handleChange}
              aria-describedby={errors.confirmed ? "guest-confirm-error" : undefined}
            />
            My entry is ready to preview
          </label>
          {errors.confirmed && <p id="guest-confirm-error" className="field-error">{errors.confirmed}</p>}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn--primary">Preview my entry</button>
          <button type="button" className="btn" onClick={resetForm}>Clear form</button>
        </div>
      </form>
    </>
  );
}

export default withLogger(Guestbook, "Guestbook");
