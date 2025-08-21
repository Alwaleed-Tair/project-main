import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Tajawal } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["200", "300", "400", "500", "700", "800", "900"],
  variable: "--font-tajawal",
});

export const metadata: Metadata = {
  title: "منظمة لوبك | تمكين الشباب لبناء المستقبل",
  description:
    "منظمة لوبك تقدم برامج إرشاد وورش عمل متخصصة لتطوير مهارات الشباب وتمكينهم من تحقيق أهدافهم",
  keywords: "لوبك، تمكين الشباب، تدريب، إرشاد، ورش عمل، قيادة، مهارات",
  openGraph: {
    title: "منظمة لوبك | تمكين الشباب لبناء المستقبل",
    description:
      "منظمة لوبك تقدم برامج إرشاد وورش عمل متخصصة لتطوير مهارات الشباب وتمكينهم من تحقيق أهدافهم",
    type: "website",
    locale: "ar_SA",
    images: [
      {
        url: "/placeholders/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "منظمة لوبك",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "منظمة لوبك | تمكين الشباب لبناء المستقبل",
    description:
      "منظمة لوبك تقدم برامج إرشاد وورش عمل متخصصة لتطوير مهارات الشباب وتمكينهم من تحقيق أهدافهم",
    images: ["/placeholders/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${inter.variable} ${tajawal.variable}`}
    >
      <body className="antialiased bg-light text-dark">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-white px-4 py-2 rounded-lg z-50"
        >
          تخطي إلى المحتوى الرئيسي
        </a>
        {children}
      </body>
    </html>
  );
}
