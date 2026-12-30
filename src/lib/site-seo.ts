/**
 * Written by the engine: the search and sharing data of every page. The address comes from the published site itself; title and
 * description come from each page.
 */
import type { Metadata } from 'next';

import { siteUrl } from '@/lib/seo';

export async function withSiteSeo(metadata: Metadata): Promise<Metadata> {
  const base = await siteUrl();
  if (!URL.canParse(base)) return metadata;
  return {
    ...metadata,
    metadataBase: new URL(base),
    alternates: { canonical: './' },
    openGraph: { type: 'website', url: './', siteName: "Back Forty Apps" },
    twitter: { card: 'summary' },
  };
}
