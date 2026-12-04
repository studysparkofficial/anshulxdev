import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { CONTACT_EMAIL } from '../data/siteData';
import type { EnquiryFormData, PricingPackageId, UTMParams, WebsiteCategory } from '../types';
import {
  buildMailtoFallbackUrl,
  submitEnquiry,
  validateEnquiryForm,
  type ValidationErrors,
} from '../utils/enquiryService';

interface ContactSectionProps {
  selectedPackage: PricingPackageId;
  selectedCategory: WebsiteCategory;
  utmParams: UTMParams;
  onSuccessSubmit: (pkg: PricingPackageId, name: string) => void;
}

const WEBSITE_CATEGORIES: WebsiteCategory[] = [
  'Business Website',
  'E-commerce Store',
  'Personal Portfolio',
  'Restaurant & Hotel Website',
  'Educational & Coaching Website',
  'Custom Web Application',
  'Website Redesign',
  'Responsive UI/UX Development',
];

const PACKAGE_OPTIONS: { id: PricingPackageId; label: string }[] = [
  { id: 'starter', label: 'Starter — ₹2,999 (Single-page)' },
  { id: 'business', label: 'Business — ₹4,999 (Up to 5 pages)' },
  { id: 'premium', label: 'Premium — Starting at ₹9,999 (Custom)' },
  { id: 'custom', label: 'Not Sure Yet — Need Recommendation' },
];

