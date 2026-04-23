'use client';

import Link from 'next/link';
import { useState } from 'react';
import ProductCarousel from '../components/ui/ProductCarousel';

// Stats
const stats = [
  { value: '34+', label: 'Years of Trust' },
  { value: '83,000+', label: 'Agents Nationwide' },
  { value: '514', label: 'Cities Covered' },
  { value: '1B+', label: 'Packages Delivered' },
];

// News
const news = [
  {
    id: 1,
    category: 'Company',
    date: 'April 10, 2025',
    title: 'JNE Launches New Same-Day Delivery in 10 Major Cities',
    excerpt: 'Expanding our express network to deliver happiness even faster to customers across Indonesia.',
    href: '/news/same-day-delivery',
  },
  {
    id: 2,
    category: 'Innovation',
    date: 'March 28, 2025',
    title: 'JNE Introduces AI-Powered Package Tracking System',
    excerpt: 'Real-time updates and predictive ETAs powered by machine learning for a smarter shipping experience.',
    href: '/news/ai-tracking',
  },
  {
    id: 3,
    category: 'Community',
    date: 'March 15, 2025',
    title: 'JNE Distributes 10,000 Aid Packages to East Indonesia',
    excerpt: 'Our CSR team partnered with local foundations to bring relief supplies to remote communities.',
    href: '/news/csr-east',
  },
];

// Testimonials
const testimonials = [
  {
    id: 1,
    name: 'Budi Santoso',
    role: 'CEO, Toko Nusantara Online',
    quote:
      'Switching to JNE was the best decision we made for our business. Our customers now receive their orders faster than ever, and the tracking system gives them real peace of mind. Sales have gone up simply because people trust the delivery.',
  },
  {
    id: 2,
    name: 'Sari Dewi Rahayu',
    role: 'Founder, Batik Klasik Indonesia',
    quote:
      'As a small batik business, reliable shipping is everything. JNE has never let us down — not once in three years. Our handcrafted pieces arrive safely to customers from Aceh to Papua. They treat every package like it matters.',
  },
  {
    id: 3,
    name: 'Reza Firmansyah',
    role: 'Head of Operations, GadgetHub ID',
    quote:
      'We ship thousands of electronics every month and cannot afford delays or damage. JNE\'s handling is consistently excellent and their customer support actually picks up the phone. That alone puts them miles ahead of the competition.',
  },
  {
    id: 4,
    name: 'Anisa Putri Kusuma',
    role: 'Co-founder, Dapur Sehat Catering',
    quote:
      'JNE helped us expand from a local catering business to shipping our packaged food products nationwide. The cold-chain handling and on-time delivery meant we could confidently promise freshness to customers across Java and Bali.',
  },
];

