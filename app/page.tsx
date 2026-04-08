"use client";
import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import { Features } from "@/components/Features";
import { LiveDemo } from "@/components/LiveDemo";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative w-full h-auto bg-black antialiased">
      
      {/* INTRO CURTAIN */}
      <motion.div 
        initial={{ y: 0 }}
        animate={{ y: "-100%" }}
        transition={{ delay: 1.8, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-999 bg-[#FF3B30] flex items-center justify-center pointer-events-none"
      >
        <motion.h1 
          className="text-white text-[18vw] md:text-[14vw] tracking-tighter italic"
          style={{ fontFamily: 'WagonCustom, serif', fontWeight: 200 }}
        >
          Jawaab
        </motion.h1>
      </motion.div>

      {/* THE SLIDING STACK */}
      <div className="relative z-10 bg-black shadow-[0_50px_100px_rgba(0,0,0,0.5)] mb-[60vh]">
        
        {/* 1. HERO: Keep sticky h-screen */}
        <section className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          <Hero />
        </section>

        {/* 2. FEATURES: THE FIX 
            On mobile, we remove 'sticky' and 'h-screen' so all 3 boxes can be seen.
            We use 'relative' so it pushes the next section down naturally.
        */}
        <section className="relative md:sticky md:top-0 h-auto md:h-screen w-full z-20">
          <div className="min-h-screen w-full bg-[#bef264]">
            <Features />
          </div>
        </section>

        {/* 3. LIVE DEMO: Back to sticky */}
        <section className="sticky top-0 h-[100dvh] w-full z-30 shadow-[0_-30px_60px_rgba(0,0,0,0.3)]">
          <div className="h-full w-full bg-[#7C3AED]">
            <LiveDemo />
          </div>
        </section>
      </div>

      {/* 4. FIXED FOOTER */}
      <section className="fixed bottom-0 left-0 w-full h-[60vh] z-0 overflow-hidden">
        <Contact />
      </section>

    </main>
  );
}