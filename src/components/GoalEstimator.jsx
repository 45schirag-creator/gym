import React, { useMemo, useState } from 'react';
import { Calculator, Flame, Beef, Activity, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const GOALS = [
  { id: 'Fat Loss', label: 'Fat Loss', calFactor: 26, proteinPerKg: 2.0 },
  { id: 'Zumba & Toning', label: 'Zumba & Tone', calFactor: 28, proteinPerKg: 1.7 },
  { id: 'Muscle Gain', label: 'Muscle Gain', calFactor: 34, proteinPerKg: 1.9 },
  { id: 'Strength', label: 'Strength', calFactor: 31, proteinPerKg: 1.8 },
];

function getBmiCategory(bmi) {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Healthy Range';
  if (bmi < 30) return 'Overweight';
  return 'High BMI';
}

export default function GoalEstimator({ data }) {
  const [goal, setGoal] = useState('Fat Loss');
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(172);

  const metrics = useMemo(() => {
    const w = Math.max(30, Math.min(200, Number(weight) || 70));
    const h = Math.max(120, Math.min(230, Number(height) || 170));
    const selectedGoal = GOALS.find((g) => g.id === goal) || GOALS[0];

    const hMeters = h / 100;
    const bmi = Number((w / (hMeters * hMeters)).toFixed(1));
    const calories = Math.round((w * selectedGoal.calFactor) / 10) * 10;
    const protein = Math.round(w * selectedGoal.proteinPerKg);

    return {
      bmi,
      category: getBmiCategory(bmi),
      calories,
      protein,
    };
  }, [goal, weight, height]);

  const handleWhatsApp = () => {
    const msg = `Hi ${data.gymName} Alwar, I checked my fitness goal on your website:\n• Goal: ${goal}\n• Weight: ${weight} kg | Height: ${height} cm\n• BMI: ${metrics.bmi} (${metrics.category})\n• Est. Daily Calories: ${metrics.calories} kcal\n• Est. Daily Protein: ${metrics.protein}g\n\nPlease suggest the best batch & plan for me!`;
    window.open(buildWhatsAppUrl(data.whatsappNumber, msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="calculator"
      className="py-16 sm:py-24 px-4 sm:px-6 border-b border-[#242429]"
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5A93B] mb-2 flex items-center gap-2">
              <Calculator className="w-3.5 h-3.5" />
              Free Fitness Tool
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-[#F5F5F3]">
              Goal &amp; Protein Estimator
            </h2>
          </div>
          <p className="text-sm text-[#9CA3AF] max-w-sm">
            Get your starting daily calories and protein target in 10 seconds—no signup needed.
          </p>
        </div>

        <div className="bg-[#141417] border border-[#242429] rounded-lg p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Inputs */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-3">
                Select Your Primary Goal
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {GOALS.map((item) => {
                  const active = goal === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setGoal(item.id)}
                      className={`py-3 px-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#E5A93B] text-[#0B0B0D] border-[#E5A93B]'
                          : 'bg-[#0B0B0D] text-[#F5F5F3] border-[#242429] hover:border-[#3A3A42]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="est-weight"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-2"
                >
                  Weight (kg)
                </label>
                <input
                  id="est-weight"
                  type="number"
                  min="30"
                  max="200"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full bg-[#0B0B0D] border border-[#242429] focus:border-[#E5A93B] rounded-lg px-4 py-3 text-[#F5F5F3] text-lg font-semibold outline-none transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="est-height"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-2"
                >
                  Height (cm)
                </label>
                <input
                  id="est-height"
                  type="number"
                  min="120"
                  max="230"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full bg-[#0B0B0D] border border-[#242429] focus:border-[#E5A93B] rounded-lg px-4 py-3 text-[#F5F5F3] text-lg font-semibold outline-none transition-colors"
                />
              </div>
            </div>

            <p className="text-xs text-[#9CA3AF] leading-relaxed">
              Estimated for active workouts (4–6 days/week). Visit {data.ownerName || 'our team'} at{' '}
              {data.shortAddress || 'Bliss Gym'} for a practical workout &amp; habit roadmap.
            </p>
          </div>

          {/* Instant Outputs */}
          <div className="lg:col-span-5 bg-[#0B0B0D] border border-[#242429] rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-1 gap-4">
              <div className="flex items-center justify-between pb-3.5 border-b border-[#242429]">
                <div className="flex items-center gap-2.5 text-sm text-[#9CA3AF]">
                  <Activity className="w-4 h-4 text-[#E5A93B]" />
                  <span>BMI Category</span>
                </div>
                <div className="text-right">
                  <span className="font-display text-2xl font-bold text-[#F5F5F3] mr-2">
                    {metrics.bmi}
                  </span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#141417] border border-[#242429] text-[#E5A93B]">
                    {metrics.category}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pb-3.5 border-b border-[#242429]">
                <div className="flex items-center gap-2.5 text-sm text-[#9CA3AF]">
                  <Flame className="w-4 h-4 text-[#E5A93B]" />
                  <span>Est. Daily Calories</span>
                </div>
                <span className="font-display text-3xl font-bold text-[#F5F5F3]">
                  {metrics.calories.toLocaleString('en-IN')}{' '}
                  <span className="text-sm font-sans font-medium text-[#9CA3AF]">kcal</span>
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-sm text-[#9CA3AF]">
                  <Beef className="w-4 h-4 text-[#E5A93B]" />
                  <span>Daily Protein Target</span>
                </div>
                <span className="font-display text-3xl font-bold text-[#E5A93B]">
                  {metrics.protein}{' '}
                  <span className="text-sm font-sans font-medium text-[#9CA3AF]">g / day</span>
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleWhatsApp}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#E5A93B] hover:bg-[#F0B84F] text-[#0B0B0D] font-bold text-sm px-4 py-3.5 rounded-lg transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Share Goal &amp; Ask Best Plan on WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
