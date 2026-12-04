import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Globe, Laptop, Mail, Smartphone, Sparkles, Zap } from 'lucide-react';
import { CONTACT_EMAIL } from '../data/siteData';

interface HeroProps {
  onGetWebsite: () => void;
  onExploreWork: () => void;
}

const PREVIEW_SLIDES = [
  {
    label: 'Business Landing',
    domain: 'yourbusiness.in',
    accent: 'from-blue-500 to-indigo-500',
    headline: 'Grow Your Brand Online',
    sub: 'Fast, mobile-ready & built to convert.',
    metricLabel: 'Performance',
    metricVal: '99/100',
  },
  {
    label: 'E-Commerce Store',
    domain: 'shop.yourbrand.in',
    accent: 'from-violet-500 to-fuchsia-500',
    headline: 'Seamless Online Storefront',
    sub: 'Effortless browsing & mobile checkout.',
    metricLabel: 'Mobile Ready',
    metricVal: '100%',
  },
  {
    label: 'Custom Web App',
    domain: 'app.yourcompany.com',
    accent: 'from-cyan-500 to-blue-600',
    headline: 'Modern SaaS Interface',
    sub: 'Clean dashboards & real-time workflows.',
    metricLabel: 'Architecture',
    metricVal: 'React + TS',
  },
];

export const Hero: React.FC<HeroProps> = ({ onGetWebsite, onExploreWork }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % PREVIEW_SLIDES.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, []);

  const current = PREVIEW_SLIDES[activeSlide];

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 bg-hero-glow"
    >
      {/* Subtle architectural grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Offer & Primary Conversion */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-6 text-left"
          >
            {/* Pricing Highlight Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-blue-300 shadow-[0_0_25px_rgba(59,130,246,0.18)]">
              <Sparkles className="h-3.5 w-3.5 text-blue-400 shrink-0" aria-hidden="true" />
              <span>Professional Websites Starting at ₹2,999</span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              Your Business Deserves a{' '}
              <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-violet-400 bg-clip-text text-transparent">
                Better Website.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              We build beautiful, lightning-fast and mobile-friendly websites that help businesses grow online.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onGetWebsite}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-[0_0_32px_rgba(37,99,235,0.4)] transition-all hover:from-blue-500 hover:to-indigo-500 hover:shadow-[0_0_40px_rgba(59,130,246,0.55)] active:scale-[0.98] cursor-pointer"
              >
                Get Your Website
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-6 py-3 text-base font-semibold text-zinc-100 transition-colors hover:bg-white/[0.09] hover:border-white/20 cursor-pointer"
              >
                Explore Our Work
              </button>
            </div>

            {/* Trust Micro-Bar & Direct Contact */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-blue-400" aria-hidden="true" />
                Mobile-First Design
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-violet-400" aria-hidden="true" />
                Fast Delivery
              </span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-blue-400 transition-colors"
              >
                <Mail className="h-4 w-4 text-blue-400" aria-hidden="true" />
                {CONTACT_EMAIL}
              </a>
            </div>
          </motion.div>

          {/* Right Column: Animated Laptop + Smartphone UI Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-6 relative"
          >
            {/* Ambient Glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full bg-gradient-to-tr from-blue-600/20 via-indigo-500/10 to-purple-600/20 blur-3xl"
            />

            {/* Slide Switcher Pills */}
            <div className="relative mb-3 flex items-center justify-center lg:justify-start gap-2">
              {PREVIEW_SLIDES.map((slide, idx) => (
                <button
                  key={slide.label}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`min-h-[36px] rounded-full px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
                    activeSlide === idx
                      ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                      : 'bg-white/[0.03] text-zinc-400 border border-white/8 hover:text-zinc-200'
                  }`}
                >
                  {slide.label}
                </button>
              ))}
            </div>

            {/* Laptop Frame */}
            <div className="relative rounded-2xl border border-white/12 bg-[#0b0d14] p-2.5 sm:p-3.5 shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
              {/* Browser Top Bar */}
              <div className="flex items-center justify-between rounded-t-xl border-b border-white/8 bg-[#10131d] px-3.5 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                </div>
                <div className="flex items-center gap-1.5 rounded-md bg-black/40 px-3 py-1 text-[11px] text-zinc-400 border border-white/6">
                  <Globe className="h-3 w-3 text-blue-400" aria-hidden="true" />
                  <span>{current.domain}</span>
                </div>
                <Laptop className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
              </div>

              {/* Laptop Viewport Content */}
              <div className="relative overflow-hidden rounded-b-xl bg-[#07090e] p-5 sm:p-6 min-h-[250px] sm:min-h-[280px]">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex rounded-full bg-gradient-to-r ${current.accent} px-2.5 py-0.5 text-[11px] font-semibold text-white`}
                    >
                      {current.label}
                    </span>
                    <span className="text-[11px] text-zinc-400 font-mono">
                      {current.metricLabel}: <strong className="text-zinc-200">{current.metricVal}</strong>
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-white">{current.headline}</h2>
                    <p className="mt-1 text-xs sm:text-sm text-zinc-400">{current.sub}</p>
                  </div>

                  {/* Simulated Modern UI Cards */}
                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    <div className="rounded-lg border border-white/8 bg-white/[0.03] p-3">
                      <div className="h-2 w-10 rounded bg-blue-400/50 mb-2" />
                      <div className="h-2 w-full rounded bg-white/10 mb-1.5" />
                      <div className="h-2 w-2/3 rounded bg-white/10" />
                    </div>
                    <div className="rounded-lg border border-white/8 bg-white/[0.03] p-3">
                      <div className="h-2 w-10 rounded bg-violet-400/50 mb-2" />
                      <div className="h-2 w-full rounded bg-white/10 mb-1.5" />
                      <div className="h-2 w-3/4 rounded bg-white/10" />
                    </div>
                    <div className="rounded-lg border border-white/8 bg-white/[0.03] p-3">
                      <div className="h-2 w-10 rounded bg-cyan-400/50 mb-2" />
                      <div className="h-2 w-full rounded bg-white/10 mb-1.5" />
                      <div className="h-2 w-1/2 rounded bg-white/10" />
                    </div>
                  </div>

                  {/* Action Bar */}
                  <div className="flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.02] px-3.5 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs text-zinc-300">Responsive Desktop &amp; Mobile</span>
                    </div>
                    <span className="rounded-md bg-blue-600/80 px-2.5 py-1 text-[11px] font-semibold text-white">
                      Get Started
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Overlapping Smartphone Frame */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute -bottom-6 -right-3 w-[168px] rounded-[24px] border border-white/15 bg-[#0c0f17] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
            >
              <div className="mx-auto mb-1.5 h-1 w-10 rounded-full bg-zinc-700" />
              <div className="rounded-[16px] bg-[#06080c] p-3 border border-white/6">
                <div className="flex items-center justify-between mb-2">
                  <Smartphone className="h-3 w-3 text-blue-400" aria-hidden="true" />
                  <span className="text-[9px] font-semibold text-zinc-400">Mobile View</span>
                </div>
                <div className={`h-1.5 w-12 rounded-full bg-gradient-to-r ${current.accent} mb-2`} />
                <p className="text-[11px] font-bold text-white leading-snug">{current.headline}</p>
                <div className="mt-2.5 space-y-1.5">
                  <div className="h-6 rounded-md bg-white/[0.04] border border-white/6" />
                  <div className="h-6 rounded-md bg-white/[0.04] border border-white/6" />
                  <div className="h-6 rounded-md bg-blue-600/80 flex items-center justify-center text-[9px] font-semibold text-white">
                    Book Now
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
