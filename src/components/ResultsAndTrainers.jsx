import React from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MessageSquareQuote,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
} from 'lucide-react';

export default function ResultsAndTrainers({ data }) {
  const totalReviews = Math.max(1, Number(data.reviewCount) || 109);
  const reviews = data.reviews || [];
  const breakdown = data.ratingBreakdown || [];
  const topics = data.reviewTopics || [];

  return (
    <section
      id="reviews"
      className="py-16 sm:py-24 px-4 sm:px-6 border-b border-[#242429]"
    >
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Google Reviews & Breakdown */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5A93B] mb-2 flex items-center gap-2">
                <Star className="w-3.5 h-3.5 fill-[#E5A93B]" />
                Verified Google Reviews
              </p>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-[#F5F5F3]">
                Loved by Alwar Members
              </h2>
            </div>

            <a
              href={data.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#141417] border border-[#242429] hover:border-[#E5A93B] text-xs font-semibold text-[#F5F5F3] transition-colors self-start md:self-auto"
            >
              <span>Read All {data.reviewCount} Reviews on Google</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#E5A93B]" />
            </a>
          </div>

          {/* Rating Summary Card */}
          <div className="bg-[#141417] border border-[#242429] rounded-lg p-6 sm:p-8 mb-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 text-center lg:text-left lg:border-r lg:border-[#242429] lg:pr-8">
              <div className="font-display text-6xl sm:text-7xl font-extrabold text-[#F5F5F3] leading-none">
                {Number(data.rating).toFixed(1)}
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-1 mt-3 text-[#E5A93B]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#E5A93B]" />
                ))}
              </div>
              <p className="text-sm text-[#9CA3AF] mt-2">
                Based on <strong className="text-[#F5F5F3]">{data.reviewCount}</strong> Google
                Reviews
              </p>
            </div>

            <div className="lg:col-span-4 space-y-2">
              {breakdown.map((row) => {
                const pct = Math.round((row.count / totalReviews) * 100);
                return (
                  <div key={row.stars} className="flex items-center gap-3 text-xs">
                    <span className="w-6 font-semibold text-[#F5F5F3] text-right">
                      {row.stars}★
                    </span>
                    <div className="flex-1 h-2 rounded-full bg-[#0B0B0D] overflow-hidden border border-[#242429]">
                      <div
                        className="h-full bg-[#E5A93B] rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-8 text-[#9CA3AF] tabular-nums">{row.count}</span>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-3">
                Most Mentioned On Google
              </p>
              <div className="flex flex-wrap gap-2">
                {topics.map((topic, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded bg-[#0B0B0D] border border-[#242429] text-[#F5F5F3]/90"
                  >
                    <span>{topic.label}</span>
                    <span className="text-[#E5A93B] font-bold">{topic.count}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Individual Verified Review Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((item) => {
              const starCount = Math.max(1, Math.min(5, Number(item.rating) || 5));
              return (
                <div
                  key={item.id}
                  className="bg-[#141417] border border-[#242429] rounded-lg p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-0.5 text-[#E5A93B]">
                        {[...Array(starCount)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-[#E5A93B]" />
                        ))}
                      </div>
                      {item.tag && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#E5A93B]/15 text-[#E5A93B] border border-[#E5A93B]/25">
                          {item.tag}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-[#F5F5F3]/90 leading-relaxed">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#242429] flex items-end justify-between gap-2">
                    <div>
                      <p className="font-display text-xl font-bold uppercase tracking-wide text-[#F5F5F3]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#9CA3AF] mt-0.5">{item.meta}</p>
                    </div>
                    {item.date && (
                      <span className="text-[11px] text-[#6B7280] shrink-0">{item.date}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Owner & Studio Atmosphere Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-[#141417] border border-[#E5A93B]/40 rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#E5A93B]">
                  <UserCheck className="w-4 h-4" />
                  Leadership &amp; Personal Coaching
                </span>
                {data.ownerNote && (
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded bg-[#0B0B0D] border border-[#242429] text-[#D1D5DB]">
                    {data.ownerNote}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4 mb-5">
                <div className="w-16 h-16 rounded-full bg-[#0B0B0D] border-2 border-[#E5A93B] flex items-center justify-center shrink-0">
                  <span className="font-display text-3xl font-extrabold text-[#E5A93B]">
                    {(data.ownerName || 'M').slice(0, 2).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide text-[#F5F5F3]">
                    {data.ownerName}
                  </h3>
                  <p className="text-sm font-medium text-[#E5A93B]">{data.ownerRole}</p>
                </div>
              </div>

              <ul className="space-y-2.5">
                {(data.ownerHighlights || []).map((line, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-[#F5F5F3]/90 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {data.ownerQuote && (
              <div className="bg-[#0B0B0D] border border-[#242429] rounded-lg p-4 sm:p-5">
                <MessageSquareQuote className="w-4 h-4 text-[#E5A93B] mb-2" />
                <p className="text-sm text-[#D1D5DB] italic leading-relaxed">
                  “{data.ownerQuote}”
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mt-2">
                  — {data.ownerQuoteAuthor}
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            {(data.communityNotes || []).map((note, idx) => {
              const Icon = idx === 0 ? Sparkles : idx === 1 ? Star : ShieldCheck;
              return (
                <div
                  key={idx}
                  className="flex-1 bg-[#141417] border border-[#242429] rounded-lg p-5 flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#0B0B0D] border border-[#242429] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-[#E5A93B]" />
                  </div>
                  <div>
                    <h4 className="font-display text-xl font-bold uppercase tracking-wide text-[#F5F5F3]">
                      {note.title}
                    </h4>
                    <p className="text-sm text-[#9CA3AF] mt-1 leading-relaxed">
                      {note.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
