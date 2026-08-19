import React from 'react';
import { Clock, AlertCircle, CheckCircle2 } from 'lucide-react';
import prisma from '@/lib/prisma';
import TicketList from '@/components/TicketList'; // Yeni yaptığımız bileşeni içeri aktardık

export default async function DashboardPage() {

    // Verileri çekmeye devam ediyoruz
    const tickets = await prisma.ticket.findMany({
        orderBy: { createdAt: 'desc' },
        include: { createdBy: true }
    });

    const openTicketsCount = tickets.filter(t => t.status === 'OPEN').length;
    const resolvedTicketsCount = tickets.filter(t => t.status === 'RESOLVED').length;

    return (
        <>
            <h2 className="text-2xl font-semibold text-slate-800 mb-6">Panele Hoş Geldiniz</h2>

            {/* İSTATİSTİK KARTLARI AYNI KALIYOR */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Açık Biletler</p>
                            <p className="text-3xl font-bold text-slate-900 mt-2">{openTicketsCount}</p>
                        </div>
                        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                            <AlertCircle size={24} />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Çözülen Biletler</p>
                            <p className="text-3xl font-bold text-slate-900 mt-2">{resolvedTicketsCount}</p>
                        </div>
                        <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600">
                            <CheckCircle2 size={24} />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Toplam Bilet</p>
                            <p className="text-3xl font-bold text-slate-900 mt-2">{tickets.length}</p>
                        </div>
                        <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600">
                            <Clock size={24} />
                        </div>
                    </div>
                </div>
            </div>

            {/* YEPYENİ ARAMA VE FİLTRELEME TABLOMUZ! */}
            <TicketList tickets={tickets} />
        </>
    );
}