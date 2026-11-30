import type { Metadata } from 'next';
import { pageOpenGraph } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Production Portfolio & Client Case Studies',
  description:
    'Verified production case studies engineered by Zora Solutions. Inspect high-performance web systems, enterprise portals, multi-currency e-commerce storefronts, and cloud architectures.',
  keywords: [
    'Zora portfolio',
    'Zora solutions projects',
    'Zora client case studies',
    'software projects sri lanka',
    'web app portfolio',
    'ecommerce case studies',
  ],
  alternates: {
    canonical: '/projects',
  },
  openGraph: pageOpenGraph(
    '/projects',
    'Production Portfolio & Case Studies | Zora Solutions',
    'Verified production systems, enterprise software, and e-commerce platforms engineered by Zora Solutions.'
  ),
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
