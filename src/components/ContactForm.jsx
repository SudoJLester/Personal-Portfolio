import React, { useState, useRef } from "react";

function ContactForm() {
  const nameInputRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    topic: "WEBPROG",
    inquiryType: "Project Collaboration",
    subscribe: false,
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="contact-container">
      <h2>Contact & Collaboration</h2>
      <button
        type="button"
        className="filter-btn"
        onClick={() => nameInputRef.current && nameInputRef.current.focus()}
      >
        Focus Name Input
      </button>

      <form onSubmit={handleSubmit} className="contact-form">
        <label>
          Your Name:
          <input
            ref={nameInputRef}
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
        </label>

        <label>
          Course / Topic:
          <select name="topic" value={formData.topic} onChange={handleChange}>
            <option value="MOBPROG">MOBPROG (React & Mobile)</option>
            <option value="WEBPROG">WEBPROG (Full-Stack Web)</option>
            <option value="CLDCOMP">CLDCOMP (Azure Cloud)</option>
          </select>
        </label>

        <div className="radio-group">
          <span>Inquiry Type:</span>
          <label>
            <input
              type="radio"
              name="inquiryType"
              value="Project Collaboration"
              checked={formData.inquiryType === "Project Collaboration"}
              onChange={handleChange}
            />
            Project Collaboration
          </label>
          <label>
            <input
              type="radio"
              name="inquiryType"
              value="General Question"
              checked={formData.inquiryType === "General Question"}
              onChange={handleChange}
            />
            General Question
          </label>
        </div>

        <label>
          Message:
          <textarea
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message here..."
            required
          />
        </label>

        <label className="checkbox-label">
          <input
            type="checkbox"
            name="subscribe"
            checked={formData.subscribe}
            onChange={handleChange}
          />
          Send me updates on new GitHub repositories
        </label>

        <button type="submit" className="details-btn">Send Message</button>
      </form>

      {submitted && (
        <p className="status-done">
          Thanks {formData.name || "there"}! Your {formData.topic} message has been recorded.
        </p>
      )}
    </div>
  );
}

export default ContactForm;