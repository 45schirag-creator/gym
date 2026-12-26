import React from 'react';
import { Check, MessageCircle, Smartphone } from 'lucide-react';
import { buildWhatsAppUrl, calcPerDayCost, formatINR } from '../utils/whatsapp';

export default function MembershipPlans({ data }) {
  const handleSelectPlan = (plan) => {
    const hasPrice = Number(plan.price) > 0;
    const priceSnippet = hasPrice
      ? ` (${formatINR(plan.price)} — just ₹${calcPerDayCost(plan.price, plan.durationDays)}/day)`
      : '';
    const msg = `Hi ${data.gymName} Alwar, I'm interested in the *${plan.name}* option${priceSnippet}. Please share today's membership fee, current offers, and best batch timing.`;
    window.open(buildWhatsAppUrl(data.whatsappNumber, msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="plans"
      className="py-16 sm:py-24 px-4 sm:px-6 border-b border-[#242429]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5A93B] mb-2">
            Honest &amp; Affordable Local Pricing
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-[#F5F5F3]">
            Membership Options
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#9CA3AF]">
            Choose the training mix that fits your routine. Praised by Alwar members for
            genuinely affordable fees—message us for today’s exact rate &amp; combo offers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {data.plans.map((plan) => {
            const hasPrice = Number(plan.price) > 0;
            const perDay = hasPrice ? calcPerDayCost(plan.price, plan.durationDays) : 0;
            const isPopular = plan.highlighted;

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-lg p-6 sm:p-7 border transition-colors ${
                  isPopular
                    ? 'bg-[#18181D] border-[#E5A93B] shadow-[0_0_0_1px_rgba(229,169,59,0.2)]'
                    : 'bg-[#141417] border-[#242429] hover:border-[#34343C]'
                }`}
              >
                <div>
                  {/* Header + Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4 min-h-[26px]">
                    <h3 className="font-display text-3xl font-bold uppercase tracking-wide text-[#F5F5F3]">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shrink-0 ${
                          isPopular
                            ? 'bg-[#E5A93B] text-[#0B0B0D]'
                            : 'bg-[#0B0B0D] text-[#E5A93B] border border-[#242429]'
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  {/* Price OR Honest Inquiry Label */}
                  {hasPrice ? (
                    <>
                      <div className="mb-2 flex items-baseline gap-2.5 flex-wrap">
                        <span className="font-display text-5xl font-extrabold text-[#F5F5F3]">
                          {formatINR(plan.price)}
                        </span>
                        {Number(plan.originalPrice) > Number(plan.price) && (
                          <span className="text-base text-[#9CA3AF] line-through">
                            {formatINR(plan.originalPrice)}
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-semibold text-[#E5A93B] uppercase tracking-wider mb-4">
                        Just ₹{perDay}/day • {plan.durationDays} Days Access
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="mb-2">
                        <span className="font-display text-4xl font-extrabold uppercase tracking-wide text-[#F5F5F3]">
                          {plan.priceLabel || 'Affordable Rate'}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#E5A93B] uppercase tracking-wider mb-4">
                        WhatsApp or Visit for Latest Fee
                      </p>
                    </>
                  )}

                  <p className="text-sm text-[#9CA3AF] mb-6 leading-relaxed">
                    {plan.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {(plan.features || []).map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#F5F5F3]/90"
                      >
                        <Check className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectPlan(plan)}
                  className={`w-full inline-flex items-center justify-center gap-2 font-bold text-sm px-4 py-3.5 rounded-lg transition-colors cursor-pointer ${
                    isPopular
                      ? 'bg-[#E5A93B] hover:bg-[#F0B84F] text-[#0B0B0D]'
                      : 'bg-[#0B0B0D] hover:bg-[#1F1F25] border border-[#242429] hover:border-[#E5A93B] text-[#F5F5F3]'
                  }`}
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  {hasPrice ? 'Lock This Plan on WhatsApp' : 'Get Latest Fee on WhatsApp'}
                </button>
              </div>
            );
          })}
        </div>

        <p className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#9CA3AF]">
          <span className="inline-flex items-center gap-1.5">
            <Smartphone className="w-4 h-4 text-[#E5A93B]" />
            Google Pay &amp; NFC mobile payments accepted at reception
          </span>
          <span className="hidden sm:inline text-[#3A3A42]">•</span>
          <span>Exact prices can also be edited live via Admin Panel</span>
        </p>
      </div>
    </section>
  );
}
