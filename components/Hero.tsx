"use client";
import { motion } from "framer-motion";

const DoodleUnderline = () => (
  <motion.svg
    width="100%"
    height="35"
    viewBox="0 0 400 35"
    fill="none"
    className="absolute bottom-[-1.5rem] left-0 pointer-events-none w-full"
    style={{ overflow: 'visible' }}
  >
    <motion.path
      d="M5 25C50.6667 17 186 5.8 395 25"
      stroke="white"
      strokeWidth="4"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay: 4.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    />
  </motion.svg>
);

export default function Hero() {
  return (
    <section className="h-full w-full flex items-center justify-center bg-[#0055FF]">
      <div className="relative z-10 flex items-baseline overflow-visible p-4">
        <div className="relative inline-block overflow-visible pr-[0.1em]">
          <motion.h1 
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(-10% -10% -10% -10%)" }}
            transition={{ delay: 2.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif font-bold text-white uppercase tracking-tighter"
            style={{ 
              fontSize: 'clamp(4rem, 18vw, 20vw)',
              paddingBottom: '0.05em', 
              paddingRight: '0.15em', 
              display: 'inline-block'
            }} 
          >
            Jawaab
          </motion.h1>
          <DoodleUnderline />
        </div>

        <motion.span
          animate={{ scale: [1, 1.4, 1], backgroundColor: ["#ffffff", "#bef264", "#ffffff"] }}
          transition={{ delay: 4, duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block rounded-full ml-3 translate-y-[-1.5vw] flex-shrink-0"
          style={{ width: '1.4vw', height: '1.4vw', minWidth: '8px', minHeight: '8px' }}
        />
      </div>
    </section>
  );
}