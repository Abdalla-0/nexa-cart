"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const PARTICLE_COUNT = 12;

const LoadingComponent = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        const next = prev + Math.random() * 12 + 3;
        return Math.min(next, 100);
      });
    }, 180);
    return () => clearInterval(interval);
  }, []);

  const particles = Array.from({ length: PARTICLE_COUNT });

  return (
    <div className="fixed inset-0 z-9999 flex items-center justify-center bg-background overflow-hidden">
      <div className="relative flex flex-col items-center justify-center gap-8">
        {/* الحاوية اللي فيها اللوجو والنقط والقوس */}
        <div className="relative size-36 element-center">
          {/* النقط بتتجمع من أماكن عشوائية لتكوين دائرة حوالين اللوجو */}
          {particles.map((_, i) => {
            const angle = (i / PARTICLE_COUNT) * 360;
            const radius = 68;
            const targetX = Math.cos((angle * Math.PI) / 180) * radius;
            const targetY = Math.sin((angle * Math.PI) / 180) * radius;
            const startAngle = angle + i * 137.5;
            const startRadius = 140 + (i % 4) * 35;
            const startX = Math.cos((startAngle * Math.PI) / 180) * startRadius;
            const startY = Math.sin((startAngle * Math.PI) / 180) * startRadius;

            return (
              <motion.span
                key={i}
                className="absolute size-1.5 rounded-full bg-primary"
                initial={{ x: startX, y: startY, opacity: 0, scale: 0 }}
                animate={{
                  x: [startX, targetX, targetX],
                  y: [startY, targetY, targetY],
                  opacity: [0, 1, 0.4],
                  scale: [0, 1, 0.7],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.05,
                }}
              />
            );
          })}

          {/* قوس رفيع بيلف حوالين اللوجو */}
          <motion.svg
            className="absolute inset-0 size-full -rotate-90"
            viewBox="0 0 100 100"
          >
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="1"
              strokeOpacity="0.15"
            />
            <motion.circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="289"
              initial={{ strokeDashoffset: 289 }}
              animate={{ strokeDashoffset: 289 - (289 * progress) / 100 }}
              transition={{ ease: "easeOut", duration: 0.3 }}
            />
          </motion.svg>

          {/* اللوجو نفسه بيدخل بـ scale + blur reveal */}
          <motion.img
            src="/logo.png"
            alt="NexaCart Logo"
            className="relative w-14 h-14 object-contain"
            initial={{ opacity: 0, scale: 0.6, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        {/* نسبة التقدم + خط اسم البراند */}
        <div className="flex flex-col items-center gap-1.5">
          <motion.span
            className="text-2xl font-bold tabular-nums text-foreground"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            {Math.round(progress)}%
          </motion.span>
          <motion.span
            className="text-xs tracking-[0.3em] uppercase text-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            NexaCart
          </motion.span>
        </div>
      </div>
    </div>
  );
};

export default LoadingComponent;
