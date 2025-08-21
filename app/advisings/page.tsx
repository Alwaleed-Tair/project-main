'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, MapPin, Clock, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/Card';
import { Tag } from '@/components/ui/Tag';
import { Badge } from '@/components/ui/Badge';
import { SearchFilter } from '@/components/SearchFilter';
import { useTranslation } from '@/lib/i18n';

import advisingsData from '@/data/ar/advisings.json';
import advisingsDataEn from '@/data/en/advisings.json';

export default function AdvisingsPage() {
  const [currentLang, setCurrentLang] = useState<'ar' | 'en'>('ar');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [displayCount, setDisplayCount] = useState(6);

  const { t, dir } = useTranslation(currentLang);
  const advisings = currentLang === 'ar' ? advisingsData : advisingsDataEn;

  useEffect(() => {
    const savedLang = localStorage.getItem('lang') as 'ar' | 'en' || 'ar';
    setCurrentLang(savedLang);

    const handleLangChange = (event: CustomEvent) => {
      setCurrentLang(event.detail.lang);
    };

    window.addEventListener('langChange', handleLangChange as EventListener);
    return () => window.removeEventListener('langChange', handleLangChange as EventListener);
  }, []);

  // Filter options
  const filterOptions = [
    { key: 'مهني', label: t('tags.professional') },
    { key: 'أكاديمي', label: t('tags.academic') },
    { key: 'تقني', label: t('tags.technical') },
    { key: 'قيادة', label: t('tags.leadership') },
    { key: 'مفتوح', label: t('status.open') },
    { key: 'مغلق', label: t('status.closed') },
  ];

  // Filter advisings based on search and filters
  const filteredAdvisings = advisings.filter((advising) => {
    const matchesSearch = advising.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         advising.summary.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilters = activeFilters.length === 0 || 
                          activeFilters.some(filter => 
                            advising.tags.includes(filter) || 
                            advising.status === filter
                          );

    return matchesSearch && matchesFilters;
  });

  const displayedAdvisings = filteredAdvisings.slice(0, displayCount);
  const hasMore = displayCount < filteredAdvisings.length;

  return (
    <div className="min-h-screen bg-light" dir={dir}>
      <Navbar />
      
      <main>
        {/* Header */}
        <Section className="bg-gradient-to-br from-blue-50 to-white pt-12">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl lg:text-5xl font-bold text-dark mb-6">
                {t('nav.advisings')}
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                {currentLang === 'ar'
                  ? 'برامج إرشاد متخصصة مع خبراء في مختلف المجالات لدعم مسيرتك المهنية والأكاديمية'
                  : 'Specialized mentoring programs with experts in various fields to support your career and academic journey'
                }
              </p>
            </motion.div>
          </div>
        </Section>

        {/* Search and Filters */}
        <Section padding="md">
          <SearchFilter
            searchValue={searchQuery}
            onSearchChange={setSearchQuery}
            filters={filterOptions}
            activeFilters={activeFilters}
            onFilterChange={setActiveFilters}
            searchPlaceholder={t('common.search')}
            className="max-w-3xl mx-auto"
          />
        </Section>

        {/* Advisings Grid */}
        <Section>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedAdvisings.map((advising, index) => (
              <motion.div
                key={advising.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card hover className="h-full flex flex-col">
                  <div className="relative h-48 mb-4 overflow-hidden rounded-xl">
                    <Image
                      src={advising.hero}
                      alt={advising.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge variant={advising.status === 'مفتوح' || advising.status === 'open' ? 'success' : 'destructive'}>
                        {currentLang === 'ar' ? advising.status : t(`status.${advising.status === 'مفتوح' ? 'open' : 'closed'}`)}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col">
                    <h3 className="font-bold text-xl text-dark mb-3 line-clamp-2">
                      {advising.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">
                      {advising.summary}
                    </p>

                    {/* Program Details */}
                    <div className="space-y-2 mb-4 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>{advising.city}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary" />
                        <span>{advising.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span>
                          {currentLang === 'ar' ? 'آخر موعد: ' : 'Deadline: '}
                          {new Date(advising.deadline).toLocaleDateString(currentLang === 'ar' ? 'ar-SA' : 'en-US')}
                        </span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {advising.tags.map((tag) => (
                        <Tag key={tag} size="sm" variant="outline">
                          {tag}
                        </Tag>
                      ))}
                    </div>

                    <Button 
                      className="w-full bg-gradient-primary" 
                      disabled={advising.status === 'مغلق' || advising.status === 'closed'}
                    >
                      <Link href={`/advisings/${advising.slug}`}>
                        {advising.status === 'مفتوح' || advising.status === 'open' 
                          ? t('common.apply')
                          : (currentLang === 'ar' ? 'مغلق' : 'Closed')
                        }
                      </Link>
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Load More */}
          {hasMore && (
            <div className="text-center mt-12">
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => setDisplayCount(prev => prev + 6)}
                className="px-8"
              >
                {t('common.loadMore')}
              </Button>
            </div>
          )}

          {/* No Results */}
          {filteredAdvisings.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Users className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                {currentLang === 'ar' ? 'لا توجد برامج إرشاد' : 'No mentoring programs found'}
              </h3>
              <p className="text-gray-500">
                {currentLang === 'ar' 
                  ? 'جرب تغيير معايير البحث أو الفلترة'
                  : 'Try changing your search or filter criteria'
                }
              </p>
            </div>
          )}
        </Section>
      </main>

      <Footer />
    </div>
  );
}