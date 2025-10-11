import { Inter } from 'next/font/google';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import TanStackProvider from '@/components/TanStackProvider/TanStackProvider';
import { Toaster } from '@/components/ui/sonner';
import { baseMetadata } from '@/lib/metadata';
import './globals.css';

const interFont = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

export const metadata = baseMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${interFont.variable} m-0 flex h-full flex-col antialiased`}>
        <TanStackProvider>
          <Header />
          {children}
          <Footer />
          <Toaster />
        </TanStackProvider>
      </body>
    </html>
  );
}
