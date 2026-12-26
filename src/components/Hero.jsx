import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  MapPin,
  Sparkles,
  Star,
  UserCheck,
  Wallet,
} from 'lucide-react';
import { getGymLiveStatus } from '../utils/whatsapp';

const badgeIcons = [Star, Sparkles, UserCheck, Wallet];

export default function Hero({ data, onOpenTrial }) {
  const [liveStatus, setLiveStatus] = useState(() => getGymLiveStatus());

  useEffect(() => {
    const id = setInterval(() => setLiveStatus(getGymLiveStatus()), 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-[82vh] flex flex-col justify-between overflow-hidden border-b border-[#242429]"
    >
      {/* Background Image + Architectural Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={data.heroImage}
          alt={`${data.gymName} — ${data.localName || 'Alwar'}`}
          className="w-full h-full object-cover object-center grayscale contrast-125 opacity-40"
        />
        <div className="absolute inset-0 bg-grid-subtle opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/75 to-[#0B0B0D]/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D] via-[#0B0B0D]/70 to-transparent" />
        {/* Warm ambient corner glow */}
        <div className="absolute -top-24 right-0 w-96 h-96 bg-[#E5A93B]/10 blur-[120px] rounded-full pointer-events-none" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-16 pb-14 md:pt-24 md:pb-20 my-auto">
        <div className="max-w-3xl">
          {/* Status + Rating Row */}
          <div className="flex flex-wrap items-center gap-2.5 mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#141417]/90 border border-[#242429] text-xs font-semibold uppercase tracking-[0.16em] text-[#E5A93B]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5A93B]" />
              {data.heroEyebrow}
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#141417]/90 border border-[#242429] text-xs font-medium text-[#F5F5F3]">
              <span
                className={`w-2 h-2 rounded-full ${
                  liveStatus.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-[#E5A93B]'
                }`}
              />
              <span className="font-semibold">{liveStatus.label}</span>
              <span className="text-[#9CA3AF] hidden sm:inline">• {liveStatus.detail}</span>
            </div>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold uppercase leading-[0.94] tracking-tight text-[#F5F5F3]">
            {data.heroHeadline}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#D1D5DB] max-w-xl leading-relaxed">
            {data.heroSubheadline}
          </p>

          {/* Compact Google Proof Pill */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#9CA3AF]">
            <a
              href="#reviews"
              className="inline-flex items-center gap-1.5 text-[#F5F5F3] font-semibold hover:text-[#E5A93B] transition-colors"
            >
              <span className="inline-flex items-center gap-0.5 text-[#E5A93B]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#E5A93B]" />
                ))}
              </span>
              <span>
                {Number(data.rating).toFixed(1)} ({data.reviewCount} Google Reviews)
              </span>
            </a>
            <a
              href="#location"
              className="inline-flex items-center gap-1.5 hover:text-[#F5F5F3] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#E5A93B]" />
              <span>{data.shortAddress || data.address}</span>
            </a>
          </div>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-col sm:flex-row gap-3.5">
            <button
              type="button"
              onClick={() => onOpenTrial()}
              className="inline-flex items-center justify-center gap-2 bg-[#E5A93B] hover:bg-[#F0B84F] text-[#0B0B0D] font-bold text-sm sm:text-base px-7 py-3.5 rounded-lg transition-colors cursor-pointer"
            >
              Book Free Trial Visit
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#programs"
              className="inline-flex items-center justify-center gap-2 bg-[#141417]/90 hover:bg-[#1B1B20] border border-[#242429] hover:border-[#3A3A42] text-[#F5F5F3] font-semibold text-sm sm:text-base px-7 py-3.5 rounded-lg transition-colors"
            >
              Explore Programs
            </a>
          </div>
        </div>
      </div>

      {/* Subtle striped accent nodding to Bliss Gym's yellow-black interior beams */}
      <div className="relative z-10 h-1.5 w-full bliss-stripe-bar border-t border-[#242429]" />

      {/* Compact Trust Bar */}
      <div className="relative z-10 border-t border-[#242429] bg-[#0B0B0D]/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-3 gap-x-6">
            {data.trustBadges.map((badge, idx) => {
              const Icon = badgeIcons[idx % badgeIcons.length];
              return (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#F5F5F3]/90"
                >
                  <Icon className="w-4 h-4 text-[#E5A93B] shrink-0" />
                  <span>{badge}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
