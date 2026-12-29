import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ExternalLink,
  Monitor,
  Smartphone,
  Sparkles,
  X,
  CheckCircle2,
  Clock,
  Link2,
  Check,
} from 'lucide-react';
import { CATEGORIES, TEMPLATES } from './data/templates';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [previewItem, setPreviewItem] = useState(null);
  const [deviceMode, setDeviceMode] = useState('desktop');
  const [copied, setCopied] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setPreviewItem(null);
        setInquiryOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const copyDemoUrl = (url) => {
    const full = new URL(url, window.location.origin).href;
    navigator.clipboard?.writeText(full);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const filtered =
    activeCategory === 'All'
      ? TEMPLATES
      : TEMPLATES.filter((t) => t.category === activeCategory);

  const liveCount = TEMPLATES.filter((t) => t.status === 'live').length;

  return (
    <div className="min-h-screen bg-white text-[#101010]">
      {/* Brand Shop Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#EDEDED]">
        <div className="max-w-[1220px] mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
          <a href="#top" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FDC808] flex items-center justify-center text-[#101010] font-extrabold text-lg tracking-tighter shadow-xs">
              B
            </div>
            <div className="leading-none">
              <span className="font-bold text-lg tracking-tight text-[#101010] block">
                Brand Shop
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7E7E7E]">
                3D Web Showcase
              </span>
            </div>
          </a>

          <nav
            style={{ fontFamily: 'var(--font-nav)' }}
            className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#101010]"
          >
            <a href="#templates" className="hover:text-[#FDC808] transition-colors">
              Templates ({liveCount} Live)
            </a>
            <a href="#how-it-works" className="hover:text-[#FDC808] transition-colors">
              How It Works
            </a>
            <a
              href="https://brandshop.com.au/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FDC808] transition-colors inline-flex items-center gap-1.5"
            >
              brandshop.com.au <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </nav>

          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setInquiryOpen(true);
            }}
            className="px-6 py-2.5 rounded-full bg-[#FDC808] text-[#101010] text-sm font-semibold hover:brightness-95 transition cursor-pointer"
          >
            Book a Call
          </button>
        </div>
      </header>

      {/* Hero Section (Brand Shop Aesthetic) */}
      <section id="top" className="pt-16 pb-14 md:pt-24 md:pb-20 px-5 sm:px-8">
        <div className="max-w-[920px] mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FDC808] text-[#101010] text-xs font-bold uppercase tracking-[0.14em]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Interactive 3D &amp; Scroll-Driven Websites
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="text-4xl sm:text-5xl md:text-[56px] font-bold leading-[1.12] tracking-[-0.02em] text-[#101010]"
          >
            You don’t need a static website.
            <br />
            You need an experience that sells.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="text-base sm:text-lg text-[#444] max-w-[680px] mx-auto leading-relaxed"
          >
            Explore our live portfolio of scroll-driven 3D walkthroughs and interactive product launches—built for Australian real estate, hotels, fine dining, bars, and high-growth brands.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="pt-2 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#templates"
              className="px-8 py-3.5 rounded-full bg-[#FDC808] text-[#101010] font-semibold text-base hover:brightness-95 transition inline-flex items-center gap-2"
            >
              Explore Live Templates
              <ArrowRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setInquiryOpen(true);
              }}
              className="px-8 py-3.5 rounded-full bg-[#F7F6F2] text-[#101010] font-semibold text-base border border-black/10 hover:border-[#FDC808] transition cursor-pointer"
            >
              Request Custom Industry Demo
            </button>
          </motion.div>
        </div>
      </section>

      {/* Brand Shop Summary Band (#F2F2F0 — matching .bsai-sum) */}
      <section id="how-it-works" className="bg-[#F2F2F0] py-14 md:py-20 px-5 sm:px-8">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          <div className="md:col-span-5 space-y-3.5">
            <span className="inline-block bg-[#FDC808] text-[#101010] rounded-full px-3.5 py-1.5 text-sm font-semibold">
              In short
            </span>
            <h2 className="text-3xl md:text-[34px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#101010]">
              Why 3D scroll experiences convert better
            </h2>
            <p className="text-[16.5px] leading-relaxed text-[#333]">
              When a customer is choosing a luxury hotel, property, or five-star venue, they’re buying the feeling of being there. Our scroll-driven walkthroughs put them inside your space in seconds.
            </p>
          </div>

          <div className="md:col-span-7 grid gap-3">
            {[
              {
                title: 'Walkthroughs that feel like cinema',
                body: 'Scroll scrubs smoothly through your real or AI-directed 3D architectural flights—forward and backward—at 60fps.',
              },
              {
                title: 'Built to book, not just look pretty',
                body: 'Clickable scene hotspots, floor plan drawers, course menus, and instant booking modals turn engagement into leads.',
              },
              {
                title: 'One fast, mobile-ready link',
                body: 'Engineered to load crisply on desktop and mobile without heavy 3D plugins or bloated page builders.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-5 border border-black/5"
              >
                <h3 className="font-extrabold text-[15px] text-[#101010] mb-1">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-snug text-[#444]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable Template Portfolio Section */}
      <section id="templates" className="py-16 md:py-24 px-5 sm:px-8 max-w-[1220px] mx-auto">
        <div className="text-center space-y-3 mb-10">
          <p className="uppercase tracking-[2px] text-[13px] font-semibold text-[#555]">
            Interactive Portfolio
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#101010]">
            Choose an industry template to preview
          </h2>
          <p className="text-base text-[#555] max-w-[660px] mx-auto">
            Filter by industry below. Click any live template to test it in full-screen or mobile view, or preview upcoming concepts in our pipeline.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {CATEGORIES.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#FDC808] text-[#101010] border-[#FDC808] shadow-sm'
                    : 'bg-[#F7F6F2] text-[#333] border-transparent hover:border-[#FDC808]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Template Grid (Brand Shop .bs-card styling) */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => {
              const isLive = item.status === 'live';
              const isNext = item.status === 'next';

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => {
                    if (isLive) {
                      setDeviceMode('desktop');
                      setPreviewItem(item);
                    } else {
                      setSubmitted(false);
                      setInquiryOpen(true);
                    }
                  }}
                  className="group cursor-pointer flex flex-col bg-[#F7F6F2] hover:bg-white border-2 border-transparent hover:border-[#FDC808] rounded-[25px] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)]"
                >
                  {/* Top Row: Category Pill + Status/Num */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-block bg-[#FDC808] text-[#101010] text-[11px] font-bold tracking-[1.4px] uppercase px-3.5 py-1.5 rounded-full">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-2">
                      {isLive ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3 h-3" /> Live
                        </span>
                      ) : isNext ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full">
                          <Clock className="w-3 h-3" /> Next Up
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-[#9A9A9A]">
                          {item.num}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Preview Thumbnail */}
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#1D2F57] mb-5 border border-black/5">
                    {item.preview ? (
                      <img
                        src={item.preview}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center bg-gradient-to-br from-[#18181B] to-[#292930] text-white">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FDC808] mb-1.5">
                          {isNext ? 'Building Next' : 'Concept Blueprint'}
                        </span>
                        <span className="text-lg font-bold leading-snug">
                          {item.title}
                        </span>
                        <span className="text-xs text-white/60 mt-1">
                          {item.idealFor}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-[#101010] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#7E7E7E] mt-1 mb-3">
                    {item.subtitle}
                  </p>
                  <p className="text-[14.5px] leading-relaxed text-[#555] mb-5">
                    {item.description}
                  </p>

                  {/* Feature Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {item.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white border border-black/8 text-[#333]"
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* Card Footer CTA */}
                  <div className="mt-auto pt-4 border-t border-black/8 flex items-center justify-between">
                    <span className="font-bold text-[15px] text-[#101010]">
                      {isLive
                        ? 'Launch live demo'
                        : isNext
                          ? 'In production next'
                          : 'Request this template'}
                    </span>
                    <span className="w-10 h-10 rounded-full bg-[#101010] text-white flex items-center justify-center transition-all duration-300 group-hover:bg-[#FDC808] group-hover:text-[#101010] group-hover:translate-x-1">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Bottom Discovery CTA */}
      <section className="py-16 px-5 sm:px-8 bg-[#F7F6F2] border-t border-[#EDEDED]">
        <div className="max-w-[820px] mx-auto text-center space-y-5">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#101010]">
            Want one of these built for your business?
          </h2>
          <p className="text-base text-[#555]">
            We handle strategy, AI/3D architectural visuals, and custom development—tailored to your brand and conversion goals.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setInquiryOpen(true);
              }}
              className="px-10 py-4 rounded-full bg-[#FDC808] text-[#101010] font-semibold text-base hover:brightness-95 transition cursor-pointer"
            >
              Book 30 mins with us, for free
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-5 sm:px-8 bg-white border-t border-[#EDEDED] text-center text-sm text-[#7E7E7E]">
        © 2026 Brand Shop Sydney · Interactive 3D Websites Portfolio
      </footer>

      {/* Live Demo Preview Modal (Desktop / Mobile Toggle + New Tab) */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex flex-col p-3 sm:p-5"
          >
            {/* Top Toolbar */}
            <div className="bg-white rounded-t-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-[#EDEDED]">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-[#FDC808] text-[#101010] text-xs font-bold uppercase tracking-wider">
                  {previewItem.category}
                </span>
                <span className="font-bold text-base text-[#101010]">
                  {previewItem.title}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDeviceMode('desktop')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition ${
                    deviceMode === 'desktop'
                      ? 'bg-[#101010] text-white'
                      : 'bg-[#F7F6F2] text-[#333]'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" /> Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setDeviceMode('mobile')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition ${
                    deviceMode === 'mobile'
                      ? 'bg-[#101010] text-white'
                      : 'bg-[#F7F6F2] text-[#333]'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" /> Mobile
                </button>

                <button
                  type="button"
                  onClick={() => copyDemoUrl(previewItem.liveUrl)}
                  className="px-3.5 py-1.5 rounded-full bg-[#F7F6F2] text-[#101010] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-black/10 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" /> Copied
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3.5 h-3.5" /> Copy Link
                    </>
                  )}
                </button>

                <a
                  href={previewItem.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-1.5 rounded-full bg-[#FDC808] text-[#101010] text-xs font-bold inline-flex items-center gap-1.5 hover:brightness-95"
                >
                  Open Fullscreen <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Close preview"
                  className="w-8 h-8 rounded-full bg-[#F7F6F2] hover:bg-black/10 flex items-center justify-center cursor-pointer ml-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Iframe Stage */}
            <div className="flex-1 bg-[#18181B] rounded-b-2xl overflow-hidden flex items-center justify-center p-2 sm:p-4">
              <iframe
                title={previewItem.title}
                src={previewItem.liveUrl}
                className={`bg-white transition-all duration-300 shadow-2xl ${
                  deviceMode === 'mobile'
                    ? 'w-[390px] h-full max-h-[780px] rounded-[28px] border-4 border-white/20'
                    : 'w-full h-full rounded-xl'
                }`}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Book a Call / Request Template Modal */}
      <AnimatePresence>
        {inquiryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInquiryOpen(false)}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-white rounded-[25px] p-7 sm:p-8 shadow-2xl border border-black/10"
            >
              <button
                type="button"
                onClick={() => setInquiryOpen(false)}
                aria-label="Close"
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F7F6F2] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {submitted ? (
                <div className="py-6 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#FDC808] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6 text-[#101010]" />
                  </div>
                  <h3 className="text-2xl font-bold">Request Received</h3>
                  <p className="text-sm text-[#555]">
                    Our Sydney team will reach out shortly to schedule your 30-minute discovery call.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <span className="inline-block px-3 py-1 rounded-full bg-[#FDC808] text-xs font-bold uppercase tracking-wider">
                    Brand Shop Sydney
                  </span>
                  <h3 className="text-2xl font-bold">Book a Discovery Call</h3>
                  <p className="text-sm text-[#555]">
                    Tell us which 3D template or industry you’re interested in.
                  </p>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-lg border border-[#D2D2D2] text-sm outline-none focus:border-[#101010]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Work Email"
                    className="w-full px-4 py-3 rounded-lg border border-[#D2D2D2] text-sm outline-none focus:border-[#101010]"
                  />
                  <select className="w-full px-4 py-3 rounded-lg border border-[#D2D2D2] text-sm outline-none focus:border-[#101010]">
                    <option>Real Estate &amp; Luxury Hotel Walkthrough</option>
                    <option>5-Star Restaurant Walkthrough</option>
                    <option>Beverage / Product 3D Launch</option>
                    <option>Bar, Healthcare, or Custom Industry</option>
                  </select>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#FDC808] text-[#101010] font-bold text-sm hover:brightness-95 transition cursor-pointer"
                  >
                    Book 30 mins with us, for free
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
