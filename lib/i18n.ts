import { useState, useEffect } from "react";

export type Language = "ar" | "en";

export interface I18nData {
  [key: string]: any;
}

const translations: Record<Language, I18nData> = {
  ar: {
    nav: {
      advisings: "الإرشاد",
      achievements: "الإنجازات",
      workshops: "ورش العمل",
      about: "من نحن",
      news: "الأخبار",
      contact: "تواصل معنا",
    },
    hero: {
      title: "نمكن الطلاب لبناء مستقبل أفضل",
      subtitle:
        "منظمة لوبك تقدم برامج إرشاد وورش عمل متخصصة لتطوير مهارات الطالب وتمكينهم من تحقيق أهدافهم",
      explorePrograms: "استكشف البرامج",
      joinPartner: "انضم معنا",
    },
    highlights: {
      mentoring: {
        title: "التوجيه",
        description: "برامج إرشاد فردية مع خبراء متخصصين",
      },
      workshops: {
        title: "ورش العمل",
        description: "ورش تفاعلية لتطوير المهارات العملية",
      },
      leadership: {
        title: "القيادة",
        description: "برامج تنمية المهارات القيادية والإدارية",
      },
      community: {
        title: "المجتمع",
        description: "شبكة من المتدربين والخبراء والشركاء",
      },
    },
    common: {
      readMore: "اقرأ المزيد",
      apply: "التقديم",
      register: "التسجيل",
      search: "البحث...",
      filter: "تصفية",
      loadMore: "تحميل المزيد",
      submit: "إرسال",
      name: "الاسم",
      email: "البريد الإلكتروني",
      phone: "رقم الهاتف",
      city: "المدينة",
      message: "الرسالة",
      success: "تم الإرسال بنجاح!",
    },
    status: {
      open: "مفتوح",
      closed: "مغلق",
      online: "عن بُعد",
      offline: "حضوري",
    },
    tags: {
      professional: "مهني",
      academic: "أكاديمي",
      technical: "تقني",
      soft_skills: " مهارات الاجتماعية ",
      leadership: "قيادة",
    },
    footer: {
      description:
        "منظمة لوبك تعمل على تمكين الشباب من خلال برامج التوجيه والتدريب المتخصصة.",
      quickLinks: "روابط سريعة",
      contact: "معلومات التواصل",
      followUs: "تابعنا",
      allRightsReserved: "جميع الحقوق محفوظة",
    },
  },
  en: {
    nav: {
      advisings: "Advisings",
      achievements: "Achievements",
      workshops: "Workshops",
      about: "About",
      news: "News",
      contact: "Contact",
    },
    hero: {
      title: "Empowering the students for a Better Future",
      subtitle:
        "Lobk Organization provides specialized mentoring programs and workshops to develop students skills and empower them to achieve their goals",
      explorePrograms: "Explore Programs",
      joinPartner: "Become a Partner",
    },
    highlights: {
      mentoring: {
        title: "Mentoring",
        description: "Individual mentoring programs with specialized experts",
      },
      workshops: {
        title: "Workshops",
        description: "Interactive workshops to develop practical skills",
      },
      leadership: {
        title: "Leadership",
        description: "Leadership and management skills development programs",
      },
      community: {
        title: "Community",
        description: "Network of trainees, experts, and partners",
      },
    },
    common: {
      readMore: "Read More",
      apply: "Apply",
      register: "Register",
      search: "Search...",
      filter: "Filter",
      loadMore: "Load More",
      submit: "Submit",
      name: "Name",
      email: "Email",
      phone: "Phone",
      city: "City",
      message: "Message",
      success: "Submitted successfully!",
    },
    status: {
      open: "Open",
      closed: "Closed",
      online: "Online",
      offline: "In-person",
    },
    tags: {
      professional: "Professional",
      academic: "Academic",
      technical: "Technical",
      soft_skills: "Soft Skills",
      leadership: "Leadership",
    },
    footer: {
      description:
        "Lobk Organization works to empower youth through specialized mentoring and training programs.",
      quickLinks: "Quick Links",
      contact: "Contact Info",
      followUs: "Follow Us",
      allRightsReserved: "All rights reserved",
    },
  },
};

export function useTranslation(lang: Language = "ar") {
  return {
    t: (key: string) => {
      const keys = key.split(".");
      let value: any = translations[lang];

      for (const k of keys) {
        value = value?.[k];
        if (value === undefined) break;
      }

      return value || key;
    },
    lang,
    dir: lang === "ar" ? "rtl" : "ltr",
  };
}

export function getLanguageFromPath(pathname: string): Language {
  if (pathname.startsWith("/en")) return "en";
  return "ar";
}

// Hook for consistent language management
export function useLanguage() {
  const [currentLang, setCurrentLang] = useState<Language>("ar");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const savedLang = (localStorage.getItem("lang") as Language) || "ar";
    setCurrentLang(savedLang);
  }, []);

  const changeLanguage = (lang: Language) => {
    setCurrentLang(lang);
    localStorage.setItem("lang", lang);

    // Update document attributes
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      document.body.className = `antialiased bg-light text-dark ${
        lang === "ar" ? "font-arabic" : "font-english"
      }`;
    }

    // Dispatch custom event for other components
    window.dispatchEvent(new CustomEvent("langChange", { detail: { lang } }));
  };

  return {
    currentLang,
    changeLanguage,
    isMounted,
  };
}
