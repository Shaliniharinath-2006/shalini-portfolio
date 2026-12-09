import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  SKILL_BUBBLES,
  SKILL_CATEGORIES,
  type SkillBubbleItem,
  type SkillCategory,
} from '../data/portfolio';

const VARIANT_CLASSES: Record<SkillBubbleItem['variant'], string> = {
  navy: 'bg-[#080D25] text-[#F7F4ED] border border-[#101A38] shadow-[0_14px_34px_rgba(8,13,37,0.22)]',
  pale: 'bg-[#DCEBFA] text-[#17213B] border border-[#315DAD]/15 shadow-[0_12px_28px_rgba(49,93,173,0.12)]',
  royal: 'bg-[#315DAD] text-[#FFFFFF] border border-[#315DAD] shadow-[0_14px_32px_rgba(49,93,173,0.26)]',
  white: 'bg-[#FFFFFF] text-[#17213B] border border-[#17213B]/10 shadow-[0_12px_30px_rgba(23,33,59,0.09)]',
};

const SIZE_CLASSES: Record<SkillBubbleItem['size'], string> = {
  lg: 'h-[116px] w-[116px] xl:h-[126px] xl:w-[126px] text-[13px] px-3',
  md: 'h-[96px] w-[96px] xl:h-[104px] xl:w-[104px] text-[12px] px-2.5',
  sm: 'h-[82px] w-[82px] xl:h-[88px] xl:w-[88px] text-[11px] px-2',
};

