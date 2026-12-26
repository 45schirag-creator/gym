import React, { useState } from 'react';
import { X, MessageCircle, ShieldCheck, Phone } from 'lucide-react';
import { buildTelUrl, buildWhatsAppUrl } from '../utils/whatsapp';

export default function TrialModal({ isOpen, onClose, data }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('All-Rounder (Gym + Zumba + Yoga)');
  const [slot, setSlot] = useState('Morning (5:00 AM – 11:00 AM)');

  if (!isOpen) return null;

  const openSlots = [
    'Morning (5:00 AM – 11:00 AM)',
    'Evening (3:00 PM – 10:00 PM)',
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `Hi ${data.gymName} Alwar, I'd like to book a *Free Trial Visit*!\n• Name: ${name.trim()}\n• Phone: ${phone.trim()}\n• Interested In: ${interest}\n• Preferred Session: ${slot}\n\nPlease confirm when I can visit at Kala Kuan.`;
    window.open(buildWhatsAppUrl(data.whatsappNumber, msg), '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#141417] border border-[#242429] rounded-lg p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5A93B] mb-1">
              Zero Obligation • Kala Kuan, Alwar
            </p>
            <h3 className="font-display text-3xl font-bold uppercase tracking-wide text-[#F5F5F3]">
              Book Free Trial Visit
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg bg-[#0B0B0D] border border-[#242429] text-[#9CA3AF] hover:text-[#F5F5F3] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Rahul Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#0B0B0D] border border-[#242429] focus:border-[#E5A93B] rounded-lg px-3.5 py-2.5 text-sm text-[#F5F5F3] placeholder:text-[#55555F] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1.5">
              Phone / WhatsApp Number
            </label>
            <input
              type="tel"
              required
              placeholder="e.g. 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-[#0B0B0D] border border-[#242429] focus:border-[#E5A93B] rounded-lg px-3.5 py-2.5 text-sm text-[#F5F5F3] placeholder:text-[#55555F] outline-none"
            />
          </div>

          <div className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1.5">
                Interested In
              </label>
              <select
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full bg-[#0B0B0D] border border-[#242429] focus:border-[#E5A93B] rounded-lg px-3 py-2.5 text-sm text-[#F5F5F3] outline-none"
              >
                <option value="All-Rounder (Gym + Zumba + Yoga)">
                  All-Rounder (Gym + Zumba + Yoga)
                </option>
                <option value="Strength & Weight Training">
                  Strength &amp; Weight Training
                </option>
                <option value="Zumba / Dance Fitness">Zumba / Dance Fitness</option>
                <option value="Yoga & Step Aerobics">Yoga &amp; Step Aerobics</option>
                <option value="Fat Loss & Cardio">Fat Loss &amp; Cardio</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1.5">
                Preferred Session (Mon–Sat)
              </label>
              <select
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="w-full bg-[#0B0B0D] border border-[#242429] focus:border-[#E5A93B] rounded-lg px-3 py-2.5 text-sm text-[#F5F5F3] outline-none"
              >
                {openSlots.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-[#E5A93B] hover:bg-[#F0B84F] text-[#0B0B0D] font-bold text-sm px-4 py-3.5 rounded-lg transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            Confirm Visit on WhatsApp
          </button>

          <a
            href={buildTelUrl(data.whatsappNumber)}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#0B0B0D] hover:bg-[#1B1B20] border border-[#242429] text-[#F5F5F3] font-semibold text-xs px-4 py-2.5 rounded-lg transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#E5A93B]" />
            Or Call Directly: {data.phoneDisplay}
          </a>

          <p className="text-[11px] text-[#9CA3AF] flex items-center justify-center gap-1.5 pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#E5A93B]" />
            No spam. Opens WhatsApp directly with {data.ownerName || data.gymName}.
          </p>
        </form>
      </div>
    </div>
  );
}
