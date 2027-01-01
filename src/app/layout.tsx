import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import PageTransitions from '@/components/PageTransitions';
import SiteNav from '@/components/SiteNav';
import './globals.css';

export const metadata: Metadata = {
  title: 'TURF SURF STUDIO | BRANDING AND GRAPHIC DESIGN | SAN DIEGO',
  description:
    'Discover innovative projects and connect with mentors through our community platform.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white">
        <PageTransitions
          chrome={
            <div className="site-nav-chrome absolute inset-x-0 top-0 z-50 text-black">
              <SiteNav />
            </div>
          }
        >
          {children}
        </PageTransitions>
        <Analytics />
      </body>
    </html>
  );
}
