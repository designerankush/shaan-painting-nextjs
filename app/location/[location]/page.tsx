import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LocationPage from '@/components/pages/LocationPage/LocationPage';
import { locationsData } from '@/data/locationsData';
import { locationImages } from '@/data/locationImages';

const SITE_URL = 'https://www.shaanpainting.com.au';
type Props = { params: Promise<{ location: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return locationsData.map(({ slug }) => ({ location: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { location } = await params;
  const data = locationsData.find(item => item.slug === location);
  if (!data) notFound();
  const url = `${SITE_URL}/location/${data.slug}`;
  return {
    title: { absolute: data.metaTitle },
    description: data.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: data.metaTitle, description: data.metaDescription,
      url, type: 'website', locale: 'en_AU',
      images: [{ url: locationImages.hero, alt: 'Shaan Painting exterior project' }],
    },
    twitter: { card: 'summary_large_image', title: data.metaTitle,
      description: data.metaDescription, images: [locationImages.hero] },
  };
}

export default async function Page({ params }: Props) {
  const { location } = await params;
  const data = locationsData.find(item => item.slug === location);
  if (!data) notFound();
  return <LocationPage data={data} />;
}