// Track form
function TrackForm() {
  const [tab, setTab] = useState('track');
  const [trackInput, setTrackInput] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [weight, setWeight] = useState('');

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 w-full max-w-2xl">
      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-2xl p-1 mb-6">
        <button
          onClick={() => setTab('track')}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition ${
            tab === 'track' ? 'bg-[#CC0000] text-white shadow' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Track Shipment
        </button>
        <button
          onClick={() => setTab('rate')}
          className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition ${
            tab === 'rate' ? 'bg-[#CC0000] text-white shadow' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Check Rates
        </button>
      </div>

      {tab === 'track' ? (
        <div className="flex flex-col gap-3">
          <p className="text-xs text-black">Enter one or more tracking numbers (press Enter after each)</p>
          <div className="flex gap-2">
            <input
              type="text"
              value={trackInput}
              onChange={(e) => setTrackInput(e.target.value)}
              placeholder="e.g. JNE123456789ID"
              className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#CC0000] transition"
            />
            <Link
              href={`/track?q=${encodeURIComponent(trackInput)}`}
              className="px-5 py-3 bg-[#CC0000] text-white text-sm font-semibold rounded-xl hover:bg-[#aa0000] transition"
            >
              Track
            </Link>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-black mb-1 block">Origin City</label>
              <input
                type="text"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                placeholder="e.g. Jakarta"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#CC0000] transition"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-black mb-1 block">Destination City</label>
              <input
                type="text"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="e.g. Surabaya"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#CC0000] transition"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-black mb-1 block">Weight (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="e.g. 2"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#CC0000] transition"
            />
          </div>
          <Link
            href={`/check-rates?from=${from}&to=${to}&weight=${weight}`}
            className="w-full py-3 bg-[#CC0000] text-white text-sm font-semibold rounded-xl text-center hover:bg-[#aa0000] transition"
          >
            Check Rates
          </Link>
        </div>
      )}
    </div>
  );
}

// Page
export default function LandingPage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <main className="min-h-screen font-sans">

      {/* ── HERO ── */}
      <section className="relative min-h-[90vh] bg-[#CC0000] flex items-center overflow-hidden">
        <div className="absolute right-0 top-0 w-[700px] h-[700px] rounded-full bg-white/5 translate-x-1/3 -translate-y-1/4" />
        <div className="absolute right-20 bottom-0 w-[400px] h-[400px] rounded-full bg-white/5 translate-y-1/3" />
        <div className="absolute left-1/2 top-1/2 w-[200px] h-[200px] rounded-full bg-white/5 -translate-x-1/2 -translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full py-24 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <span className="inline-block text-white text-md font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
              Indonesia's #1 Express Courier
            </span>
            <h1 className="text-5xl md:text-6xl xl:text-7xl font-black text-white leading-[1.05] mb-6">
              Connecting<br />
              Happiness<br />
              <span className="text-yellow-300">Everywhere.</span>
            </h1>
            <p className="text-white text-lg leading-relaxed mb-8 max-w-md">
              Trusted by millions across 514 cities in Indonesia. From your doorstep to customer very fast, safe, and always on time.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/products"
                className="px-7 py-3.5 bg-white text-[#CC0000] font-bold rounded-[15px] hover:bg-yellow-300 hover:text-[#CC0000] transition text-sm"
              >
                Explore Services
              </Link>
              <Link
                href="/find-agent"
                className="px-7 py-3.5 border-2 border-black/35 text-white font-bold rounded-[15px] hover:bg-white/25 transition text-sm"
              >
                Find Agent
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <TrackForm />
          </div>
        </div>
      </section>

      {/* ── STATS BAND ── */}
      <section className="bg-[#1a1a1a] py-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x divide-white/10">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center px-4">
                <p className="text-3xl md:text-4xl font-black text-[#CC0000] mb-1">{value}</p>
                <p className="text-white text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCTS & SERVICES CAROUSEL ── */}
      <ProductCarousel />

      {/* ── BUSINESS SOLUTIONS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-14">
            <span className="text-[#CC0000] text-sm font-bold uppercase tracking-widest">Grow Together</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2">Business Solutions</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">

            {/* Partnership Program card */}
            <div className="relative bg-[#CC0000] rounded-3xl overflow-hidden text-white flex flex-col">
              <div className="relative w-full h-64 bg-[#aa0000] overflow-hidden">
                <img
                  src="/partnership.jpg"
                  alt="Partnership Program"
                  className="w-full h-full object-cover opacity-70"
                />
              </div>
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-black mb-3">Partnership Program</h3>
                <p className="text-white/70 mb-6 leading-relaxed flex-1">
                  Become an authorized JNE agent and grow your business with our established network, technology support, and marketing resources.
                </p>
                <Link
                  href="/business/partnership"
                  className="self-start inline-flex items-center gap-2 bg-white text-[#CC0000] font-bold px-6 py-3 rounded-[10px] text-sm hover:bg-yellow-300 transition"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* Corporate Solutions card */}
            <div className="relative bg-gray-900 rounded-3xl overflow-hidden text-white flex flex-col">
              <div className="relative w-full h-64 bg-gray-800 overflow-hidden">
                <img
                  src="/corporate.jpg"
                  alt="Corporate Solutions"
                  className="w-full h-full object-cover opacity-70"
                />
              </div>
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-black mb-3">Corporate Solutions</h3>
                <p className="text-white/70 mb-6 leading-relaxed flex-1">
                  Enterprise logistics with dedicated account managers, API integration, and customized SLAs designed around your business volume.
                </p>
                <Link
                  href="/business/corporate"
                  className="self-start inline-flex items-center gap-2 bg-white text-gray-900 font-bold px-6 py-3 rounded-[10px] text-sm hover:bg-yellow-300 transition"
                >
                  Contact Sales
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-14">
            <span className="text-[#CC0000] text-sm font-bold uppercase tracking-widest">Trusted By Many</span>
            <h2 className="text-3xl md:text-4xl font-black text-black mt-2">What They Say</h2>
          </div>

          <div className="flex items-center gap-6 md:gap-10">

            {/* Left arrow */}
            <button
              onClick={() => setActiveTestimonial((a) => Math.max(0, a - 1))}
              disabled={activeTestimonial === 0}
              className={`shrink-0 w-11 h-11 rounded-full border-2 flex items-center justify-center transition text-lg ${
                activeTestimonial > 0
                  ? 'border-[#CC0000] text-[#CC0000] hover:bg-[#CC0000] hover:text-white'
                  : 'border-gray-200 text-gray-300 cursor-not-allowed'
              }`}
            >
              ‹
            </button>

            {/* Quote content */}
            <div className="flex-1 text-center">
              
              <p className="text-xl text-gray-700 leading-relaxed mb-8 min-h-[100px] transition-all">
                {testimonials[activeTestimonial].quote}
              </p>
              <div>
                <p className="font-black text-black text-lg">{testimonials[activeTestimonial].name}</p>
                <p className="text-black text-sm">{testimonials[activeTestimonial].role}</p>
              </div>
              {/* Dots */}
              <div className="flex justify-center gap-2 mt-8">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTestimonial(i)}
                    className={`rounded-full transition-all duration-300 ${i === activeTestimonial ? 'w-6 h-2 bg-[#CC0000]' : 'w-2 h-2 bg-gray-300'}`}
                  />
                ))}
              </div>
            </div>

            {/* Right arrow */}
            <button
              onClick={() => setActiveTestimonial((a) => Math.min(testimonials.length - 1, a + 1))}
              disabled={activeTestimonial === testimonials.length - 1}
              className={`shrink-0 w-11 h-11 rounded-full border-2 flex items-center justify-center transition text-lg ${
                activeTestimonial < testimonials.length - 1
                  ? 'border-[#CC0000] text-[#CC0000] hover:bg-[#CC0000] hover:text-white'
                  : 'border-gray-200 text-gray-300 cursor-not-allowed'
              }`}
            >
              ›
            </button>

          </div>
        </div>
      </section>

      {/* ── NEWS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-[#CC0000] text-sm font-bold uppercase tracking-widest">Stay Updated</span>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2">Latest News</h2>
            </div>
            <Link href="/news" className="text-sm text-[#CC0000] font-semibold underline underline-offset-4 hover:opacity-70 transition">
              All News
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {news.map((n) => (
              <Link key={n.id} href={n.href} className="group flex flex-col gap-4">
                <div className="bg-gray-100 rounded-2xl h-44 flex items-center justify-center overflow-hidden group-hover:bg-gray-200 transition">
                  <span className="text-5xl opacity-30">📰</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-[#CC0000] font-bold uppercase tracking-widest">{n.category}</span>
                    <span className="text-gray-300">·</span>
                    <span className="text-xs text-gray-400">{n.date}</span>
                  </div>
                  <h3 className="font-black text-gray-900 text-lg leading-snug mb-2 group-hover:text-[#CC0000] transition">{n.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{n.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-20 bg-[#CC0000]">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
            Ready to Ship?
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Join millions of happy customers. Start sending with JNE today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/track" className="px-8 py-4 bg-white text-[#CC0000] font-bold rounded-[15px] hover:bg-yellow-300 transition">
              Track a Package
            </Link>
            <Link href="/placeholder" className="px-8 py-4 border-2 border-black/35 text-white font-bold rounded-[15px] hover:bg-white/25 transition">
              Find Nearest Agent
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}