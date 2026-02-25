"use client";

import { useState } from "react";
import Image from "next/image";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: "",
      });

      // Reset submitted message after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 3000);
    } catch {
      setError("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="space-y-16 pb-16 pt-6">
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <Image
            src="/oracle-tech-logo.png"
            alt="Oracle Tech Logo"
            width={60}
            height={60}
            className="h-15 w-15 object-contain"
          />
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
              Contact Us
            </h1>
            <p className="mt-2 text-sm text-zinc-400">
              Let&apos;s discuss your technology needs
            </p>
          </div>
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-[2fr,1fr]">
        <section className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
              Send us a message
            </h2>
            <p className="mt-2 text-sm text-zinc-300">
              Fill out the form below and we&apos;ll get back to you as soon as
              possible. For urgent inquiries, please call us directly.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8"
          >
            {submitted && (
              <div className="rounded-2xl border border-green-500/60 bg-green-500/20 p-4 text-sm text-green-200">
                Thank you! Your message has been sent. We&apos;ll get back to you
                soon.
              </div>
            )}
            {error && (
              <div className="rounded-2xl border border-red-500/60 bg-red-500/20 p-4 text-sm text-red-200">
                {error}
              </div>
            )}

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400"
                >
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-50 placeholder-zinc-500 focus:border-red-500/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400"
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-50 placeholder-zinc-500 focus:border-red-500/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400"
                >
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-50 placeholder-zinc-500 focus:border-red-500/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                  placeholder="+977 9844901712"
                />
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400"
                >
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-50 placeholder-zinc-500 focus:border-red-500/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                  placeholder="Your company"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="service"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400"
              >
                Service Interest
              </label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-50 focus:border-red-500/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
              >
                <option value="">Select a service</option>
                <option value="wholesale">
                  Wholesale Electronics & Telecommunications
                </option>
                <option value="software">Software Publishing</option>
                <option value="programming">Computer Programming</option>
                <option value="security">Security Systems</option>
                <option value="multiple">Multiple Services</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400"
              >
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                value={formData.message}
                onChange={handleChange}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-50 placeholder-zinc-500 focus:border-red-500/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                placeholder="Tell us about your project or inquiry..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-full bg-red-500 px-6 py-3 text-sm font-medium tracking-wide text-white shadow-[0_0_20px_rgba(248,113,113,0.55)] transition hover:bg-red-400 sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </section>

        <section className="space-y-6">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6">
            <h2 className="text-lg font-semibold tracking-tight text-zinc-50">
              Contact Information
            </h2>
            <div className="mt-6 space-y-4 text-sm text-zinc-300">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                  Email
                </span>
                <a
                  href="mailto:oracletech222@gmail.com"
                  className="mt-1 block text-red-300 hover:text-red-200"
                >
                  oracletech222@gmail.com
                </a>
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                  Phone
                </span>
                <a
                  href="tel:+9779844901712"
                  className="mt-1 block text-red-300 hover:text-red-200"
                >
                  +977 9844901712
                </a>
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                  Address
                </span>
                <p className="mt-1">Pokhara 6, Jarebar, Nepal</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-400">
              Business Hours
            </h3>
            <div className="mt-4 space-y-2 text-sm text-zinc-300">
              <div className="flex justify-between">
                <span>Monday - Friday</span>
                <span>9:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span>10:00 AM - 4:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span>Closed</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-red-500/40 bg-red-500/10 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-red-300">
              Quick Response
            </h3>
            <p className="mt-2 text-sm text-zinc-300">
              For urgent inquiries or technical support, please call us directly.
              We typically respond to emails within 24 hours.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
