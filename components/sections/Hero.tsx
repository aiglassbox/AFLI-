'use client';

import { motion } from 'framer-motion';
import { MonthReport } from '@/lib/types';

interface HeroProps {
  data: MonthReport;
}

export function Hero({ data }: HeroProps) {
  const words = data.meta.coverTagline.split(' ');

  return (
    <section id="overview" className="min-h-screen relative flex overflow-hidden">
      {/* Left panel - Deep purple */}
      <div className="w-1/2 bg-ageas-purple-deep relative flex flex-col justify-center px-12 lg:px-20">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-ageas-purple via-transparent to-transparent" />
          <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-tl from-ageas-orange/20 via-transparent to-transparent" />
        </div>

        {/* Floating accent circles */}
        <motion.div
          animate={{
            y: [0, -15, 0],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-12 w-32 h-32 rounded-full bg-ageas-orange/10 blur-2xl"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            opacity: [0.05, 0.15, 0.05]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-32 left-8 w-48 h-48 rounded-full bg-ageas-purple-soft/20 blur-3xl"
        />

        {/* Main content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          {/* Tagline with staggered word animation */}
          <h1 className="text-hero font-serif text-white leading-[0.95] tracking-tight">
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.2 + i * 0.15,
                  ease: [0.25, 0.1, 0.25, 1]
                }}
                className="inline-block mr-[0.25em]"
              >
                {i === 1 ? (
                  <em className="not-italic text-ageas-orange">{word}</em>
                ) : (
                  word
                )}
              </motion.span>
            ))}
          </h1>

          {/* Subtitle with line animation */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-8 flex items-center gap-4"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="h-px w-12 bg-gradient-to-r from-ageas-orange to-transparent origin-left"
            />
            <p className="text-subsection text-white/70 tracking-widest">
              {data.meta.fullTitle}
            </p>
          </motion.div>
        </motion.div>

        {/* Year badge - bottom left */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-12 left-12 lg:left-20"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium tracking-wide">
            <span className="w-2 h-2 rounded-full bg-ageas-orange animate-pulse" />
            {data.meta.year}
          </span>
        </motion.div>
      </div>

      {/* Right panel - Gradient with brand colors */}
      <div className="w-1/2 relative overflow-hidden">
        {/* Animated gradient background - purple to orange tones */}
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'linear-gradient(135deg, #7B5FB0 0%, #5B3F8E 50%, #3D2B5E 100%)',
              'linear-gradient(135deg, #5B3F8E 0%, #7B5FB0 50%, #F47B20 100%)',
              'linear-gradient(135deg, #3D2B5E 0%, #5B3F8E 50%, #7B5FB0 100%)',
              'linear-gradient(135deg, #7B5FB0 0%, #5B3F8E 50%, #3D2B5E 100%)',
            ]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Floating geometric shapes */}
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Large primary shape */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 12 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -15, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.3 },
              scale: { duration: 0.8, delay: 0.3 },
              y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
            }}
            className="absolute w-72 h-72 lg:w-[420px] lg:h-[420px] rounded-[4rem] bg-white/20 backdrop-blur-sm rotate-12 shadow-2xl shadow-ageas-purple-deep/20"
          />

          {/* Secondary overlapping shape - orange tinted */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, 20, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.5 },
              scale: { duration: 0.8, delay: 0.5 },
              y: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
            }}
            className="absolute w-56 h-56 lg:w-80 lg:h-80 bg-ageas-orange/20 rounded-[3rem] -rotate-6 translate-x-16 translate-y-12 backdrop-blur-sm"
          />

          {/* Small accent shape */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -25, 0],
              rotate: [45, 50, 45],
            }}
            transition={{
              opacity: { duration: 0.6, delay: 0.7 },
              scale: { duration: 0.6, delay: 0.7 },
              y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 8, repeat: Infinity, ease: "easeInOut" }
            }}
            className="absolute w-20 h-20 lg:w-28 lg:h-28 bg-white/40 rounded-2xl -translate-x-28 -translate-y-20"
          />

          {/* Orange accent dot */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.6, 1, 0.6],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute w-6 h-6 lg:w-8 lg:h-8 bg-ageas-orange rounded-full translate-x-32 -translate-y-32 shadow-lg shadow-ageas-orange/40"
          />

          {/* Decorative ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: 1,
              scale: 1,
              rotate: [0, 360],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.9 },
              scale: { duration: 0.8, delay: 0.9 },
              rotate: { duration: 60, repeat: Infinity, ease: "linear" }
            }}
            className="absolute w-[500px] h-[500px] lg:w-[600px] lg:h-[600px] rounded-full border border-white/10"
          />
        </div>

        {/* Co-brand lockup - bottom right */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-8 right-8 text-right"
        >
          <p className="text-xs font-medium text-white/60 tracking-[0.2em] uppercase">
            Glassbox × Ageas Federal
          </p>
        </motion.div>
      </div>
    </section>
  );
}
