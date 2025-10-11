import type { Metadata } from 'next';

export const baseMetadata: Metadata = {
  title: 'TravelTrucks',
  description: 'A Simple app to search camper for your travels!',
  icons: {
    icon: 'https://travel-trucks-omega-two.vercel.app/favicon.icon',
    shortcut: 'https://travel-trucks-omega-two.vercel.app/favicon-16x16.png',
    apple: 'https://travel-trucks-omega-two.vercel.app/apple-touch-icon.png',
  },
  openGraph: {
    locale: 'en_US',
    title: 'TravelTrucks',
    description: 'A Simple app to search camper for your travels!',
    url: 'https://travel-trucks-omega-two.vercel.app/',
    siteName: 'TravelTrucks',
    images: [
      {
        url: 'https://travel-trucks-omega-two.vercel.app/logo.png',
        height: '512',
        width: '512',
        alt: 'TravelTrucks logo',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TravelTrucks',
    description: 'A Simple app to search camper for your travels!',
    images: ['https://travel-trucks-omega-two.vercel.app//logo.png'],
  },
};
