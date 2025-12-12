import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Test Your Knowledge - Quiz App',
  description: 'Interactive quiz application with pixel-perfect design and smooth interactions',
  viewport: 'width=device-width, initial-scale=1.0',
  icons: {
    icon: '/favicon.ico'
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@400;500;600;700&family=Caveat+Brush&display=swap"
          rel="stylesheet"
        />
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#15313D" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
