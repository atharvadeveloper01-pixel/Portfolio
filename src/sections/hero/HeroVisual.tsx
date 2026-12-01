"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS } from "@/constants/projects";

const floatA = {
  animate: { y: [0, -12, 0] },
  transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const },
};

const floatB = {
  animate: { y: [0, 10, 0] },
  transition: { duration: 7, repeat: Infinity, ease: "easeInOut" as const, delay: 1 },
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
});

const HERO_SCREENS = [
  { src: "/projects/mood-mesh/screens/gameplay_screen.webp", app: "Mood Mesh · Live on Play Store" },
  { src: "/projects/novastore/screens/home_screen1.webp", app: "NovaStore · E-commerce UI" },
  { src: "/projects/foodie/screens/home_screen1.webp", app: "Foodie · Food delivery UI" },
  { src: "/projects/amazing-wallpapers/screens/home_screen.webp", app: "Amazing Wallpapers · Pexels API" },
];

export default function HeroVisual() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % HERO_SCREENS.length), 3500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative w-full flex items-center justify-center h-[480px] sm:h-[540px] lg:h-[620px]">

      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="h-80 w-80 rounded-full bg-accent/8 blur-[120px]" />
      </div>

      {/* ── Phone: real app screenshots, cycling ─── */}
      <motion.div {...fadeUp(0.3)} className="relative z-10">
        <div className="relative w-56 aspect-[9/19.5] drop-shadow-[0_32px_60px_rgba(0,0,0,0.75)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={HERO_SCREENS[active].src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={HERO_SCREENS[active].src}
                alt={`${HERO_SCREENS[active].app} app screenshot`}
                fill
                sizes="224px"
                className="object-contain"
                priority={active === 0}
              />
            </motion.div>
          </AnimatePresence>
        </div>
        {/* Which app is showing */}
        <p className="mt-4 text-center text-[11px] font-medium text-zinc-500">
          {HERO_SCREENS[active].app}
        </p>
      </motion.div>

      {/* ── Floating card: Play Store ─── */}
      <motion.div
        {...fadeUp(0.7)}
        animate={floatA.animate}
        transition={floatA.transition}
        className="absolute top-12 -right-2 sm:right-4 z-20"
      >
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-zinc-900/80 px-4 py-3 shadow-xl backdrop-blur-md">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15">
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-emerald-400">
              <path d="M3.18 23.8a1 1 0 0 0 1.38.35l11.54-6.67-2.75-2.75-10.17 9.07zm16.17-11.73L15.8 9.55l-4.14 4.14 4.14 4.14 3.56-2.53a1.5 1.5 0 0 0-.01-2.23zM3.18.2a1 1 0 0 0-.18.59v22.42a1 1 0 0 0 .18.59l.09.09 12.56-12.56v-.15L3.27.11.18.2zm11.44 11.93L3.06 1.57A1 1 0 0 0 3 1.57l11.62 10.56z" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-semibold text-zinc-100">Live on Play Store</p>
            <p className="text-[10px] text-zinc-500">Mood Mesh</p>
          </div>
        </div>
      </motion.div>

      {/* ── Floating card: Tech stack ─── */}
      <motion.div
        {...fadeUp(0.9)}
        animate={floatB.animate}
        transition={floatB.transition}
        className="absolute bottom-20 -left-2 sm:left-0 z-20"
      >
        <div className="flex flex-col gap-2.5 rounded-2xl border border-white/10 bg-zinc-900/80 px-4 py-3.5 shadow-xl backdrop-blur-md min-w-[160px]">
          <p className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">Tech Stack</p>
          {["Flutter", "Firebase", "Dart"].map((tech) => (
            <div key={tech} className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="text-xs font-medium text-zinc-300">{tech}</span>
            </div> 
          ))}
        </div>
      </motion.div>
      

      {/* ── Floating card: Projects count ─── */}
      <motion.div
        {...fadeUp(1.1)}
        className="absolute top-[40%] -right-4 sm:right-0 z-20 hidden sm:block"
      >
        <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-zinc-900/80 px-4 py-3 shadow-xl backdrop-blur-md">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/15">
            <span className="text-base font-bold text-accent">{PROJECTS.length}</span>
          </div>
          <div>
            <p className="text-xs font-semibold text-zinc-100">Projects</p>
            <p className="text-[10px] text-zinc-500">Apps built</p>
          </div>
        </div>
      </motion.div>

    </div>
  );
}
