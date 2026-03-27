// src/components/layout/Navbar.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, AppWindow } from 'lucide-react';
import { cn } from '@/lib/utils';
import GlowButton from '../ui/GlowButton';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Devices', href: '#devices' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Pricing', href: '#pricing' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('');
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Intersection Observer logic for active section
      const sections = NAV_LINKS.map(link => 
        document.querySelector(link.href)
      ).filter(Boolean);

      let currentActive = '';
      sections.forEach(section => {
        const rect = (section as HTMLElement).getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
          currentActive = `#${(section as HTMLElement).id}`;
        }
      });
      setActiveHash(currentActive);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname !== '/') {
      setIsMobileMenuOpen(false);
      return; // Let Next.js standard navigation handle it routing to /#hash
    }

    if (href === '/' || href === '#hero') {
      setIsMobileMenuOpen(false);
      if (document.documentElement.scrollTop > 0) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    const hash = href.startsWith('/#') ? href.substring(1) : href;
    const element = document.querySelector(hash);
    if (element) {
      window.scrollTo({
        top: (element as HTMLElement).offsetTop - 80,
        behavior: 'smooth',
      });
      window.history.pushState(null, '', hash);
    }
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 border-b border-transparent',
        isScrolled 
          ? 'bg-bg-base/80 backdrop-blur-md border-white/5 py-3' 
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link 
          href="/" 
          className="flex items-center gap-2.5"
          onClick={(e) => handleLinkClick(e, '/')}
        >
          <Image
            src="/android-chrome-192x192.png"
            alt="AirSense AI Logo"
            width={36}
            height={36}
            className="rounded-xl"
            priority
          />
          <span className="text-white font-bold text-lg tracking-tight">
            AirSense <span className="text-[#00D4FF]">AI</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const targetHref = pathname === '/' ? link.href : `/${link.href}`;
            return (
              <Link
                key={link.label}
                href={targetHref}
                onClick={(e) => handleLinkClick(e, targetHref)}
                className={cn(
                  'relative text-sm font-medium transition-colors duration-300',
                  activeHash === link.href ? 'text-brand-primary' : 'text-white/60 hover:text-white'
                )}
              >
                {link.label}
                {activeHash === link.href && (
                  <motion.div
                    layoutId="activeUnderline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand-primary rounded-full shadow-glow-teal"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <GlowButton className="group flex items-center gap-2">
            <AppWindow className="w-4 h-4 group-hover:translate-y-[-1px] transition-transform" />
            Download App
          </GlowButton>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-white/60 hover:text-white transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden absolute top-full left-0 right-0 bg-bg-base/95 backdrop-blur-xl border-b border-white/5 overflow-hidden"
          >
            <div className="flex flex-col gap-4 p-8">
              {NAV_LINKS.map((link) => {
                const targetHref = pathname === '/' ? link.href : `/${link.href}`;
                return (
                  <Link
                    key={link.label}
                    href={targetHref}
                    onClick={(e) => handleLinkClick(e, targetHref)}
                    className={cn(
                      'text-lg font-medium transition-colors duration-300',
                      activeHash === link.href ? 'text-brand-primary' : 'text-white/60 hover:text-white'
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-4 border-t border-white/5">
                <GlowButton className="w-full flex items-center justify-center gap-2">
                  <AppWindow className="w-5 h-5" />
                  Download App
                </GlowButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
