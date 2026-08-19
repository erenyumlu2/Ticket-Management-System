import React from 'react';
import { LayoutDashboard, PlusCircle, UserCircle } from 'lucide-react';
import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen bg-slate-50 font-sans">

            {/* SOL MENÜ (SIDEBAR) */}
            <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col">
                {/* Logo Kısmı */}
                <div className="h-16 flex items-center px-6 border-b border-slate-800">
                    <h1 className="text-xl font-bold text-white tracking-wide">Ey<span className="text-blue-500">Ticketsys</span></h1>
                </div>

                {/* Navigasyon Linkleri */}
                <nav className="flex-1 py-6 px-4 space-y-2">
                    <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-600/10 text-blue-400 font-medium transition-colors">
                        <LayoutDashboard size={20} />
                        Panel
                    </Link>
                    <Link href="/dashboard/new" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 hover:text-white transition-colors">
                        <PlusCircle size={20} />
                        Yeni Bilet Oluştur
                    </Link>

                    {/* Çalışmayan "Kullanıcılar" ve "Ayarlar" linkleri buradan tamamen SİLİNDİ */}
                </nav>

                {/* Alt Profil Kısmı */}
                <div className="p-4 border-t border-slate-800">
                    <div className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer">
                        <UserCircle size={24} className="text-slate-400" />
                        <div className="flex flex-col">
                            <span className="text-sm font-medium text-white">Yönetici</span>
                            <span className="text-xs text-slate-500">Sistem Admini</span>
                        </div>
                    </div>
                </div>
            </aside>

            {/* SAĞ TARAF (İÇERİK ALANI) */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">

                {/* ÜST BİLGİ (HEADER) */}
                <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-end">
                    {/* Çalışmayan Bildirim Çanı (Notifications) buradan tamamen SİLİNDİ */}
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold shadow-sm">
                            AD
                        </div>
                    </div>
                </header>

                {/* SAYFA İÇERİĞİ (Dashboard, Detaylar, Form vb. buraya gelir) */}
                <div className="flex-1 overflow-y-auto p-8">
                    {children}
                </div>
            </main>

        </div>
    );
}