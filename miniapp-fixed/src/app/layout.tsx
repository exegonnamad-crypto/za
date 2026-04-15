import './globals.css';
import Script from 'next/script';
import { AppProvider } from '../context/AppContext';
import BottomNav from '../components/BottomNav';
import { TelegramInit } from '../components/TelegramInit';

export const metadata = {
  title: 'RaveAds',
  description: 'Premium Telegram Advertising Engine',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Telegram WebApp SDK — must load before app hydration */}
        <Script
          src="https://telegram.org/js/telegram-web-app.js"
          strategy="beforeInteractive"
        />
        {/* Material Symbols */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#020006" />
      </head>
      <body suppressHydrationWarning>
        <AppProvider>
          <TelegramInit />
          <div
            className="relative mx-auto w-full min-h-screen"
            style={{ maxWidth: '430px', background: '#020006' }}
          >
            <main className="w-full min-h-screen">{children}</main>
            <BottomNav />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
