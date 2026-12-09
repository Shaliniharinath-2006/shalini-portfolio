import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NAV_ITEMS, PROFILE_CONFIG } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#080D25]/92 border-b border-[#DCEBFA]/12 py-3.5 shadow-[0_12px_32px_rgba(4,8,24,0.35)]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-8 px-6 lg:px-10">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="font-editorial text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#F7F4ED] whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
          >
            {PROFILE_CONFIG.brand}
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative py-1 text-[13px] font-medium tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#F7F4ED]'
                      : 'text-[#DCEBFA]/72 hover:text-[#F7F4ED]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#DCEBFA]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action & Mobile Drawer Trigger */}
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="hidden sm:inline-flex items-center justify-center rounded-full border border-[#DCEBFA]/30 bg-[#101A38] px-5 py-2 text-xs font-medium tracking-[0.04em] text-[#F7F4ED] whitespace-nowrap shrink-0 transition-colors hover:border-[#DCEBFA] hover:bg-[#315DAD]"
            >
              Open for Work
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DCEBFA]/25 text-[#F7F4ED] transition-colors hover:bg-[#101A38] lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#080D25] px-6 py-6 flex flex-col justify-between lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-editorial text-2xl font-semibold tracking-[0.14em] text-[#F7F4ED]">
                {PROFILE_CONFIG.brand}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DCEBFA]/25 text-[#F7F4ED] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="my-auto flex flex-col gap-3">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`group flex items-baseline gap-4 py-2 text-left transition-colors cursor-pointer ${
                      isActive ? 'text-[#DCEBFA]' : 'text-[#F7F4ED]/80 hover:text-[#F7F4ED]'
                    }`}
                  >
                    <span className="font-mono text-xs text-[#315DAD] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="font-editorial text-4xl font-medium tracking-tight">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="border-t border-[#DCEBFA]/15 pt-5 text-xs text-[#DCEBFA]/70">
              <p>{PROFILE_CONFIG.availabilityText}</p>
              <a
                href={`mailto:${PROFILE_CONFIG.social.email}`}
                className="mt-1 inline-block text-[#F7F4ED] underline underline-offset-4"
              >
                {PROFILE_CONFIG.social.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
