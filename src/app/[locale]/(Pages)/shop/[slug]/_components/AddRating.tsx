"use client";

import React, { useState } from "react";
import { Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface Props {
  maxRating?: number;
  value: number;
  onChange: (val: number) => void;
  size?: number;
  className?: string;
}

const AddRating = ({
  maxRating = 5,
  value,
  onChange,
  size = 24,
  className,
}: Props) => {
  const [hover, setHover] = useState<number | null>(null);

  const handleRating = (val: number) => {
    if (onChange) onChange(val);
  };

  return (
    <div className={cn("flex flex-col gap-2 w-fit", className)}>
      <div
        className="flex items-center gap-1.5"
        onMouseLeave={() => setHover(null)}
      >
        {[...Array(maxRating)].map((_, index) => {
          const starValue = index + 1;
          const isActive = starValue <= (hover ?? value);
          const isSelected = starValue <= value;

          return (
            <button
              key={starValue}
              type="button"
              onClick={() => handleRating(starValue)}
              onMouseEnter={() => setHover(starValue)}
              className="relative focus:outline-none transition-transform active:scale-90 min-h-7"
              aria-label={`Rate ${starValue} stars out of ${maxRating}`}
            >
              <motion.div
                whileHover={{ scale: 1.25, rotate: 10 }}
                whileTap={{ scale: 0.85 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Star
                  size={size}
                  className={cn(
                    "transition-all duration-300 ease-out",
                    isActive
                      ? "fill-primary text-primary drop-shadow-[0_0_10px_rgba(var(--primary),0.4)]"
                      : "fill-transparent text-muted-foreground/30",
                  )}
                />
              </motion.div>

              {/* Pulse effect */}
              {isSelected && !hover && (
                <motion.div
                  layoutId="glow"
                  className="absolute inset-0 bg-primary/20 blur-xl rounded-full -z-10"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1.5, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                />
              )}
            </button>
          );
        })}

        {/* الـ Label اللي بيظهر التقييم الحالي */}
        <AnimatePresence mode="wait">
          {(hover || value) > 0 && (
            <motion.span
              key={hover ?? value}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="min-w-[2ch] text-center font-bold text-primary mx-2 bg-primary/10 px-2 py-0.5 rounded-md text-sm border border-primary/20"
            >
              {hover ?? value}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AddRating;
