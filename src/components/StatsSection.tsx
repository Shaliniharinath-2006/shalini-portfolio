import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { STATS_ITEMS, type StatItem } from '../data/portfolio';

function AnimatedNumber({ item }: { item: StatItem }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(item.value);

  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(item.value);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      // Cubic ease out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = item.numericTarget * eased;
      let formatted =
        item.decimals > 0
          ? current.toFixed(item.decimals)
          : String(Math.round(current));
      if (item.padZero && Number(formatted) < 10) {
        formatted = `0${formatted}`;
      }
      setDisplay(`${formatted}${item.suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(item.value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, item]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

export function StatsSection() {
  const [cgpa, internships, projects, hackathon] = STATS_ITEMS;

  return (
    <section
      aria-label="Key Milestones"
      className="relative bg-[#080D25] text-[#F7F4ED] py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      {/* Subtle architectural radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(49, 93, 173, 0.2) 0%, rgba(8, 13, 37, 0) 68%)',
        }}
      />

      <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="mb-14 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#DCEBFA]/70">
              By The Numbers
            </p>
            <h2 className="mt-3 font-editorial text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.08] text-[#F7F4ED]">
              Precision measured in <em className="italic text-[#DCEBFA]">outcomes</em>.
            </h2>
          </div>
          <p className="max-w-xs text-sm text-[#DCEBFA]/68 leading-relaxed">
            Grounded academic rigor paired with applied engineering across internships, research projects, and national hackathons.
          </p>
        </div>

        {/* Asymmetrical Editorial Grid Around Central Light-Blue Arch Card */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Flank Stats */}
          <div className="lg:col-span-4 flex flex-col gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-[#DCEBFA]/16 pt-6"
            >
              <p className="font-editorial text-[clamp(3.25rem,5.5vw,5.25rem)] font-medium leading-none text-[#F7F4ED]">
                <AnimatedNumber item={cgpa} />
              </p>
              <p className="mt-3 text-base font-medium text-[#DCEBFA]">{cgpa.label}</p>
              <p className="mt-1 text-xs text-[#DCEBFA]/60 leading-relaxed">
                {cgpa.sublabel}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-[#DCEBFA]/16 pt-6 lg:pl-10"
            >
              <p className="font-editorial text-[clamp(3.25rem,5.5vw,5.25rem)] font-medium leading-none text-[#DCEBFA]">
                <AnimatedNumber item={projects} />
              </p>
              <p className="mt-3 text-base font-medium text-[#F7F4ED]">{projects.label}</p>
              <p className="mt-1 text-xs text-[#DCEBFA]/60 leading-relaxed">
                {projects.sublabel}
              </p>
            </motion.div>
          </div>

          {/* Centerpiece: Light-Blue Arch-Shaped Editorial Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex justify-center py-2"
          >
            <div className="relative flex w-full max-w-[360px] flex-col items-center justify-between rounded-t-[200px] rounded-b-3xl bg-[#DCEBFA] px-9 pt-20 pb-12 text-center text-[#080D25] shadow-[0_32px_90px_rgba(4,9,28,0.55)] min-h-[430px]">
              {/* Delicate inner arch hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3.5 rounded-t-[188px] rounded-b-2xl border border-[#17213B]/15"
              />

              <span className="relative text-[11px] font-semibold tracking-[0.22em] uppercase text-[#315DAD]">
                Philosophy
              </span>

              <blockquote className="relative my-auto py-8 font-editorial text-[2.35rem] sm:text-[2.65rem] font-medium leading-[1.12] text-[#080D25]">
                Code with <em className="italic font-normal text-[#315DAD]">curiosity.</em>
                <br />
                Build with <em className="italic font-normal">purpose.</em>
              </blockquote>

              <div className="relative flex flex-col items-center gap-2">
                <span className="h-[1px] w-12 bg-[#315DAD]/50" />
                <span className="text-xs font-medium tracking-[0.12em] uppercase text-[#17213B]/75">
                  Shalini H · Portfolio
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Flank Stats (Asymmetrically offset) */}
          <div className="lg:col-span-4 flex flex-col gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-[#DCEBFA]/16 pt-6 lg:text-right lg:pr-8"
            >
              <p className="font-editorial text-[clamp(3.25rem,5.5vw,5.25rem)] font-medium leading-none text-[#DCEBFA]">
                <AnimatedNumber item={internships} />
              </p>
              <p className="mt-3 text-base font-medium text-[#F7F4ED]">
                {internships.label}
              </p>
              <p className="mt-1 text-xs text-[#DCEBFA]/60 leading-relaxed">
                {internships.sublabel}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-[#DCEBFA]/16 pt-6 lg:text-right"
            >
              <p className="font-editorial text-[clamp(3.25rem,5.5vw,5.25rem)] font-medium leading-none text-[#F7F4ED]">
                <AnimatedNumber item={hackathon} />
              </p>
              <p className="mt-3 text-base font-medium text-[#DCEBFA]">
                {hackathon.label}
              </p>
              <p className="mt-1 text-xs text-[#DCEBFA]/60 leading-relaxed">
                {hackathon.sublabel}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
