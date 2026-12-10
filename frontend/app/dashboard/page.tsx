// @ts-nocheck
"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function DashboardPage() {
  const [items, setItems] = useState({});
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const [search, setSearch] = useState("");
  const [filterMenipis, setFilterMenipis] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const router = useRouter();

  const fetchData = async () => {
    setIsLoading(true);
    const token = localStorage.getItem("token");
    if (!token) return router.push("/");

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/items`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setItems(data.items);
    } catch (error) {
      console.error("Gagal ambil data", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm(`Hapus sparepart dengan ID ${id}?`)) return;
    const token = localStorage.getItem("token");
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/items/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (selectedId === id) { setSelectedId(null); setSelectedItem(null); }
      fetchData();
    } catch (error) {
      alert("Gagal menghapus data");
    }
  };

  const totalJenis = Object.keys(items).length;
  const totalStok = Object.values(items).reduce((acc, curr) => acc + (curr.jumlah_stok || 0), 0);
  const stokMenipis = Object.values(items).filter(item => (item.jumlah_stok || 0) <= 10).length;
  const totalNilai = Object.values(items).reduce((acc, curr) => acc + ((curr.jumlah_stok || 0) * (curr.harga || 0)), 0);

  const filteredItems = Object.entries(items).filter(([id, item]) => {
    const matchSearch = item.nama_barang?.toLowerCase().includes(search.toLowerCase()) || id.includes(search);
    const matchFilter = filterMenipis ? (item.jumlah_stok || 0) <= 10 : true;
    return matchSearch && matchFilter;
  });

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const paginatedItems = filteredItems.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    // PERBAIKAN 1: Gunakan h-screen dan overflow-hidden di wrapper utama
    <div className="h-screen bg-slate-950 flex font-sans overflow-hidden">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      
      {/* PERBAIKAN 2: Gunakan h-full (bukan min-h-screen) agar flexbox tidak memanjang melebihi layar */}
      <div className="flex-1 flex flex-col h-full md:ml-64 transition-all duration-300">
        <Topbar title="Dashboard Inventaris" toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        
        {/* Area main ini yang akan menjadi scroll container utama */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 animate-slide-in-up">
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-colors group">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-slate-400 text-sm font-medium mb-1">Total Jenis</p>
                  <h3 className="text-3xl font-bold text-white">{totalJenis} <span className="text-sm font-normal text-slate-500">Item</span></h3>
                </div>
                <div className="p-3 bg-slate-800 text-slate-300 rounded-xl group-hover:bg-red-500/20 group-hover:text-red-400 transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-colors group">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-slate-400 text-sm font-medium mb-1">Total Stok</p>
                  <h3 className="text-3xl font-bold text-white">{totalStok} <span className="text-sm font-normal text-slate-500">Unit</span></h3>
                </div>
                <div className="p-3 bg-slate-800 text-slate-300 rounded-xl group-hover:bg-orange-500/20 group-hover:text-orange-400 transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-colors group">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-slate-400 text-sm font-medium mb-1">Stok Menipis</p>
                  <h3 className="text-3xl font-bold text-white">{stokMenipis} <span className="text-sm font-normal text-slate-500">Item</span></h3>
                </div>
                <div className="p-3 bg-slate-800 text-slate-300 rounded-xl group-hover:bg-amber-500/20 group-hover:text-amber-400 transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-lg hover:border-slate-700 transition-colors group">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-slate-400 text-sm font-medium mb-1">Total Nilai</p>
                  <h3 className="text-2xl font-bold text-white">Rp {totalNilai.toLocaleString('id-ID')}</h3>
                </div>
                <div className="p-3 bg-slate-800 text-slate-300 rounded-xl group-hover:bg-emerald-500/20 group-hover:text-emerald-400 transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            
            <div className="lg:col-span-2 bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden flex flex-col">
              <div className="p-6 border-b border-slate-800 flex flex-col xl:flex-row justify-between items-center gap-4">
                <h2 className="font-bold text-lg text-white">Data Sparepart</h2>
                
                <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
                  <div className="relative w-full sm:w-56">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    </div>
                    <input 
                      type="text" 
                      placeholder="Cari sparepart..." 
                      value={search}
                      onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                      className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:ring-2 focus:ring-red-500 outline-none"
                    />
                  </div>

                  <button 
                    onClick={() => { setFilterMenipis(!filterMenipis); setCurrentPage(1); }} 
                    className={`px-3 py-2 text-sm rounded-lg border transition-colors flex items-center gap-2 whitespace-nowrap ${filterMenipis ? 'bg-amber-500/20 text-amber-400 border-amber-500/50 shadow-sm' : 'bg-slate-950 text-slate-400 border-slate-700 hover:text-white'}`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
                    Stok Menipis
                  </button>

                  <button onClick={fetchData} className="p-2.5 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 hover:text-white transition-colors" title="Refresh Data">
                    <svg className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                  </button>
                  
                  <Link href="/form" className="bg-red-600 text-white px-4 py-2.5 rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center gap-2 text-sm whitespace-nowrap shadow-lg shadow-red-600/20">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                    Tambah
                  </Link>
                </div>
              </div>
              
              <div className="overflow-x-auto flex-1">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-950/50 text-slate-400 text-xs uppercase tracking-wider sticky top-0">
                    <tr>
                      <th className="p-4 font-semibold border-b border-slate-800">No</th>
                      <th className="p-4 font-semibold border-b border-slate-800">Nama Sparepart</th>
                      <th className="p-4 font-semibold border-b border-slate-800">Stok</th>
                      <th className="p-4 font-semibold border-b border-slate-800">Harga</th>
                      <th className="p-4 font-semibold border-b border-slate-800">Deskripsi</th>
                      <th className="p-4 font-semibold border-b border-slate-800 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-300 divide-y divide-slate-800/50 text-sm">
                    {isLoading ? (
                      <tr><td colSpan="6" className="p-10 text-center text-slate-500">Memuat data...</td></tr>
                    ) : paginatedItems.length === 0 ? (
                      <tr><td colSpan="6" className="p-10 text-center text-slate-500">Data tidak ditemukan.</td></tr>
                    ) : (
                      paginatedItems.map(([id, item], index) => (
                        <tr 
                          key={id} 
                          onClick={() => { setSelectedId(id); setSelectedItem(item); }}
                          className={`cursor-pointer transition-colors ${selectedId === id ? 'bg-red-500/10 border-l-2 border-red-500' : 'hover:bg-slate-800/50'}`}
                        >
                          <td className="p-4 font-mono text-slate-500">#{id}</td>
                          <td className="p-4 font-semibold text-white">{item.nama_barang}</td>
                          <td className="p-4">
                            <span className={`inline-flex items-center justify-center px-3 py-1.5 rounded-md text-xs font-bold whitespace-nowrap ${item.jumlah_stok > 10 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                              {item.jumlah_stok} Unit
                            </span>
                          </td>
                          <td className="p-4 font-medium whitespace-nowrap">Rp {item.harga?.toLocaleString('id-ID')}</td>
                          <td className="p-4 text-slate-400 truncate max-w-[150px]" title={item.deskripsi}>{item.deskripsi || "-"}</td>
                          <td className="p-4 text-center space-x-2">
                            <Link href={`/form?id=${id}`} className="inline-block p-2 text-slate-400 hover:text-orange-400 hover:bg-orange-400/10 rounded-lg transition-colors">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                            </Link>
                            <button onClick={(e) => { e.stopPropagation(); handleDelete(id); }} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {totalPages > 1 && (
                <div className="p-4 border-t border-slate-800 flex justify-between items-center bg-slate-950/30">
                  <span className="text-xs text-slate-500">Halaman {currentPage} dari {totalPages}</span>
                  <div className="flex gap-2">
                    <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-3 py-1 bg-slate-800 text-white rounded disabled:opacity-50 text-sm hover:bg-slate-700">Prev</button>
                    <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="px-3 py-1 bg-slate-800 text-white rounded disabled:opacity-50 text-sm hover:bg-slate-700">Next</button>
                  </div>
                </div>
              )}
            </div>

            {/* PERBAIKAN 3: Sticky pada panel JSON akan berfungsi sempurna sekarang */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-xl flex flex-col overflow-hidden sticky top-0 max-h-[calc(100vh-6rem)]">
              <div className="p-4 border-b border-slate-800 bg-slate-950/50 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400 tracking-wider">RAW JSON PREVIEW</span>
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                </div>
              </div>
              <div className="p-6 overflow-y-auto flex-1 bg-[#0d1117]">
                {selectedItem ? (
                  <pre className="text-orange-400 font-mono text-sm leading-relaxed">
                    {JSON.stringify(selectedItem, null, 2)}
                  </pre>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-slate-600 space-y-4">
                    <svg className="w-12 h-12 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                    <p className="text-sm text-center">Klik salah satu baris tabel<br/>untuk melihat detail JSON.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}