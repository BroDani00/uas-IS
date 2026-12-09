// @ts-nocheck
"use client";
import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

function FormContent() {
  const [itemId, setItemId] = useState("");
  const [formData, setFormData] = useState({ nama_barang: "", jumlah_stok: "", harga: "", deskripsi: "" });
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  // Fitur: Jika diakses lewat tombol Edit (nanti), otomatis isi ID
  useEffect(() => {
    const id = searchParams.get("id");
    if (id) {
      setItemId(id);
      handleGetData(id);
    }
  }, [searchParams]);

  const getToken = () => localStorage.getItem("token");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 5000); // Hilang setelah 5 detik
  };

  const handleGetData = async (idToSearch = itemId) => {
    if (!idToSearch) return showMessage("error", "Masukkan ID Barang terlebih dahulu.");
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/items/${idToSearch}`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      if (!res.ok) throw new Error("Data tidak ditemukan di server.");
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
    if (method !== 'POST' && !itemId) return showMessage("error", "Tentukan ID Barang terlebih dahulu.");
    if (method === 'POST' && !itemId) return showMessage("error", "Masukkan ID baru untuk barang.");
    if (method === 'DELETE' && !confirm("Yakin ingin menghapus barang ini?")) return;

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

      showMessage("success", method === 'POST' ? "Barang berhasil ditambahkan!" : method === 'PUT' ? "Data barang berhasil diperbarui!" : "Barang berhasil dihapus!");
      
      // Reset form jika hapus
      if (method === 'DELETE') {
        setFormData({ nama_barang: "", jumlah_stok: "", harga: "", deskripsi: "" });
        setItemId("");
      }
    } catch (err) {
      showMessage("error", err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 flex justify-center">
      <div className="w-full max-w-4xl animate-fade-in-up">
        
        <div className="flex items-center gap-4 mb-8">
          <Link href="/dashboard" className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors">
            <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Form Entri & Edit Data</h1>
            <p className="text-slate-500 text-sm mt-1">Kelola inventaris barang secara real-time</p>
          </div>
        </div>

        {message.text && (
          <div className={`p-4 mb-6 rounded-xl border flex items-center gap-3 font-medium animate-fade-in ${message.type === 'error' ? 'bg-red-50 border-red-200 text-red-700' : 'bg-emerald-50 border-emerald-200 text-emerald-700'}`}>
            {message.type === 'error' ? 
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> :
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            }
            {message.text}
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          
          {/* Target ID Section */}
          <div className="p-6 md:p-8 bg-indigo-50/50 border-b border-slate-200">
            <label className="block text-sm font-bold text-indigo-900 mb-2">TARGET ID BARANG</label>
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="number"
                placeholder="Masukkan ID Angka (Contoh: 1)"
                value={itemId}
                onChange={(e) => setItemId(e.target.value)}
                className="flex-1 px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-slate-900 bg-white font-medium transition-all"
              />
              <button 
                onClick={() => handleGetData()} 
                disabled={loading}
                className="bg-slate-900 text-white px-8 py-3 rounded-xl font-medium hover:bg-slate-800 transition-all flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-70"
              >
                {loading ? 'Memuat...' : 'Muat Data (GET)'}
              </button>
            </div>
          </div>

          {/* Form Fields Section */}
          <div className="p-6 md:p-8 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Nama Barang</label>
              <input 
                type="text" 
                name="nama_barang" 
                value={formData.nama_barang} 
                onChange={handleChange} 
                placeholder="Contoh: Laptop Asus ROG"
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-slate-900 bg-white transition-all" 
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Jumlah Stok</label>
                <input 
                  type="number" 
                  name="jumlah_stok" 
                  value={formData.jumlah_stok} 
                  onChange={handleChange} 
                  placeholder="Contoh: 10"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-slate-900 bg-white transition-all" 
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Harga (Rp)</label>
                <input 
                  type="number" 
                  name="harga" 
                  value={formData.harga} 
                  onChange={handleChange} 
                  placeholder="Contoh: 7500000"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-slate-900 bg-white transition-all" 
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Deskripsi Tambahan</label>
              <textarea 
                name="deskripsi" 
                value={formData.deskripsi} 
                onChange={handleChange} 
                placeholder="Jelaskan detail barang di sini..."
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-slate-900 bg-white transition-all" 
                rows="4"
              ></textarea>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="p-6 md:p-8 bg-slate-50 border-t border-slate-200 flex flex-col md:flex-row gap-4">
            <button 
              onClick={() => handleAction('POST')} 
              disabled={loading}
              className="flex-1 bg-emerald-600 text-white py-3.5 rounded-xl font-bold hover:bg-emerald-700 focus:ring-4 focus:ring-emerald-200 transition-all flex justify-center items-center gap-2 shadow-sm disabled:opacity-70"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
              Tambah Barang (POST)
            </button>
            <button 
              onClick={() => handleAction('PUT')} 
              disabled={loading}
              className="flex-1 bg-amber-500 text-white py-3.5 rounded-xl font-bold hover:bg-amber-600 focus:ring-4 focus:ring-amber-200 transition-all flex justify-center items-center gap-2 shadow-sm disabled:opacity-70"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
              Perbarui Data (PUT)
            </button>
            <button 
              onClick={() => handleAction('DELETE')} 
              disabled={loading}
              className="flex-1 bg-rose-600 text-white py-3.5 rounded-xl font-bold hover:bg-rose-700 focus:ring-4 focus:ring-rose-200 transition-all flex justify-center items-center gap-2 shadow-sm disabled:opacity-70"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
              Hapus (DELETE)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Wrapper untuk useSearchParams (Next.js 14 Requirement)
export default function FormPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <FormContent />
    </Suspense>
  );
}