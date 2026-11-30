import type { Metadata } from 'next';
import { pageOpenGraph } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Specialized Engineering Services | Web, Mobile & Software',
  description:
    'Explore Zora Solutions comprehensive services: Custom Web Applications, Luxury E-Commerce Platforms, Bespoke Software Solutions, Digital Marketing & Branding, and UI/UX Systems.',
  keywords: [
    'Zora services',
    'Zora solutions services',
    'web development services sri lanka',
    'ecommerce development colombo',
    'custom software solutions',
    'digital marketing agency',
    'UI UX design agency',
  ],
  alternates: {
    canonical: '/services',
  },
  openGraph: pageOpenGraph(
    '/services',
    'Specialized Engineering Services | Zora Solutions',
    'Custom Web Applications, Scalable E-Commerce Storefronts, Enterprise Software, and Performance Marketing.'
  ),
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
