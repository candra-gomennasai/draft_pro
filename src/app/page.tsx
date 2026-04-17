import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <main className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/draft_pro_hero_bg_1776431021556.png" 
            alt="Gaming Analytics Background" 
            className="w-full h-full object-cover opacity-30" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#09090b]/60 via-[#09090b]/90 to-[#09090b]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-full mb-8 animate-fade-in">
             <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></div>
             <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-blue-400">Optimasi Meta Season 31</span>
          </div>
          
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black italic tracking-tighter uppercase text-white mb-6 leading-[0.9]">
            Draft<span className="text-blue-600">Pro</span><br />
            <span className="text-zinc-500">Terbaik.</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-base sm:text-xl text-zinc-400 font-medium leading-relaxed mb-12">
            Asisten draf tercanggih dan terbersih untuk Mobile Legends. 
            Analisis taktis real-time, kecerdasan counter-pick, dan optimasi lane. 
            Dirancang untuk permainan profesional.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/draft" 
              className="w-full sm:w-auto px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-widest rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-[0_10px_40px_-10px_rgba(37,99,235,0.5)]"
            >
              Mulai Draf
            </Link>
            <Link 
              href="/about" 
              className="w-full sm:w-auto px-10 py-5 bg-zinc-900 border border-white/5 hover:bg-zinc-800 text-white font-black uppercase tracking-widest rounded-2xl transition-all"
            >
              Pelajari Lebih Lanjut
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col gap-6">
              <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center border border-blue-500/20">
                <span className="text-blue-500 font-black text-xl">01</span>
              </div>
              <h3 className="text-xl font-black uppercase tracking-tight text-white italic">Skor Taktis</h3>
              <p className="text-zinc-500 leading-relaxed font-medium">
                Algoritma eksklusif kami menganalisis sinergi dan counter hero secara real-time, memberikan wawasan mendalam untuk setiap pilihan.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center border border-blue-500/20">
                <span className="text-blue-500 font-black text-xl">02</span>
              </div>
              <h3 className="text-xl font-black uppercase tracking-tight text-white italic">UX Minimalis</h3>
              <p className="text-zinc-500 leading-relaxed font-medium">
                Tanpa kekacauan, tanpa gangguan. Fokus sepenuhnya pada draf Anda dengan antarmuka yang dirancang untuk pengambilan keputusan cepat.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center border border-blue-500/20">
                <span className="text-blue-500 font-black text-xl">03</span>
              </div>
              <h3 className="text-xl font-black uppercase tracking-tight text-white italic">Meta Multi-Lane</h3>
              <p className="text-zinc-500 leading-relaxed font-medium">
                Dioptimalkan khusus untuk semua peran termasuk EXP, Gold, Mid, Roam, dan Jungle dengan akurasi meta saat ini.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 border-t border-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter italic text-white mb-8">Siap mendominasi draf?</h2>
          <Link 
            href="/draft" 
            className="inline-block px-12 py-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-black uppercase tracking-[0.2em] rounded-2xl shadow-2xl hover:scale-105 transition-transform"
          >
            Buka DraftPro
          </Link>
        </div>
      </section>
    </main>
  );
}
