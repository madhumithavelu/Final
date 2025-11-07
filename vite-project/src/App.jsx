import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  // Basic email regex (simple, good enough for demo)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validate = (values) => {
    const errs = {};
    if (!values.name.trim()) errs.name = "Name is required.";
    if (!values.email.trim()) errs.email = "Email is required.";
    else if (!emailRegex.test(values.email)) errs.email = "Enter a valid email.";
    if (!values.password) errs.password = "Password is required.";
    else if (values.password.length < 6)
      errs.password = "Password must be at least 6 characters.";
    return errs;
  };

  // Real-time validation as user types (optional)
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    setForm(updated);

    // update errors for that field only
    const singleFieldErrors = validate(updated);
    setErrors((prev) => ({ ...prev, [name]: singleFieldErrors[name] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      // success
      setSubmitted(true);
      // do whatever with form data (send to API etc.)
      console.log("Submitted data:", form);
      // optional: reset form after success
      setForm({ name: "", email: "", password: "" });
      // hide errors
      setErrors({});
      // hide success after few seconds (optional)
      setTimeout(() => setSubmitted(false), 3500);
    } else {
      setSubmitted(false);
    }
  };

  return (
    <div className="container">
      <h1>Simple Form Validation using React</h1>

      <form onSubmit={handleSubmit} noValidate>
        <div className={`form-group ${errors.name ? "invalid" : ""}`}>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
          {errors.name && <small className="error">{errors.name}</small>}
        </div>

        <div className={`form-group ${errors.email ? "invalid" : ""}`}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="example@gmail.com"
            type="email"
          />
          {errors.email && <small className="error">{errors.email}</small>}
        </div>

        <div className={`form-group ${errors.password ? "invalid" : ""}`}>
          <label htmlFor="password">Password</label>
          <div className="pwd-row">
            <input
              id="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="At least 6 characters"
              type={showPwd ? "text" : "password"}
            />
            <button
              type="button"
              className="toggle-btn"
              onClick={() => setShowPwd((s) => !s)}
              aria-label="Toggle password visibility"
            >
              {showPwd ? "Hide" : "Show"}
            </button>
          </div>
          {errors.password && <small className="error">{errors.password}</small>}
        </div>

        <button type="submit" className="submit-btn">Submit</button>

        {submitted && <div className="success">✅ Form submitted successfully!</div>}
      </form>
    </div>
  );
}