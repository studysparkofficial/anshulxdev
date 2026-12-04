import type { VercelRequest, VercelResponse } from '@vercel/node';

interface EnquiryPayload {
  fullName: string;
  email: string;
  phone?: string;
  businessName: string;
  websiteCategory: string;
  pricingPackage: string;
  estimatedBudget: string;
  expectedDeliveryDate?: string;
  requirements: string;
  honeypot?: string;
  formOpenedAt?: number;
  utm?: Record<string, string>;
}

// Simple in-memory rate limiter per IP (resets on cold start; suitable for low-cost serverless)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp = Array.isArray(forwarded)
    ? forwarded[0]
    : typeof forwarded === 'string'
      ? forwarded.split(',')[0].trim()
      : req.socket?.remoteAddress || 'unknown';

  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Too many enquiries submitted recently. Please wait a few minutes or email anshulxdev@gmail.com directly.',
    });
  }

  const body = (req.body || {}) as Partial<EnquiryPayload>;

  // Honeypot check
  if (body.honeypot && body.honeypot.trim().length > 0) {
    return res.status(400).json({ error: 'Invalid submission detected.' });
  }

  // Minimum time check (anti-bot)
  if (typeof body.formOpenedAt === 'number' && Date.now() - body.formOpenedAt < 1500) {
    return res.status(400).json({ error: 'Please take a moment to complete the form before submitting.' });
  }

  const fullName = (body.fullName || '').trim();
  const email = (body.email || '').trim();
  const phone = (body.phone || '').trim();
  const businessName = (body.businessName || '').trim();
  const websiteCategory = (body.websiteCategory || '').trim();
  const pricingPackage = (body.pricingPackage || '').trim();
  const estimatedBudget = (body.estimatedBudget || '').trim();
  const expectedDeliveryDate = (body.expectedDeliveryDate || '').trim();
  const requirements = (body.requirements || '').trim();

  if (!fullName || fullName.length < 2) {
    return res.status(400).json({ error: 'Please enter your full name.' });
  }
  if (!email || !isValidEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (!businessName) {
    return res.status(400).json({ error: 'Please enter your business or project name.' });
  }
  if (!websiteCategory || !pricingPackage || !estimatedBudget) {
    return res.status(400).json({ error: 'Please select a website category, package, and estimated budget.' });
  }
  if (!requirements || requirements.length < 10) {
    return res.status(400).json({ error: 'Please provide at least 10 characters describing your project requirements.' });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    return res.status(503).json({
      error:
        'Email delivery service is not configured on the server yet. Please contact anshulxdev@gmail.com directly.',
    });
  }

  const toEmail = process.env.ENQUIRY_TO_EMAIL || 'anshulxdev@gmail.com';
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL || 'AnshulXDev <onboarding@resend.dev>';

  const utmEntries = body.utm
    ? Object.entries(body.utm)
        .filter(([, v]) => typeof v === 'string' && v.trim().length > 0)
        .map(([k, v]) => `<li><strong>${escapeHtml(k)}:</strong> ${escapeHtml(v)}</li>`)
        .join('')
    : '';

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 640px; margin: 0 auto; color: #111827;">
      <h2 style="color: #1d4ed8; margin-bottom: 16px;">New Website Enquiry — AnshulXDev</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Full Name</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(fullName)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Email</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(email)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Phone</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(phone || 'Not provided')}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Business Name</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(businessName)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Website Category</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(websiteCategory)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Preferred Package</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(pricingPackage)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Estimated Budget</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(estimatedBudget)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #e5e7eb; font-weight: 600;">Expected Delivery</td><td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${escapeHtml(expectedDeliveryDate || 'Flexible')}</td></tr>
      </table>
      <div style="background: #f9fafb; padding: 16px; border-radius: 8px; border: 1px solid #e5e7eb;">
        <h3 style="margin-top: 0; font-size: 15px;">Project Requirements</h3>
        <p style="white-space: pre-wrap; margin-bottom: 0;">${escapeHtml(requirements)}</p>
      </div>
      ${
        utmEntries
          ? `<div style="margin-top: 20px; font-size: 13px; color: #4b5563;"><strong>Campaign Attribution:</strong><ul>${utmEntries}</ul></div>`
          : ''
      }
    </div>
  `;

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `New Enquiry: ${businessName} (${pricingPackage})`,
        html,
      }),
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text();
      console.error('Resend API error:', resendResponse.status, errorText);
      return res.status(502).json({
        error: 'Unable to send your enquiry right now. Please email anshulxdev@gmail.com directly.',
      });
    }

    return res.status(200).json({ ok: true, message: 'Enquiry sent successfully.' });
  } catch (err) {
    console.error('Enquiry handler error:', err);
    return res.status(500).json({
      error: 'A network error occurred while sending your enquiry. Please email anshulxdev@gmail.com directly.',
    });
  }
}
