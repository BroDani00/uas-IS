
// @ts-nocheck
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        throw new Error("Kredensial tidak valid. Silakan coba lagi.");
      }

      const data = await res.json();
      localStorage.setItem("token", data.access_token);
      router.push("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-950 animate-fade-in">

      {/* Kiri: Branding Area (Desktop Only) */}
      <div className="hidden lg:flex w-1/2 relative bg-slate-900 border-r border-slate-800 flex-col justify-center items-center overflow-hidden">

        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/10 blur-[100px] rounded-full"></div>

        <div className="relative z-10 text-center px-12">

          {/* Logo */}
          <div className="w-32 h-32 flex items-center justify-center mx-auto mb-8">
            <Image
              src="/logo.png"
              alt="Logo SparePartPro"
              width={128}
              height={128}
              priority
              className="w-full h-full object-contain"
            />
          </div>

          <h1 className="text-4xl font-extrabold text-white mb-4 tracking-tight">
            SparePart<span className="text-red-500">Pro</span>
          </h1>

          <p className="text-slate-400 text-lg leading-relaxed">
            Sistem Manajemen Inventaris Gudang Sparepart Motor Terintegrasi.
          </p>
        </div>
      </div>

      {/* Kanan: Form Login */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 relative z-10">

        <div className="w-full max-w-md">

          {/* Branding Mobile */}
          <div className="lg:hidden text-center mb-10">

            <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center">
              <Image
                src="/logo.png"
                alt="Logo SparePartPro"
                width={96}
                height={96}
                priority
                className="w-full h-full object-contain"
              />
            </div>

            <h1 className="text-3xl font-bold text-white tracking-tight">
              SparePart<span className="text-red-500">Pro</span>
            </h1>

            <p className="text-slate-500 text-xs mt-2">
              Inventory System
            </p>
          </div>

          {/* Login Card */}
          <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-800 shadow-2xl backdrop-blur-xl">

            <h2 className="text-2xl font-bold text-white mb-2">
              Akses Sistem
            </h2>

            <p className="text-slate-400 text-sm mb-8">
              Masukkan kredensial admin bengkel Anda.
            </p>

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm p-4 rounded-xl mb-6 text-center font-medium animate-fade-in">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-6">

              {/* Username */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  Username Admin
                </label>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                  </div>

                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-950/50 border border-slate-700 rounded-xl text-white placeholder-slate-600 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
                    placeholder="Masukkan username"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  Password
                </label>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                    </svg>
                  </div>

                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-950/50 border border-slate-700 rounded-xl text-white placeholder-slate-600 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              {/* Tombol Login */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-red-600 text-white py-4 rounded-xl font-bold hover:bg-red-700 focus:ring-4 focus:ring-red-500/30 transition-all disabled:opacity-70 flex justify-center items-center gap-2 shadow-lg shadow-red-600/20"
              >
                {loading ? (
                  <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
                ) : (
                  <>
                    Masuk ke Dashboard

                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                    </svg>
                  </>
                )}
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
