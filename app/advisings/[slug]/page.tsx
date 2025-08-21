'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Users,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/Card';
import { Tag } from '@/components/ui/Tag';
import { Badge } from '@/components/ui/Badge';
import { Tabs } from '@/components/ui/tabs';
import { ApplyModal } from '@/components/ApplyModal';
import { useTranslation } from '@/lib/i18n';

import advisingsData from '@/data/ar/advisings.json';
import advisingsDataEn from '@/data/en/advisings.json';

interface TimelineItem {
  week: number;
  topic: string;
}

interface Advising {
  slug: string;
  title: string;
  tags: string[];
  status: string;
  city: string;
  duration: string;
  deadline: string;
  summary: string;
  hero: string;
  description: string;
  requirements: string[];
  timeline: TimelineItem[];
}

export default function AdvisingDetailPage() {
  const params = useParams();
  const [currentLang, setCurrentLang] = useState<'ar' | 'en'>('ar');
  const [activeTab, setActiveTab] = useState('overview');
  const [showApplyModal, setShowApplyModal] = useState(false);
  
  const { t, dir } = useTranslation(currentLang);
  const advisings = currentLang === 'ar' ? advisingsData : advisingsDataEn;
  
  const advising = advisings.find((item: Advising) => item.slug === params.slug);

  useEffect(() => {
    const savedLang = localStorage.getItem('lang') as 'ar' | 'en' || 'ar';
    setCurrentLang(savedLang);

    const handleLangChange = (event: CustomEvent) => {
      setCurrentLang(event.detail.lang);
    };

    window.addEventListener('langChange', handleLangChange as EventListener);
    return () => window.removeEventListener('langChange', handleLangChange as EventListener);
  }, []);

  if (!advising) {
    return (
      <div className="min-h-screen bg-light flex items-center justify-center" dir={dir}>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-600 mb-4">
            {currentLang === 'ar' ? 'البرنامج غير موجود' : 'Program not found'}
          </h1>
          <Link href="/advisings">
            <Button variant="outline">
              {currentLang === 'ar' ? 'العودة للبرامج' : 'Back to Programs'}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const tabs = [
    { 
      id: 'overview', 
      label: currentLang === 'ar' ? 'نظرة عامة' : 'Overview',
      content: (
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 leading-relaxed">
            {advising.description}
          </p>
        </div>
      )
    },
    { 
      id: 'requirements', 
      label: currentLang === 'ar' ? 'المتطلبات' : 'Requirements',
      content: (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-dark mb-4">
            {currentLang === 'ar' ? 'متطلبات التقديم' : 'Application Requirements'}
          </h3>
          <ul className="space-y-3">
            {advising.requirements.map((req, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">{req}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    },
    { 
      id: 'timeline', 
      label: currentLang === 'ar' ? 'الجدول الزمني' : 'Timeline',
      content: (
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-dark mb-4">
            {currentLang === 'ar' ? 'خطة البرنامج' : 'Program Schedule'}
          </h3>
          <div className="space-y-4">
            {advising.timeline.map((item, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-semibold">{item.week}</span>
                </div>
                <div className="pt-2">
                  <h4 className="font-medium text-dark">
                    {currentLang === 'ar' ? `الأسبوع ${item.week}` : `Week ${item.week}`}
                  </h4>
                  <p className="text-gray-600 mt-1">{item.topic}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    },
    { 
      id: 'faq', 
      label: currentLang === 'ar' ? 'الأسئلة الشائعة' : 'FAQ',
      content: (
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-dark mb-4">
            {currentLang === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
          </h3>
          <div className="space-y-4">
            {[
              {
                q: currentLang === 'ar' ? 'كيف يمكنني التقديم على البرنامج؟' : 'How can I apply for the program?',
                a: currentLang === 'ar' 
                  ? 'يمكنك التقديم من خلال النقر على زر "التقديم" وملء النموذج المطلوب.'
                  : 'You can apply by clicking the "Apply" button and filling out the required form.'
              },
              {
                q: currentLang === 'ar' ? 'ما هي مدة البرنامج؟' : 'What is the program duration?',
                a: `${advising.duration}`
              },
              {
                q: currentLang === 'ar' ? 'هل البرنامج مجاني؟' : 'Is the program free?',
                a: currentLang === 'ar'
                  ? 'نعم، جميع برامج الإرشاد مجانية تماماً.'
                  : 'Yes, all mentoring programs are completely free.'
              }
            ].map((faq, index) => (
              <Card key={index} className="p-4">
                <h4 className="font-semibold text-dark mb-2">{faq.q}</h4>
                <p className="text-gray-600">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-light" dir={dir}>
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <Section className="bg-gradient-to-br from-blue-50 to-white">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {/* Breadcrumb */}
              <nav className="mb-6">
                <Link 
                  href="/advisings" 
                  className="text-primary hover:text-primary/80 text-sm flex items-center gap-2 focus-ring rounded"
                >
                  {dir === 'rtl' ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                  {t('nav.advisings')}
                </Link>
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex flex-wrap gap-3 mb-4">
                  {advising.tags.map((tag) => (
                    <Tag key={tag} variant="outline">
                      {tag}
                    </Tag>
                  ))}
                  <Badge 
                    variant={advising.status === 'مفتوح' || advising.status === 'open' ? 'success' : 'destructive'}
                  >
                    {currentLang === 'ar' ? advising.status : t(`status.${advising.status === 'مفتوح' ? 'open' : 'closed'}`)}
                  </Badge>
                </div>

                <h1 className="text-3xl lg:text-4xl font-bold text-dark mb-4">
                  {advising.title}
                </h1>

                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  {advising.summary}
                </p>

                <Button 
                  size="lg" 
                  className="bg-gradient-primary"
                  disabled={advising.status === 'مغلق' || advising.status === 'closed'}
                  onClick={() => setShowApplyModal(true)}
                >
                  {advising.status === 'مفتوح' || advising.status === 'open' 
                    ? t('common.apply')
                    : (currentLang === 'ar' ? 'مغلق' : 'Closed')
                  }
                </Button>
              </motion.div>
            </div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative h-64 lg:h-80 rounded-2xl overflow-hidden">
                <Image
                  src={advising.hero}
                  alt={advising.title}
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </Section>

        <Section>
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Content */}
            <div className="lg:col-span-3">
              <Tabs
                tabs={tabs}
                activeTab={activeTab}
                onTabChange={setActiveTab}
              />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <h3 className="font-semibold text-lg text-dark mb-4">
                  {currentLang === 'ar' ? 'تفاصيل البرنامج' : 'Program Details'}
                </h3>
                
                <div className="space-y-4 text-sm">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-primary" />
                    <div>
                      <div className="font-medium text-dark">
                        {currentLang === 'ar' ? 'المدة' : 'Duration'}
                      </div>
                      <div className="text-gray-600">{advising.duration}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <div>
                      <div className="font-medium text-dark">
                        {currentLang === 'ar' ? 'المكان' : 'Location'}
                      </div>
                      <div className="text-gray-600">{advising.city}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-primary" />
                    <div>
                      <div className="font-medium text-dark">
                        {currentLang === 'ar' ? 'آخر موعد' : 'Deadline'}
                      </div>
                      <div className="text-gray-600">
                        {new Date(advising.deadline).toLocaleDateString(currentLang === 'ar' ? 'ar-SA' : 'en-US')}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100 mt-6">
                  <Button 
                    className="w-full bg-gradient-primary"
                    disabled={advising.status === 'مغلق' || advising.status === 'closed'}
                    onClick={() => setShowApplyModal(true)}
                  >
                    {advising.status === 'مفتوح' || advising.status === 'open' 
                      ? t('common.apply')
                      : (currentLang === 'ar' ? 'مغلق' : 'Closed')
                    }
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </Section>
      </main>

      <Footer />

      {/* Apply Modal */}
      <ApplyModal
        isOpen={showApplyModal}
        onClose={() => setShowApplyModal(false)}
        programTitle={advising.title}
        onSubmit={(data) => {
          console.log('Application submitted:', data);
        }}
      />
    </div>
  );
}