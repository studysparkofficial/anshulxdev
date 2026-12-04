import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { CONTACT_EMAIL } from '../data/siteData';

interface PrivacyPolicyPageProps {
  onBackHome: () => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onBackHome }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-3xl px-4 sm:px-6 pt-32 pb-20"
    >
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Home
      </button>

      <h1 className="mt-6 text-3xl sm:text-4xl font-bold text-white">Privacy Policy</h1>
      <p className="mt-2 text-sm text-zinc-400">Last updated: December 2026</p>

      <div className="mt-8 space-y-6 text-sm sm:text-base leading-relaxed text-zinc-300">
        <section>
          <h2 className="text-lg font-semibold text-white">1. Information We Collect</h2>
          <p className="mt-2">
            When you submit a project enquiry on AnshulXDev, we collect the information you voluntarily provide: your full name, email address, optional phone number, business name, website category, preferred package, estimated budget, expected delivery date, and project requirements.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">2. How We Use Your Information</h2>
          <p className="mt-2">
            Your enquiry details are used strictly to communicate with you regarding your website project, prepare an estimate, and deliver agreed services. We do not sell, rent, or trade your personal information with third parties.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">3. Analytics &amp; Advertising Consent</h2>
          <p className="mt-2">
            Optional analytics and conversion tracking (such as Google Ads conversion measurement and UTM campaign attribution) are only activated if you grant consent via the analytics banner. You may decline analytics cookies at any time without affecting your ability to submit an enquiry.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">4. Data Security &amp; Retention</h2>
          <p className="mt-2">
            Enquiry submissions are transmitted over encrypted HTTPS connections directly to our email inbox ({CONTACT_EMAIL}). We retain project communication only as long as necessary to respond to your enquiry or fulfill an active project.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">5. Contact Us</h2>
          <p className="mt-2">
            If you wish to update or delete your submitted enquiry details, please email{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-400 underline">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>
      </div>
    </motion.article>
  );
};
