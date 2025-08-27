"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function AnimatedLogo({ size = 72 }: { size?: number }) {
  return (
    <motion.div
      animate={{ 
        scale: [1, 1.05, 1],
        opacity: [0.9, 1, 0.9]
      }}
      transition={{ 
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className="mx-auto mb-6 flex items-center justify-center"
    >
      <img src="/logo-onethink.svg" alt="OneThink" width={size} height={size} />
    </motion.div>
  );
}
