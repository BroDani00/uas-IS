// @ts-nocheck
"use client";
import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function FormContent() {
  const [itemId, setItemId] = useState("");
  const [formData, setFormData] = useState({ nama_barang: "", jumlah_stok: "", harga: "", deskripsi: "" });
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const id = searchParams.get("id");
    if (id) {
      setItemId(id);
      handleGetData(id);
    } else {
      handleClearForm();
    }
  }, [searchParams]);

  const getToken = () => localStorage.getItem("token");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleClearForm = () => {
    setItemId("");
    setFormData({ nama_barang: "", jumlah_stok: "", harga: "", deskripsi: "" });
    setMessage({ type: "", text: "" });
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 5000);
  };

  const handleGetData = async (idToSearch = itemId) => {
    if (!idToSearch) return showMessage("error", "Masukkan ID Sparepart terlebih dahulu.");
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/items/${idToSearch}`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      
      // --- PERBAIKAN: Jika data tidak ditemukan, kosongkan form ---
      if (!res.ok) {
        setFormData({ nama_barang: "", jumlah_stok: "", harga: "", deskripsi: "" });
        throw new Error("Data tidak ditemukan di gudang.");
      }
      // -------------------------------------------------------------

      const data = await res.json();
      setFormData(data.item);
      showMessage("success", `Data ID ${idToSearch} berhasil dimuat.`);
    } catch (err) {
      showMessage("error", err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (method) => {
    if (method !== 'POST' && !itemId) return showMessage("error", "Tentukan ID Sparepart terlebih dahulu.");
    if (method === 'POST' && !itemId) return showMessage("error", "Masukkan ID baru untuk sparepart.");
    if (method === 'DELETE' && !confirm("Yakin ingin menghapus sparepart ini dari gudang?")) return;

    setLoading(true);
    const payload = {
      nama_barang: formData.nama_barang,
      jumlah_stok: parseInt(formData.jumlah_stok) || 0,
      harga: parseFloat(formData.harga) || 0,
      deskripsi: formData.deskripsi
    };

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/items/${itemId}`, {
        method: method,
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` },
        body: method !== 'DELETE' ? JSON.stringify(payload) : null,
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.detail || "Terjadi kesalahan pada server.");
      }

      showMessage("success", method === 'POST' ? "Sparepart berhasil ditambahkan!" : method === 'PUT' ? "Data sparepart berhasil diperbarui!" : "Sparepart berhasil dihapus!");
      
      if (method === 'DELETE') {
        handleClearForm();
      } else if (method === 'POST') {
        router.push("/dashboard");
      }
    } catch (err) {
      showMessage("error", err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex font-sans">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex-1 flex flex-col min-h-screen md:ml-64 transition-all duration-300">
        <Topbar title="Manajemen Sparepart" toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="flex-1 p-4 md:p-8 flex justify-center items-start">
          <div className="w-full max-w-4xl animate-slide-in-up">
            
            <div className="mb-6 flex justify-between items-end">
              <div>
                <h1 className="text-2xl font-bold text-white">Form Entri Data</h1>
                <p className="text-slate-400 text-sm mt-1">Gunakan form ini untuk menambah, mengubah, atau menghapus data sparepart.</p>
              </div>
              <button 
                onClick={handleClearForm}
                className="text-sm text-slate-400 hover:text-white flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-lg transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                Bersihkan Form
              </button>
            </div>

            {message.text && (
              <div className={`p-4 mb-6 rounded-xl border flex items-center gap-3 font-medium animate-fade-in ${message.type === 'error' ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'}`}>
                {message.type === 'error' ? 
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> :
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                }
                {message.text}
              </div>
            )}

            <div className="bg-slate-900 rounded-3xl shadow-2xl border border-slate-800 overflow-hidden">
              <div className="p-6 md:p-8 bg-slate-950/50 border-b border-slate-800">
                <label className="block text-sm font-bold text-slate-300 mb-3 flex items-center gap-2">
                  <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"></path></svg>
                  TARGET ID SPAREPART
                </label>
                <div className="flex flex-col md:flex-row gap-4">
                  <input
                    type="number"
                    placeholder="Masukkan ID Angka (Contoh: 1)"
                    value={itemId}
                    onChange={(e) => setItemId(e.target.value)}
                    className="flex-1 px-5 py-3.5 border border-slate-700 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none text-white bg-slate-900 font-medium transition-all"
                  />
                  <button 
                    onClick={() => handleGetData()} 
                    disabled={loading}
                    className="bg-slate-800 text-white border border-slate-700 px-8 py-3.5 rounded-xl font-medium hover:bg-slate-700 transition-all flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-70 shadow-lg"
                  >
                    {loading ? 'Memuat...' : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        Muat Data (GET)
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="p-6 md:p-8 space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Nama Sparepart</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    </div>
                    <input 
                      type="text" 
                      name="nama_barang" 
                      value={formData.nama_barang} 
                      onChange={handleChange} 
                      placeholder="Masukkan nama sparepart..."
                      className="w-full pl-11 pr-4 py-3.5 border border-slate-700 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none text-white bg-slate-900 placeholder-slate-600 transition-all" 
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">Jumlah Stok</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
                      </div>
                      <input 
                        type="number" 
                        name="jumlah_stok" 
                        value={formData.jumlah_stok} 
                        onChange={handleChange} 
                        placeholder="Masukkan jumlah stok..."
                        className="w-full pl-11 pr-4 py-3.5 border border-slate-700 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none text-white bg-slate-900 placeholder-slate-600 transition-all" 
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">Harga (Rp)</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      </div>
                      <input 
                        type="number" 
                        name="harga" 
                        value={formData.harga} 
                        onChange={handleChange} 
                        placeholder="Masukkan harga sparepart..."
                        className="w-full pl-11 pr-4 py-3.5 border border-slate-700 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none text-white bg-slate-900 placeholder-slate-600 transition-all" 
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Deskripsi Tambahan</label>
                  <textarea 
                    name="deskripsi" 
                    value={formData.deskripsi} 
                    onChange={handleChange} 
                    placeholder="Masukkan deskripsi sparepart..."
                    className="w-full px-5 py-3.5 border border-slate-700 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none text-white bg-slate-900 placeholder-slate-600 transition-all" 
                    rows="4"
                  ></textarea>
                </div>
              </div>

              <div className="p-6 md:p-8 bg-slate-950/80 border-t border-slate-800 flex flex-col md:flex-row gap-4">
                <button 
                  onClick={() => handleAction('POST')} 
                  disabled={loading}
                  className="flex-1 bg-red-600 text-white py-4 rounded-xl font-bold hover:bg-red-700 focus:ring-4 focus:ring-red-500/30 transition-all flex justify-center items-center gap-2 shadow-lg shadow-red-600/20 disabled:opacity-70"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                  Tambah (POST)
                </button>
                <button 
                  onClick={() => handleAction('PUT')} 
                  disabled={loading}
                  className="flex-1 bg-orange-500 text-white py-4 rounded-xl font-bold hover:bg-orange-600 focus:ring-4 focus:ring-orange-500/30 transition-all flex justify-center items-center gap-2 shadow-lg shadow-orange-500/20 disabled:opacity-70"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                  Perbarui (PUT)
                </button>
                <button 
                  onClick={() => handleAction('DELETE')} 
                  disabled={loading}
                  className="flex-1 bg-slate-800 text-slate-300 border border-slate-700 py-4 rounded-xl font-bold hover:bg-slate-700 hover:text-white focus:ring-4 focus:ring-slate-700 transition-all flex justify-center items-center gap-2 disabled:opacity-70"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                  Hapus (DELETE)
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function FormPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">Memuat Form...</div>}>
      <FormContent />
    </Suspense>
  );
}