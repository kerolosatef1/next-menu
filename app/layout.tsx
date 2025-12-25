import type { Metadata } from "next";
import { Almarai } from "next/font/google";
import "./globals.css";

const almarai = Almarai({
  subsets: ["arabic"],
  weight: ["300", "400", "700"],
  variable: "--font-almarai",
  display: "swap",
});

export const metadata: Metadata = {
  title: "قائمة طعام ",
  description: "تصفح قائمة وجباتنا المتنوعة من الإفطار، الغداء، والعشاء مع تفاصيل المكونات والأسعار.",
  keywords: ["قائمة الطعام", "مطعم", "وجبات", "إفطار", "غداء", "عشاء", "وجبات سريعة", "أكل صحي"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${almarai.variable} `}
      >       
        {children}
      </body>
    </html>
  );
}
