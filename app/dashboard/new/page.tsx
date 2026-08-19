import React from 'react';
import { Send, Paperclip } from 'lucide-react';
import prisma from '@/lib/prisma'; // Prisma köprüsü
import { redirect } from 'next/navigation';

export default function NewTicketPage() {

    // SERVER ACTION: Form gönderilince doğrudan veritabanına yazar
    async function createTicket(formData: FormData) {
        'use server';

        // Formdan gelen verileri (name özelliklerine göre) çekiyoruz
        const title = formData.get('title') as string;
        const category = formData.get('category') as string;
        const priority = formData.get('priority') as string;
        const description = formData.get('description') as string;

        // Sizin SQLite veritabanındaki gerçek ID'niz
        const userId = '989bd696-e1c8-42c7-91f2-5b1c73046c89';

        // Prisma ile Veritabanına Kayıt
        await prisma.ticket.create({
            data: {
                title,
                category,
                priority,
                description,
                createdById: userId,
            }
        });

        // Kayıt bitince Dashboard (Panel) ana sayfasına yönlendir
        redirect('/dashboard');
    }

    return (
        <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-semibold text-slate-800 mb-6">Yeni Destek Talebi Oluştur</h2>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">

                {/* DİKKAT: Form action kısmına yazdığımız fonksiyonu bağladık */}
                <form action={createTicket} className="space-y-6">

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Konu / Başlık</label>
                        <input
                            type="text"
                            name="title"
                            required
                            placeholder="Sorununuzu kısaca özetleyin"
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Kategori</label>
                            <select name="category" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white appearance-none">
                                <option value="Donanım">Donanım Problemi</option>
                                <option value="Yazılım">Yazılım Hatası</option>
                                <option value="Ağ">Ağ / İnternet Bağlantısı</option>
                                <option value="Erişim">Hesap ve Erişim</option>
                                <option value="Diğer">Diğer</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Öncelik Durumu</label>
                            <select name="priority" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white appearance-none">
                                <option value="Düşük">Düşük</option>
                                <option value="Normal">Normal</option>
                                <option value="Yüksek">Yüksek</option>
                                <option value="Acil">Acil (Kritik İş Kaybı)</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Detaylı Açıklama</label>
                        <textarea
                            name="description"
                            required
                            rows={5}
                            placeholder="Lütfen karşılaştığınız sorunu veya talebinizi detaylıca anlatın..."
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                        ></textarea>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Ekran Görüntüsü / Dosya (Yakında)</label>
                        <div className="border-2 border-dashed border-slate-200 bg-slate-50 rounded-xl p-6 flex flex-col items-center justify-center text-slate-400">
                            <Paperclip size={24} className="mb-2" />
                            <p className="text-sm">Dosya yükleme özelliği çok yakında eklenecek</p>
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-4 pt-4 border-t border-slate-100">
                        {/* type="submit" butonu yukarıdaki createTicket fonksiyonunu tetikler */}
                        <button type="submit" className="px-6 py-2.5 rounded-xl font-medium text-white bg-blue-600 hover:bg-blue-700 flex items-center gap-2 shadow-md shadow-blue-500/20 transition-all active:scale-95">
                            <Send size={18} />
                            Talebi Gönder
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}