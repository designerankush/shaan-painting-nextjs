import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LocationPage from '@/components/pages/LocationPage/LocationPage';
import { locationsData } from '@/data/locationsData';

const SITE_URL = 'https://www.shaanpainting.com.au';

type PageProps = {
  params: Promise<{
    location: string;
  }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locationsData.map((item) => ({
    location: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {

  const { location } = await params;
  const data = locationsData.find(
    (item) => item.slug === location
  );

  if (!data) {
    notFound();
  }

  const pageUrl =
    `${SITE_URL}/location/${data.slug}`;

  return {
    title: {
      absolute: data.metaTitle,
    },
    description:
      `Professional interior and exterior painters in ${data.town}. Premium Dulux paint, no deposit and free on-site quotes. Call 0451 644 200.`,

    alternates: {
      canonical: pageUrl,
    },

    openGraph: {
      title: data.metaTitle,
      description:
        `Professional painting services in ${data.town}. No deposit required. Premium Dulux paint and free on-site quotes.`,
      url: pageUrl,
      type: 'website',
      locale: 'en_AU',
      siteName: 'Shaan Painting DS Group',
      images: [
        {
          url: `${SITE_URL}/images/hero/hero-slide3.webp`,
          alt: data.h1,
        },
      ],
    },

    twitter: {
      card: 'summary_large_image',
      title: data.metaTitle,
      description: data.metaDescription,
      images: [
        '/images/hero/hero-slide3.webp',
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function Page({
  params,
}: PageProps) {

  const { location } = await params;
  const data = locationsData.find(
    (item) => item.slug === location
  );

  if (!data) {
    notFound();
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',

    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: `Painters ${data.town}`,
        item: `${SITE_URL}/location/${data.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema
          ).replace(/</g, '\\u003c'),
        }}
      />
      <LocationPage data={data} />
     
    </>
  );
}