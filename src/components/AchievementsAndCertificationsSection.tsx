import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  type CertificationItem,
} from '../data/portfolio';

const CERT_FILTERS: Array<'All' | CertificationItem['group']> = [
  'All',
  'Cisco',
  'NPTEL',
  'IBM & Cloud',
  'Core Programming',
];

function ArchitecturalTrophy({ emblem }: { emblem: 'first' | 'runner' }) {
  return (
    <svg
      viewBox="0 0 88 88"
      fill="none"
      aria-hidden="true"
      className="h-16 w-16 shrink-0"
    >
      <circle
        cx="44"
        cy="44"
        r="41"
        stroke="#315DAD"
        strokeOpacity="0.22"
        strokeWidth="1.2"
      />
      {emblem === 'first' ? (
        <>
          <path
            d="M30 25 H58 V37 C58 46.5 51.8 53 44 53 C36.2 53 30 46.5 30 37 V25 Z"
            stroke="#080D25"
            strokeWidth="1.75"
            fill="#DCEBFA"
          />
          <path
            d="M30 29 H22 C22 37.5 25.5 42 31 42 M58 29 H66 C66 37.5 62.5 42 57 42"
            stroke="#315DAD"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M44 53 V62 M35 62 H53"
            stroke="#080D25"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M44 33 L45.8 37.4 L50.5 37.8 L46.9 40.9 L48 45.5 L44 43 L40 45.5 L41.1 40.9 L37.5 37.8 L42.2 37.4 Z"
            fill="#315DAD"
          />
        </>
      ) : (
        <>
          <polygon
            points="44,21 63,32 63,54 44,65 25,54 25,32"
            stroke="#080D25"
            strokeWidth="1.65"
            fill="#EEF5FC"
          />
          <polygon
            points="44,30 55,36.5 55,49.5 44,56 33,49.5 33,36.5"
            stroke="#315DAD"
            strokeWidth="1.5"
            fill="none"
          />
          <circle cx="44" cy="43" r="4" fill="#080D25" />
        </>
      )}
    </svg>
  );
}

export function AchievementsAndCertificationsSection() {
  const [certFilter, setCertFilter] = useState<'All' | CertificationItem['group']>('All');

  const visibleCerts = useMemo(() => {
    if (certFilter === 'All') return CERTIFICATIONS;
    return CERTIFICATIONS.filter((c) => c.group === certFilter);
  }, [certFilter]);

  return (
    <div className="relative overflow-hidden">
      {/* ACHIEVEMENTS — Pale Ice Blue Editorial Honors */}
      <section
        id="achievements"
        className="relative bg-[#DCEBFA] text-[#17213B] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#315DAD]">
                Honors &amp; Recognition
              </p>
              <h2 className="mt-3 font-editorial text-[clamp(2.5rem,4.5vw,4.1rem)] font-medium leading-[1.06] text-[#080D25]">
                Recognized for <em className="italic font-normal text-[#315DAD]">impact</em>.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#17213B]/72 leading-relaxed">
              Competitive distinctions earned by engineering practical AI and security solutions under real-world constraints.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
            {ACHIEVEMENTS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative rounded-[32px] bg-[#F7F4ED] p-8 sm:p-10 border border-[#17213B]/10 shadow-[0_20px_54px_rgba(23,33,59,0.08)] transition-transform duration-300 hover:-translate-y-1 flex flex-col justify-between gap-8"
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="font-mono text-xs tracking-[0.12em] text-[#315DAD] uppercase">
                      {item.year}
                    </p>
                    <p className="mt-3 font-editorial text-4xl sm:text-5xl font-medium italic text-[#080D25] leading-none">
                      {item.placement}
                    </p>
                  </div>
                  <ArchitecturalTrophy emblem={item.emblem} />
                </div>

                <div className="border-t border-[#17213B]/10 pt-6">
                  <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#17213B] leading-snug">
                    {item.event}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#69758A]">
                    {item.detail}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS — Warm Ivory Clean Editorial Index */}
      <section
        id="certifications"
        className="relative bg-[#F7F4ED] text-[#17213B] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#17213B]/12 pb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#315DAD]">
                Continuous Learning
              </p>
              <h2 className="mt-3 font-editorial text-[clamp(2.35rem,4.2vw,3.75rem)] font-medium leading-[1.06] text-[#17213B]">
                Verified <em className="italic font-normal text-[#315DAD]">certifications</em>.
              </h2>
            </div>

            {/* Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter certifications by provider"
              className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#F1EBDD] p-1.5 border border-[#17213B]/8"
            >
              {CERT_FILTERS.map((group) => {
                const active = certFilter === group;
                return (
                  <button
                    key={group}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setCertFilter(group)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#080D25] text-[#F7F4ED]'
                        : 'text-[#69758A] hover:text-[#17213B]'
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean Editorial Index Grid (No Pill Clutter) */}
          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCerts.map((cert, idx) => (
              <motion.div
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.05 }}
                className="group border-b border-[#17213B]/12 py-6 flex items-start gap-4 transition-colors hover:border-[#315DAD]"
              >
                <span className="font-mono text-xs text-[#315DAD] pt-1 tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-editorial text-xl sm:text-2xl font-medium text-[#17213B] leading-snug group-hover:text-[#315DAD] transition-colors">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#69758A]">{cert.issuer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Organic Curved Bottom Transition into Final Deep Navy Contact Section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 translate-y-[1px] overflow-hidden leading-none"
        >
          <svg
            viewBox="0 0 1440 84"
            preserveAspectRatio="none"
            className="h-12 sm:h-20 w-full fill-[#080D25]"
          >
            <path d="M0,84 L0,28 C440,94 1000,94 1440,28 L1440,84 Z" />
          </svg>
        </div>
      </section>
    </div>
  );
}
