import React from 'react';
import {
  Activity,
  Dumbbell,
  Flame,
  HeartPulse,
  MessageCircle,
  Music2,
  Sparkles,
  Zap,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const PROGRAM_ICONS = {
  strength: Dumbbell,
  zumba: Music2,
  yoga: Sparkles,
  tabata: Zap,
  cardio: HeartPulse,
  functional: Activity,
};

export default function ProgramsSection({ data }) {
  const handleAskProgram = (program) => {
    const msg = `Hi ${data.gymName}, I'd like to know timings and fees for *${program.title}* at your Kala Kuan, Alwar studio.`;
    window.open(buildWhatsAppUrl(data.whatsappNumber, msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="programs"
      className="py-16 sm:py-24 px-4 sm:px-6 border-b border-[#242429]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5A93B] mb-2 flex items-center gap-2">
              <Flame className="w-3.5 h-3.5" />
              All-Rounder Fitness Centre
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-[#F5F5F3]">
              Everything Under One Roof
            </h2>
          </div>
          <p className="text-sm text-[#9CA3AF] max-w-md leading-relaxed">
            Whether you want heavy lifting, high-energy Zumba dance, calming yoga, or fat-burning
            Tabata—Bliss Gym brings every workout style together in Alwar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {(data.programs || []).map((program) => {
            const Icon = PROGRAM_ICONS[program.id] || Dumbbell;
            return (
              <div
                key={program.id}
                className="group bg-[#141417] border border-[#242429] hover:border-[#E5A93B]/60 rounded-lg p-6 flex flex-col justify-between transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-lg bg-[#0B0B0D] border border-[#242429] group-hover:border-[#E5A93B]/50 flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5 text-[#E5A93B]" />
                    </div>
                    {program.tag && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-[#0B0B0D] border border-[#242429] text-[#E5A93B]">
                        {program.tag}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#F5F5F3]">
                    {program.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#9CA3AF] leading-relaxed">
                    {program.description}
                  </p>

                  {program.highlights && program.highlights.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {program.highlights.map((h, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-medium px-2.5 py-1 rounded bg-[#0B0B0D] text-[#D1D5DB] border border-[#242429]/80"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleAskProgram(program)}
                  className="mt-6 pt-4 border-t border-[#242429] w-full flex items-center justify-between text-xs font-semibold text-[#E5A93B] hover:text-[#F0B84F] transition-colors cursor-pointer"
                >
                  <span>Ask Timings &amp; Fee on WhatsApp</span>
                  <MessageCircle className="w-4 h-4 shrink-0" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
