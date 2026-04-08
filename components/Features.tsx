"use client";
import { motion } from "framer-motion";

const skills = [
  {
    title: "Vapi Architecture",
    desc: "Low-latency voice agents designed for complex healthcare and clinic workflows.",
  },
  {
    title: "Voice Synthesis",
    desc: "Crafting hyper-realistic human personas with ElevenLabs and Cartesia integration.",
  },
  {
    title: "n8n Automation",
    desc: "Agentic pipelines connecting Lead management, CRM systems, and automated follow-ups.",
  }
];

export const Features = () => {
  return (
    <div className="py-16 md:py-32 px-6 flex flex-col items-center">
      
      {/* Brutalist Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-16 md:mb-24 w-full"
      >
        <h2 
          className="text-7xl md:text-[12vw] text-black tracking-[-0.05em] italic leading-[0.85]"
          style={{ fontFamily: 'WagonCustom, serif', fontWeight: 200 }}
        >
          Core Skills<span className="text-white">.</span>
        </h2>
        <p className="font-mono text-[10px] md:text-[12px] uppercase tracking-[0.6em] text-black/40 mt-8 md:mt-10">
          Technical Stack & Expertise
        </p>
      </motion.div>

      {/* Skills Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="p-8 md:p-12 rounded-[30px] md:rounded-[45px] border-2 border-black/10 bg-black/5 backdrop-blur-xl hover:bg-black/15 transition-all duration-700"
          >
            <h3 
              className="text-4xl md:text-5xl text-black mb-6 tracking-tighter italic leading-none"
              style={{ fontFamily: 'WagonCustom, serif', fontWeight: 200 }}
            >
              {skill.title}
            </h3>
            <p 
              className="text-black/70 text-lg md:text-xl leading-relaxed italic"
              style={{ fontFamily: 'WagonCustom, serif', fontWeight: 200 }}
            >
              {skill.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};