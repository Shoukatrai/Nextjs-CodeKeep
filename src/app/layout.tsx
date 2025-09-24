// app/layout.tsx

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CodeKeep – Save, Edit & Manage Code Snippets | Next.js + Prisma",
  description:
    "CodeKeep is a modern snippet manager built with Next.js 13 App Router, Prisma, and SQLite. Save, edit, delete, and organize your code snippets with caching, SSR, and SEO-optimized pages.",
  keywords: [
    "Next.js",
    "Code Snippets",
    "Prisma",
    "SQLite",
    "Full Stack Development",
    "Snippet Manager",
    "React App Router",
    "Web Development",
    "CodeKeep",
    "JavaScript",
    "TypeScript",
    "Frontend",
    "Backend",
    "SEO",
    "Performance",
    "Caching",
    "SSR",
    "SSG",
    "Developer Tools",
    "Productivity",
    "Open Source",
    "Code Management",
    "Tech Stack",
    "Web App",
    "Programming",
    "Software Development",
    "Next.js 13",
    "App Router",
    "Prisma ORM",
    "Database",
    "Code Editor",
    "Snippet Organizer",
    "Developer Experience",
    "Modern Web Apps",
    "Full Stack JS",
    "Next.js SEO",
    "Web Performance",
    "Developer Productivity",
    "Code Snippet Storage",
    "Next.js Prisma",
    "Web App Development",
    "Code Snippet Tool",
    "Next.js Features",
    "Prisma Features",
    "SQLite Database",
    "Web Development Tools",
    "Code Snippet Management",
    "Next.js Tutorial",
    "Prisma Tutorial",
    "SQLite Tutorial",
    "Web App Performance",
    "SEO Best Practices",
    "Caching Strategies",
    "SSR vs SSG",
    "Next.js Projects",
    "Prisma Projects",
    "SQLite Projects",
    "Code Snippet Sharing",
    "Developer Community",
    "Open Source Projects",
    "Web Development Trends",
    "Next.js Ecosystem",
    "Prisma Ecosystem",
    "SQLite Ecosystem",
    "Code Snippet Examples",
    "Next.js Examples",
    "Prisma Examples",
    "SQLite Examples",
    "shoukatrai",
    "Shoukat Dev",
    "shoukat.dev",
    "shoukatrai.dev",
    "shoukatrai.com",
    "shoukat.com",
    "shoukat",
    "Dev",
    "Developer",
    "Software Engineer",
    "Full Stack Engineer",
    "Frontend Developer",
    "Backend Developer",
    "Web Developer",
    "JavaScript Developer",
    "TypeScript Developer",
    "React Developer",
    "Next.js Developer",
    "Prisma Developer",
    "SQLite Developer",
    "Open Source Contributor",
  ],
  authors: [{ name: "Shoukat Dev" }],
  openGraph: {
    title: "CodeKeep – Manage Your Code Snippets Smarter",
    description:
      "A Next.js + Prisma project to store, edit, and manage code snippets with client/server rendering, caching, and SEO.",
    url: "https://nextjs-code-keep.vercel.app/",
    siteName: "CodeKeep",
    images: [
      {
        url: "/CodeKeep_ Manage Your Code Efficiently.png", 
        width: 1200,
        height: 630,
        alt: "CodeKeep - Code Snippet Manager",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        <div className="container mx-auto p-12">{children}</div>
      </body>
    </html>
  );
}
