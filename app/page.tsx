"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Users,
  BookOpen,
  Award,
  Globe,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/Card";
import { Tag } from "@/components/ui/Tag";
import { StatCounter } from "@/components/StatCounter";
import { useTranslation, useLanguage } from "@/lib/i18n";

import advisingsData from "@/data/ar/advisings.json";
import workshopsData from "@/data/ar/workshops.json";
import partnersData from "@/data/ar/partners.json";
import statsData from "@/data/ar/stats.json";
import advisingsDataEn from "@/data/en/advisings.json";
import workshopsDataEn from "@/data/en/workshops.json";
import partnersDataEn from "@/data/en/partners.json";
import statsDataEn from "@/data/en/stats.json";

export default function Home() {
  const { currentLang, isMounted } = useLanguage();
  const { t, dir } = useTranslation(currentLang);

  // Data selection based on language
  const advisings = currentLang === "ar" ? advisingsData : advisingsDataEn;
  const workshops = currentLang === "ar" ? workshopsData : workshopsDataEn;
  const partners = currentLang === "ar" ? partnersData : partnersDataEn;
  const stats = currentLang === "ar" ? statsData : statsDataEn;

  const highlights = [
    {
      icon: Users,
      title: t("highlights.mentoring.title"),
      description: t("highlights.mentoring.description"),
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      icon: BookOpen,
      title: t("highlights.workshops.title"),
      description: t("highlights.workshops.description"),
      color: "text-secondary",
      bg: "bg-secondary/10",
    },
    {
      icon: Award,
      title: t("highlights.leadership.title"),
      description: t("highlights.leadership.description"),
      color: "text-yellow-600",
      bg: "bg-yellow-100",
    },
    {
      icon: Globe,
      title: t("highlights.community.title"),
      description: t("highlights.community.description"),
      color: "text-purple-600",
      bg: "bg-purple-100",
    },
  ];

  // Combined programs for homepage preview
  const programs = [
    ...advisings.slice(0, 3).map((item) => ({ ...item, type: "advising" })),
    ...workshops.slice(0, 3).map((item) => ({ ...item, type: "workshop" })),
  ]
    .sort(() => Math.random() - 0.5)
    .slice(0, 6);

  // Don't render language-dependent content until mounted
  if (!isMounted) {
    return (
      <div className="min-h-screen bg-light" dir="rtl">
        <Navbar />
        <main id="main-content">
          <Section className="bg-gradient-to-br from-blue-50 via-white to-green-50 pt-20 pb-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="h-12 bg-gray-200 rounded animate-pulse"></div>
                <div className="h-6 bg-gray-200 rounded animate-pulse w-3/4"></div>
                <div className="flex gap-4">
                  <div className="h-12 w-32 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-12 w-32 bg-gray-200 rounded animate-pulse"></div>
                </div>
              </div>
              <div className="bg-gray-200 rounded-3xl p-8 h-48 animate-pulse"></div>
            </div>
          </Section>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light" dir={dir}>
      <Navbar />

      <main id="main-content">
        {/* Hero Section */}
        <Section className="relative overflow-hidden pt-20 pb-16">
          {/* Background Image */}
          <div className="absolute inset-0 -z-10">
            <Image
              src="/lobk4.png"
              alt="Lobk desert background"
              fill
              priority
              className="object-cover"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-6 drop-shadow-lg">
                {t("hero.title")}
              </h1>
              <p className="text-lg text-white leading-relaxed mb-8 max-w-lg drop-shadow-md">
                {t("hero.subtitle")}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-[#29B554] hover:bg-[#239a49] text-white px-8 py-4"
                >
                  <Link href="/advisings" className="flex items-center gap-2">
                    {t("hero.explorePrograms")}
                    {dir === "rtl" ? (
                      <ArrowLeft className="w-5 h-5" />
                    ) : (
                      <ArrowRight className="w-5 h-5" />
                    )}
                  </Link>
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="px-8 py-4 border-[#29B554] text-[#29B554] hover:bg-[#29B554] hover:text-white"
                >
                  <Link href="/contact">{t("hero.joinPartner")}</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* Stats box (now green) */}
              <div className="rounded-2xl p-3 md:p-4 text-white shadow-xl bg-[#29B554] max-w-md w-full mx-auto md:ml-auto">
                <div className="grid grid-cols-2 gap-3">
                  {stats.map((stat) => (
                    <div key={stat.key} className="text-center">
                      <div className="text-lg lg:text-xl font-bold mb-0.5">
                        {stat.value}
                        {stat.suffix}
                      </div>
                      <div className="text-xs opacity-90">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Decorative bubbles (subtle green tints) */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-[#29B554]/15 rounded-full"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#29B554]/10 rounded-full"></div>
            </motion.div>
          </div>
        </Section>

        {/* Highlights Section */}
        <Section>
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-dark mb-4">
              {currentLang === "ar" ? "ما نقدمه" : "What We Offer"}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {currentLang === "ar"
                ? "نوفر مجموعة شاملة من البرامج والخدمات لتمكين الشباب وتطوير قدراتهم"
                : "We provide a comprehensive range of programs and services to empower youth and develop their capabilities"}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card hover className="text-center h-full">
                  <div
                    className={`w-16 h-16 ${item.bg} rounded-2xl flex items-center justify-center mx-auto mb-4`}
                  >
                    <item.icon className={`w-8 h-8 ${item.color}`} />
                  </div>
                  <h3 className="font-semibold text-lg text-dark mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Programs Preview */}
        <Section background="light">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-dark mb-4">
              {currentLang === "ar" ? "برامجنا المميزة" : "Featured Programs"}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {currentLang === "ar"
                ? "اكتشف مجموعة متنوعة من برامج الإرشاد وورش العمل المصممة لتطوير مهاراتك"
                : "Discover a variety of mentoring programs and workshops designed to develop your skills"}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {programs.map((program, index) => (
              <motion.div
                key={`${program.type}-${program.slug}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card hover>
                  <div className="relative h-48 mb-4 overflow-hidden rounded-xl">
                    <Image
                      src={
                        program.type === "advising"
                          ? (program as any).hero || "/placeholders/image1.jpg"
                          : "/placeholders/image1.jpg"
                      }
                      alt={program.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <Tag
                        variant={
                          program.type === "advising" ? "default" : "secondary"
                        }
                      >
                        {program.type === "advising" ? "إرشاد" : "ورشة"}
                      </Tag>
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg text-dark mb-2 line-clamp-1">
                    {program.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {program.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {program.tags?.slice(0, 2).map((tag: string) => (
                      <Tag key={tag} size="sm" variant="outline">
                        {tag}
                      </Tag>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <Link
                      href={`/${
                        program.type === "advising" ? "advisings" : "workshops"
                      }/${program.slug}`}
                    >
                      {t("common.readMore")}
                    </Link>
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" className="bg-[#29B554] text-white">
              <Link href="/advisings" className="flex items-center gap-2">
                {currentLang === "ar"
                  ? "عرض جميع البرامج"
                  : "View All Programs"}
                {dir === "rtl" ? (
                  <ArrowLeft className="w-5 h-5" />
                ) : (
                  <ArrowRight className="w-5 h-5" />
                )}
              </Link>
            </Button>
          </div>
        </Section>

        {/* Impact Stats */}
        <Section className="bg-[#29B554] text-white h-auto w-auto py-5">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-4xl font-bold mb-10">
              {currentLang === "ar"
                ? "أثرنا في أرقام"
                : "Our Impact in Numbers"}
            </h2>
            <p className="text-blue-100 max-w-2xl mx-auto font-bold">
              {currentLang === "ar"
                ? "نفخر بما حققناه من إنجازات في رحلة تمكين الشباب"
                : "We are proud of our achievements in empowering youth"}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <StatCounter
                key={stat.key}
                end={stat.value}
                label={stat.label}
                suffix={stat.suffix}
                className="text-white"
              />
            ))}
          </div>
        </Section>

        {/* Partners Section */}
        <Section>
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-dark mb-4">
              {currentLang === "ar" ? "شركاؤنا" : "Our Partners"}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {currentLang === "ar"
                ? "نعمل مع طلاب من جامعات في أنحاء المملكة العربية السعودية"
                : "We work with leading institutions and companies to achieve our goals"}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 group"
              >
                <div className="h-16 flex items-center justify-center">
                  <div className="text-gray-400 group-hover:text-primary transition-colors duration-300 font-bold text-lg">
                    {partner.name}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Newsletter Section */}
        <Section background="gradient" className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-dark mb-4">
              {currentLang === "ar" ? "ابقَ على اطلاع" : "Stay Updated"}
            </h2>
            <p className="text-gray-600 mb-8">
              {currentLang === "ar"
                ? "اشترك في نشرتنا الإخبارية للحصول على آخر الأخبار والفرص"
                : "Subscribe to our newsletter for latest news and opportunities"}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder={
                  currentLang === "ar"
                    ? "أدخل بريدك الإلكتروني"
                    : "Enter your email"
                }
                className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <Button className="bg-[#29B554] text-white px-6 py-3">
                {currentLang === "ar" ? "اشتراك" : "Subscribe"}
              </Button>
            </div>
          </motion.div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
