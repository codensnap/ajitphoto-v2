import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ajit Photography - Landscape Photography',
  description: 'Award-winning landscape photography by Ajit. Explore stunning landscapes from around the world.',
  keywords: ['landscape photography', 'fine art photography', 'nature photography', 'photo prints'],
  authors: [{ name: 'Ajit' }],
  openGraph: {
    title: 'Ajit Photography - Landscape Photography',
    description: 'Award-winning landscape photography by Ajit',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
