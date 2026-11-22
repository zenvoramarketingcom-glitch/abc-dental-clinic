import React from 'react';
import { LayoutDashboard } from 'lucide-react';
import AiReceptionistWidget from './AiReceptionistWidget';

export default function FloatingWidgets({ onToggleAdmin, isAdminOpen }) {
  return (
    <>
      {/* Floating Admin Switcher Pill (Bottom Left) */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={onToggleAdmin}
          className="flex items-center gap-2 bg-slate-900/90 hover:bg-slate-900 text-white text-xs font-bold px-3.5 py-2.5 rounded-2xl border border-sky-400/40 shadow-xl backdrop-blur-md transition-all hover:scale-105"
        >
          <LayoutDashboard className="w-4 h-4 text-sky-400" />
          <span>{isAdminOpen ? 'Close Admin' : 'Admin Panel (Live)'}</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        </button>
      </div>

      {/* 24/7 AI Receptionist & WhatsApp Floating Assistant (Bottom Right) */}
      <AiReceptionistWidget />
    </>
  );
}
