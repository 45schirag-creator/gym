import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { buildTelUrl, getGymLiveStatus } from '../utils/whatsapp';

export default function Navbar({ data, onOpenTrial }) {
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [liveStatus, setLiveStatus] = useState(() => getGymLiveStatus());

  useEffect(() => {
    const id = setInterval(() => setLiveStatus(getGymLiveStatus()), 60000);
    return () => clearInterval(id);
  }, []);

  const navLinks = [
    { label: 'Programs', href: '#programs' },
    { label: 'Plans', href: '#plans' },
    { label: 'Timings', href: '#timings' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Location', href: '#location' },
  ];

  const showAnnouncement =
    data.announcementEnabled && data.announcementText && !bannerDismissed;

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Announcement Bar */}
      {showAnnouncement && (
        <div className="bg-[#E5A93B] text-[#0B0B0D] px-4 py-2 text-xs sm:text-sm font-semibold tracking-wide">
          <div className="max-w-6xl mx-auto flex items-center justify-center relative pr-7">
            <span className="text-center leading-snug">{data.announcementText}</span>
            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              aria-label="Dismiss announcement"
              className="absolute right-0 p-1 rounded hover:bg-black/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Sticky Navigation */}
      <nav className="bg-[#0B0B0D]/92 backdrop-blur-md border-b border-[#242429]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand Lockup */}
          <a
            href="#top"
            className="flex items-center gap-2.5 group focus:outline-none shrink-0"
          >
            <div className="w-9 h-9 rounded-full bg-[#141417] border border-[#E5A93B]/60 flex items-center justify-center group-hover:border-[#E5A93B] transition-colors shadow-[0_0_20px_rgba(229,169,59,0.12)]">
              <span className="font-display text-xl font-extrabold text-[#E5A93B] leading-none">
                B
              </span>
            </div>
            <div className="leading-none">
              <span className="block font-display text-2xl font-bold uppercase tracking-wider text-[#F5F5F3]">
                {data.gymName}
              </span>
              {data.localName && (
                <span className="block font-hindi text-[10px] font-medium tracking-wide text-[#9CA3AF] mt-0.5">
                  {data.localName} • Alwar
                </span>
              )}
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#9CA3AF] hover:text-[#F5F5F3] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <a
              href={buildTelUrl(data.whatsappNumber)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#141417] border border-[#242429] hover:border-[#3A3A42] text-xs font-semibold text-[#F5F5F3] transition-colors"
              title={`Call ${data.phoneDisplay}`}
            >
              <Phone className="w-3.5 h-3.5 text-[#E5A93B]" />
              <span className="hidden md:inline">{data.phoneDisplay}</span>
              <span className="md:hidden">Call</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenTrial()}
              className="bg-[#E5A93B] hover:bg-[#F0B84F] text-[#0B0B0D] font-bold text-xs sm:text-sm px-4 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Free Visit
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-lg bg-[#141417] border border-[#242429] text-[#F5F5F3] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#242429] bg-[#0B0B0D] px-4 py-4 space-y-2">
            <div className="flex items-center gap-2 px-3 py-2 mb-1 rounded-lg bg-[#141417] border border-[#242429] text-xs">
              <span
                className={`w-2 h-2 rounded-full ${
                  liveStatus.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-[#E5A93B]'
                }`}
              />
              <span className="font-semibold text-[#F5F5F3]">{liveStatus.label}</span>
              <span className="text-[#9CA3AF]">• {liveStatus.detail}</span>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 px-3 rounded-lg text-sm font-medium text-[#F5F5F3] hover:bg-[#141417] transition-colors"
              >
                {link.label}
              </a>
            ))}

            <a
              href={buildTelUrl(data.whatsappNumber)}
              className="mt-2 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#141417] border border-[#242429] text-sm font-semibold text-[#E5A93B]"
            >
              <Phone className="w-4 h-4" />
              Call {data.phoneDisplay}
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
