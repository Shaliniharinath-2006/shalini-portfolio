import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ABOUT_CONTENT, PORTFOLIO_ASSETS } from '../data/portfolio';
import { EditorialImage } from './MotionPrimitives';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#F7F4ED] text-[#17213B] py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      {/* Subtle organic ice-blue atmospheric wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-[#DCEBFA]/55 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Large Editorial Portrait with gentle scroll parallax */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[440px] lg:mx-0">
              {/* Offset pale-blue architectural frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-5 -left-5 h-full w-full rounded-t-[180px] rounded-b-2xl bg-[#DCEBFA]"
              />

              <motion.div
                style={{ y: imageY }}
                className="relative overflow-hidden rounded-t-[180px] rounded-b-2xl border border-[#17213B]/10 bg-[#F1EBDD] shadow-[0_24px_60px_rgba(23,33,59,0.12)]"
              >
                <EditorialImage
                  src={PORTFOLIO_ASSETS.aboutPortrait}
                  alt="Natural light editorial portrait of Shalini H in a warm architectural studio"
                  fallbackTitle="Shalini H"
                  fallbackSubtitle="Editorial Portrait"
                  aspectClassName="aspect-[3/4]"
                  imgClassName="object-top"
                />
              </motion.div>

              <div className="relative mt-6 flex items-center justify-between text-xs text-[#69758A] px-1">
                <span>Computer Science &amp; Business Systems</span>
                <span className="font-mono tabular-nums">B.Tech · 2023–2027</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Typography Composition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#315DAD]">
              About Me
            </p>

            <h2 className="mt-4 font-editorial text-[clamp(2.5rem,4.5vw,4.25rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#17213B]">
              <em className="italic font-normal text-[#315DAD]">
                {ABOUT_CONTENT.headingPrefix}
              </em>{' '}
              {ABOUT_CONTENT.headingMid}{' '}
              <em className="italic font-normal text-[#17213B]">
                {ABOUT_CONTENT.headingAccent}
              </em>
            </h2>

            <div className="mt-8 space-y-5 max-w-2xl text-[15px] sm:text-base leading-[1.75] text-[#17213B]/82">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Subtle Engineering Journey Progression */}
            <div className="mt-12 border-t border-[#17213B]/12 pt-8">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#69758A]">
                Engineering Journey
              </p>

              <div className="mt-6 grid grid-cols-1 gap-7 sm:grid-cols-3">
                {ABOUT_CONTENT.journeyPillars.map((pillar) => (
                  <div key={pillar.index} className="space-y-2">
                    <span className="font-mono text-xs text-[#315DAD] tabular-nums">
                      {pillar.index}
                    </span>
                    <h3 className="font-editorial text-2xl font-medium text-[#17213B] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#69758A]">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
