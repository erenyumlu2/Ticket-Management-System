'use client'; // Çok önemli! Bu dosyanın sunucuda değil, tarayıcıda (Client) çalışacağını belirtir.

import React, { useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';

export default function TicketList({ tickets }: { tickets: any[] }) {
    // Arama ve Filtreleme için "State" (Hafıza) oluşturuyoruz
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');

    // Her harf yazıldığında veya filtre değiştiğinde biletleri anında süzüyoruz
    const filteredTickets = tickets.filter(ticket => {
        const matchesSearch = ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            ticket.id.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = statusFilter === 'ALL' || ticket.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

            {/* ÜST KISIM: ARAMA VE FİLTRELEME ARAÇLARI */}
            <div className="px-6 py-5 border-b border-slate-200 flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-50/50">
                <h3 className="font-semibold text-slate-800">Bilet Listesi</h3>

                <div className="flex items-center gap-4 w-full sm:w-auto">
                    {/* Arama Çubuğu */}
                    <div className="relative flex-1 sm:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Bilet No veya başlık ara..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        />
                    </div>

                    {/* Durum Filtresi */}
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
                    >
                        <option value="ALL">Tümü</option>
                        <option value="OPEN">Açık</option>
                        <option value="RESOLVED">Çözüldü</option>
                    </select>
                </div>
            </div>

            {/* TABLO KISMI */}
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-white text-slate-500 text-sm border-b border-slate-200">
                            <th className="px-6 py-4 font-medium">Bilet No</th>
                            <th className="px-6 py-4 font-medium">Başlık</th>
                            <th className="px-6 py-4 font-medium">Kullanıcı</th>
                            <th className="px-6 py-4 font-medium">Öncelik</th>
                            <th className="px-6 py-4 font-medium">Durum</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {filteredTickets.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                                    Aradığınız kritere uygun bilet bulunamadı.
                                </td>
                            </tr>
                        ) : (
                            filteredTickets.map((ticket) => (
                                <tr key={ticket.id} className="hover:bg-slate-50 transition-colors cursor-pointer group relative">
                                    <td className="px-6 py-4 text-sm font-medium text-slate-900">
                                        <Link href={`/dashboard/ticket/${ticket.id}`} className="absolute inset-0"></Link>
                                        #{ticket.id.substring(0, 8)}
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-sm font-medium text-slate-900 group-hover:text-blue-600 transition-colors">{ticket.title}</p>
                                        <p className="text-xs text-slate-500 mt-1">
                                            {ticket.category} • {new Date(ticket.createdAt).toLocaleDateString('tr-TR')}
                                        </p>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{ticket.createdBy?.name || "Kullanıcı"}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium border ${ticket.priority === 'Acil' ? 'bg-red-50 text-red-700 border-red-200' :
                                            ticket.priority === 'Yüksek' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                                                'bg-blue-50 text-blue-700 border-blue-200'
                                            }`}>
                                            {ticket.priority}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium border ${ticket.status === 'OPEN' ? 'bg-slate-100 text-slate-700 border-slate-300' :
                                            ticket.status === 'RESOLVED' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                                'bg-amber-50 text-amber-700 border-amber-200'
                                            }`}>
                                            {ticket.status === 'OPEN' ? 'Açık' : ticket.status === 'RESOLVED' ? 'Çözüldü' : ticket.status}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}