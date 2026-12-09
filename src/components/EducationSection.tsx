import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { EDUCATION_ITEMS } from '../data/portfolio';

export function EducationSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 55%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="education"
      className="relative bg-[#080D25] overflow-hidden"
    >
      {/* Large Curved Light-Blue & Ivory Editorial Panel */}
      <div className="relative bg-gradient-to-b from-[#DCEBFA] via-[#EEF5FC] to-[#F7F4ED] text-[#17213B] pt-24 pb-32 sm:pt-32 sm:pb-40">
        {/* Organic curved top arch entering from deep navy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 -translate-y-[1px] overflow-hidden leading-none"
        >
          <svg
            viewBox="0 0 1440 72"
            preserveAspectRatio="none"
            className="h-10 sm:h-16 w-full fill-[#080D25]"
          >
            <path d="M0,0 L1440,0 L1440,18 C1120,74 320,74 0,18 Z" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10 pt-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Editorial Left Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#315DAD]">
                Academic Foundation
              </p>
              <h2 className="mt-4 font-editorial text-[clamp(2.5rem,4.4vw,4.1rem)] font-medium leading-[1.06] text-[#17213B]">
                Where <em className="italic font-normal text-[#315DAD]">theory</em> meets
                applied systems.
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#69758A]">
                A disciplined academic path grounded in computer science fundamentals, business systems analysis, and continuous hands-on experimentation.
              </p>
            </motion.div>

            {/* Right Animated Academic Timeline */}
            <div ref={timelineRef} className="lg:col-span-7 relative pl-8 sm:pl-12">
              {/* Background static track */}
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-4 left-[11px] sm:left-[15px] w-[1.5px] bg-[#17213B]/15"
              />
              {/* Animated scroll progress line */}
              <motion.div
                aria-hidden="true"
                style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
                className="absolute top-2 bottom-4 left-[11px] sm:left-[15px] w-[2px] bg-[#315DAD]"
              />

              <div className="space-y-12 sm:space-y-16">
                {EDUCATION_ITEMS.map((edu, index) => (
                  <motion.article
                    key={edu.id}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.7,
                      delay: index * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative group"
                  >
                    {/* Timeline Marker */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-[31px] sm:-left-[43px] top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#F7F4ED] border-2 border-[#315DAD] transition-transform duration-300 group-hover:scale-115"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#080D25]" />
                    </span>

                    <div className="rounded-3xl bg-white/80 p-7 sm:p-9 border border-[#17213B]/8 shadow-[0_14px_40px_rgba(23,33,59,0.06)] transition-transform duration-300 hover:-translate-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-4">
                        <span className="font-mono text-xs font-medium tracking-[0.12em] text-[#315DAD] tabular-nums">
                          {edu.period}
                        </span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#69758A]">
                            {edu.scoreLabel}
                          </span>
                          <span className="font-editorial text-2xl sm:text-3xl font-semibold text-[#080D25] tabular-nums">
                            {edu.scoreValue}
                          </span>
                        </div>
                      </div>

                      <h3 className="mt-4 font-editorial text-2xl sm:text-[2rem] font-medium leading-tight text-[#17213B]">
                        {edu.degree}
                      </h3>

                      <p className="mt-2 text-sm sm:text-[15px] font-medium text-[#315DAD]">
                        {edu.institution}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-[#69758A]">
                        {edu.focus}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Organic Curved Bottom Edge Flowing Seamlessly into Warm Ivory Skills Section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 translate-y-[1px] overflow-hidden leading-none"
        >
          <svg
            viewBox="0 0 1440 96"
            preserveAspectRatio="none"
            className="h-14 sm:h-24 w-full fill-[#F1EBDD]"
          >
            <path d="M0,96 L0,36 C360,108 1080,-12 1440,56 L1440,96 Z" />
          </svg>
        </div>
      </div>
    </section>
  );
}
