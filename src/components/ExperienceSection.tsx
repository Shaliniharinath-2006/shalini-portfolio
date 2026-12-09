import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { EXPERIENCE_ITEMS } from '../data/portfolio';

export function ExperienceSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 78%', 'end 50%'],
  });
  const spineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative bg-[#080D25] text-[#F7F4ED] py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      {/* Organic curved top arch entering from warm ivory gallery */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 -translate-y-[1px] overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="h-10 sm:h-16 w-full fill-[#F7F4ED]"
        >
          <path d="M0,0 L1440,0 L1440,24 C1060,76 380,76 0,24 Z" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10 pt-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start"
          >
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#DCEBFA]/70">
              Professional Experience
            </p>
            <h2 className="mt-4 font-editorial text-[clamp(2.5rem,4.3vw,4rem)] font-medium leading-[1.06] text-[#F7F4ED]">
              Shipping <em className="italic font-normal text-[#DCEBFA]">real-world</em>{' '}
              software.
            </h2>
            <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-[#DCEBFA]/70">
              Hands-on industry internships delivering production RAG pipelines, sustainability platforms, and full-stack web systems.
            </p>
          </motion.div>

          {/* Right Animated Experience Timeline */}
          <div ref={trackRef} className="lg:col-span-8 relative pl-8 sm:pl-12">
            {/* Static Spine */}
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-4 left-[11px] sm:left-[15px] w-[1.5px] bg-[#DCEBFA]/15"
            />
            {/* Scroll-Animated Spine */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: spineScale, transformOrigin: 'top' }}
              className="absolute top-3 bottom-4 left-[11px] sm:left-[15px] w-[2px] bg-[#DCEBFA]"
            />

            <div className="space-y-12 sm:space-y-16">
              {EXPERIENCE_ITEMS.map((exp, idx) => (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.7,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative"
                >
                  {/* Animated Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] sm:-left-[43px] top-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#080D25] border-2 border-[#DCEBFA] transition-transform duration-300 group-hover:scale-115"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#315DAD]" />
                  </span>

                  <div className="rounded-3xl bg-[#101A38]/85 p-7 sm:p-10 border border-[#DCEBFA]/12 transition-all duration-300 hover:border-[#DCEBFA]/35 hover:-translate-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <span className="font-mono text-xs tracking-[0.1em] text-[#DCEBFA]/75 tabular-nums">
                        {exp.period}
                      </span>
                      <span className="text-xs text-[#DCEBFA]/60">{exp.domain}</span>
                    </div>

                    <h3 className="mt-4 font-editorial text-3xl sm:text-[2.35rem] font-medium leading-tight text-[#F7F4ED]">
                      {exp.company}
                    </h3>

                    <p className="mt-1.5 text-sm sm:text-base font-medium text-[#DCEBFA]">
                      {exp.role}
                    </p>

                    <ul className="mt-6 space-y-3.5 border-t border-[#DCEBFA]/12 pt-6">
                      {exp.responsibilities.map((item, rIdx) => (
                        <li
                          key={rIdx}
                          className="flex items-start gap-3.5 text-sm sm:text-[15px] leading-relaxed text-[#DCEBFA]/82"
                        >
                          <span className="font-mono text-xs text-[#315DAD] pt-1 tabular-nums shrink-0">
                            0{rIdx + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
