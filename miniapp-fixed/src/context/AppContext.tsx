'use client';

import React, { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import { telegramAuth, AuthUser } from '@/lib/auth';
import { api } from '@/lib/api';

export interface Account {
  _id: string; phoneNumber: string; firstName?: string; lastName?: string;
  username?: string; status: 'connected'|'otp_sent'|'disconnected'|'banned';
  messagesSentToday?: number; lastSyncAt?: string; createdAt?: string;
}

export interface Campaign {
  _id: string; name: string; description?: string; messageTemplate: string;
  status: 'draft'|'running'|'paused'|'completed'|'failed'|'cancelled';
  stats: { total: number; sent: number; failed: number; replies: number };
  accounts: { _id: string; phoneNumber: string; firstName?: string }[];
  groups:   { _id: string; title: string; username?: string; category?: string }[];
  createdAt: string; updatedAt?: string;
}

export interface Group {
  _id: string; title: string; username?: string;
  memberCount?: number; category?: string; isTarget: boolean; type?: string;
}

export interface CampaignLog {
  _id: string; campaignId?: string; accountId?: string; groupId?: string;
  targetName?: string; status: string; sentAt?: string; errorMessage?: string;
}

export interface Stats {
  totalCampaigns: number; activeCampaigns: number; totalGroups: number;
  totalAccounts: number; activeAccounts: number; cooldownAccounts: number;
  bannedAccounts: number; sentToday: number; totalSent: number; totalFailed: number;
}

export interface AppCtx {
  user: AuthUser | null; accounts: Account[]; campaigns: Campaign[];
  groups: Group[]; stats: Stats | null; logs: CampaignLog[];
  loading: boolean; authReady: boolean; authError: string | null;
  refreshUser: () => Promise<void>; refreshAccounts: () => Promise<void>;
  refreshCampaigns: () => Promise<void>; refreshGroups: () => Promise<void>;
  refreshStats: () => Promise<void>; refreshLogs: (campaignId?: string) => Promise<void>;
}

const noop = async () => {};

const Ctx = createContext<AppCtx>({
  user: null, accounts: [], campaigns: [], groups: [], stats: null, logs: [],
  loading: true, authReady: false, authError: null,
  refreshUser: noop, refreshAccounts: noop, refreshCampaigns: noop,
  refreshGroups: noop, refreshStats: noop, refreshLogs: noop,
});

function normaliseStats(raw: any): Stats {
  const s = raw?.stats ?? raw ?? {};
  const ac = s.accounts ?? {}; const ca = s.campaigns ?? {}; const ms = s.messages ?? {};
  return {
    totalCampaigns: ca.total ?? 0, activeCampaigns: ca.running ?? 0,
    totalGroups: s.groups?.total ?? 0, totalAccounts: ac.total ?? 0,
    activeAccounts: ac.connected ?? 0, cooldownAccounts: ac.pending ?? 0,
    bannedAccounts: ac.banned ?? 0, sentToday: ms.sent ?? 0,
    totalSent: ca.totalSent ?? ms.sent ?? 0, totalFailed: ca.totalFailed ?? ms.failed ?? 0,
  };
}

function normaliseAccounts(raw: any): Account[] {
  const list = raw?.accounts ?? raw; return Array.isArray(list) ? list : [];
}
function normaliseCampaigns(raw: any): Campaign[] {
  const list = raw?.campaigns ?? raw; return Array.isArray(list) ? list : [];
}
function normaliseGroups(raw: any): Group[] {
  const list = raw?.groups ?? raw; return Array.isArray(list) ? list : [];
}
function normaliseLogs(raw: any): CampaignLog[] {
  const list = raw?.recentMessages ?? raw?.logs ?? raw; return Array.isArray(list) ? list : [];
}

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user,      setUser]      = useState<AuthUser | null>(null);
  const [accounts,  setAccounts]  = useState<Account[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [groups,    setGroups]    = useState<Group[]>([]);
  const [stats,     setStats]     = useState<Stats | null>(null);
  const [logs,      setLogs]      = useState<CampaignLog[]>([]);
  const [loading,   setLoading]   = useState(true);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const refreshUser      = useCallback(async () => { try { const r = await api.get<any>('/api/me'); setUser(r?.user ?? r); } catch {} }, []);
  const refreshAccounts  = useCallback(async () => { try { const r = await api.get<any>('/api/accounts'); setAccounts(normaliseAccounts(r)); } catch {} }, []);
  const refreshCampaigns = useCallback(async () => { try { const r = await api.get<any>('/api/campaigns'); setCampaigns(normaliseCampaigns(r)); } catch {} }, []);
  const refreshGroups    = useCallback(async () => { try { const r = await api.get<any>('/api/groups'); setGroups(normaliseGroups(r)); } catch {} }, []);
  const refreshStats     = useCallback(async () => {
    try {
      const r = await api.get<any>('/api/stats/dashboard');
      setStats(normaliseStats(r));
      const recent = normaliseLogs(r);
      if (recent.length > 0) setLogs(recent);
    } catch {}
  }, []);
  const refreshLogs = useCallback(async (campaignId?: string) => {
    try {
      const path = campaignId ? `/api/campaigns/${campaignId}/logs` : '/api/stats/dashboard';
      const r = await api.get<any>(path);
      const list = normaliseLogs(r);
      if (list.length > 0) setLogs(list);
    } catch {}
  }, []);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const authedUser = await telegramAuth();
        setUser(authedUser);
        setAuthReady(true);
        if (authedUser) {
          await Promise.allSettled([
            refreshAccounts(), refreshCampaigns(), refreshGroups(), refreshStats(),
          ]);
        }
      } catch (e: any) {
        setAuthError(e?.message || 'Failed to connect. Please restart the app.');
        setAuthReady(true);
      }
      setLoading(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Ctx.Provider value={{
      user, accounts, campaigns, groups, stats, logs,
      loading, authReady, authError,
      refreshUser, refreshAccounts, refreshCampaigns,
      refreshGroups, refreshStats, refreshLogs,
    }}>
      {children}
    </Ctx.Provider>
  );
};

export const useApp = () => useContext(Ctx);
