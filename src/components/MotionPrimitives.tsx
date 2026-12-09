import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  ariaLabel?: string;
}

/**
 * Subtle magnetic button interaction that shifts smoothly toward the cursor
 * using compositor-only transform and resets cleanly on pointer leave.
 */
export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  type = 'button',
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left - rect.width / 2) * 0.16;
    const relY = (e.clientY - rect.top - rect.height / 2) * 0.16;
    setOffset({
      x: Math.max(-7, Math.min(7, relX)),
      y: Math.max(-5, Math.min(5, relY)),
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const innerStyle = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
  };

  if (href) {
    return (
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="inline-block"
      >
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          onClick={onClick}
          style={innerStyle}
          className={`inline-flex items-center justify-center whitespace-nowrap shrink-0 ${className}`}
        >
          {children}
        </a>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      <button
        type={type}
        disabled={disabled}
        aria-label={ariaLabel}
        onClick={onClick}
        style={innerStyle}
        className={`inline-flex items-center justify-center whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      >
        {children}
      </button>
    </div>
  );
}

interface EditorialImageProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  priority?: boolean;
}

/**
 * Resilient editorial image frame with guaranteed styled fallback so a broken
 * image frame can never appear.
 */
export function EditorialImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
  imgClassName = '',
  aspectClassName = 'aspect-[4/3]',
  priority = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(!src);

  return (
    <div className={`relative overflow-hidden bg-[#101A38] ${aspectClassName} ${className}`}>
      {!failed && src ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#101A38] via-[#17264D] to-[#080D25] text-[#F7F4ED]">
          <span className="font-editorial text-2xl italic tracking-tight">{fallbackTitle}</span>
          {fallbackSubtitle && (
            <span className="mt-2 text-xs text-[#DCEBFA]/75">{fallbackSubtitle}</span>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Subtle editorial pointer follower visible on fine-pointer desktops only.
 */
export function SubtleCursorGlow() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) setVisible(true);
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${currentX - 18}px, ${currentY - 18}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [visible]);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-50 h-9 w-9 rounded-full border border-[#DCEBFA]/35 mix-blend-difference transition-opacity duration-300 hidden lg:block ${
        visible ? 'opacity-70' : 'opacity-0'
      }`}
    />
  );
}

/**
 * Brief, refined curtain intro that sweeps upward smoothly without blocking
 * critical DOM availability.
 */
export function EditorialCurtain() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDone(true);
      return;
    }
    const timer = window.setTimeout(() => setDone(true), 680);
    return () => window.clearTimeout(timer);
  }, []);

  if (done) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ y: 0, opacity: 1 }}
      animate={{ y: '-100%', opacity: 0.98 }}
      transition={{ duration: 0.65, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
      className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center bg-[#080D25]"
    >
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="font-editorial text-3xl sm:text-4xl tracking-[0.16em] text-[#F7F4ED]">
          SHALINI H.
        </span>
        <span className="h-[1px] w-16 bg-[#315DAD]" />
      </div>
    </motion.div>
  );
}

/**
 * Smooth editorial marquee ribbon separating contrasting chapters.
 */
export function EditorialMarquee({
  items,
  theme = 'dark',
}: {
  items: string[];
  theme?: 'dark' | 'light';
}) {
  const isDark = theme === 'dark';
  const track = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden py-4 border-y ${
        isDark
          ? 'bg-[#080D25] border-[#DCEBFA]/12 text-[#DCEBFA]/70'
          : 'bg-[#F1EBDD] border-[#17213B]/10 text-[#17213B]/65'
      }`}
    >
      <div className="flex w-max animate-marquee">
        {track.map((text, idx) => (
          <span
            key={`${text}-${idx}`}
            className="mx-6 text-xs sm:text-sm tracking-[0.18em] uppercase font-medium whitespace-nowrap flex items-center gap-6"
          >
            <span>{text}</span>
            <span className="font-editorial italic text-base opacity-60">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
