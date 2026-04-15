'use client';
import { useEffect } from 'react';

export function TelegramInit() {
  useEffect(() => {
    const tg = (window as any).Telegram?.WebApp;
    if (tg) {
      tg.expand?.();
      tg.ready?.();
      tg.setHeaderColor?.('#020006');
      tg.setBackgroundColor?.('#020006');
      tg.disableVerticalSwipes?.();
      tg.enableClosingConfirmation?.();
    }
  }, []);
  return null;
}
