export default function PrivacyPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-20 sm:py-32">
      <div className="flex flex-col gap-12">
        <section className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500">Hukum</h2>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black italic tracking-tighter uppercase text-white leading-none">
            Kebijakan <span className="text-zinc-600">Privasi.</span>
          </h1>
          <p className="text-zinc-500 font-medium">Terakhir Diperbarui: 17 April 2026</p>
        </section>

        <section className="prose prose-invert max-w-none flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-black uppercase tracking-tight text-white italic">1. Ringkasan</h3>
            <p className="text-zinc-400 leading-relaxed font-medium">
              DraftPro dirancang dengan pendekatan "privasi diutamakan". Kami percaya bahwa data Anda adalah milik Anda. Kebijakan ini menguraikan bagaimana kami menangani informasi di dalam aplikasi.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-black uppercase tracking-tight text-white italic">2. Pengumpulan Data</h3>
            <p className="text-zinc-400 leading-relaxed font-medium">
              DraftPro tidak mengumpulkan informasi identitas pribadi (PII). Kami tidak memerlukan pendaftaran akun, alamat email, atau nomor telepon untuk menggunakan fitur inti dari asisten draf ini.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-black uppercase tracking-tight text-white italic">3. Penyimpanan Lokal</h3>
            <p className="text-zinc-400 leading-relaxed font-medium">
              Semua data draf, pilihan hero, dan pengaturan aplikasi disimpan secara lokal di perangkat Anda menggunakan teknologi browser (seperti LocalStorage). Data ini tidak pernah meninggalkan perangkat Anda dan tidak dikirim ke server kami.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-black uppercase tracking-tight text-white italic">4. Layanan Pihak Ketiga</h3>
            <p className="text-zinc-400 leading-relaxed font-medium">
              Kami mungkin menggunakan layanan analitik minimalis untuk memahami pola penggunaan agregat dan meningkatkan kinerja aplikasi. Layanan ini tidak melacak pengguna secara individu atau menghubungkan data dengan identitas pribadi.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-black uppercase tracking-tight text-white italic">5. Kontak</h3>
            <p className="text-zinc-400 leading-relaxed font-medium">
              Untuk pertanyaan apa pun terkait kebijakan privasi ini, Anda dapat menghubungi melalui saluran resmi yang terkait dengan DraftPro.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
