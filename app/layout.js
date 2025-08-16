import './globals.css';

export const metadata = {
  title: 'Fantacalcio Pro - La Piattaforma Definitiva per il Fantacalcio',
  description:
    'Gestisci la tua squadra, partecipa alle aste live e sfida i tuoi amici in leghe competitive. Supporta modalità Classic e Mantra con calcolo punteggi automatico.',
  keywords:
    'fantacalcio, calcio, leghe, aste, punteggi, classic, mantra, italia',
  authors: [{ name: 'Fantacalcio Pro Team' }],
  creator: 'Fantacalcio Pro',
  publisher: 'Fantacalcio Pro',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://fantacalcio-pro.it'),
  alternates: {
    canonical: '/',
    languages: {
      'it-IT': '/it',
      'en-US': '/en',
    },
  },
  openGraph: {
    title: 'Fantacalcio Pro - La Piattaforma Definitiva per il Fantacalcio',
    description:
      'Gestisci la tua squadra, partecipa alle aste live e sfida i tuoi amici in leghe competitive.',
    url: 'https://fantacalcio-pro.it',
    siteName: 'Fantacalcio Pro',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Fantacalcio Pro - Piattaforma Fantacalcio',
      },
    ],
    locale: 'it_IT',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fantacalcio Pro - La Piattaforma Definitiva per il Fantacalcio',
    description:
      'Gestisci la tua squadra, partecipa alle aste live e sfida i tuoi amici in leghe competitive.',
    images: ['/twitter-image.jpg'],
    creator: '@fantacalciopro',
    site: '@fantacalciopro',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="it" className="h-full">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#3b82f6" />
        <meta name="msapplication-TileColor" content="#3b82f6" />
        <meta name="theme-color" content="#3b82f6" />

        {/* Preconnect per performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* Fonts */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="h-full font-sans antialiased">{children}</body>
    </html>
  );
}