export function SkillsBubbleSection() {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillCategory>('All');
  const [selectedId, setSelectedId] = useState<string>('agentic-ai');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);

  const selectedSkill = useMemo(
    () => SKILL_BUBBLES.find((b) => b.id === selectedId) ?? SKILL_BUBBLES[0],
    [selectedId]
  );

  const activeFocusId = hoveredId ?? selectedId;
  const focusedSkill = useMemo(
    () => SKILL_BUBBLES.find((b) => b.id === activeFocusId) ?? null,
    [activeFocusId]
  );

  const relatedSet = useMemo(() => {
    if (!focusedSkill) return new Set<string>();
    return new Set<string>(focusedSkill.relatedIds);
  }, [focusedSkill]);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 24, y: ny * 18 });
  };

  const handleStageLeave = () => {
    setParallax({ x: 0, y: 0 });
    setHoveredId(null);
  };

  const filteredMobileBubbles = useMemo(() => {
    if (activeCategory === 'All') return SKILL_BUBBLES;
    return SKILL_BUBBLES.filter((b) => b.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="skills"
      className="relative bg-[#F1EBDD] text-[#17213B] pt-12 pb-28 sm:pt-16 sm:pb-36 overflow-hidden"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#315DAD]">
              Technical Expertise
            </p>
            <h2 className="mt-3 font-editorial text-[clamp(2.5rem,4.8vw,4.35rem)] font-medium leading-[1.04] text-[#17213B]">
              The stack, <em className="italic font-normal text-[#315DAD]">in your hands.</em>
            </h2>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#F7F4ED] p-1.5 border border-[#17213B]/8"
          >
            {SKILL_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCategory(category);
                    if (category !== 'All') {
                      const first = SKILL_BUBBLES.find((b) => b.category === category);
                      if (first) setSelectedId(first.id);
                    }
                  }}
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#080D25] text-[#F7F4ED] shadow-sm'
                      : 'text-[#69758A] hover:text-[#17213B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Interactive Floating Bubble Field */}
        <div
          ref={stageRef}
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
          className="relative mt-12 hidden lg:block h-[600px] xl:h-[640px] w-full rounded-[40px] bg-gradient-to-b from-[#F7F4ED] via-[#F7F4ED]/95 to-[#EEF5FC]/70 border border-[#17213B]/8 overflow-hidden shadow-[0_24px_70px_rgba(23,33,59,0.06)]"
        >
          {/* Subtle architectural concentric guides */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 640"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
          >
            <circle
              cx="600"
              cy="320"
              r="220"
              fill="none"
              stroke="#315DAD"
              strokeOpacity="0.12"
              strokeDasharray="4 8"
            />
            <circle
              cx="600"
              cy="320"
              r="390"
              fill="none"
              stroke="#17213B"
              strokeOpacity="0.08"
              strokeDasharray="3 10"
            />
          </svg>

          {SKILL_BUBBLES.map((bubble) => {
            const matchesCategory =
              activeCategory === 'All' || bubble.category === activeCategory;
            const isSelected = bubble.id === selectedId;
            const isHovered = bubble.id === hoveredId;
            const isRelated = relatedSet.has(bubble.id);

            const dimmed =
              !matchesCategory ||
              (hoveredId !== null && !isHovered && !isRelated);

            const scale = isHovered
              ? 1.15
              : isSelected
              ? 1.1
              : isRelated && hoveredId !== null
              ? 1.05
              : !matchesCategory
              ? 0.88
              : 1;

            const zIndex = isHovered ? 30 : isSelected ? 25 : isRelated ? 18 : 10;

            return (
              <div
                key={bubble.id}
                style={{
                  left: `${bubble.x}%`,
                  top: `${bubble.y}%`,
                  zIndex,
                  transform: `translate3d(calc(-50% + ${
                    parallax.x * bubble.depth
                  }px), calc(-50% + ${parallax.y * bubble.depth}px), 0)`,
                  transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="absolute"
              >
                <div
                  className={
                    bubble.floatVariant === 'slow'
                      ? 'animate-float-slow'
                      : 'animate-float-alt'
                  }
                  style={{ animationDelay: `${bubble.delay}s` }}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredId(bubble.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => setSelectedId(bubble.id)}
                    aria-pressed={isSelected}
                    style={{
                      transform: `scale(${scale})`,
                      opacity: dimmed ? 0.34 : 1,
                      transition:
                        'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease, box-shadow 200ms ease',
                    }}
                    className={`flex items-center justify-center rounded-full text-center font-medium leading-tight tracking-[-0.01em] cursor-pointer select-none ${
                      VARIANT_CLASSES[bubble.variant]
                    } ${SIZE_CLASSES[bubble.size]} ${
                      isSelected
                        ? 'ring-2 ring-[#315DAD] ring-offset-4 ring-offset-[#F7F4ED]'
                        : isRelated && hoveredId !== null
                        ? 'ring-2 ring-[#315DAD]/50 ring-offset-2 ring-offset-[#F7F4ED]'
                        : ''
                    }`}
                  >
                    <span>{bubble.name}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet Clean Interactive Bubble Cluster (Zero Overflow) */}
        <div className="mt-10 flex flex-wrap justify-center gap-3.5 lg:hidden">
          {filteredMobileBubbles.map((bubble) => {
            const isSelected = bubble.id === selectedId;
            return (
              <button
                key={bubble.id}
                type="button"
                onClick={() => setSelectedId(bubble.id)}
                aria-pressed={isSelected}
                className={`flex items-center justify-center rounded-full text-center font-medium leading-tight transition-transform active:scale-95 cursor-pointer h-[88px] w-[88px] sm:h-[100px] sm:w-[100px] px-2.5 text-xs ${
                  VARIANT_CLASSES[bubble.variant]
                } ${
                  isSelected
                    ? 'ring-2 ring-[#315DAD] ring-offset-2 ring-offset-[#F1EBDD] scale-105'
                    : ''
                }`}
              >
                <span>{bubble.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Technology Editorial Detail Bar */}
        <motion.div
          key={selectedSkill.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 rounded-3xl bg-[#F7F4ED] p-6 sm:p-8 border border-[#17213B]/10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-xs text-[#69758A]">
              <span className="font-semibold text-[#315DAD]">
                {selectedSkill.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>Selected Capability</span>
            </div>
            <h3 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#17213B]">
              {selectedSkill.name}
            </h3>
            <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#69758A]">
              {selectedSkill.description}
            </p>
          </div>

          {/* Connected stack navigation */}
          <div className="md:max-w-sm md:text-right">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#69758A]">
              Works closely with
            </p>
            <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1.5 md:justify-end text-sm text-[#17213B]">
              {selectedSkill.relatedIds.map((relId, idx) => {
                const rel = SKILL_BUBBLES.find((b) => b.id === relId);
                if (!rel) return null;
                return (
                  <React.Fragment key={rel.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(rel.id)}
                      className="font-medium text-[#315DAD] hover:text-[#080D25] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
                    >
                      {rel.name}
                    </button>
                    {idx < selectedSkill.relatedIds.length - 1 && (
                      <span aria-hidden="true" className="text-[#69758A]/60">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Organic Curved Bottom Transition into Deep Navy Featured Projects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 translate-y-[1px] overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          className="h-12 sm:h-20 w-full fill-[#080D25]"
        >
          <path d="M0,84 L0,32 C420,96 1020,-10 1440,42 L1440,84 Z" />
        </svg>
      </div>
    </section>
  );
}
