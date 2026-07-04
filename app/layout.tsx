import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Hydration Clinic | React Summit 2026',
  description:
    'Real-World Hydration and Rendering Patterns in Modern React Apps',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
