import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CreatorSorted — Know Your Worth as a SA Creator',
  description: 'The only earnings calculator built for South African micro-influencers. Discover what you should charge, track affiliate income, and monetize smarter with ZAR rates.',
  keywords: ['creator earnings', 'influencer rates', 'South Africa', 'Instagram', 'TikTok', 'YouTube', 'brand deals', 'affiliate income'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
