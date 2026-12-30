import { withSiteSeo } from "@/lib/site-seo";
import "./globals.css";
import type { Metadata } from 'next';
import { Public_Sans } from 'next/font/google';
import { Libre_Franklin } from 'next/font/google';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/footer';

const body = Public_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const heading = Libre_Franklin({ subsets: ['latin'], variable: '--font-heading', display: 'swap' });

const siteMetadata: Metadata = {
  icons: { icon: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2232%22%20height%3D%2232%22%20viewBox%3D%220%200%2032%2032%22%3E%3Crect%20width%3D%2232%22%20height%3D%2232%22%20rx%3D%227%22%20fill%3D%22%23e8a323%22%2F%3E%3Ctext%20x%3D%2216%22%20y%3D%2221.25%22%20text-anchor%3D%22middle%22%20font-family%3D%22system-ui%2C-apple-system%2C'Segoe%20UI'%2CRoboto%2C'Helvetica%20Neue'%2CArial%2Csans-serif%22%20font-size%3D%2215.0%22%20font-weight%3D%22700%22%20fill%3D%22%2318181b%22%3EBF%3C%2Ftext%3E%3C%2Fsvg%3E" },
  title: {
    default: 'Back Forty Apps | AI front desk for small businesses in Longview, Texas',
    template: '%s | Back Forty Apps',
  },
  description:
    'Back Forty Apps runs an AI front desk that answers your website chat, your phone and your calendar while you are out working. Longview, Texas.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${heading.variable}`}>
      <body className="bg-canvas font-sans text-ink antialiased">
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

export function generateMetadata() {
  return withSiteSeo(siteMetadata);
}
