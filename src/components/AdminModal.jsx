import React, { useState } from 'react';
import {
  X,
  Lock,
  Settings,
  CreditCard,
  Clock,
  Star,
  Copy,
  Check,
  RotateCcw,
  Plus,
  Trash2,
} from 'lucide-react';
import { STORAGE_KEY } from '../data/gymData';

const TABS = [
  { id: 'general', label: 'General', icon: Settings },
  { id: 'plans', label: 'Plans & Fees', icon: CreditCard },
  { id: 'timings', label: 'Timings', icon: Clock },
  { id: 'reviews', label: 'Reviews', icon: Star },
];

const STATUS_OPTIONS = ['Open Mon–Sat', 'Peak Energy', 'Closed'];

export default function AdminModal({ isOpen, onClose, data, onUpdate, onReset }) {
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [activeTab, setActiveTab] = useState('general');
  const [copied, setCopied] = useState(false);

  // Draft forms for adding new items
  const [newPlan, setNewPlan] = useState({
    name: '',
    price: '',
    originalPrice: '',
    priceLabel: 'Affordable Rate',
    durationDays: '30',
    badge: '',
    description: '',
    featuresText: 'Full gym access\nCardio zone access',
  });

  const [newReview, setNewReview] = useState({
    name: '',
    rating: '5',
    tag: 'Google Review',
    date: 'Just now',
    quote: '',
  });

  if (!isOpen) return null;

  const handleClose = () => {
    setPinError('');
    setPinInput('');
    onClose();
  };

  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (pinInput === String(data.adminPin || '1234')) {
      setUnlocked(true);
      setPinError('');
      setPinInput('');
    } else {
      setPinError('Incorrect PIN. Check src/data/gymData.js (default: 1234).');
    }
  };

  const updateField = (key, value) => {
    onUpdate({ ...data, [key]: value });
  };

  // Plans Handlers
  const updatePlan = (id, field, value) => {
    onUpdate({
      ...data,
      plans: data.plans.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    });
  };

  const deletePlan = (id) => {
    onUpdate({
      ...data,
      plans: data.plans.filter((p) => p.id !== id),
    });
  };

  const addPlan = (e) => {
    e.preventDefault();
    if (!newPlan.name.trim()) return;
    const item = {
      id: `plan-${Date.now()}`,
      name: newPlan.name.trim(),
      badge: newPlan.badge.trim(),
      highlighted: false,
      durationDays: Number(newPlan.durationDays) || 30,
      originalPrice: Number(newPlan.originalPrice) || 0,
      price: Number(newPlan.price) || 0,
      priceLabel: newPlan.priceLabel.trim() || 'Affordable Rate',
      description: newPlan.description.trim() || 'Custom Bliss Gym membership plan.',
      features: newPlan.featuresText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    onUpdate({ ...data, plans: [...data.plans, item] });
    setNewPlan({
      name: '',
      price: '',
      originalPrice: '',
      priceLabel: 'Affordable Rate',
      durationDays: '30',
      badge: '',
      description: '',
      featuresText: 'Full gym access\nCardio zone access',
    });
  };

  // Timings Handlers
  const updateTiming = (id, field, value) => {
    onUpdate({
      ...data,
      timings: data.timings.map((t) => (t.id === id ? { ...t, [field]: value } : t)),
    });
  };

  // Reviews Handlers
  const addReview = (e) => {
    e.preventDefault();
    if (!newReview.name.trim() || !newReview.quote.trim()) return;
    const existing = data.reviews || [];
    onUpdate({
      ...data,
      reviews: [
        ...existing,
        {
          id: `rev-${Date.now()}`,
          name: newReview.name.trim(),
          rating: Number(newReview.rating) || 5,
          date: newReview.date.trim() || 'Recently',
          meta: 'Google Review',
          tag: newReview.tag.trim() || 'Verified Member',
          quote: newReview.quote.trim(),
        },
      ],
    });
    setNewReview({
      name: '',
      rating: '5',
      tag: 'Google Review',
      date: 'Just now',
      quote: '',
    });
  };

  const deleteReview = (id) => {
    onUpdate({
      ...data,
      reviews: (data.reviews || []).filter((r) => r.id !== id),
    });
  };

  const handleCopyData = async () => {
    const output = `export const initialGymData = ${JSON.stringify(
      data,
      null,
      2
    )};\n\nexport const STORAGE_KEY = '${STORAGE_KEY}';\n`;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt('Copy updated gymData.js content:', output);
    }
  };

  const handleReset = () => {
    if (window.confirm('Reset all live edits back to default Bliss Gym data?')) {
      onReset();
    }
  };

  // PIN Gate View
  if (!unlocked) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={handleClose}
      >
        <div
          className="w-full max-w-sm bg-[#141417] border border-[#242429] rounded-lg p-6 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <Lock className="w-4 h-4 text-[#E5A93B]" />
              <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#F5F5F3]">
                Owner Admin
              </h3>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="p-1.5 rounded-lg bg-[#0B0B0D] border border-[#242429] text-[#9CA3AF] hover:text-[#F5F5F3] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1.5">
                Enter Owner PIN
              </label>
              <input
                type="password"
                autoFocus
                placeholder="••••"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                className="w-full bg-[#0B0B0D] border border-[#242429] focus:border-[#E5A93B] rounded-lg px-4 py-3 text-center tracking-[0.4em] text-lg text-[#F5F5F3] outline-none"
              />
              {pinError && <p className="text-xs text-red-400 mt-2">{pinError}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-[#E5A93B] hover:bg-[#F0B84F] text-[#0B0B0D] font-bold text-sm py-3 rounded-lg transition-colors cursor-pointer"
            >
              Unlock Panel
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Unlocked Admin Drawer
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-[#0B0B0D] border-l border-[#242429] h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#242429] flex items-center justify-between bg-[#141417]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E5A93B]">
              Live Editor • Auto-Saved to Browser
            </p>
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-[#F5F5F3]">
              {data.gymName} Admin Panel
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-2 rounded-lg bg-[#0B0B0D] border border-[#242429] text-[#9CA3AF] hover:text-[#F5F5F3] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-5 py-3 border-b border-[#242429] flex gap-2 overflow-x-auto bg-[#141417]/60">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#E5A93B] text-[#0B0B0D] border-[#E5A93B]'
                    : 'bg-[#0B0B0D] text-[#9CA3AF] border-[#242429] hover:text-[#F5F5F3]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* GENERAL SETTINGS */}
          {activeTab === 'general' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1.5">
                    Gym Name
                  </label>
                  <input
                    type="text"
                    value={data.gymName}
                    onChange={(e) => updateField('gymName', e.target.value)}
                    className="w-full bg-[#141417] border border-[#242429] focus:border-[#E5A93B] rounded-lg px-3.5 py-2.5 text-sm text-[#F5F5F3] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1.5">
                    Owner Name
                  </label>
                  <input
                    type="text"
                    value={data.ownerName || ''}
                    onChange={(e) => updateField('ownerName', e.target.value)}
                    className="w-full bg-[#141417] border border-[#242429] focus:border-[#E5A93B] rounded-lg px-3.5 py-2.5 text-sm text-[#F5F5F3] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1.5">
                    WhatsApp Number (digits only)
                  </label>
                  <input
                    type="text"
                    value={data.whatsappNumber}
                    onChange={(e) => updateField('whatsappNumber', e.target.value)}
                    className="w-full bg-[#141417] border border-[#242429] focus:border-[#E5A93B] rounded-lg px-3.5 py-2.5 text-sm text-[#F5F5F3] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1.5">
                    Phone Display
                  </label>
                  <input
                    type="text"
                    value={data.phoneDisplay}
                    onChange={(e) => updateField('phoneDisplay', e.target.value)}
                    className="w-full bg-[#141417] border border-[#242429] focus:border-[#E5A93B] rounded-lg px-3.5 py-2.5 text-sm text-[#F5F5F3] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1.5">
                  Full Address
                </label>
                <input
                  type="text"
                  value={data.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  className="w-full bg-[#141417] border border-[#242429] focus:border-[#E5A93B] rounded-lg px-3.5 py-2.5 text-sm text-[#F5F5F3] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1.5">
                  Announcement Bar Text
                </label>
                <input
                  type="text"
                  value={data.announcementText}
                  onChange={(e) => updateField('announcementText', e.target.value)}
                  className="w-full bg-[#141417] border border-[#242429] focus:border-[#E5A93B] rounded-lg px-3.5 py-2.5 text-sm text-[#F5F5F3] outline-none"
                />
                <label className="inline-flex items-center gap-2 mt-2 text-xs text-[#9CA3AF] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(data.announcementEnabled)}
                    onChange={(e) => updateField('announcementEnabled', e.target.checked)}
                    className="accent-[#E5A93B]"
                  />
                  Show top announcement bar
                </label>
              </div>
            </div>
          )}

          {/* PLANS MANAGER */}
          {activeTab === 'plans' && (
            <div className="space-y-5">
              <p className="text-xs text-[#9CA3AF] bg-[#141417] border border-[#242429] rounded-lg p-3">
                Leave <strong className="text-[#F5F5F3]">Price (₹)</strong> as{' '}
                <strong className="text-[#E5A93B]">0</strong> to show the Label text (e.g.
                “Affordable Rate” / “Ask Latest Offer”). Enter a real ₹ amount anytime to show
                exact pricing &amp; ₹/day automatically.
              </p>

              <div className="space-y-3">
                {data.plans.map((plan) => (
                  <div
                    key={plan.id}
                    className="bg-[#141417] border border-[#242429] rounded-lg p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={plan.name}
                        onChange={(e) => updatePlan(plan.id, 'name', e.target.value)}
                        className="font-display text-xl font-bold uppercase bg-transparent border-b border-transparent focus:border-[#E5A93B] text-[#F5F5F3] outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => deletePlan(plan.id)}
                        className="p-1.5 rounded bg-[#0B0B0D] border border-[#242429] text-red-400 hover:border-red-400/50 cursor-pointer"
                        title="Delete plan"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      <div>
                        <label className="text-[10px] uppercase text-[#9CA3AF]">Price (₹)</label>
                        <input
                          type="number"
                          value={plan.price}
                          onChange={(e) => updatePlan(plan.id, 'price', Number(e.target.value))}
                          className="w-full mt-1 bg-[#0B0B0D] border border-[#242429] rounded px-2.5 py-1.5 text-xs text-[#F5F5F3] outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase text-[#9CA3AF]">Original (₹)</label>
                        <input
                          type="number"
                          value={plan.originalPrice}
                          onChange={(e) =>
                            updatePlan(plan.id, 'originalPrice', Number(e.target.value))
                          }
                          className="w-full mt-1 bg-[#0B0B0D] border border-[#242429] rounded px-2.5 py-1.5 text-xs text-[#F5F5F3] outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase text-[#9CA3AF]">Label (if ₹0)</label>
                        <input
                          type="text"
                          value={plan.priceLabel || ''}
                          placeholder="Affordable Rate"
                          onChange={(e) => updatePlan(plan.id, 'priceLabel', e.target.value)}
                          className="w-full mt-1 bg-[#0B0B0D] border border-[#242429] rounded px-2.5 py-1.5 text-xs text-[#F5F5F3] outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase text-[#9CA3AF]">Badge</label>
                        <input
                          type="text"
                          value={plan.badge}
                          placeholder="Popular"
                          onChange={(e) => updatePlan(plan.id, 'badge', e.target.value)}
                          className="w-full mt-1 bg-[#0B0B0D] border border-[#242429] rounded px-2.5 py-1.5 text-xs text-[#F5F5F3] outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add New Plan */}
              <form
                onSubmit={addPlan}
                className="bg-[#141417] border border-dashed border-[#242429] rounded-lg p-4 space-y-3"
              >
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#E5A93B] flex items-center gap-1.5">
                  <Plus className="w-3.5 h-3.5" /> Add Membership Plan
                </h4>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    placeholder="Plan Name (e.g. Quarterly)"
                    value={newPlan.name}
                    onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })}
                    className="bg-[#0B0B0D] border border-[#242429] rounded px-3 py-2 text-xs text-[#F5F5F3] outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Badge (optional)"
                    value={newPlan.badge}
                    onChange={(e) => setNewPlan({ ...newPlan, badge: e.target.value })}
                    className="bg-[#0B0B0D] border border-[#242429] rounded px-3 py-2 text-xs text-[#F5F5F3] outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Price (₹, 0 = Ask)"
                    value={newPlan.price}
                    onChange={(e) => setNewPlan({ ...newPlan, price: e.target.value })}
                    className="bg-[#0B0B0D] border border-[#242429] rounded px-3 py-2 text-xs text-[#F5F5F3] outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Days (e.g. 90)"
                    value={newPlan.durationDays}
                    onChange={(e) => setNewPlan({ ...newPlan, durationDays: e.target.value })}
                    className="bg-[#0B0B0D] border border-[#242429] rounded px-3 py-2 text-xs text-[#F5F5F3] outline-none"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Features (one per line)"
                  value={newPlan.featuresText}
                  onChange={(e) => setNewPlan({ ...newPlan, featuresText: e.target.value })}
                  className="w-full bg-[#0B0B0D] border border-[#242429] rounded px-3 py-2 text-xs text-[#F5F5F3] outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#E5A93B] hover:bg-[#F0B84F] text-[#0B0B0D] font-bold text-xs px-4 py-2 rounded-lg cursor-pointer"
                >
                  Add Plan
                </button>
              </form>
            </div>
          )}

          {/* TIMINGS */}
          {activeTab === 'timings' && (
            <div className="space-y-3">
              {data.timings.map((slot) => (
                <div
                  key={slot.id}
                  className="bg-[#141417] border border-[#242429] rounded-lg p-4 space-y-3"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase text-[#9CA3AF]">Session Name</label>
                      <input
                        type="text"
                        value={slot.batchName}
                        onChange={(e) => updateTiming(slot.id, 'batchName', e.target.value)}
                        className="w-full mt-1 bg-[#0B0B0D] border border-[#242429] rounded px-2.5 py-1.5 text-xs text-[#F5F5F3] outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase text-[#9CA3AF]">Hours</label>
                      <input
                        type="text"
                        value={slot.hours}
                        onChange={(e) => updateTiming(slot.id, 'hours', e.target.value)}
                        className="w-full mt-1 bg-[#0B0B0D] border border-[#242429] rounded px-2.5 py-1.5 text-xs text-[#F5F5F3] outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {STATUS_OPTIONS.map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => updateTiming(slot.id, 'status', status)}
                        className={`text-[11px] font-semibold px-2.5 py-1 rounded border cursor-pointer transition-colors ${
                          slot.status === status
                            ? 'bg-[#E5A93B] text-[#0B0B0D] border-[#E5A93B]'
                            : 'bg-[#0B0B0D] text-[#9CA3AF] border-[#242429] hover:text-[#F5F5F3]'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* REVIEWS */}
          {activeTab === 'reviews' && (
            <div className="space-y-4">
              {(data.reviews || []).map((r) => (
                <div
                  key={r.id}
                  className="bg-[#141417] border border-[#242429] rounded-lg p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#F5F5F3]">
                      {r.name}{' '}
                      <span className="text-[#E5A93B] text-xs font-medium ml-1">
                        {r.rating}★ • {r.tag}
                      </span>
                    </p>
                    <p className="text-xs text-[#9CA3AF] line-clamp-1">{r.quote}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteReview(r.id)}
                    className="p-1.5 rounded bg-[#0B0B0D] border border-[#242429] text-red-400 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}

              <form
                onSubmit={addReview}
                className="bg-[#141417] border border-dashed border-[#242429] rounded-lg p-4 space-y-2.5"
              >
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#E5A93B] flex items-center gap-1.5">
                  <Plus className="w-3.5 h-3.5" /> Add Google Review
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Reviewer Name"
                    value={newReview.name}
                    onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                    className="bg-[#0B0B0D] border border-[#242429] rounded px-2.5 py-1.5 text-xs text-[#F5F5F3] outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Tag (e.g. Zumba Classes)"
                    value={newReview.tag}
                    onChange={(e) => setNewReview({ ...newReview, tag: e.target.value })}
                    className="bg-[#0B0B0D] border border-[#242429] rounded px-2.5 py-1.5 text-xs text-[#F5F5F3] outline-none"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Exact customer review text"
                  value={newReview.quote}
                  onChange={(e) => setNewReview({ ...newReview, quote: e.target.value })}
                  className="w-full bg-[#0B0B0D] border border-[#242429] rounded px-2.5 py-1.5 text-xs text-[#F5F5F3] outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#E5A93B] text-[#0B0B0D] font-bold text-xs px-3 py-1.5 rounded cursor-pointer"
                >
                  + Add Review
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Data Controls Footer */}
        <div className="p-4 border-t border-[#242429] bg-[#141417] flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={handleCopyData}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-[#E5A93B] hover:bg-[#F0B84F] text-[#0B0B0D] font-bold text-xs py-2.5 px-4 rounded-lg transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied gymData.js!' : 'Copy Updated gymData.js'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 bg-[#0B0B0D] hover:bg-[#1B1B20] border border-[#242429] text-[#9CA3AF] hover:text-[#F5F5F3] font-semibold text-xs py-2.5 px-4 rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset to Default
          </button>
        </div>
      </div>
    </div>
  );
}
