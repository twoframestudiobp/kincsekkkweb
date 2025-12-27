
"use client";

import React, { useState, useEffect } from 'react';
import { Page, Program, Founder, Announcement } from '../types';
import { INITIAL_PROGRAMS, DEFAULT_FOUNDERS } from '../constants';
import Navbar from '../components/Navbar';
import Home from '../components/Home';
import ProgramsPage from '../components/ProgramsPage';
import AdminPanel from '../components/AdminPanel';
import Chatbot from '../components/Chatbot';
import Footer from '../components/Footer';
import CookieConsent from '../components/CookieConsent';
import LegalPage from '../components/LegalPage';

export default function App() {
  const [isClient, setIsClient] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [programs, setPrograms] = useState<Program[]>(INITIAL_PROGRAMS);
  const [founders, setFounders] = useState<{ edina: Founder, zita: Founder }>(DEFAULT_FOUNDERS);
  const [announcement, setAnnouncement] = useState<Announcement>({
    text: 'Szeretettel várunk mindenkit az új tavaszi foglalkozásainkon! ✨',
    isActive: true,
    type: 'info'
  });

  // Csak a kliensen futó inicializálás
  useEffect(() => {
    setIsClient(true);
    
    const savedPrograms = localStorage.getItem('kincsek_programs');
    if (savedPrograms) {
      try {
        setPrograms(JSON.parse(savedPrograms));
      } catch (e) {
        setPrograms(INITIAL_PROGRAMS);
      }
    }

    const savedFounders = localStorage.getItem('kincsek_founders');
    if (savedFounders) {
      try {
        setFounders(JSON.parse(savedFounders));
      } catch (e) {
        setFounders(DEFAULT_FOUNDERS);
      }
    }

    const savedAnnouncement = localStorage.getItem('kincsek_announcement');
    if (savedAnnouncement) {
      try {
        setAnnouncement(JSON.parse(savedAnnouncement));
      } catch (e) {
        // Megtartjuk az alapértelmezettet
      }
    }
  }, []);

  // Oldalváltáskor felugrunk a tetejére
  useEffect(() => {
    if (isClient) {
      window.scrollTo(0, 0);
    }
  }, [currentPage, isClient]);

  const updatePrograms = (newPrograms: Program[]) => {
    setPrograms(newPrograms);
    if (isClient) localStorage.setItem('kincsek_programs', JSON.stringify(newPrograms));
  };

  const updateFounders = (newFounders: { edina: Founder, zita: Founder }) => {
    setFounders(newFounders);
    if (isClient) localStorage.setItem('kincsek_founders', JSON.stringify(newFounders));
  };

  const updateAnnouncement = (newAnnouncement: Announcement) => {
    setAnnouncement(newAnnouncement);
    if (isClient) localStorage.setItem('kincsek_announcement', JSON.stringify(newAnnouncement));
  };

  const renderContent = () => {
    switch (currentPage) {
      case Page.Home:
        return <Home setPage={setCurrentPage} founders={founders} />;
      case Page.Programs:
        return <ProgramsPage programs={programs} setCurrentPage={setCurrentPage} founders={founders} />;
      case Page.Admin:
        return <AdminPanel 
          programs={programs} 
          setPrograms={updatePrograms} 
          founders={founders}
          setFounders={updateFounders}
          announcement={announcement}
          setAnnouncement={updateAnnouncement}
        />;
      case Page.PrivacyPolicy:
        return <LegalPage type="privacy" />;
      case Page.Terms:
        return <LegalPage type="terms" />;
      default:
        return <Home setPage={setCurrentPage} founders={founders} />;
    }
  };

  // Szerver oldali renderelésnél egy üres vázat adunk vissza, hogy elkerüljük a hidratációs hibát
  if (!isClient) {
    return (
      <div className="min-h-screen bg-[#fafaf9] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-red-100 border-t-red-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fafaf9]">
      {announcement.isActive && (
        <div className={`py-2 px-6 text-center text-xs font-black uppercase tracking-[0.2em] animate-fadeIn transition-colors relative z-[110] ${
          announcement.type === 'urgent' ? 'bg-red-600 text-white' : 
          announcement.type === 'success' ? 'bg-teal-500 text-white' : 
          'bg-[#0f172a] text-white'
        }`}>
          {announcement.text}
        </div>
      )}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className={`flex-grow ${announcement.isActive ? 'pt-24' : 'pt-16'}`}>
        {renderContent()}
      </main>
      <Chatbot />
      <CookieConsent />
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
