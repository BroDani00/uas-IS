// @ts-nocheck
"use client";
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function ProfilPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 flex font-sans">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex-1 flex flex-col min-h-screen md:ml-64 transition-all duration-300">
        <Topbar title="Profil Pengguna" toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="flex-1 p-4 md:p-8 flex justify-center items-start">
          <div className="bg-slate-900 w-full max-w-2xl rounded-3xl border border-slate-800 shadow-2xl overflow-hidden animate-slide-in-up mt-10">
            
            {/* Header Background */}
            <div className="h-40 bg-gradient-to-r from-red-900 via-slate-900 to-slate-950 relative">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30 mix-blend-overlay"></div>
            </div>
            
            <div className="px-8 pb-10">
              {/* Avatar */}
              <div className="relative flex justify-between items-end -mt-16 mb-8">
                <div className="w-32 h-32 bg-slate-800 rounded-3xl border-4 border-slate-900 flex items-center justify-center text-5xl font-bold text-white shadow-2xl relative z-10">
                  A
                </div>
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-4 py-1.5 rounded-full text-sm font-bold mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Akun Aktif
                </span>
              </div>
              
              {/* Info Utama */}
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-1">Admin Bengkel</h1>
                <p className="text-slate-400 font-medium">admin@sparepartpro.com</p>
              </div>
              
              {/* Detail Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-950/50 p-5 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-red-500/10 text-red-400 rounded-lg">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                    </div>
                    <p className="text-slate-400 text-sm font-medium">Role Akses</p>
                  </div>
                  <p className="text-white font-bold text-lg">Super Administrator</p>
                </div>

                <div className="bg-slate-950/50 p-5 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-orange-500/10 text-orange-400 rounded-lg">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"></path></svg>
                    </div>
                    <p className="text-slate-400 text-sm font-medium">Status Autentikasi</p>
                  </div>
                  <p className="text-white font-bold text-lg">Terverifikasi JWT</p>
                </div>
              </div>
              
              {/* Info Tambahan */}
              <div className="mt-8 pt-6 border-t border-slate-800 text-center">
                <p className="text-slate-500 text-sm">Sistem Inventaris Sparepart Motor &copy; 2026. All rights reserved.</p>
              </div>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}