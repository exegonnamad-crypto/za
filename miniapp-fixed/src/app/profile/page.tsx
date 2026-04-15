'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { api } from '@/lib/api';

/* ── Bottom Sheet Component ── */
function BottomSheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)',
        display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: 430, maxHeight: '80dvh',
          background: 'linear-gradient(180deg, rgba(18,12,30,0.98) 0%, rgba(6,2,14,0.99) 100%)',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '28px 28px 0 0',
          padding: '12px 20px 32px',
          overflowY: 'auto',
          animation: 'slideUp 0.3s cubic-bezier(.32,.72,.24,1)',
        }}
      >
        <div style={{ width: 36, height: 4, borderRadius: 99, background: 'rgba(255,255,255,0.15)', margin: '0 auto 18px' }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <h3 style={{ fontSize: 18, fontWeight: 800, color: '#f4f0ff', letterSpacing: '-0.02em' }}>{title}</h3>
          <button onClick={onClose} className="icon-btn" style={{ width: 32, height: 32 }}>
            <span className="material-symbols-outlined" style={{ fontSize: 18, color: 'var(--t3)' }}>close</span>
          </button>
        </div>
        {children}
      </div>
      <style jsx>{`
        @keyframes fadeIn  { from { opacity: 0; }            to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
      `}</style>
    </div>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const { user, accounts, stats, refreshAccounts } = useApp();
  const [activeSheet,   setActiveSheet]   = useState<string | null>(null);
  const [supportMsg,    setSupportMsg]    = useState('');
  const [supportSent,   setSupportSent]   = useState(false);

  // OTP flow — no apiId/apiHash needed, backend uses env vars
  const [otpStep,    setOtpStep]    = useState<'phone' | 'code'>('phone');
  const [otpPhone,   setOtpPhone]   = useState('');
  const [otpCode,    setOtpCode]    = useState('');
  const [otpHash,    setOtpHash]    = useState('');
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError,   setOtpError]   = useState('');

  const resetOtp = () => { setOtpStep('phone'); setOtpPhone(''); setOtpCode(''); setOtpHash(''); setOtpError(''); };

  const sendOtp = async () => {
    if (!otpPhone) return;
    setOtpLoading(true);
    setOtpError('');
    try {
      // Correct endpoint: POST /api/accounts/otp/send
      const res = await api.post<{ success: boolean; phoneCodeHash: string }>('/api/accounts/otp/send', {
        phoneNumber: otpPhone,
      });
      if (res.success) {
        setOtpHash(res.phoneCodeHash);
        setOtpStep('code');
      }
    } catch (e: any) {
      setOtpError(e.message || 'Failed to send OTP. Check the phone number and try again.');
    } finally {
      setOtpLoading(false);
    }
  };

  const verifyOtp = async () => {
    if (!otpCode) return;
    setOtpLoading(true);
    setOtpError('');
    try {
      // Correct endpoint: POST /api/accounts/otp/verify
      await api.post('/api/accounts/otp/verify', {
        phoneNumber:   otpPhone,
        phoneCodeHash: otpHash,
        otpCode:       otpCode,
      });
      await refreshAccounts();
      resetOtp();
      setActiveSheet('accounts');
    } catch (e: any) {
      setOtpError(e.message || 'Incorrect code. Try again.');
    } finally {
      setOtpLoading(false);
    }
  };

  const removeAccount = async (id: string) => {
    try {
      await api.delete(`/api/accounts/${id}`);
      await refreshAccounts();
    } catch { /* ignore */ }
  };

  const displayName    = user?.name          || 'User';
  const displayPlan    = user?.plan          || 'free';
  const walletBalance  = user?.walletBalance ?? 0;

  const menu = [
    { icon: 'link',          label: 'Linked Accounts', sub: `${accounts.length} Telegram Account${accounts.length !== 1 ? 's' : ''}`, color: '#0088cc', sheet: 'accounts' },
    { icon: 'receipt_long',  label: 'Billing History',  sub: 'View past transactions',   color: 'rgba(220,210,240,0.6)', sheet: 'billing'  },
    { icon: 'support_agent', label: 'Support',          sub: 'Get help from our team',   color: '#34D399',               sheet: 'support'  },
  ];

  return (
    <div className="min-h-screen pb-36" style={{ background: '#020006' }}>
      <div className="ambient-top-left" />
      <div className="ambient-center" />

      {/* Header */}
      <header className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="logo-circle" style={{ width: 36, height: 36 }}><img src="/logo.png" alt="FlowAds" /></div>
          <div>
            <p style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em', color: '#f4f0ff', lineHeight: 1 }}>FlowAds</p>
            <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>Profile</p>
          </div>
        </div>
        <button className="icon-btn" onClick={() => setActiveSheet('settings')}>
          <span className="material-symbols-outlined" style={{ fontSize: 19, color: 'var(--t3)' }}>settings</span>
        </button>
      </header>

      <div className="page-content">

        {/* Profile Hero */}
        <div className="glass-purple" style={{ padding: 28, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -50, right: -50, width: 160, height: 160, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.22) 0%, transparent 70%)', pointerEvents: 'none' }} />

          {/* Avatar */}
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: 18 }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', padding: 2, background: 'linear-gradient(135deg, #8B5CF6, #d0bcff)', margin: '0 auto' }}>
              <div style={{ width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden', border: '3px solid #020006', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(139,92,246,0.15)' }}>
                <span className="material-symbols-outlined" style={{ fontSize: 36, color: '#d0bcff' }}>person</span>
              </div>
            </div>
            <span style={{ position: 'absolute', bottom: -2, left: '50%', transform: 'translateX(-50%)', background: '#fff', color: '#0a0010', fontSize: 9, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 10px', borderRadius: 99, whiteSpace: 'nowrap', boxShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
              {displayPlan}
            </span>
          </div>

          <h2 style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em', color: '#f4f0ff', marginBottom: 6 }}>{displayName}</h2>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, marginBottom: 22 }}>
            <span className="material-symbols-outlined" style={{ fontSize: 12, color: 'var(--t3)' }}>fingerprint</span>
            <span style={{ fontFamily: 'monospace', fontSize: 11, fontWeight: 500, color: 'var(--t3)' }}>{user?.email || '—'}</span>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 18 }}>
            {[
              { label: 'Accounts', value: stats?.totalAccounts?.toString() || '0',          color: 'var(--t2)' },
              { label: 'Sent',     value: stats?.totalSent?.toLocaleString() || '0',         color: '#d0bcff'   },
              { label: 'Plan',     value: displayPlan.charAt(0).toUpperCase() + displayPlan.slice(1), color: '#d0bcff' },
            ].map((s, i) => (
              <div key={i} className="glass-inset" style={{ padding: '14px 8px', textAlign: 'center' }}>
                <p style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--t3)', marginBottom: 6 }}>{s.label}</p>
                <p style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em', color: s.color, lineHeight: 1 }}>{s.value}</p>
              </div>
            ))}
          </div>

          {/* Wallet */}
          <div className="glass-inset" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)' }}>
                <span className="material-symbols-outlined" style={{ fontSize: 17, color: '#8B5CF6' }}>account_balance_wallet</span>
              </div>
              <div style={{ textAlign: 'left' }}>
                <p style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--t3)', marginBottom: 4 }}>Wallet Balance</p>
                <p style={{ fontSize: 19, fontWeight: 800, letterSpacing: '-0.02em', color: '#f4f0ff', lineHeight: 1 }}>${walletBalance.toFixed(2)}</p>
              </div>
            </div>
            <button className="btn-secondary" style={{ padding: '8px 18px', fontSize: 11, borderRadius: 99 }}
              onClick={() => router.push(`/checkout?plan=topup&billing=monthly&wallet=${walletBalance}`)}>
              Deposit
            </button>
          </div>
        </div>

        {/* Menu */}
        <div>
          <p className="section-label" style={{ marginBottom: 10, paddingLeft: 4 }}>Account Settings</p>
          <div className="glass" style={{ padding: 8 }}>
            {menu.map((item, i) => (
              <button key={i} onClick={() => setActiveSheet(item.sheet)} style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '13px 14px', borderRadius: 14, cursor: 'pointer', background: 'transparent', border: 'none',
                transition: 'background 0.2s', marginBottom: i < menu.length - 1 ? 4 : 0,
                fontFamily: 'var(--font)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 17, color: item.color }}>{item.icon}</span>
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <p style={{ fontSize: 14, fontWeight: 600, color: '#f4f0ff', lineHeight: 1 }}>{item.label}</p>
                    <p style={{ fontSize: 11, color: 'var(--t3)', marginTop: 3, fontWeight: 500 }}>{item.sub}</p>
                  </div>
                </div>
                <span className="material-symbols-outlined" style={{ fontSize: 20, color: 'var(--t3)' }}>chevron_right</span>
              </button>
            ))}
          </div>
        </div>

        <button className="btn-primary" onClick={() => router.push('/')}>
          <span className="material-symbols-outlined" style={{ fontSize: 17 }}>bolt</span>
          Upgrade Plan
        </button>
      </div>

      {/* ═══ BOTTOM SHEETS ═══ */}

      {/* Linked Accounts */}
      <BottomSheet open={activeSheet === 'accounts'} onClose={() => { setActiveSheet(null); resetOtp(); }} title="Linked Accounts">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {accounts.length === 0 ? (
            <p style={{ fontSize: 13, color: 'var(--t3)', textAlign: 'center', padding: 20 }}>No accounts linked yet.</p>
          ) : accounts.map((acc, i) => (
            <div key={i} className="glass-inset" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderRadius: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: acc.status === 'connected' ? 'rgba(52,211,153,0.12)' : acc.status === 'banned' ? 'rgba(239,68,68,0.12)' : 'rgba(251,191,36,0.12)',
                  border: `1px solid ${acc.status === 'connected' ? 'rgba(52,211,153,0.3)' : acc.status === 'banned' ? 'rgba(239,68,68,0.3)' : 'rgba(251,191,36,0.3)'}`,
                }}>
                  <svg viewBox="0 0 24 24" style={{ width: 16, height: 16, fill: acc.status === 'connected' ? '#34D399' : acc.status === 'banned' ? '#ef4444' : '#fbbf24' }}>
                    <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.892-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                  </svg>
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#f4f0ff', lineHeight: 1 }}>
                    {acc.firstName ? `${acc.firstName} ${acc.lastName || ''}`.trim() : acc.phoneNumber}
                  </p>
                  <p style={{ fontSize: 11, color: 'var(--t3)', marginTop: 3, fontWeight: 500 }}>
                    {acc.phoneNumber} · <span style={{ color: acc.status === 'connected' ? '#34D399' : acc.status === 'banned' ? '#ef4444' : '#fbbf24' }}>{acc.status}</span>
                  </p>
                </div>
              </div>
              <button onClick={() => removeAccount(acc._id)} className="icon-btn" style={{ width: 30, height: 30 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#ef4444' }}>delete</span>
              </button>
            </div>
          ))}
          <button className="btn-outline" style={{ marginTop: 8 }} onClick={() => setActiveSheet('add-account')}>
            <span className="material-symbols-outlined" style={{ fontSize: 17 }}>add</span>
            Add Account
          </button>
        </div>
      </BottomSheet>

      {/* Add Account (OTP Flow) */}
      <BottomSheet open={activeSheet === 'add-account'} onClose={() => { setActiveSheet(null); resetOtp(); }} title={otpStep === 'phone' ? 'Add Telegram Account' : 'Enter OTP Code'}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {otpError && (
            <div style={{ padding: '10px 14px', borderRadius: 12, background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.3)' }}>
              <p style={{ fontSize: 12, color: '#ef4444', fontWeight: 600 }}>{otpError}</p>
            </div>
          )}
          {otpStep === 'phone' ? (
            <>
              <p style={{ fontSize: 13, color: 'var(--t2)', fontWeight: 500 }}>
                Enter the phone number of the Telegram account you want to add.
              </p>
              <div className="field">
                <span className="material-symbols-outlined" style={{ fontSize: 16, color: 'var(--t3)' }}>phone</span>
                <input
                  type="text"
                  placeholder="Phone number (+1234567890)"
                  value={otpPhone}
                  onChange={e => setOtpPhone(e.target.value)}
                />
              </div>
              <button className="btn-primary" onClick={sendOtp} disabled={otpLoading || !otpPhone}>
                {otpLoading ? 'Sending OTP...' : 'Send OTP'}
              </button>
            </>
          ) : (
            <>
              <p style={{ fontSize: 13, color: 'var(--t2)', fontWeight: 500 }}>
                Enter the 5-digit code sent to <strong style={{ color: '#f4f0ff' }}>{otpPhone}</strong> via Telegram.
              </p>
              <div className="field">
                <span className="material-symbols-outlined" style={{ fontSize: 16, color: 'var(--t3)' }}>pin</span>
                <input
                  type="text"
                  placeholder="5-digit OTP code"
                  value={otpCode}
                  onChange={e => setOtpCode(e.target.value)}
                  maxLength={6}
                />
              </div>
              <button className="btn-primary" onClick={verifyOtp} disabled={otpLoading || !otpCode}>
                {otpLoading ? 'Verifying...' : 'Verify & Connect'}
              </button>
              <button className="btn-ghost" style={{ fontSize: 12, color: 'var(--t3)' }} onClick={() => setOtpStep('phone')}>
                Wrong number? Go back
              </button>
            </>
          )}
        </div>
      </BottomSheet>

      {/* Billing History */}
      <BottomSheet open={activeSheet === 'billing'} onClose={() => setActiveSheet(null)} title="Billing History">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {user?.payments && user.payments.length > 0 ? (
            user.payments.map((p: any, i: number) => (
              <div key={i} className="glass-inset" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 14px', borderRadius: 12 }}>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#f4f0ff', lineHeight: 1, textTransform: 'capitalize' }}>{p.plan} ({p.billing})</p>
                  <p style={{ fontSize: 11, color: 'var(--t3)', marginTop: 3 }}>{p.paidAt ? new Date(p.paidAt).toDateString() : '—'}</p>
                </div>
                <p style={{ fontSize: 15, fontWeight: 700, color: '#34D399' }}>${p.amount?.toFixed(2)}</p>
              </div>
            ))
          ) : (
            <p style={{ fontSize: 13, color: 'var(--t3)', textAlign: 'center', padding: 20 }}>
              No payments yet.
            </p>
          )}
        </div>
      </BottomSheet>

      {/* Support */}
      <BottomSheet open={activeSheet === 'support'} onClose={() => { setActiveSheet(null); setSupportSent(false); setSupportMsg(''); }} title="Support">
        {supportSent ? (
          <div style={{ textAlign: 'center', padding: '24px 0' }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(52,211,153,0.12)', border: '1px solid rgba(52,211,153,0.3)' }}>
              <span className="material-symbols-outlined" style={{ fontSize: 28, color: '#34D399' }}>check_circle</span>
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#f4f0ff', marginBottom: 6 }}>Message Sent</h3>
            <p style={{ fontSize: 13, color: 'var(--t3)', fontWeight: 500 }}>We will get back to you within 24 hours.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <p style={{ fontSize: 13, color: 'var(--t2)', fontWeight: 500 }}>Describe your issue and our team will respond within 24 hours.</p>
            <div className="field" style={{ alignItems: 'flex-start' }}>
              <textarea
                rows={4} value={supportMsg} onChange={e => setSupportMsg(e.target.value)}
                placeholder="Describe your issue..."
                style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#f4f0ff', fontFamily: 'var(--font)', fontSize: 13, fontWeight: 500, resize: 'none' }}
              />
            </div>
            <button className="btn-primary" onClick={() => { if (supportMsg.trim()) setSupportSent(true); }}>
              <span className="material-symbols-outlined" style={{ fontSize: 17 }}>send</span>
              Send Message
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
              <span className="material-symbols-outlined" style={{ fontSize: 14, color: 'var(--t3)' }}>chat</span>
              <span style={{ fontSize: 12, color: 'var(--t3)', fontWeight: 500 }}>Or reach us directly at @vunls</span>
            </div>
          </div>
        )}
      </BottomSheet>

      {/* Settings */}
      <BottomSheet open={activeSheet === 'settings'} onClose={() => setActiveSheet(null)} title="Settings">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {[
            { icon: 'notifications', label: 'Notifications', sub: 'Push & in-app alerts'   },
            { icon: 'dark_mode',     label: 'Appearance',    sub: 'Dark mode (active)'      },
            { icon: 'language',      label: 'Language',      sub: 'English'                 },
            { icon: 'privacy_tip',   label: 'Privacy',       sub: 'Data & security settings'},
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 6px', borderBottom: i < 3 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 34, height: 34, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 16, color: 'var(--t3)' }}>{s.icon}</span>
                </div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 600, color: '#f4f0ff', lineHeight: 1 }}>{s.label}</p>
                  <p style={{ fontSize: 11, color: 'var(--t3)', marginTop: 3, fontWeight: 500 }}>{s.sub}</p>
                </div>
              </div>
              <span className="material-symbols-outlined" style={{ fontSize: 18, color: 'var(--t3)' }}>chevron_right</span>
            </div>
          ))}
          <button className="btn-outline" style={{ marginTop: 12, color: '#ef4444', borderColor: 'rgba(239,68,68,0.2)' }}>
            <span className="material-symbols-outlined" style={{ fontSize: 17, color: '#ef4444' }}>logout</span>
            Log Out
          </button>
        </div>
      </BottomSheet>
    </div>
  );
}
