'use client';

import Link from 'next/link';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin 
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { useTranslation, useLanguage } from '@/lib/i18n';

export function Footer() {
  const { currentLang, isMounted } = useLanguage();
  const { t } = useTranslation(currentLang);

  const quickLinks = [
    { name: t('nav.advisings'), href: '/advisings' },
    { name: t('nav.workshops'), href: '/workshops' },
    { name: t('nav.achievements'), href: '/achievements' },
    { name: t('nav.about'), href: '/about' },
    { name: t('nav.news'), href: '/news' },
    { name: t('nav.contact'), href: '/contact' },
  ];

  const socialLinks = [
    { name: 'Facebook', href: '#', icon: Facebook },
    { name: 'Twitter', href: '#', icon: Twitter },
    { name: 'Instagram', href: '#', icon: Instagram },
    { name: 'LinkedIn', href: '#', icon: Linkedin },
  ];

  // Don't render language-dependent content until mounted
  if (!isMounted) {
    return (
      <footer className="bg-dark text-white">
        <Container>
          <div className="py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Logo and Description */}
              <div className="lg:col-span-2">
                <Link href="/" className="flex items-center space-x-2 mb-4">
                  <div className="bg-gradient-primary text-white px-3 py-2 rounded-xl font-bold text-xl">
                    LOBK
                  </div>
                </Link>
                <div className="h-16 bg-gray-700 rounded animate-pulse mb-6 max-w-md"></div>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <div
                      key={social.name}
                      className="w-8 h-8 bg-gray-700 rounded animate-pulse"
                    />
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <div className="h-6 bg-gray-700 rounded animate-pulse mb-4"></div>
                <ul className="space-y-3">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <li key={index}>
                      <div className="h-4 bg-gray-700 rounded animate-pulse w-24"></div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <div className="h-6 bg-gray-700 rounded animate-pulse mb-4"></div>
                <ul className="space-y-3">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-gray-700 rounded animate-pulse flex-shrink-0"></div>
                      <div className="h-4 bg-gray-700 rounded animate-pulse w-32"></div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
              <div className="h-4 bg-gray-700 rounded animate-pulse w-48"></div>
              <div className="h-3 bg-gray-700 rounded animate-pulse w-32 mt-2 md:mt-0"></div>
            </div>
          </div>
        </Container>
      </footer>
    );
  }

  return (
    <footer className="bg-dark text-white">
      <Container>
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Logo and Description */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="bg-gradient-primary text-white px-3 py-2 rounded-xl font-bold text-xl">
                  LOBK
                </div>
              </Link>
              <p className="text-gray-300 text-sm leading-relaxed mb-6 max-w-md">
                {t('footer.description')}
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="text-gray-400 hover:text-white transition-colors focus-ring rounded-lg p-1"
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">{t('footer.quickLinks')}</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors text-sm focus-ring rounded"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4">{t('footer.contact')}</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3 text-gray-300 text-sm">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span>info@lobk.org</span>
                </li>
                <li className="flex items-center space-x-3 text-gray-300 text-sm">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span>+966 11 123 4567</span>
                </li>
                <li className="flex items-start space-x-3 text-gray-300 text-sm">
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>
                    {currentLang === 'ar' 
                      ? 'الرياض، المملكة العربية السعودية'
                      : 'Riyadh, Saudi Arabia'
                    }
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 {t('footer.allRightsReserved')} - منظمة لوبك
            </p>
            <p className="text-gray-500 text-xs mt-2 md:mt-0">
              {currentLang === 'ar' ? 'تصميم وتطوير فريق لوبك' : 'Designed & Developed by Lobk Team'}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}