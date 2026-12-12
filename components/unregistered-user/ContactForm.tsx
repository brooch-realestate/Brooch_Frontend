"use client"

import { useState } from "react";

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
  honeypot?: string; // hidden field for spam
};

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
  honeypot: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  function validate(): boolean {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!form.email.trim()) e.email = "Please enter your email.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email.";
    if (!form.phone.trim()) e.phone = "Please enter your phone number.";
    if (!form.message.trim()) e.message = "Please enter a message.";
    // honeypot should be empty
    if (form.honeypot && form.honeypot.trim().length > 0) {
      // treat as spam
      return false;
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
        }),
      });
      if (!res.ok) {
        const payload = await res.json().catch(() => ({}));
        setErrors({ message: payload?.error || "Submission failed" });
        setSubmitting(false);
        return;
      }
      setSuccess("Message sent — we'll get back to you soon.");
      setForm(initialState);
      setErrors({});
      // hide toast after 4s
      setTimeout(() => setSuccess(null), 4000);
    } catch (err) {
      setErrors({ message: "Network error — please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 relative">
      {/* Success toast positioned in the top-right of the contact section */}
      {success && (
        <div
          role="status"
          aria-live="polite"
          className="absolute right-6 top-6 z-50 text-sm text-green-700 bg-green-50 px-4 py-3 rounded-lg shadow-md"
        >
          {success}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-[380px_1fr] gap-8">
        {/* Contact Information Card */}
        <aside className="bg-white p-8 rounded-2xl shadow-sm flex flex-col gap-8">
          <h4 className="text-2xl font-bold text-gray-900">Contact Information</h4>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0">
              <img src="/call.svg" alt="phone icon" width={24} height={24} />
            </div>
            <div>
              <p className="text-base font-semibold text-gray-900 mb-1">+1012 3456 789</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0">
              <img src="/mail-02.svg" alt="mail icon" width={24} height={24} />
            </div>
            <div>
              <p className="text-base font-semibold text-gray-900 mb-1">support@example.com</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0">
              <img src="/mail-02.svg" alt="mail icon" width={24} height={24} />
            </div>
            <div>
              <p className="text-base font-semibold text-gray-900 mb-1">Monday to Friday, 9am - 6pm</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0">
              <img src="/location-04.svg" alt="location icon" width={20} height={20} />
            </div>
            <div>
              <p className="text-base font-semibold text-gray-900 mb-1">132 Dartmouth Street Boston,</p>
              <p className="text-base font-semibold text-gray-900">Massachusetts 02156 United States</p>
            </div>
          </div>
        </aside>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className=" p-8 "
          aria-labelledby="contact-form-heading"
        >
          <input
            id="contact-honeypot"
            type="text"
            name="honeypot"
            value={form.honeypot}
            onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
            className="hidden"
            tabIndex={-1}
            aria-hidden
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-gray-900 mb-2">
                Your Name
              </label>
              <input
                id="contact-name"
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                aria-invalid={errors.name ? true : false}
                required
                className="block w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter your name"
              />
              {errors.name && (
                <p id="contact-name-error" role="alert" className="text-xs text-red-600 mt-1">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-gray-900 mb-2">
                Email Address
              </label>
              <input
                id="contact-email"
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                aria-invalid={errors.email ? true : false}
                required
                type="email"
                className="block w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Enter your email"
              />
              {errors.email && (
                <p id="contact-email-error" role="alert" className="text-xs text-red-600 mt-1">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-phone" className="block text-sm font-medium text-gray-900 mb-2">
                Phone Number
              </label>
              <input
                id="contact-phone"
                aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                aria-invalid={errors.phone ? true : false}
                required
                className="block w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Enter your email"
              />
              {errors.phone && (
                <p id="contact-phone-error" role="alert" className="text-xs text-red-600 mt-1">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="mb-6">
            <label htmlFor="contact-message" className="block text-sm font-medium text-gray-900 mb-2">
              Message
            </label>
            <textarea
              id="contact-message"
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              aria-invalid={errors.message ? true : false}
              required
              rows={8}
              className="block w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell us how we can help"
            />
            {errors.message && (
              <p id="contact-message-error" role="alert" className="text-xs text-red-600 mt-1">
                {errors.message}
              </p>
            )}
          </div>

          <div className="flex items-center justify-start">
            <button
              type="submit"
              disabled={submitting}
              className="px-8 py-3 bg-primary-500 text-white font-medium rounded-lg shadow-sm hover:bg-primary-600 disabled:opacity-60 transition-colors"
              aria-disabled={submitting}
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
