import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-800 bg-[#09090b] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-baseline">
              <span className="text-2xl font-black tracking-tighter uppercase italic text-white flex items-baseline">
                Draft<span className="text-blue-500">Pro</span>
              </span>
            </Link>
            <p className="text-zinc-500 text-sm max-w-xs leading-relaxed font-medium">
              Simulator draf berbasis kecerdasan untuk Mobile Legends: Bang Bang. Optimalkan komposisi tim Anda dengan analisis taktis real-time.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div className="flex flex-col gap-4">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Platform</h4>
              <nav className="flex flex-col gap-2">
                <Link href="/" className="text-zinc-500 hover:text-blue-500 text-sm transition-colors">Beranda</Link>
                <Link href="/draft" className="text-zinc-500 hover:text-blue-500 text-sm transition-colors">Pilihan Draf</Link>
                <Link href="/about" className="text-zinc-500 hover:text-blue-500 text-sm transition-colors">Tentang</Link>
              </nav>
            </div>
            
            <div className="flex flex-col gap-4">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Legal</h4>
              <nav className="flex flex-col gap-2">
                <Link href="/privacy" className="text-zinc-500 hover:text-blue-500 text-sm transition-colors">Privasi</Link>
                <Link href="/terms" className="text-zinc-500 hover:text-blue-500 text-sm transition-colors">Ketentuan</Link>
              </nav>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-900 pt-8 flex flex-col sm:row justify-between items-center gap-4">
          <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.2em]">
            © {new Date().getFullYear()} DRAFTPRO. HAK CIPTA DILINDUNGI UNDANG-UNDANG.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.2em]">DIBUAT OLEH</span>
              <span className="text-white text-[10px] font-black uppercase tracking-[0.2em] italic">CANDRA PRAMUDYA ARUNITA</span>
            </div>
            <a 
              href="https://www.instagram.com/candra.pramudya.arunita/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-500 hover:text-white text-[10px] font-black uppercase tracking-widest transition-colors flex items-center gap-1"
            >
              INSTAGRAM ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
