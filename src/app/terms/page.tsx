export default function TermsPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-20 sm:py-32">
      <div className="flex flex-col gap-12">
        <section className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500">Hukum</h2>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black italic tracking-tighter uppercase text-white leading-none">
            Ketentuan <span className="text-zinc-600">Layanan.</span>
          </h1>
          <p className="text-zinc-500 font-medium">Terakhir Diperbarui: 17 April 2026</p>
        </section>

        <section className="prose prose-invert max-w-none flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-black uppercase tracking-tight text-white italic">1. Persetujuan Ketentuan</h3>
            <p className="text-zinc-400 leading-relaxed font-medium">
              Dengan mengakses atau menggunakan DraftPro, Anda setuju untuk terikat oleh Ketentuan Layanan ini. Jika Anda tidak menyetujui semua ketentuan ini, jangan gunakan aplikasi ini.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-black uppercase tracking-tight text-white italic">2. Lisensi Penggunaan</h3>
            <p className="text-zinc-400 leading-relaxed font-medium">
              DraftPro disediakan sebagai alat untuk penggunaan pribadi dan non-komersial. Anda tidak boleh merekayasa balik, menggandakan, atau mengeksploitasi bagian mana pun dari layanan untuk keuntungan komersial tanpa izin tertulis.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-black uppercase tracking-tight text-white italic">3. Penafian Jaminan</h3>
            <p className="text-zinc-400 leading-relaxed font-medium">
              Aplikasi ini disediakan "apa adanya" dan "sebagaimana tersedia". Kami tidak menjamin bahwa rekomendasi yang diberikan oleh asisten draf akan menjamin hasil permainan atau kemenangan tertentu. Rekomendasi strategis didasarkan pada meta-data dan analisis yang dapat bervariasi berdasarkan tingkat keahlian dan konteks permainan.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-black uppercase tracking-tight text-white italic">4. Kekayaan Intelektual</h3>
            <p className="text-zinc-400 leading-relaxed font-medium">
              Semua branding, logo, dan algoritma milik yang digunakan dalam DraftPro adalah milik Candra Pramudya Arunita. Mobile Legends: Bang Bang dan aset terkaitnya adalah milik Moonton.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-black uppercase tracking-tight text-white italic">5. Batasan Tanggung Jawab</h3>
            <p className="text-zinc-400 leading-relaxed font-medium">
              Dalam hal apa pun, DraftPro atau pengembangnya tidak bertanggung jawab atas kerugian yang timbul dari penggunaan atau ketidakmampuan untuk menggunakan layanan yang disediakan.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
