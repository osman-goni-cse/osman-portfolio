import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Md. Osman Goni — Software Engineer",
  description:
    "Software Engineer specializing in AI/ML, Computer Vision, and Full-Stack Development. 3+ years of experience building scalable applications with Python, Java, PyTorch, and Spring Boot.",
  keywords: [
    "Osman Goni",
    "Software Engineer",
    "AI Engineer",
    "Machine Learning",
    "Computer Vision",
    "Python",
    "Java",
    "Django",
    "Spring Boot",
    "PyTorch",
    "TensorFlow",
    "Full Stack Developer",
    "Bangladesh",
  ],
  authors: [{ name: "Md. Osman Goni" }],
  creator: "Md. Osman Goni",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Md. Osman Goni — Software Engineer",
    description:
      "Software Engineer specializing in AI/ML, Computer Vision, and Full-Stack Development.",
    siteName: "Md. Osman Goni Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Osman Goni — Software Engineer",
    description:
      "Software Engineer specializing in AI/ML, Computer Vision, and Full-Stack Development.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
