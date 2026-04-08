"use client";
import { motion } from "framer-motion";

export function Contact() {
  return (
    /* h-full ensures it fills the 50vh or 60vh container in page.tsx.
       flex flex-col justify-center ensures the content stays centered 
       during the reveal animation.
    */
    <footer className="h-full w-full bg-[#FACC15] relative overflow-hidden flex flex-col justify-center px-4">
      
      {/* Silk Top Edge - subtle contrast line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-black/5" />
      
      <div className="container mx-auto relative z-10">
        <div className="flex flex-col items-center text-center">
          
          {/* Main Branding - Large Editorial Typography */}
          <h2 className="text-6xl md:text-8xl font-serif text-black tracking-tighter italic leading-none mb-4">
            Jawaab<span className="text-white">.</span>
          </h2>
          
          <p className="text-black/40 font-mono text-[11px] uppercase tracking-[0.4em] mb-12">
            Agentic Workflows • Karachi Studio • 2026
          </p>

          {/* High-Contrast Social Button */}
          <motion.a
            href="https://www.instagram.com/jawaab.ai/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-5 px-10 py-5 bg-black text-[#FACC15] rounded-full group transition-all shadow-xl"
          >
            <span className="font-bold uppercase tracking-[0.2em] text-sm">Follow @jawaab.ai</span>
            <div className="p-1 bg-[#FACC15] rounded-full text-black">
              {/* Manual Instagram SVG to prevent Lucide-React export issues */}
              <svg 
                width="20" height="20" viewBox="0 0 24 24" fill="none" 
                stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
            </div>
          </motion.a>
        </div>
        
        {/* Bottom Credits - Locked to the edges of the container */}
        <div className="mt-20 flex justify-between items-center text-[10px] text-black/40 font-mono tracking-[0.5em] uppercase px-4 font-black">
          <span>AM Intelligence</span>
          <span className="hidden sm:block opacity-20">////////////////////////////////</span>
          <span>Karachi, PK</span>
        </div>
      </div>

      {/* Decorative Background "B" Watermark */}
      <div className="absolute -bottom-16 -right-12 text-black/5 text-[35vw] font-serif font-black italic pointer-events-none select-none">
        B
      </div>
    </footer>
  );
}