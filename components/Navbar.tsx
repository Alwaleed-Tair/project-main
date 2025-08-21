'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/Container';
import { LangToggle } from '@/components/LangToggle';
import { useTranslation, useLanguage } from '@/lib/i18n';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { currentLang, isMounted } = useLanguage();
  const { t } = useTranslation(currentLang);

  const navigation = [
    { name: t('nav.advisings'), href: '/advisings' },
    { name: t('nav.achievements'), href: '/achievements' },
    { name: t('nav.workshops'), href: '/workshops' },
    { name: t('nav.about'), href: '/about' },
    { name: t('nav.news'), href: '/news' },
    { name: t('nav.contact'), href: '/contact' },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-40">
      <Container>
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center space-x-2 focus-ring rounded-lg">
              <Image
                src="/lobk.png"
                alt="LOBK Logo"
                width={80}
                height={40}
                className="h-auto w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {isMounted ? (
                navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-gray-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors focus-ring"
                  >
                    {item.name}
                  </Link>
                ))
              ) : (
                // Show skeleton navigation items during SSR to prevent hydration mismatch
                Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="w-16 h-6 bg-gray-200 rounded animate-pulse"
                  />
                ))
              )}
            </div>
          </div>

          {/* Language Toggle */}
          <div className="hidden md:block">
            <LangToggle />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <LangToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-gray-50 rounded-lg mt-2">
              {isMounted ? (
                navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-gray-700 hover:text-primary block px-3 py-2 rounded-md text-base font-medium transition-colors focus-ring"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))
              ) : (
                // Show skeleton navigation items during SSR
                Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="w-full h-10 bg-gray-200 rounded animate-pulse"
                  />
                ))
              )}
            </div>
          </div>
        )}
      </Container>
    </nav>
  );
}