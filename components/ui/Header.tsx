'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';

// Mega menu content per nav item
const megaMenus = {
  Company: [
    { title: 'Company Profile', desc: 'Learn more about JNE Express', href: '/company/profile' },
    { title: 'Awards', desc: 'Recognition and achievements we have received', href: '/company/awards' },
    { title: 'CSR', desc: 'Our active commitment to social and humanitarian causes', href: '/company/csr' },
  ],
  'Products & Services': [
    { title: 'Products', desc: 'Safe and reliable shipping solutions across Indonesia', href: '/products' },
    { title: 'Services', desc: 'Services designed to deliver happiness to your door', href: '/services' },
  ],
  'Business Solutions': [
    { title: 'Partnership', desc: 'Grow your business together with JNE', href: '/business/partnership' },
    { title: 'Corporate', desc: 'Enterprise logistics with dedicated support', href: '/business/corporate' },
  ],
};

const simpleLinks = [
  { label: 'Contact Us', href: '/contact' },
  { label: 'News', href: '/news' },
  { label: 'Career', href: '/career' },
];

type MegaKey = keyof typeof megaMenus;
const megaKeys = Object.keys(megaMenus) as MegaKey[];

export default function Header() {
  const pathname = usePathname();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Close on route change
  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  const toggleMenu = (key: string) =>
    setActiveMenu((prev) => (prev === key ? null : key));

  return (
    <header
      ref={headerRef}
      className="w-full bg-white shadow-sm sticky top-0 z-50"
    >
      {/* ── Main nav bar ── */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 h-14 md:h-[80px] flex items-center justify-between relative">

        {/* Logo — replace /your-logo.svg with your actual file in /public */}
        <Link href="/" className="shrink-0 flex items-end gap-1">
          <span className="text-[#CC0000] font-black text-2xl md:text-3xl tracking-tight leading-none">JNE</span>
          <span className="text-gray-800 font-light text-xs md:text-sm mb-0.5 tracking-widest uppercase">Express</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center h-full">

          {/* Mega menu triggers */}
          {megaKeys.map((key) => {
            const isActive = activeMenu === key;
            return (
              <button
                key={key}
                onClick={() => toggleMenu(key)}
                className={`relative h-full px-5 text-sm font-semibold transition flex items-center ${
                  isActive ? 'text-[#CC0000]' : 'text-gray-700 hover:text-[#CC0000]'
                }`}
              >
                {key}
                {/* Red underline — visible on hover too via group */}
                <span
                  className={`absolute bottom-0 left-0 w-full h-[3px] bg-[#CC0000] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}

          {/* Simple links */}
          {simpleLinks.map(({ label, href }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={label}
                href={href}
                className={`relative h-full px-5 text-sm font-semibold transition flex items-center ${
                  isActive ? 'text-[#CC0000]' : 'text-gray-700 hover:text-[#CC0000]'
                }`}
              >
                {label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[3px] bg-[#CC0000]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Track CTA + mobile hamburger */}
        <div className="flex items-center gap-3">
          <Link
            href="/track"
            className="hidden lg:inline-flex px-5 py-2 bg-[#CC0000] text-white text-sm font-bold rounded-full hover:bg-[#aa0000] transition"
          >
            Track Package
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex flex-col gap-[5px] lg:hidden p-1"
          >
            <span className={`w-6 h-[2px] bg-gray-700 transition-all duration-200 ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <span className={`w-6 h-[2px] bg-gray-700 transition-all duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-[2px] bg-gray-700 transition-all duration-200 ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </button>
        </div>
      </div>

      {/* ── Mega menu panel — full width, slides below header ── */}
      {activeMenu && megaMenus[activeMenu as MegaKey] && (
        <div className="hidden lg:block w-full bg-white border-t-2 border-[#CC0000] shadow-xl">
          <div className="max-w-[1600px] mx-auto px-12 py-12">
            <div className="flex gap-20">
              {megaMenus[activeMenu as MegaKey].map(({ title, desc, href }) => (
                <Link
                  key={title}
                  href={href}
                  className="group flex flex-col gap-2 min-w-[180px]"
                  onClick={() => setActiveMenu(null)}
                >
                  <h3 className="text-lg font-black text-gray-900 group-hover:text-[#CC0000] transition">
                    {title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                  <span className="text-[#CC0000] text-sm font-semibold flex items-center gap-1 mt-2 group-hover:gap-2 transition-all">
                    Learn More <span>›</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Mobile menu ── */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-1 shadow-lg">
          {megaKeys.map((key) => (
            <div key={key}>
              <button
                className="w-full text-left text-gray-700 font-semibold py-3 border-b border-gray-100 flex justify-between items-center"
                onClick={() => setMobileExpanded((p) => (p === key ? null : key))}
              >
                {key}
                <span className="text-xs text-gray-400">{mobileExpanded === key ? '▲' : '▼'}</span>
              </button>
              {mobileExpanded === key && (
                <div className="pl-4 flex flex-col py-3 gap-4">
                  {megaMenus[key].map(({ title, desc, href }) => (
                    <Link
                      key={title}
                      href={href}
                      className="flex flex-col gap-0.5"
                      onClick={() => setMobileOpen(false)}
                    >
                      <span className="text-sm font-bold text-gray-800">{title}</span>
                      <span className="text-xs text-gray-400">{desc}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          {simpleLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="block text-gray-700 font-semibold py-3 border-b border-gray-100"
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </Link>
          ))}

          <Link
            href="/track"
            className="mt-3 w-full text-center px-5 py-3 bg-[#CC0000] text-white font-bold rounded-full hover:bg-[#aa0000] transition"
            onClick={() => setMobileOpen(false)}
          >
            Track Package
          </Link>
        </div>
      )}
    </header>
  );
}