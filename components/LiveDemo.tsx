"use client";
import { motion } from "framer-motion";

export const LiveDemo = () => {
  return (
    <section className="relative min-h-screen bg-[#7C3AED] py-24 px-6 flex flex-col items-center justify-center overflow-hidden z-50">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
        <h2 className="text-black font-serif text-[25vw] font-black italic uppercase">Live</h2>
      </div>

      <div className="relative z-10 max-w-6xl w-full text-center">
        <h2 className="text-white font-serif text-6xl md:text-8xl font-bold italic uppercase tracking-tighter pr-[0.1em]">
          Speak to Jawaab<span className="text-black">.</span>
        </h2>
        
        <div className="relative max-w-4xl mx-auto bg-black rounded-[40px] p-12 mt-12 min-h-100 flex flex-col items-center justify-center border-4 border-white/10">
          <div className="flex items-center gap-2 mb-12 h-20">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ height: [20, 80, 20] }}
                transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.08 }}
                className="w-2 bg-[#7C3AED] rounded-full"
              />
            ))}
          </div>

          <a 
            href="https://vapi.ai/?demo=true&shareKey=c76af048-498a-4427-aa34-b8662ada6920&assistantId=335807b7-7f0e-44c7-9842-58a7d1701950"
            target="_blank"
            className="px-10 py-5 bg-[#7C3AED] text-white rounded-full font-bold text-xl uppercase tracking-widest hover:scale-105 transition-all shadow-lg"
          >
            Start Live Demo
          </a>
        </div>
      </div>
    </section>
  );
};