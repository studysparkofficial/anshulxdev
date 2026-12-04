import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  Laptop,
  Send,
  ShoppingBag,
  Smartphone,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import type { PortfolioProject, WebsiteCategory } from '../types';

interface PortfolioPreviewModalProps {
  project: PortfolioProject;
  onClose: () => void;
  onRequestSimilar: (category: WebsiteCategory) => void;
}

export const PortfolioPreviewModal: React.FC<PortfolioPreviewModalProps> = ({
  project,
  onClose,
  onRequestSimilar,
}) => {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.22 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0b0d14] shadow-2xl"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
              Concept Project
            </span>
            <h3 id="demo-modal-title" className="text-base sm:text-lg font-bold text-white">
              {project.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {/* Desktop / Mobile Viewport Toggle */}
            <div className="inline-flex rounded-xl border border-white/10 bg-black/40 p-1">
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors cursor-pointer ${
                  viewport === 'desktop' ? 'bg-blue-600 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
                Desktop
              </button>
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors cursor-pointer ${
                  viewport === 'mobile' ? 'bg-blue-600 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                Mobile
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close interactive preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive Demo Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#06070b]">
          <div
            className={`mx-auto transition-all duration-300 rounded-2xl border border-white/10 bg-[#0b0e17] overflow-hidden shadow-xl ${
              viewport === 'mobile' ? 'max-w-[360px]' : 'w-full'
            }`}
          >
            {/* Simulated Browser Chrome */}
            <div className="flex items-center justify-between border-b border-white/8 bg-[#111522] px-4 py-2 text-[11px] text-zinc-400">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-zinc-600" />
                <span className="h-2 w-2 rounded-full bg-zinc-600" />
                <span className="h-2 w-2 rounded-full bg-zinc-600" />
              </div>
              <span className="font-mono text-zinc-400">interactive-concept-preview</span>
              <span className="text-blue-400">{viewport === 'mobile' ? '360px' : '1280px'}</span>
            </div>

            <div className="p-4 sm:p-6">
              <InteractiveDemoContent projectId={project.id} isMobile={viewport === 'mobile'} />
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0b0d14] px-4 py-3.5 sm:px-6">
          <p className="text-xs text-zinc-400">
            Interactive concept demonstration — customize layout, branding, and features for your business.
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestSimilar(project.enquiryCategory);
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 text-sm font-semibold text-white hover:from-blue-500 hover:to-indigo-500 cursor-pointer"
          >
            Build Something Like This
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const InteractiveDemoContent: React.FC<{ projectId: string; isMobile: boolean }> = ({
  projectId,
  isMobile,
}) => {
  // Restaurant state
  const [menuTab, setMenuTab] = useState<'Starters' | 'Mains' | 'Desserts'>('Starters');
  const [tableBooked, setTableBooked] = useState(false);

  // Ecommerce state
  const [selectedSize, setSelectedSize] = useState<'S' | 'M' | 'L'>('M');
  const [cartCount, setCartCount] = useState(1);

  // Education state
  const [activeModule, setActiveModule] = useState(0);

  // Business state
  const [bizTab, setBizTab] = useState<'Strategy' | 'Growth' | 'Support'>('Strategy');

  // Chat state
  const [chatChannel, setChatChannel] = useState<'#general' | '#design' | '#launch'>('#general');
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<Record<string, string[]>>({
    '#general': ['Welcome to the team workspace.', 'Updated homepage hero layout is ready for review.'],
    '#design': ['Dark mode contrast verified on mobile.', 'Typography scale finalized.'],
    '#launch': ['DNS & SSL checks passed.', 'Ready to publish!'],
  });

  // Portfolio state
  const [workFilter, setWorkFilter] = useState<'All' | 'Web' | 'Brand'>('All');

  // SaaS state
  const [timeframe, setTimeframe] = useState<'7D' | '30D' | '90D'>('30D');

  if (projectId === 'restaurant-concept') {
    const items = {
      Starters: [
        { name: 'Smoked Paneer Tikka', price: '₹320' },
        { name: 'Crispy Lotus Stem', price: '₹280' },
      ],
      Mains: [
        { name: 'Charcoal Dal Makhani', price: '₹410' },
        { name: 'Herb Butter Garlic Naan Platter', price: '₹240' },
      ],
      Desserts: [
        { name: 'Saffron Pistachio Kulfi', price: '₹190' },
        { name: 'Warm Dark Chocolate Tart', price: '₹260' },
      ],
    };

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-4">
          <div className="flex items-center gap-2">
            <UtensilsCrossed className="h-5 w-5 text-amber-400" />
            <span className="font-bold text-white">Kesar &amp; Flame</span>
          </div>
          <button
            type="button"
            onClick={() => setTableBooked((v) => !v)}
            className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-black cursor-pointer"
          >
            {tableBooked ? 'Table Request Sent ✓' : 'Reserve a Table'}
          </button>
        </div>

        <div className="flex gap-2">
          {(['Starters', 'Mains', 'Desserts'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMenuTab(tab)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer ${
                menuTab === tab ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-white/5 text-zinc-400'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {items[menuTab].map((dish) => (
            <div key={dish.name} className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.03] p-3.5">
              <span className="text-sm font-medium text-zinc-100">{dish.name}</span>
              <span className="text-sm font-bold text-amber-400">{dish.price}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (projectId === 'ecommerce-concept') {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between border-b border-white/8 pb-4">
          <span className="font-bold tracking-wide text-white">VASTRA STUDIO</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
            <ShoppingBag className="h-3.5 w-3.5 text-pink-400" />
            Cart ({cartCount})
          </span>
        </div>

        <div className={`grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
          <div className="flex h-40 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500/20 to-violet-500/20 border border-white/10">
            <span className="text-xs font-medium text-zinc-300">Minimalist Oversized Jacket</span>
          </div>
          <div className="space-y-3">
            <div>
              <h4 className="text-base font-bold text-white">Structured Linen Jacket</h4>
              <p className="text-sm font-semibold text-pink-400 mt-0.5">₹2,499</p>
            </div>
            <div className="flex items-center gap-2">
              {(['S', 'M', 'L'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`h-8 w-8 rounded-lg text-xs font-semibold cursor-pointer ${
                    selectedSize === sz ? 'bg-white text-black' : 'bg-white/5 text-zinc-300 border border-white/10'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setCartCount((c) => c + 1)}
              className="w-full rounded-xl bg-gradient-to-r from-pink-600 to-violet-600 py-2.5 text-xs font-semibold text-white cursor-pointer"
            >
              Add Size {selectedSize} to Bag
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'education-concept') {
    const modules = [
      { title: 'Module 1: Core Foundations', lessons: '6 Video Lessons • Practice Sheet' },
      { title: 'Module 2: Applied Problem Solving', lessons: '8 Live Workshops • Weekly Test' },
      { title: 'Module 3: Mock Assessments & Review', lessons: '5 Full-Length Tests • 1-on-1 Feedback' },
    ];
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/8 pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-cyan-400" />
            <span className="font-bold text-white">ApexPrep Academy</span>
          </div>
          <span className="rounded-md bg-cyan-500/15 px-2.5 py-1 text-[11px] font-semibold text-cyan-300">
            Batch 2026 Open
          </span>
        </div>
        <div className="space-y-2.5">
          {modules.map((mod, idx) => (
            <button
              key={mod.title}
              type="button"
              onClick={() => setActiveModule(idx)}
              className={`w-full text-left rounded-xl border p-3.5 transition-colors cursor-pointer ${
                activeModule === idx
                  ? 'border-cyan-500/50 bg-cyan-500/10'
                  : 'border-white/8 bg-white/[0.02] hover:bg-white/[0.04]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">{mod.title}</span>
                {activeModule === idx && <Check className="h-4 w-4 text-cyan-400" />}
              </div>
              <p className="mt-1 text-xs text-zinc-400">{mod.lessons}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (projectId === 'business-concept') {
    const copy = {
      Strategy: 'Clear market positioning and conversion-focused web presence.',
      Growth: 'Landing pages structured for Google Ads and lead generation.',
      Support: 'Direct communication and fast iterations as your business scales.',
    };
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/8 pb-3">
          <span className="font-bold text-white">VertexAdvisory</span>
          <span className="text-xs text-blue-400 font-medium">B2B Consulting</span>
        </div>
        <h4 className="text-lg font-bold text-white">Modern Digital Strategy for Growing Firms</h4>
        <div className="flex gap-2">
          {(['Strategy', 'Growth', 'Support'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setBizTab(t)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer ${
                bizTab === t ? 'bg-blue-600 text-white' : 'bg-white/5 text-zinc-400'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-zinc-300">
          {copy[bizTab]}
        </div>
      </div>
    );
  }

  if (projectId === 'chat-concept') {
    const handleSend = (e: React.FormEvent) => {
      e.preventDefault();
      if (!chatInput.trim()) return;
      setMessages((prev) => ({
        ...prev,
        [chatChannel]: [...(prev[chatChannel] || []), chatInput.trim()],
      }));
      setChatInput('');
    };

    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2 border-b border-white/8 pb-3 overflow-x-auto">
          {(['#general', '#design', '#launch'] as const).map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => setChatChannel(ch)}
              className={`rounded-lg px-3 py-1 text-xs font-medium cursor-pointer ${
                chatChannel === ch ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-white/5 text-zinc-400'
              }`}
            >
              {ch}
            </button>
          ))}
        </div>
        <div className="space-y-2 min-h-[120px] rounded-xl bg-black/40 p-3 border border-white/6">
          {(messages[chatChannel] || []).map((msg, i) => (
            <div key={i} className="rounded-lg bg-white/[0.05] px-3 py-2 text-xs text-zinc-200">
              {msg}
            </div>
          ))}
        </div>
        <form onSubmit={handleSend} className="flex gap-2">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder={`Message ${chatChannel}...`}
            className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white placeholder:text-zinc-500"
          />
          <button
            type="submit"
            aria-label="Send demo message"
            className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-3.5 text-white cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    );
  }

  if (projectId === 'portfolio-concept') {
    const works = [
      { title: 'Minimal Fintech UI', type: 'Web' },
      { title: 'Nordic Coffee Identity', type: 'Brand' },
      { title: 'Developer Docs Portal', type: 'Web' },
    ].filter((w) => workFilter === 'All' || w.type === workFilter);

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/8 pb-3">
          <span className="font-bold text-white">Aarav Mehta — Designer</span>
          <div className="flex gap-1.5">
            {(['All', 'Web', 'Brand'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setWorkFilter(f)}
                className={`rounded-md px-2.5 py-1 text-xs cursor-pointer ${
                  workFilter === f ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {works.map((w) => (
            <div key={w.title} className="rounded-xl border border-white/8 bg-white/[0.03] p-3.5">
              <span className="text-[10px] uppercase tracking-wider text-violet-400">{w.type}</span>
              <p className="mt-1 text-sm font-semibold text-white">{w.title}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // SaaS dashboard concept
  const bars =
    timeframe === '7D' ? [45, 62, 58, 80, 74] : timeframe === '30D' ? [55, 70, 68, 88, 94] : [40, 58, 72, 85, 96];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-white/8 pb-3">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-4 w-4 text-sky-400" />
          <span className="font-bold text-white">MetricFlow Workspace</span>
        </div>
        <div className="flex gap-1">
          {(['7D', '30D', '90D'] as const).map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => setTimeframe(tf)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                timeframe === tf ? 'bg-sky-600 text-white' : 'bg-white/5 text-zinc-400'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-end gap-3 h-28 rounded-xl border border-white/8 bg-black/40 p-4">
        {bars.map((val, idx) => (
          <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
            <div
              className="w-full rounded-t-md bg-gradient-to-t from-blue-600 to-sky-400 transition-all duration-300"
              style={{ height: `${val}%` }}
            />
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 text-xs text-zinc-400">
        <Sparkles className="h-3.5 w-3.5 text-sky-400" />
        <span>Interactive {timeframe} concept view — click timeframes above to update chart.</span>
      </div>
    </div>
  );
};
