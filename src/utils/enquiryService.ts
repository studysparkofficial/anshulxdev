import type { EnquiryFormData, UTMParams } from '../types';
import { CONTACT_EMAIL } from '../data/siteData';

const LAST_SUBMISSION_KEY = 'anshulxdev_last_enquiry_ts';
const CLIENT_COOLDOWN_MS = 60_000; // 1 minute cooldown between successful submissions

export interface ValidationErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  businessName?: string;
  websiteCategory?: string;
  pricingPackage?: string;
  estimatedBudget?: string;
  requirements?: string;
}

export function validateEnquiryForm(data: EnquiryFormData): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const emailTrimmed = data.email.trim();
  if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = 'Please enter a valid email address.';
  }

  const phoneTrimmed = data.phone.trim();
  if (phoneTrimmed && !/^[+\d\s()-]{7,20}$/.test(phoneTrimmed)) {
    errors.phone = 'Please enter a valid phone number or leave it blank.';
  }

  if (!data.businessName.trim() || data.businessName.trim().length < 2) {
    errors.businessName = 'Please enter your business or project name.';
  }

  if (!data.websiteCategory) {
    errors.websiteCategory = 'Please select a website category.';
  }

  if (!data.pricingPackage) {
    errors.pricingPackage = 'Please select a preferred pricing package.';
  }

  if (!data.estimatedBudget) {
    errors.estimatedBudget = 'Please select an estimated budget range.';
  }

  if (!data.requirements.trim() || data.requirements.trim().length < 15) {
    errors.requirements = 'Please describe your project requirements (at least 15 characters).';
  }

  return errors;
}

export function buildMailtoFallbackUrl(data: EnquiryFormData): string {
  const subject = encodeURIComponent(
    `Website Enquiry: ${data.businessName || 'New Project'} (${data.pricingPackage})`
  );
  const body = encodeURIComponent(
    [
      `Full Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || 'Not provided'}`,
      `Business Name: ${data.businessName}`,
      `Website Category: ${data.websiteCategory}`,
      `Preferred Package: ${data.pricingPackage}`,
      `Estimated Budget: ${data.estimatedBudget}`,
      `Expected Delivery Date: ${data.expectedDeliveryDate || 'Flexible'}`,
      '',
      'Project Requirements:',
      data.requirements,
    ].join('\n')
  );
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

export async function submitEnquiry(
  data: EnquiryFormData,
  utm: UTMParams,
  formOpenedAt: number
): Promise<void> {
  // Honeypot check
  if (data.honeypot.trim().length > 0) {
    throw new Error('Spam check failed. Please refresh and try again.');
  }

  // Minimum interaction time check
  if (Date.now() - formOpenedAt < 1500) {
    throw new Error('Please take a moment to review your details before submitting.');
  }

  // Client-side rate limiting
  try {
    const lastTs = Number(sessionStorage.getItem(LAST_SUBMISSION_KEY) || '0');
    if (lastTs && Date.now() - lastTs < CLIENT_COOLDOWN_MS) {
      const waitSec = Math.ceil((CLIENT_COOLDOWN_MS - (Date.now() - lastTs)) / 1000);
      throw new Error(
        `You recently submitted an enquiry. Please wait ${waitSec}s before sending another, or email ${CONTACT_EMAIL} directly.`
      );
    }
  } catch (err) {
    if (err instanceof Error && err.message.includes('recently submitted')) {
      throw err;
    }
  }

  const customEndpoint = (import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined)?.trim();
  const web3formsKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim();

  const endpoint = customEndpoint || '/api/enquiry';

  const payload: Record<string, unknown> = {
    fullName: data.fullName.trim(),
    email: data.email.trim(),
    phone: data.phone.trim(),
    businessName: data.businessName.trim(),
    websiteCategory: data.websiteCategory,
    pricingPackage: data.pricingPackage,
    estimatedBudget: data.estimatedBudget,
    expectedDeliveryDate: data.expectedDeliveryDate,
    requirements: data.requirements.trim(),
    honeypot: data.honeypot,
    formOpenedAt,
    utm,
    _subject: `New Website Enquiry: ${data.businessName.trim()} (${data.pricingPackage})`,
  };

  if (web3formsKey) {
    payload.access_key = web3formsKey;
    payload.subject = `New Website Enquiry: ${data.businessName.trim()} (${data.pricingPackage})`;
    payload.from_name = data.fullName.trim();
    payload.replyto = data.email.trim();
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let serverMessage = '';
    try {
      const json = (await response.json()) as { error?: string; message?: string };
      serverMessage = json.error || json.message || '';
    } catch {
      serverMessage = '';
    }
    throw new Error(
      serverMessage ||
        `Unable to deliver your enquiry (status ${response.status}). Please email ${CONTACT_EMAIL} directly using the fallback button below.`
    );
  }

  try {
    sessionStorage.setItem(LAST_SUBMISSION_KEY, String(Date.now()));
  } catch {
    // Ignore storage errors
  }
}
