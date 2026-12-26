import React, { useEffect, useState } from 'react';
import { CalendarDays, Clock, Users } from 'lucide-react';
import { getGymLiveStatus } from '../utils/whatsapp';

function getStatusStyle(status) {
  const s = (status || '').toLowerCase();
  if (s.includes('open')) {
    return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25';
  }
  if (s.includes('closed') || s.includes('break')) {
    return 'bg-[#1B1B20] text-[#9CA3AF] border-[#2E2E35]';
  }
  if (s.includes('peak')) {
    return 'bg-[#E5A93B]/15 text-[#E5A93B] border-[#E5A93B]/30';
  }
  return 'bg-[#0B0B0D] text-[#F5F5F3] border-[#242429]';
}

export default function BatchTimings({ data }) {
  const [liveStatus, setLiveStatus] = useState(() => getGymLiveStatus());

  useEffect(() => {
    const id = setInterval(() => setLiveStatus(getGymLiveStatus()), 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="timings"
      className="py-16 sm:py-24 px-4 sm:px-6 border-b border-[#242429]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5A93B] mb-2 flex items-center gap-2">
              <Clock className="w-3.5 h-3.5" />
              Verified Google Hours (IST)
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-[#F5F5F3]">
              Studio Timings
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-[#141417] border border-[#242429] text-xs sm:text-sm">
            <span
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                liveStatus.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-[#E5A93B]'
              }`}
            />
            <div>
              <span className="font-bold text-[#F5F5F3]">{liveStatus.label}</span>
              <span className="text-[#9CA3AF] ml-2">{liveStatus.detail}</span>
            </div>
          </div>
        </div>

        <div className="bg-[#141417] border border-[#242429] rounded-lg overflow-hidden divide-y divide-[#242429]">
          {data.timings.map((slot) => {
            const isClosedSlot = (slot.status || '').toLowerCase().includes('closed');
            return (
              <div
                key={slot.id}
                className={`p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                  isClosedSlot ? 'bg-[#111114]' : 'hover:bg-[#19191E]'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3
                      className={`font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide ${
                        isClosedSlot ? 'text-[#9CA3AF]' : 'text-[#F5F5F3]'
                      }`}
                    >
                      {slot.batchName}
                    </h3>
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded border ${getStatusStyle(
                        slot.status
                      )}`}
                    >
                      {slot.status}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#9CA3AF] flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#E5A93B]" />
                      {slot.audience}
                    </span>
                    {slot.days && (
                      <span className="inline-flex items-center gap-1 text-[#6B7280]">
                        • <CalendarDays className="w-3 h-3" /> {slot.days}
                      </span>
                    )}
                  </p>

                  {slot.note && (
                    <p className="text-xs text-[#6B7280]">{slot.note}</p>
                  )}
                </div>

                <div className="sm:text-right shrink-0">
                  <span
                    className={`font-display text-2xl sm:text-3xl font-bold tracking-wide ${
                      isClosedSlot ? 'text-[#6B7280]' : 'text-[#E5A93B]'
                    }`}
                  >
                    {slot.hours}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#9CA3AF] px-1">
          <span>
            Typical workout duration: <strong className="text-[#F5F5F3]">{data.typicalVisit || '30 min – 1.5 hr'}</strong>
          </span>
          <span>Holiday timings (e.g. festivals) may vary — call or WhatsApp before visiting.</span>
        </div>
      </div>
    </section>
  );
}
