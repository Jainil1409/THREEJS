import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Solar System',
  description: 'Three.js solar system in Next.js',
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