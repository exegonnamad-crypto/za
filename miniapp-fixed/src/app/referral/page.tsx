'use client';
import { useState } from 'react';
import { useApp } from '@/context/AppContext';

const tiers = [
  { name: 'Bronze', emoji: '🥉', range: '0–10 refs',  pct: 5,  progress: 72, color: '#cd7f32' },
  { name: 'Silver', emoji: '🥈', range: '11–50 refs', pct: 8,  progress: 40, color: '#94a3b8' },
  { name: 'Gold',   emoji: '🥇', range: '51+ refs',   pct: 12, progress: 16, color: '#f59e0b' },
];

export default function ReferralPage() {
  const { user, stats } = useApp();
  const [copied, setCopied] = useState(false);

  const botUsername = process.env.NEXT_PUBLIC_BOT_USERNAME || 'raveads_bot';
  const referralCode = user?.referralCode || user?.id?.slice(-8) || 'none';
  const referralLink = `https://t.me/${botUsername}?start=ref_${referralCode}`;
  const referralEarnings = user?.referralEarnings ?? 0;
  const walletBalance = user?.walletBalance ?? 0;

  const copy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen pb-36" style={{ background: '#020006' }}>
      <div className="ambient-top-left" />
      <div className="ambient-bottom-right" />
      <div className="ambient-center" />

      {/* Header */}
      <header className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="logo-circle" style={{ width: 36, height: 36 }}><img src="/logo.png" alt="RaveAds" /></div>
          <div>
            <p style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em', color: '#f4f0ff', lineHeight: 1 }}>RaveAds</p>
            <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>Partner</p>
          </div>
        </div>
        <button className="icon-btn">
          <span className="material-symbols-outlined" style={{ fontSize: 19, color: 'var(--t3)' }}>account_balance_wallet</span>
        </button>
      </header>

      <div className="page-content">

        {/* Earnings Hero */}
        <div className="glass-purple" style={{ padding: 26, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -50, right: -50, width: 160, height: 160, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.25) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <p className="section-label" style={{ marginBottom: 12 }}>Total Earnings</p>
          <p style={{ fontSize: 48, fontWeight: 800, letterSpacing: '-0.04em', color: '#f4f0ff', lineHeight: 1, marginBottom: 14 }}>
            ${referralEarnings.toLocaleString()}<span style={{ fontSize: 22, fontWeight: 500, color: 'var(--t3)' }}>.00</span>
          </p>
          <span className="chip" style={{ padding: '6px 14px', fontSize: 12, background: 'rgba(52,211,153,0.12)', color: '#34D399', border: '1px solid rgba(52,211,153,0.25)', borderRadius: 99 }}>
            <span className="material-symbols-outlined" style={{ fontSize: 14 }}>trending_up</span>
            Referral Program
          </span>
        </div>

        {/* Balance Row */}
        <div className="glass" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <p className="section-label" style={{ marginBottom: 6 }}>Wallet Balance</p>
            <p style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em', color: '#f4f0ff', lineHeight: 1 }}>${walletBalance.toFixed(2)}</p>
          </div>
          <button className="btn-secondary" style={{ padding: '10px 22px', fontSize: 12, borderRadius: 99 }}>
            Withdraw
          </button>
        </div>

        {/* Invite Link */}
        <div>
          <p className="section-label" style={{ marginBottom: 10, paddingLeft: 4 }}>Your Invite Link</p>
          <div className="glass" style={{ display: 'flex', alignItems: 'center', padding: '6px 6px 6px 16px', gap: 8 }}>
            <p style={{ flex: 1, fontSize: 12, fontFamily: 'monospace', color: 'var(--t2)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              t.me/{botUsername}?start=ref_{referralCode}
            </p>
            <button onClick={copy} style={{
              padding: '10px 18px', borderRadius: 12, fontSize: 12, fontWeight: 700, border: 'none', cursor: 'pointer',
              flexShrink: 0, background: copied ? '#34D399' : 'rgba(255,255,255,0.9)', color: copied ? '#001a10' : '#020006',
              transition: 'all 0.25s cubic-bezier(.4,0,.2,1)', letterSpacing: '0.03em',
              boxShadow: copied ? '0 0 16px rgba(52,211,153,0.4)' : '0 2px 8px rgba(0,0,0,0.3)',
              fontFamily: 'var(--font)',
            }}>
              {copied ? '✓ Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {[
            { icon: 'group_add',       value: stats?.totalAccounts?.toString() || '0', label: 'Active Accounts', color: '#8B5CF6' },
            { icon: 'account_balance', value: `$${walletBalance.toFixed(0)}`, label: 'Available',   color: '#d0bcff' },
          ].map((s, i) => (
            <div key={i} className="glass" style={{ padding: 20 }}>
              <div style={{ width: 36, height: 36, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${s.color}18`, border: `1px solid ${s.color}30`, marginBottom: 12 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 18, color: s.color }}>{s.icon}</span>
              </div>
              <p style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.03em', color: '#f4f0ff', lineHeight: 1, marginBottom: 5 }}>{s.value}</p>
              <p className="section-label" style={{ fontSize: 9 }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Tiers */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10, paddingLeft: 4 }}>
            <p className="section-label">Referral Tiers</p>
            <button className="btn-ghost" style={{ padding: '4px 12px', fontSize: 10, border: 'none', background: 'none', color: '#8B5CF6', fontWeight: 600, letterSpacing: '0.02em', textTransform: 'none' }}>View All</button>
          </div>
          <div className="glass" style={{ padding: 18 }}>
            {tiers.map((t, i) => (
              <div key={t.name} style={{ marginBottom: i < tiers.length - 1 ? 18 : 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 18 }}>{t.emoji}</span>
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 600, color: '#f4f0ff', lineHeight: 1 }}>{t.name}</p>
                      <p style={{ fontSize: 10, color: 'var(--t3)', marginTop: 2, fontWeight: 500 }}>{t.range}</p>
                    </div>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: t.color }}>{t.pct}% comm</span>
                </div>
                <div style={{ height: 4, borderRadius: 99, background: 'rgba(255,255,255,0.07)', overflow: 'hidden' }}>
                  <div style={{ width: `${t.progress}%`, height: '100%', borderRadius: 99, background: `linear-gradient(90deg, ${t.color}88, ${t.color})`, transition: 'width 0.6s cubic-bezier(.4,0,.2,1)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Share CTA */}
        <div>
          <p className="section-label" style={{ marginBottom: 10, paddingLeft: 4 }}>Share & Earn</p>
          <div className="glass" style={{ padding: 20, textAlign: 'center' }}>
            <p style={{ fontSize: 13, color: 'var(--t2)', fontWeight: 500, marginBottom: 14 }}>
              Share your referral link to earn commissions on every plan purchase by your referrals.
            </p>
            <button className="btn-primary" onClick={copy}>
              <span className="material-symbols-outlined" style={{ fontSize: 17 }}>share</span>
              {copied ? 'Link Copied!' : 'Share Referral Link'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
