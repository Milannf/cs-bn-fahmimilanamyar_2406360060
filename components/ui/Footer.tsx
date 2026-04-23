'use client';

import Link from 'next/link';

const footerLinks = [
  {
    title: 'Company',
    links: [
      { label: 'Company Profile', href: '/company/profile' },
      { label: 'Awards', href: '/company/awards' },
      { label: 'CSR', href: '/company/csr' },
      { label: 'Career', href: '/career' },
    ],
  },
  {
    title: 'Products & Services',
    links: [
      { label: 'JNE REG', href: '/products/reg' },
      { label: 'JNE YES', href: '/products/yes' },
      { label: 'JNE OKE', href: '/products/oke' },
      { label: 'JNE Trucking', href: '/products/trucking' },
      { label: 'JNE Loyalty Card', href: '/products/loyalty' },
    ],
  },
  {
    title: 'Business Solutions',
    links: [
      { label: 'Partnership', href: '/business/partnership' },
      { label: 'Corporate', href: '/business/corporate' },
      { label: 'API Integration', href: '/business/api' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Track Shipment', href: '/track' },
      { label: 'Find Agent', href: '/find-agent' },
      { label: 'Check Rates', href: '/check-rates' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'FAQ', href: '/faq' },
    ],
  },
];

const socialLinks = [
  { label: 'Facebook', href: 'https://facebook.com/jne', icon: 'f' },
  { label: 'Instagram', href: 'https://instagram.com/jne', icon: '◈' },
  { label: 'Twitter', href: 'https://twitter.com/jne', icon: '𝕏' },
  { label: 'YouTube', href: 'https://youtube.com/jne', icon: '▶' },
];

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white">
      {/* Main footer body */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <span className="text-[#CC0000] font-black text-3xl tracking-tight">JNE</span>
              <span className="text-white/60 font-light text-sm ml-1.5">EXPRESS</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Connecting happiness from generation to generation across Indonesia and beyond.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-[#CC0000] hover:text-[#CC0000] transition text-sm"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map(({ title, links }) => (
            <div key={title}>
              <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">{title}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-white/50 text-sm hover:text-white transition"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        
      </div>
    </footer>
  );
}