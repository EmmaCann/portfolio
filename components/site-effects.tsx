"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

export function SiteEffects() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const glowX = useSpring(mouseX, { stiffness: 130, damping: 24 });
  const glowY = useSpring(mouseY, { stiffness: 130, damping: 24 });

  useEffect(() => {
    if (reduceMotion) return;
    const move = (event: PointerEvent) => {
      mouseX.set(event.clientX - 215);
      mouseY.set(event.clientY - 215);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mouseX, mouseY, reduceMotion]);

  if (reduceMotion) return null;
  return <><motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" /><motion.div className="cursor-glow" style={{ x: glowX, y: glowY }} aria-hidden="true" /></>;
}

type RevealProps = { children: React.ReactNode; className?: string; delay?: number; direction?: "up" | "left" | "right" };

export function Reveal({ children, className, delay = 0, direction = "up" }: RevealProps) {
  const reduceMotion = useReducedMotion();
  const offset = direction === "left" ? { x: -70, y: 0 } : direction === "right" ? { x: 70, y: 0 } : { x: 0, y: 65 };
  return <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, ...offset }} whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}>{children}</motion.div>;
}

export function MotionCard({ children, index = 0 }: { children: React.ReactNode; index?: number }) {
  const reduceMotion = useReducedMotion();
  return <motion.div initial={reduceMotion ? false : { opacity: 0, y: 85, rotate: index % 2 ? 1.5 : -1.5 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, rotate: 0 }} whileHover={reduceMotion ? undefined : { y: -10, scale: 1.012 }} whileTap={reduceMotion ? undefined : { scale: 0.99 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.75, delay: (index % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}>{children}</motion.div>;
}

export function Parallax({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -80]);
  return <motion.div className={className} style={{ y }}>{children}</motion.div>;
}
