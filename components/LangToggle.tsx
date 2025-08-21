'use client';

import { Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/lib/i18n';

export function LangToggle() {
  const { currentLang, changeLanguage, isMounted } = useLanguage();

  const toggleLanguage = () => {
    const newLang = currentLang === 'ar' ? 'en' : 'ar';
    changeLanguage(newLang);
  };

  // Don't render until mounted to prevent hydration mismatch
  if (!isMounted) {
    return (
      <Button
        variant="ghost"
        size="sm"
        className="flex items-center gap-2 text-gray-600 hover:text-primary focus-ring"
        aria-label="Loading language toggle"
      >
        <Globe className="w-4 h-4" />
        <span className="text-sm font-medium">...</span>
      </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="flex items-center gap-2 text-gray-600 hover:text-primary focus-ring"
      aria-label={currentLang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
    >
      <Globe className="w-4 h-4" />
      <span className="text-sm font-medium">
        {currentLang === 'ar' ? 'EN' : 'عربي'}
      </span>
    </Button>
  );
}