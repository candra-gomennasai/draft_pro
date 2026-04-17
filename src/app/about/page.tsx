import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-20 sm:py-32">
      <div className="flex flex-col gap-12 sm:gap-20">
        {/* Intro */}
        <section className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500">Visinya</h2>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black italic tracking-tighter uppercase text-white leading-none">
            Presisi di setiap <span className="text-zinc-600">klik.</span>
          </h1>
          <p className="text-lg text-zinc-400 font-medium leading-relaxed max-w-2xl">
            DraftPro lahir dari kebutuhan sederhana: alat draf MLBB yang tidak hanya menampilkan daftar hero, tetapi memahami jiwa kompetitif permainan ini. Kami percaya bahwa antarmuka yang bersih menghasilkan pikiran yang jernih.
          </p>
        </section>

        {/* The Developer */}
        <section className="bg-zinc-900/30 border border-white/5 p-8 sm:p-12 rounded-3xl backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row gap-8 items-start">
             <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 shadow-2xl border border-white/5">
                <img 
                  src="/developer.jpg" 
                  alt="Candra Pramudya Arunita"
                  className="w-full h-full object-cover" 
                />
             </div>
             <div className="flex flex-col gap-4">
                <h3 className="text-2xl font-black uppercase tracking-tight text-white italic">Candra Pramudya Arunita</h3>
                <p className="text-zinc-500 font-medium leading-relaxed">
                  Seorang pengembang dan strategis yang berdedikasi untuk membangun alat gaming premium. DraftPro adalah hasil rekayasa teknis dan analisis data, yang dirancang untuk memberdayakan pemain agar dapat membuat pilihan terbaik di bawah tekanan.
                </p>
                <div className="flex flex-wrap gap-4 mt-2">
                   <div className="px-4 py-2 bg-zinc-950 border border-white/5 rounded-full text-[10px] font-black uppercase tracking-widest text-zinc-400">Pengembang Utama</div>
                   <div className="px-4 py-2 bg-zinc-950 border border-white/5 rounded-full text-[10px] font-black uppercase tracking-widest text-zinc-400">Strategis UI/UX</div>
                   <a 
                     href="https://www.instagram.com/candra.pramudya.arunita/" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-full text-[10px] font-black uppercase tracking-widest text-white transition-colors flex items-center gap-2"
                   >
                     <span>Instagram</span>
                     <span className="text-xs">↗</span>
                   </a>
                </div>
             </div>
          </div>
        </section>

        {/* How it works */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-12">
           <div className="flex flex-col gap-4">
              <h4 className="text-sm font-black uppercase tracking-widest text-white border-b border-zinc-900 pb-4">Mesin Taktis</h4>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Mesin kami menggunakan sistem penilaian berlapis yang mengevaluasi counter, sinergi, dan skor dampak khusus untuk setiap lane. Setiap pilihan hero akan mengkalibrasi ulang seluruh matriks draf.
              </p>
           </div>
           <div className="flex flex-col gap-4">
              <h4 className="text-sm font-black uppercase tracking-widest text-white border-b border-zinc-900 pb-4">Integritas Data</h4>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Kami terus memperbarui data dengan patch terbaru dan pergeseran meta untuk memastikan rekomendasi tetap relevan dengan lanskap kompetitif saat ini.
              </p>
           </div>
        </section>

        {/* CTA */}
        <div className="text-center pt-10 border-t border-zinc-900">
           <Link 
             href="/draft" 
             className="inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-blue-500 hover:text-white transition-colors group"
           >
             Buka pilihan draf
             <span className="group-hover:translate-x-2 transition-transform">→</span>
           </Link>
        </div>
      </div>
    </main>
  );
}
