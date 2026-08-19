import prisma from '../../lib/prisma';

export default async function SetupPage() {
    try {
        // 1. ADIM: Önce böyle bir kullanıcı var mı diye bakıyoruz (Basit Okuma)
        let user = await prisma.user.findFirst({
            where: { email: 'eren@test.com' }
        });

        // 2. ADIM: Eğer kullanıcı yoksa, yeni bir tane oluşturuyoruz (Basit Yazma)
        if (!user) {
            user = await prisma.user.create({
                data: {
                    name: 'Eren',
                    email: 'eren@test.com',
                    role: 'ADMIN',
                }
            });
        }

        return (
            <div className="p-10 text-center font-sans">
                <h1 className="text-3xl font-bold text-emerald-600 mb-4">🎉 İşlem Kesinlikle Başarılı!</h1>
                <p className="text-xl">İşte ID değeriniz:</p>
                <p className="text-2xl font-mono bg-slate-100 p-4 inline-block mt-4 rounded-xl border border-slate-300 shadow-sm text-red-600">
                    {user.id}
                </p>
            </div>
        );
    } catch (error: any) {
        return (
            <div className="p-10 text-left font-sans">
                <h1 className="text-2xl font-bold text-red-600 mb-4">Yine Hata!</h1>
                <pre className="bg-red-50 p-6 rounded-xl overflow-auto text-sm border border-red-200 text-red-800 whitespace-pre-wrap">
                    {error.message || JSON.stringify(error)}
                </pre>
            </div>
        );
    }
}