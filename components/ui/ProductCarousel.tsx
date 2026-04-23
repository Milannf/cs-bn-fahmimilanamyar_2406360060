'use client';

import { useState } from 'react';
import Link from 'next/link';

// Data 
const products = [
  {
    id: 'express',
    name: 'JNE Express',
    sla: '1–3 days',
    image: '/jne-express.jpg',
    href: '/products/express',
  },
  {
    id: 'next-day',
    name: 'JNE Next Day',
    sla: 'Next day',
    image: '/jne-next-day.jpg',
    href: '/products/next-day',
  },
  {
    id: 'regular',
    name: 'JNE Regular',
    sla: '2–7 days',
    image: '/jne-regular.jpg',
    href: '/products/regular',
  },
  {
    id: 'trucking',
    name: 'JNE Trucking',
    sla: 'Schedule-based',
    image: '/jne-trucking.jpg',
    href: '/products/trucking',
  },
  {
    id: 'loyalty',
    name: 'JNE Loyalty Card',
    sla: 'Ongoing',
    image: '/jne-loyalty-card.jpg',
    href: '/products/loyalty',
  },
  {
    id: 'international',
    name: 'JNE International',
    sla: '5–21 days',
    image: '/jne-international.jpg',
    href: '/products/international',
  },
];

// ProductCard component
function ProductCard({ name, sla, image, href }: {
  name: string;
  sla: string;
  image: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="shrink-0 w-full md:w-[calc(33.333%-16px)] bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col group"
    >
      {/* Photo area — placeholder shown until image loads */}
      <div className="relative w-full min-h-[240px] bg-gray-100 overflow-hidden flex items-center justify-center">
        <span className="text-gray-300 text-xs font-bold uppercase tracking-widest z-0">
          [ Product Photo ]
        </span>
        <img
          src={image}
          alt={name}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="eager"
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
        />
      </div>

      {/* Card footer */}
      <div className="p-6">
        <h3 className="text-lg font-black text-gray-900 mb-4">{name}</h3>
        <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-xs text-gray-400">Delivery Time</p>
          <p className="text-sm font-black text-gray-800">{sla}</p>
        </div>
      </div>
    </Link>
  );
}

// ProductCarousel 
export default function ProductCarousel() {
  const [active, setActive] = useState(0);
  const visible = 3;

  const prev = () => setActive((a) => Math.max(0, a - 1));
  const next = () => setActive((a) => Math.min(products.length - visible, a + 1));

  const canPrev = active > 0;
  const canNext = active < products.length - visible;

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[#CC0000] text-sm font-bold uppercase tracking-widest">What We Offer</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2 leading-tight">
              Products &amp;<br className="hidden sm:block" /> Services
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              disabled={!canPrev}
              className={`w-11 h-11 rounded-full border-2 flex items-center justify-center transition text-lg ${
                canPrev
                  ? 'border-[#CC0000] text-[#CC0000] hover:bg-[#CC0000] hover:text-white'
                  : 'border-gray-200 text-gray-300 cursor-not-allowed'
              }`}
            >
              ‹
            </button>
            <button
              onClick={next}
              disabled={!canNext}
              className={`w-11 h-11 rounded-full border-2 flex items-center justify-center transition text-lg ${
                canNext
                  ? 'border-[#CC0000] text-[#CC0000] hover:bg-[#CC0000] hover:text-white'
                  : 'border-gray-200 text-gray-300 cursor-not-allowed'
              }`}
            >
              ›
            </button>
            <Link
              href="/products"
              className="ml-2 text-sm text-[#CC0000] font-semibold underline underline-offset-4 hover:opacity-70 transition hidden md:block"
            >
              View All
            </Link>
          </div>
        </div>

        {/* Carousel track */}
        <div className="overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(calc(-${active} * (100% / ${visible} + 24px / ${visible})))` }}
          >
            {products.map((p) => (
              <ProductCard key={p.id} {...p} />
            ))}
          </div>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: products.length - visible + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`rounded-full transition-all duration-300 ${
                i === active ? 'w-6 h-2 bg-[#CC0000]' : 'w-2 h-2 bg-gray-300'
              }`}
            />
          ))}
        </div>

        {/* Mobile: View All */}
        <div className="flex justify-center mt-6 md:hidden">
          <Link href="/products" className="text-sm text-[#CC0000] font-semibold underline underline-offset-4">
            View All Products
          </Link>
        </div>

      </div>
    </section>
  );
}