// @ts-nocheck
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Topbar({ title, toggleSidebar }) {
  const [date, setDate] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setDate(now.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-20 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-4 md:px-8 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="md:hidden p-2 text-slate-400 hover:text-white bg-slate-800 rounded-lg">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </button>
        <h2 className="text-xl md:text-2xl font-bold text-white tracking-wide hidden sm:block">{title}</h2>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-2 text-slate-400 text-sm bg-slate-950/50 px-4 py-2 rounded-lg border border-slate-800">
          <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
          {date}
        </div>
        
        {/* Area Profil - Dibuat Link menuju /profil */}
        <Link href="/profil" className="flex items-center gap-3 border-l border-slate-700 pl-6 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-white leading-tight group-hover:text-red-400 transition-colors">Admin Bengkel</p>
            <p className="text-xs text-red-500 font-medium">Super Admin</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-slate-700 to-slate-800 rounded-full border border-slate-600 flex items-center justify-center text-white font-bold shadow-inner group-hover:border-red-500 transition-colors">
            A
          </div>
        </Link>
      </div>
    </header>
  );
}