"use client";

import { useState, useRef } from "react";
import { Camera, CheckCircle, Loader2, Upload } from "lucide-react";

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [frontFileName, setFrontFileName] = useState("");
  const [backFileName, setBackFileName] = useState("");
  const frontRef = useRef<HTMLInputElement>(null);
  const backRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/mreopnpr", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } catch {
      // silently fail — user can retry
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <section id="quote" className="px-6 py-16 sm:py-20 bg-white">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-forest mb-3">
            Quote Request Sent!
          </h2>
          <p className="text-forest-light/70">
            Thanks for reaching out! I&apos;ll review your info and get back to
            you soon with a quote.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="quote" className="px-6 py-16 sm:py-20 bg-white">
      <div className="max-w-lg mx-auto">
        <h2 className="text-3xl font-bold text-forest text-center mb-2">
          Get Your Quote
        </h2>
        <p className="text-center text-forest-light/70 mb-8">
          Send your info and yard photos — I&apos;ll get back to you with a
          price.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-forest mb-1.5"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Your name"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
            />
          </div>

          {/* Phone */}
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-forest mb-1.5"
            >
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              placeholder="(555) 123-4567"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
            />
          </div>

          {/* Notes */}
          <div>
            <label
              htmlFor="notes"
              className="block text-sm font-medium text-forest mb-1.5"
            >
              Additional Notes
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              placeholder="Anything we should know about your yard?"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent resize-none"
            />
          </div>

          {/* Photo uploads */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <input
                ref={frontRef}
                type="file"
                name="front-yard"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  setFrontFileName(e.target.files?.[0]?.name || "")
                }
              />
              <button
                type="button"
                onClick={() => frontRef.current?.click()}
                className="w-full flex flex-col items-center gap-2 rounded-xl border-2 border-dashed border-gray-300 hover:border-green-600 py-5 px-3 transition-colors text-center"
              >
                {frontFileName ? (
                  <Upload size={24} className="text-green-600" />
                ) : (
                  <Camera size={24} className="text-gray-400" />
                )}
                <span className="text-sm font-medium text-forest">
                  {frontFileName || "Front Yard Photo"}
                </span>
              </button>
            </div>

            <div>
              <input
                ref={backRef}
                type="file"
                name="back-yard"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  setBackFileName(e.target.files?.[0]?.name || "")
                }
              />
              <button
                type="button"
                onClick={() => backRef.current?.click()}
                className="w-full flex flex-col items-center gap-2 rounded-xl border-2 border-dashed border-gray-300 hover:border-green-600 py-5 px-3 transition-colors text-center"
              >
                {backFileName ? (
                  <Upload size={24} className="text-green-600" />
                ) : (
                  <Camera size={24} className="text-gray-400" />
                )}
                <span className="text-sm font-medium text-forest">
                  {backFileName || "Back Yard Photo"}
                </span>
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-cta hover:bg-cta-hover disabled:opacity-60 text-white font-semibold text-lg py-4 rounded-full transition-colors shadow-lg shadow-orange-900/20 flex items-center justify-center gap-2"
          >
            {submitting ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Sending...
              </>
            ) : (
              "Send Quote Request"
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
