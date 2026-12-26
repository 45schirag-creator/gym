import React, { useEffect, useState } from 'react';
import { initialGymData, STORAGE_KEY } from './data/gymData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProgramsSection from './components/ProgramsSection';
import ResultsAndTrainers from './components/ResultsAndTrainers';
import MembershipPlans from './components/MembershipPlans';
import BatchTimings from './components/BatchTimings';
import GoalEstimator from './components/GoalEstimator';
import LocationSection from './components/LocationSection';
import FaqAccordion from './components/FaqAccordion';
import Footer from './components/Footer';
import TrialModal from './components/TrialModal';
import AdminModal from './components/AdminModal';

function loadInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return { ...initialGymData, ...JSON.parse(saved) };
    }
  } catch {
    // Fallback silently if storage is corrupted
  }
  return initialGymData;
}

export default function App() {
  const [gymData, setGymData] = useState(loadInitialState);
  const [trialOpen, setTrialOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  // Sync changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(gymData));
    } catch {
      // Ignore quota errors
    }
  }, [gymData]);

  // Keep page title in sync with live edits
  useEffect(() => {
    const localSuffix = gymData.localName ? ` (${gymData.localName})` : '';
    document.title = `${gymData.gymName}${localSuffix} — ${gymData.tagline}`;
  }, [gymData.gymName, gymData.localName, gymData.tagline]);

  const handleReset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setGymData(initialGymData);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F5F5F3] flex flex-col">
      <Navbar data={gymData} onOpenTrial={() => setTrialOpen(true)} />

      <main className="flex-1">
        <Hero data={gymData} onOpenTrial={() => setTrialOpen(true)} />
        <ProgramsSection data={gymData} />
        <ResultsAndTrainers data={gymData} />
        <MembershipPlans data={gymData} />
        <BatchTimings data={gymData} />
        <GoalEstimator data={gymData} />
        <LocationSection data={gymData} />
        <FaqAccordion data={gymData} />
      </main>

      <Footer data={gymData} onOpenAdmin={() => setAdminOpen(true)} />

      <TrialModal
        isOpen={trialOpen}
        onClose={() => setTrialOpen(false)}
        data={gymData}
      />

      <AdminModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        data={gymData}
        onUpdate={setGymData}
        onReset={handleReset}
      />
    </div>
  );
}
