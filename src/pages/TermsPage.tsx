import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { CONTACT_EMAIL } from '../data/siteData';

interface TermsPageProps {
  onBackHome: () => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onBackHome }) => {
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

      <h1 className="mt-6 text-3xl sm:text-4xl font-bold text-white">Terms of Service</h1>
      <p className="mt-2 text-sm text-zinc-400">Last updated: December 2026</p>

      <div className="mt-8 space-y-6 text-sm sm:text-base leading-relaxed text-zinc-300">
        <section>
          <h2 className="text-lg font-semibold text-white">1. Scope of Services</h2>
          <p className="mt-2">
            AnshulXDev provides custom website design and web development services. Exact deliverables, page counts, features, and timelines are agreed upon in writing before project work begins.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">2. Pricing &amp; Additional Costs</h2>
          <p className="mt-2">
            Starter (₹2,999), Business (₹4,999), and Premium (starting at ₹9,999) packages cover website design and development within their stated scope. Domain registration, third-party hosting fees, ongoing maintenance, and additional custom features may cost extra and will always be disclosed upfront.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">3. Client Responsibilities</h2>
          <p className="mt-2">
            Clients are responsible for providing accurate business information, text content, logos, or media assets required for their website, and for reviewing preview builds in a timely manner.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">4. Concept Projects</h2>
          <p className="mt-2">
            Portfolio items displayed on AnshulXDev are clearly labeled as concept projects created to demonstrate design and technical capabilities.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white">5. Contact</h2>
          <p className="mt-2">
            Questions regarding these terms can be directed to{' '}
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
