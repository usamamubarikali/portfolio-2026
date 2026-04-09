import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#131313] w-full py-12 border-t border-[#3e4942]/10 mt-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-[#6edba8] flex items-center gap-2 z-10">
          <span className="material-symbols-outlined text-sm">code</span>
          <span className="font-['JetBrains_Mono'] text-[10px] text-[#e5e2e1]/40 uppercase tracking-widest">
            © {new Date().getFullYear()} Usama Ali // Senior Full-Stack Engineer
          </span>
        </div>
        
        <div className="flex gap-8 z-10">
          <Link href="#" className="font-['JetBrains_Mono'] text-[10px] text-[#e5e2e1]/40 hover:text-[#6edba8] transition-colors uppercase tracking-widest">
            LinkedIn
          </Link>
          <Link href="#" className="font-['JetBrains_Mono'] text-[10px] text-[#e5e2e1]/40 hover:text-[#6edba8] transition-colors uppercase tracking-widest">
            GitHub
          </Link>
          <Link href="#" className="font-['JetBrains_Mono'] text-[10px] text-[#e5e2e1]/40 hover:text-[#6edba8] transition-colors uppercase tracking-widest">
            Source Code
          </Link>
        </div>
        
        <div className="absolute right-[-2.5%] bottom-[-5%] -rotate-[5deg] opacity-5 pointer-events-none z-0">
          <span className="font-['Plus_Jakarta_Sans'] font-extrabold tracking-tighter text-[15rem] leading-none select-none">
            UA
          </span>
        </div>
      </div>
    </footer>
  );
}
