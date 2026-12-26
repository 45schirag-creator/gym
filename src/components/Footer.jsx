import React from 'react';
import {
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Phone,
  MessageCircle,
  Lock,
  ExternalLink,
} from 'lucide-react';
import { buildTelUrl, buildWhatsAppUrl } from '../utils/whatsapp';

export default function Footer({ data, onOpenAdmin }) {
  const quickWaUrl = buildWhatsAppUrl(
    data.whatsappNumber,
    `Hi ${data.gymName} Alwar, I'd like to know about membership fees and class timings.`
  );

  return (
    <>
      <footer className="bg-[#0B0B0D] pt-14 pb-24 md:pb-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#242429]">
            {/* Brand */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#141417] border border-[#E5A93B]/60 flex items-center justify-center">
                  <span className="font-display text-xl font-extrabold text-[#E5A93B] leading-none">
                    B
                  </span>
                </div>
                <div>
                  <span className="block font-display text-2xl font-bold uppercase tracking-wider text-[#F5F5F3] leading-none">
                    {data.gymName}
                  </span>
                  {data.localName && (
                    <span className="block font-hindi text-xs text-[#9CA3AF] mt-0.5">
                      {data.localName} • {data.ownerName}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm text-[#9CA3AF] max-w-sm leading-relaxed">
                {data.tagline} Strength training, cardio, Zumba, yoga, Tabata &amp; step
                aerobics—rated {Number(data.rating).toFixed(1)}★ by {data.reviewCount} Google
                reviewers.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={data.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#141417] border border-[#242429] hover:border-[#E5A93B] text-xs font-medium text-[#F5F5F3] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#E5A93B]" />
                  {data.instagramHandle}
                </a>
                {data.facebookUrl && (
                  <a
                    href={data.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#141417] border border-[#242429] hover:border-[#E5A93B] text-xs font-medium text-[#F5F5F3] transition-colors"
                  >
                    <Facebook className="w-3.5 h-3.5 text-[#E5A93B]" />
                    Facebook
                  </a>
                )}
                <a
                  href={buildTelUrl(data.whatsappNumber)}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#141417] border border-[#242429] hover:border-[#E5A93B] text-xs font-medium text-[#F5F5F3] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E5A93B]" />
                  {data.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Address & Maps */}
            <div className="md:col-span-4 space-y-3">
              <h3 className="font-display text-lg font-bold uppercase tracking-wider text-[#F5F5F3]">
                Location
              </h3>
              <p className="text-sm text-[#9CA3AF] flex items-start gap-2.5 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
                <span>{data.address}</span>
              </p>
              <a
                href={data.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93B] hover:underline"
              >
                Open in Google Maps ({data.plusCode})
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Hours */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="font-display text-lg font-bold uppercase tracking-wider text-[#F5F5F3]">
                Studio Hours
              </h3>
              <div className="text-sm text-[#9CA3AF] flex items-start gap-2.5 leading-relaxed">
                <Clock className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p>Mon–Sat: 5:00 AM – 11:00 AM</p>
                  <p>Mon–Sat: 3:00 PM – 10:00 PM</p>
                  <p className="text-[#6B7280]">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA3AF]">
            <p>
              © {new Date().getFullYear()} {data.gymName} ({data.localName}), Alwar. All rights
              reserved.
            </p>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 text-[#6B7280] hover:text-[#E5A93B] transition-colors cursor-pointer"
            >
              <Lock className="w-3 h-3" />
              Owner Admin
            </button>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Call + WhatsApp Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#0B0B0D]/95 backdrop-blur-md border-t border-[#242429] px-3 py-2.5 grid grid-cols-2 gap-2.5">
        <a
          href={buildTelUrl(data.whatsappNumber)}
          className="inline-flex items-center justify-center gap-2 bg-[#141417] border border-[#242429] text-[#F5F5F3] font-semibold text-xs py-3 rounded-lg"
        >
          <Phone className="w-4 h-4 text-[#E5A93B]" />
          Call Now
        </a>
        <a
          href={quickWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-[#E5A93B] hover:bg-[#F0B84F] text-[#0B0B0D] font-bold text-xs py-3 rounded-lg"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
      </div>
    </>
  );
}
