import React from 'react';
import { Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import prisma from '@/lib/prisma';
import { redirect } from 'next/navigation';

// DİKKAT: params kısmını Promise olarak değiştirdik (Next.js 15 kuralı)
export default async function TicketDetailPage({ params }: { params: Promise<{ id: string }> }) {

    // YENİ EKLENEN SATIR: Önce URL'deki parametrelerin gelmesini bekliyoruz
    const resolvedParams = await params;

    // 1. VERİTABANINDAN BİLETİ ÇEKİYORUZ
    const ticket = await prisma.ticket.findUnique({
        where: { id: resolvedParams.id }, // Artık doğrudan yakaladığımız ID'yi veriyoruz
        include: {
            createdBy: true,
            comments: {
                include: { user: true },
                orderBy: { createdAt: 'asc' }
            }
        }
    });

    // Eğer geçersiz bir ID yazılırsa (bilet bulunamazsa) panele geri yolla
    if (!ticket) {
        redirect('/dashboard');
    }

    // --- BURADAN SONRASI (SERVER ACTIONS VE TASARIM) TAMAMEN AYNI KALACAK ---
    // (Aşağıdaki addComment ve markAsResolved fonksiyonları ve return kısmı değişmeyecek)

    // --- SERVER ACTIONS (VERİTABANI İŞLEMLERİ) ---

    // İşlem 1: YENİ YORUM (MESAJ) EKLEME
    async function addComment(formData: FormData) {
        'use server';
        const message = formData.get('message') as string;

        // Boş mesaj atılmasını engelliyoruz
        if (!message || message.trim() === '') return;

        // Sizin ID'niz
        const userId = '989bd696-e1c8-42c7-91f2-5b1c73046c89';

        // Veritabanındaki 'Comment' tablosuna yeni yorumu yazıyoruz
        await prisma.comment.create({
            data: {
                message,
                ticketId: ticket!.id, // Yorumu bu bilete bağlıyoruz
                userId: userId        // Yorumu size bağlıyoruz
            }
        });

        // Sayfadaki verilerin güncellenmesi için sayfayı olduğu yere tekrar yönlendiriyoruz
        redirect(`/dashboard/ticket/${ticket!.id}`);
    }

    // İşlem 2: BİLETİ ÇÖZÜLDÜ OLARAK İŞARETLEME
    async function markAsResolved() {
        'use server';
        await prisma.ticket.update({
            where: { id: ticket!.id },
            data: { status: 'RESOLVED' }
        });
        redirect(`/dashboard/ticket/${ticket!.id}`);
    }

    return (
        <div className="max-w-6xl mx-auto">

            {/* ÜST BAŞLIK KISMI */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                        {ticket.title}
                        <span className="text-sm font-medium bg-slate-100 text-slate-500 px-3 py-1 rounded-full uppercase tracking-wider">
                            #{ticket.id.substring(0, 8)}
                        </span>
                    </h2>
                    <p className="text-slate-500 mt-1 flex items-center gap-2 text-sm">
                        <Clock size={16} /> {new Date(ticket.createdAt).toLocaleString('tr-TR')} tarihinde açıldı
                    </p>
                </div>

                {/* Çözüldü İşaretleme Butonu (Sadece Açık biletlerde görünür) */}
                {ticket.status !== 'RESOLVED' && (
                    <form action={markAsResolved}>
                        <button type="submit" className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 px-4 py-2 rounded-xl font-medium flex items-center gap-2 border border-emerald-200 transition-colors">
                            <CheckCircle2 size={18} />
                            Sorunu Çözüldü İşaretle
                        </button>
                    </form>
                )}
            </div>

            <div className="flex flex-col lg:flex-row gap-6">

                {/* SOL TARAF: YAZIŞMALAR (CHAT) */}
                <div className="lg:w-2/3 flex flex-col gap-6">

                    {/* Ana Sorun Metni (Kullanıcının formda yazdığı detay) */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                        <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold uppercase">
                                    {ticket.createdBy.name.substring(0, 2)}
                                </div>
                                <div>
                                    <p className="font-semibold text-slate-800">{ticket.createdBy.name}</p>
                                    <p className="text-xs text-slate-500">Bileti Açan</p>
                                </div>
                            </div>
                        </div>
                        <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                            {ticket.description}
                        </p>
                    </div>

                    {/* DİNAMİK YORUMLAR (Veritabanından gelen yanıtlar) */}
                    {ticket.comments.map((comment) => (
                        <div key={comment.id} className="bg-blue-50/50 rounded-2xl border border-blue-100 shadow-sm p-6 ml-8 relative">
                            <div className="absolute -left-3 top-6 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center border-2 border-white">
                                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                            </div>
                            <div className="flex items-center justify-between mb-4 pb-4 border-b border-blue-200/50">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold shadow-md uppercase">
                                        {comment.user.name.substring(0, 2)}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-800">{comment.user.name}</p>
                                        <p className="text-xs text-blue-600">{new Date(comment.createdAt).toLocaleString('tr-TR')}</p>
                                    </div>
                                </div>
                            </div>
                            <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                                {comment.message}
                            </p>
                        </div>
                    ))}

                    {/* YANIT YAZMA FORMU */}
                    {ticket.status !== 'RESOLVED' ? (
                        <form action={addComment} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 mt-2">
                            <textarea
                                name="message"
                                required
                                rows={3}
                                placeholder="Bu bilete yanıt yazın..."
                                className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none resize-none mb-3"
                            ></textarea>
                            <div className="flex items-center justify-end">
                                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl font-medium flex items-center gap-2 shadow-sm transition-all active:scale-95">
                                    <Send size={16} />
                                    Yanıt Gönder
                                </button>
                            </div>
                        </form>
                    ) : (
                        <div className="bg-slate-50 rounded-2xl border border-slate-200 text-center p-6 text-slate-500 mt-2">
                            Bu bilet çözüldüğü için yoruma kapatılmıştır.
                        </div>
                    )}
                </div>

                {/* SAĞ TARAF: BİLET BİLGİLERİ (ÖZET) */}
                <div className="lg:w-1/3 space-y-6">
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sticky top-8">
                        <h3 className="font-semibold text-slate-800 mb-4 pb-4 border-b border-slate-100 flex items-center gap-2">
                            <AlertCircle size={18} className="text-slate-400" />
                            Bilet Detayları
                        </h3>

                        <div className="space-y-4">
                            <div>
                                <p className="text-xs text-slate-500 mb-1">Durum</p>
                                <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium border ${ticket.status === 'OPEN' ? 'bg-slate-100 text-slate-700 border-slate-300' :
                                    ticket.status === 'RESOLVED' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                        'bg-amber-50 text-amber-700 border-amber-200'
                                    }`}>
                                    {ticket.status === 'OPEN' ? 'Açık' : ticket.status === 'RESOLVED' ? 'Çözüldü' : ticket.status}
                                </span>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500 mb-1">Öncelik</p>
                                <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium border ${ticket.priority === 'Acil' ? 'bg-red-50 text-red-700 border-red-200' :
                                    ticket.priority === 'Yüksek' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                                        'bg-blue-50 text-blue-700 border-blue-200'
                                    }`}>
                                    {ticket.priority}
                                </span>
                            </div>

                            <div>
                                <p className="text-xs text-slate-500 mb-1">Kategori</p>
                                <p className="text-sm font-medium text-slate-800">{ticket.category}</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}