const BUDGET_OPTIONS = [
  '₹2,999 – ₹4,999',
  '₹5,000 – ₹9,999',
  '₹10,000 – ₹25,000',
  '₹25,000+',
  'Flexible / Let’s Discuss',
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedPackage,
  selectedCategory,
  utmParams,
  onSuccessSubmit,
}) => {
  const formOpenedAtRef = useRef<number>(Date.now());

  const [formData, setFormData] = useState<EnquiryFormData>({
    fullName: '',
    email: '',
    phone: '',
    businessName: '',
    websiteCategory: selectedCategory,
    pricingPackage: selectedPackage,
    estimatedBudget: '₹2,999 – ₹4,999',
    expectedDeliveryDate: '',
    requirements: '',
    honeypot: '',
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState<string>('');

  // Sync external selections from Pricing / Services / Portfolio buttons
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      pricingPackage: selectedPackage,
      estimatedBudget:
        selectedPackage === 'starter'
          ? '₹2,999 – ₹4,999'
          : selectedPackage === 'business'
            ? '₹5,000 – ₹9,999'
            : selectedPackage === 'premium'
              ? '₹10,000 – ₹25,000'
              : prev.estimatedBudget,
    }));
  }, [selectedPackage]);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      websiteCategory: selectedCategory,
    }));
  }, [selectedCategory]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');

    const validationErrors = validateEnquiryForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('loading');
    try {
      await submitEnquiry(formData, utmParams, formOpenedAtRef.current);
      setStatus('success');
      onSuccessSubmit(formData.pricingPackage, formData.fullName.trim());
    } catch (err) {
      setStatus('error');
      setServerError(
        err instanceof Error
          ? err.message
          : `Unable to send your enquiry. Please email ${CONTACT_EMAIL} directly.`
      );
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24 border-t border-white/6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Contact & Reassurance */}
          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">
              Start Your Project
            </span>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Request Your Website Quote
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              Tell us a bit about your business and what you need. Every enquiry goes directly to the developer—no sales scripts or obligation.
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-[#0b0d14] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Direct Email Contact
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-2 inline-flex items-center gap-2.5 text-base font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                  {CONTACT_EMAIL}
                </a>
                <p className="mt-2 text-xs text-zinc-400">
                  Prefer emailing directly? Click above or send your project brief anytime.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0b0d14] p-5 flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-white">No Account or Registration Needed</p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Your details are used solely to respond to your website enquiry and prepare your project estimate.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Project Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/10 bg-[#0b0d14] p-5 sm:p-8 shadow-2xl"
            >
              {/* Honeypot field for spam bots (visually hidden) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="honeypot">Leave this field empty</label>
                <input
                  id="honeypot"
                  name="honeypot"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.honeypot}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-xs font-semibold text-zinc-200 mb-1.5">
                    Full Name <span className="text-blue-400">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="e.g. Rahul Sharma"
                    value={formData.fullName}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full min-h-[44px] rounded-xl border border-white/12 bg-[#06080d] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-400">{errors.fullName}</p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-zinc-200 mb-1.5">
                    Email Address <span className="text-blue-400">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    className="w-full min-h-[44px] rounded-xl border border-white/12 bg-[#06080d] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>

                {/* Phone Number (Optional) */}
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-zinc-200 mb-1.5">
                    Phone Number <span className="text-zinc-500 font-normal">(Optional)</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 98XXXXXXXX"
                    value={formData.phone}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full min-h-[44px] rounded-xl border border-white/12 bg-[#06080d] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-400">{errors.phone}</p>
                  )}
                </div>

                {/* Business Name */}
                <div>
                  <label htmlFor="businessName" className="block text-xs font-semibold text-zinc-200 mb-1.5">
                    Business Name <span className="text-blue-400">*</span>
                  </label>
                  <input
                    id="businessName"
                    name="businessName"
                    type="text"
                    required
                    autoComplete="organization"
                    placeholder="e.g. Sharma Dental Clinic"
                    value={formData.businessName}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.businessName)}
                    className="w-full min-h-[44px] rounded-xl border border-white/12 bg-[#06080d] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
                  />
                  {errors.businessName && (
                    <p className="mt-1 text-xs text-red-400">{errors.businessName}</p>
                  )}
                </div>

                {/* Website Category */}
                <div>
                  <label htmlFor="websiteCategory" className="block text-xs font-semibold text-zinc-200 mb-1.5">
                    Website Category <span className="text-blue-400">*</span>
                  </label>
                  <select
                    id="websiteCategory"
                    name="websiteCategory"
                    value={formData.websiteCategory}
                    onChange={handleChange}
                    className="w-full min-h-[44px] rounded-xl border border-white/12 bg-[#06080d] px-3.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                  >
                    {WEBSITE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Pricing Package */}
                <div>
                  <label htmlFor="pricingPackage" className="block text-xs font-semibold text-zinc-200 mb-1.5">
                    Preferred Pricing Package <span className="text-blue-400">*</span>
                  </label>
                  <select
                    id="pricingPackage"
                    name="pricingPackage"
                    value={formData.pricingPackage}
                    onChange={handleChange}
                    className="w-full min-h-[44px] rounded-xl border border-white/12 bg-[#06080d] px-3.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                  >
                    {PACKAGE_OPTIONS.map((pkg) => (
                      <option key={pkg.id} value={pkg.id}>
                        {pkg.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Estimated Budget */}
                <div>
                  <label htmlFor="estimatedBudget" className="block text-xs font-semibold text-zinc-200 mb-1.5">
                    Estimated Budget <span className="text-blue-400">*</span>
                  </label>
                  <select
                    id="estimatedBudget"
                    name="estimatedBudget"
                    value={formData.estimatedBudget}
                    onChange={handleChange}
                    className="w-full min-h-[44px] rounded-xl border border-white/12 bg-[#06080d] px-3.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                  >
                    {BUDGET_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Expected Delivery Date */}
                <div>
                  <label htmlFor="expectedDeliveryDate" className="block text-xs font-semibold text-zinc-200 mb-1.5">
                    Expected Delivery Date <span className="text-zinc-500 font-normal">(Optional)</span>
                  </label>
                  <input
                    id="expectedDeliveryDate"
                    name="expectedDeliveryDate"
                    type="date"
                    value={formData.expectedDeliveryDate}
                    onChange={handleChange}
                    className="w-full min-h-[44px] rounded-xl border border-white/12 bg-[#06080d] px-3.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Detailed Project Requirements */}
              <div className="mt-5">
                <label htmlFor="requirements" className="block text-xs font-semibold text-zinc-200 mb-1.5">
                  Detailed Project Requirements <span className="text-blue-400">*</span>
                </label>
                <textarea
                  id="requirements"
                  name="requirements"
                  rows={4}
                  required
                  placeholder="Describe your business, pages or features you need, and any reference websites you like..."
                  value={formData.requirements}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.requirements)}
                  className="w-full rounded-xl border border-white/12 bg-[#06080d] p-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
                />
                {errors.requirements && (
                  <p className="mt-1 text-xs text-red-400">{errors.requirements}</p>
                )}
              </div>

              {/* Error State with Direct Mailto Fallback */}
              {status === 'error' && serverError && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-red-500/35 bg-red-500/10 p-4 text-sm text-red-200"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-2.5">
                      <p>{serverError}</p>
                      <a
                        href={buildMailtoFallbackUrl(formData)}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-red-400/30 bg-red-500/20 px-3.5 text-xs font-semibold text-white hover:bg-red-500/30 transition-colors"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        Send via Email App to {CONTACT_EMAIL}
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* Success State (only shown if staying on page, though parent navigates to /thank-you) */}
              {status === 'success' && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-200 flex items-center gap-2.5"
                >
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>Your enquiry has been sent to {CONTACT_EMAIL}. We will reply shortly!</span>
                </div>
              )}

              {/* Submit Button */}
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 text-sm font-semibold text-white shadow-[0_0_28px_rgba(37,99,235,0.4)] transition-all hover:from-blue-500 hover:to-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending Enquiry...
                    </>
                  ) : (
                    <>
                      Request My Website
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-xs text-zinc-400 hover:text-zinc-200 text-center sm:text-right transition-colors"
                >
                  Or email <span className="underline">{CONTACT_EMAIL}</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
