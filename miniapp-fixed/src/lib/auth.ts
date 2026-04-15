// src/lib/auth.ts
import { api } from './api';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  plan: string;
  planExpiresAt?: string;
  isAdmin: boolean;
  telegramId?: string;
  referralCode?: string;
  referralEarnings?: number;
  walletBalance?: number;
  planBilling?: string;
  planPaused?: boolean;
  maxAccounts?: number;
  maxChannels?: number;
  maxPosts?: number;
  postIntervalMinutes?: number;
  banReplacements?: number;
  aiFeatures?: boolean;
  payments?: PaymentRecord[];
}

export interface PaymentRecord {
  amount: number; plan: string; billing: string;
  currency: string; type: string; paidAt: string;
}

interface TelegramAuthResponse {
  success: boolean; token: string; user: AuthUser;
}

export async function telegramAuth(): Promise<AuthUser | null> {
  try {
    const tg       = (window as any).Telegram?.WebApp;
    const initData = tg?.initData;

    if (tg) {
      tg.expand?.();
      tg.ready?.();
      tg.setHeaderColor?.('#020006');
      tg.setBackgroundColor?.('#020006');
    }

    if (initData) {
      const res = await api.postPublic<TelegramAuthResponse>('/api/telegram/auth', { initData });
      if (!res.success || !res.token) return null;
      localStorage.setItem('jwt', res.token);
      return res.user;
    }

    // Outside Telegram — try stored JWT
    const stored = localStorage.getItem('jwt');
    if (stored) {
      try {
        const raw = await api.get<any>('/api/me');
        return raw?.user ?? raw ?? null;
      } catch (e: any) {
        localStorage.removeItem('jwt');
        return null;
      }
    }
    return null;
  } catch (e) {
    console.error('[auth] telegramAuth failed:', e);
    return null;
  }
}

export function logout(): void {
  localStorage.removeItem('jwt');
}
