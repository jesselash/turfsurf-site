import type { Metadata } from 'next';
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
        {children}
      </body>
    </html>
  );
}
