import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aegis Living Kent Intelligence Hub',
  description:
    'Memory care profile, cost analysis, acquisition vs development comparison, and 5-year financial proforma for a boutique 48-bed memory care model in Auburn/Kent, WA.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
