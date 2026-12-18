import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import '../styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Dikshanta Acharya | Java Spring Boot Developer',
  description:
    'Dikshanta Acharya — Java Spring Boot Backend Developer specializing in REST APIs, Spring Security, Apache Kafka, Linux Servers, and Jenkins automation.',
  authors: [{ name: 'Dikshanta Acharya' }],
  keywords: [
    'Dikshanta Acharya',
    'Java Developer',
    'Spring Boot',
    'Backend Developer',
    'Linux Servers',
    'Jenkins',
    'Kafka',
    'REST API',
  ],
  icons: {
    icon: '/favicon.svg',
  },
  verification: {
    google: 'DtouvCCYXHyO13CF0lTp92kZRtNZGqgupfdzGerjn98',
  },
  openGraph: {
    type: 'website',
    title: 'Dikshanta Acharya | Java Spring Boot Developer',
    description:
      'Portfolio of Dikshanta Acharya — Java Spring Boot Backend Developer skilled in REST APIs, Kafka, Linux Servers, and Jenkins automation.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dikshanta Acharya | Java Spring Boot Developer',
    description:
      'Portfolio of Dikshanta Acharya — Java Spring Boot, Event-Driven Kafka, Linux Servers, and Jenkins automation.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
