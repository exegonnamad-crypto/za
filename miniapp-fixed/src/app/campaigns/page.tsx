'use client';
import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { api } from '@/lib/api';

const markets = [
  { id: 'all', label: 'General', icon: 'public' },
  { id: 'instagram', label: 'Instagram', svg: true },
  { id: 'telegram', label: 'Telegram', tg: true },
  { id: 'exchangers', label: 'Exchangers', icon: 'currency_exchange' },
];

function MarketIcon({ m }: { m: typeof markets[0] }) {
  if (m.svg) return (
    <svg viewBox="0 0 24 24" style={{ width: 16, height: 16, fill: 'currentColor', flexShrink: 0 }}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
  if (m.tg) return (
    <svg viewBox="0 0 24 24" style={{ width: 16, height: 16, fill: 'currentColor', flexShrink: 0 }}>
      <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.892-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
    </svg>
  );
  return <span className="material-symbols-outlined" style={{ fontSize: 16, flexShrink: 0 }}>{m.icon}</span>;
}

/* ── Bottom Sheet Component ── */
function BottomSheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(0,0,0,0.6)',
      backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)',
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
      animation: 'fadeIn 0.2s ease',
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        width: '100%', maxWidth: 430, maxHeight: '80dvh',
        background: 'linear-gradient(180deg, rgba(18,12,30,0.98) 0%, rgba(6,2,14,0.99) 100%)',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '28px 28px 0 0',
        padding: '12px 20px 32px',
        overflowY: 'auto',
        animation: 'slideUp 0.3s cubic-bezier(.32,.72,.24,1)',
      }}>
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
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
      `}</style>
    </div>
  );
}

export default function CampaignsPage() {
  const { campaigns, accounts, groups, logs, refreshCampaigns, refreshLogs, loading, user } = useApp();
  const [ai, setAi] = useState(false);
  const [msg, setMsg] = useState('');
  const [link, setLink] = useState('');
  const [market, setMarket] = useState('telegram');
  const [deployed, setDeployed] = useState(false);
  const [deploying, setDeploying] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showMedia, setShowMedia] = useState(false);
  const [error, setError] = useState('');

  // Fetch logs on mount
  useEffect(() => {
    if (user) refreshLogs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const handleDeploy = async () => {
    if (!link.trim() && !msg.trim()) return;
    setDeploying(true);
    setError('');
    try {
      // Find active account IDs
      const activeAccounts = accounts.filter(a => a.status === 'connected').map(a => a._id);
      // Find active group IDs
      const activeGroups = groups.filter(g => g.isTarget !== false).map(g => g._id);

      await api.post('/api/campaigns', {
        name: link || msg.slice(0, 40),
        message: msg || link,
        groupIds: activeGroups,
        accountIds: activeAccounts,
        postsPerDay: 3,
        intervalMinutes: 15,
        batchSize: 5,
        status: 'active',
        startAt: new Date().toISOString(),
      });

      await refreshCampaigns();
      await refreshLogs();
      setDeployed(true);
      setMsg('');
      setLink('');
      setTimeout(() => setDeployed(false), 3000);
    } catch (e: any) {
      setError(e.message || 'Failed to create campaign');
    } finally {
      setDeploying(false);
    }
  };

  const toggleCampaign = async (id: string, currentStatus: string) => {
    try {
      const endpoint = currentStatus === 'active' ? 'pause' : 'start';
      await api.post(`/api/campaigns/${id}/${endpoint}`, {});
      await refreshCampaigns();
    } catch (e: any) {
      setError(e.message);
    }
  };

  const handleAiEnhance = async () => {
    setAi(!ai);
    if (!ai && msg.trim()) {
      try {
        const res = await api.post<{ variants: string[] }>('/api/ai/rewrite', { message: msg, count: 1 });
        if (res.variants?.[0]) setMsg(res.variants[0]);
      } catch {
        // Fallback: simple local enhancement
        setMsg(prev => `🔥 ${prev} — Don't miss out! Limited time only. 🚀`);
      }
    }
  };

  // Map campaigns to history display format
  const historyData = campaigns.map(c => ({
    id: c._id,
    name: c.name,
    market: 'Telegram',
    sent: c.stats?.sent ?? 0,
    failed: c.stats?.failed ?? 0,
    date: new Date(c.createdAt).toLocaleDateString(),
    status: c.status === 'running' ? 'active' : c.status,
  }));

  // Map logs to live log format
  const liveLogs = logs.slice(0, 5).map(l => ({
    group: l.targetName || 'Unknown',
    account: 'Acc',
    type: l.status === 'sent' ? 'Forward' : 'Failed',
    time: timeAgo(l.sentAt ?? ''),
    active: l.sentAt ? Date.now() - new Date(l.sentAt).getTime() < 120000 : false,
  }));

  // Fallback if no real logs yet
  const displayLogs = liveLogs.length > 0 ? liveLogs : [
    { group: 'No activity yet', account: '—', type: '—', time: '—', active: false },
  ];

  return (
    <div className="min-h-screen pb-36" style={{ background: '#020006' }}>
      <div className="ambient-top-left" style={{ right: -60, left: 'auto' }} />
      <div className="ambient-center" />

      {/* Header */}
      <header className="page-header">
        <div className="brand" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="logo-circle" style={{ width: 36, height: 36 }}><img src="/logo.png" alt="RaveAds" /></div>
          <div>
            <p className="brand-name" style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em', color: '#f4f0ff', lineHeight: 1 }}>RaveAds</p>
            <p className="brand-sub" style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>Deploy</p>
          </div>
        </div>
        <button className="icon-btn" onClick={() => setShowHistory(true)}>
          <span className="material-symbols-outlined" style={{ fontSize: 19, color: 'var(--t3)' }}>history</span>
        </button>
      </header>

      <div className="page-content">

        {/* Error Banner */}
        {error && (
          <div className="glass" style={{ padding: '12px 16px', marginBottom: 12, border: '1px solid rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.08)' }}>
            <p style={{ fontSize: 12, color: '#ef4444', fontWeight: 600 }}>{error}</p>
          </div>
        )}

        {/* Campaign Form */}
        <div className="glass" style={{ padding: 22 }}>

          {/* Post Link */}
          <p className="section-label" style={{ marginBottom: 8 }}>Source Post Link</p>
          <div className="field" style={{ marginBottom: 20 }}>
            <span className="material-symbols-outlined" style={{ fontSize: 17, color: 'var(--t3)' }}>link</span>
            <input type="text" placeholder="https://t.me/channel/1234" value={link} onChange={e => setLink(e.target.value)} />
          </div>

          {/* Message */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <p className="section-label">Custom Message</p>
            <button
              onClick={handleAiEnhance}
              className={ai ? 'btn-secondary' : 'btn-ghost'}
              style={{ padding: '6px 12px', fontSize: 10 }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 13 }}>auto_awesome</span>
              AI Enhance
            </button>
          </div>

          <div className="glass-inset" style={{ borderRadius: 14, overflow: 'hidden', marginBottom: 20, padding: 0 }}>
            <textarea
              rows={3} maxLength={500} value={msg} onChange={e => setMsg(e.target.value)}
              placeholder="Add your promotional text here..."
              style={{ width: '100%', background: 'transparent', border: 'none', outline: 'none', padding: '14px 16px', fontSize: 13, fontWeight: 500, color: '#f4f0ff', resize: 'none', fontFamily: 'inherit' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 14px 12px' }}>
              <button className="btn-ghost" style={{ padding: '5px 12px', fontSize: 10 }} onClick={() => setShowMedia(true)}>
                <span className="material-symbols-outlined" style={{ fontSize: 13 }}>attach_file</span>
                Media
              </button>
              <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--t3)' }}>{msg.length}/500</span>
            </div>
          </div>

          {/* Markets */}
          <p className="section-label" style={{ marginBottom: 10 }}>Target Markets</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 20 }}>
            {markets.map((m) => {
              const active = market === m.id;
              return (
                <button key={m.id} onClick={() => setMarket(m.id)}
                  className={`market-btn ${active ? 'active' : ''}`}
                >
                  <MarketIcon m={m} />
                  {m.label}
                </button>
              );
            })}
          </div>

          {/* Deploy */}
          <button
            className="btn-primary"
            onClick={handleDeploy}
            disabled={deploying || loading}
            style={{
              opacity: deploying ? 0.7 : 1,
              background: deployed ? 'linear-gradient(135deg, #059669, #34D399)' : undefined,
            }}
          >
            {deploying ? (
              <>
                <div style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                Deploying...
              </>
            ) : deployed ? (
              <>
                <span className="material-symbols-outlined" style={{ fontSize: 17 }}>check_circle</span>
                Campaign Live!
              </>
            ) : (
              <>
                <span className="material-symbols-outlined" style={{ fontSize: 17 }}>rocket_launch</span>
                Deploy Campaign
              </>
            )}
          </button>
        </div>

        {/* Live Logs */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, paddingLeft: 4 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#fff', boxShadow: '0 0 8px rgba(255,255,255,0.9)', display: 'inline-block', animation: 'pulse 2s infinite' }} />
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>Live Forwarding Logs</p>
          </div>
          <div className="glass" style={{ padding: 10 }}>
            {displayLogs.map((log, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '12px 14px', borderRadius: 14, marginBottom: i < displayLogs.length - 1 ? 6 : 0,
                background: log.active ? 'rgba(139,92,246,0.09)' : 'transparent',
                border: log.active ? '1px solid rgba(139,92,246,0.22)' : '1px solid transparent',
                transition: 'all 0.2s',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: log.active ? 'rgba(139,92,246,0.18)' : 'rgba(255,255,255,0.04)', border: `1px solid ${log.active ? 'rgba(139,92,246,0.3)' : 'rgba(255,255,255,0.06)'}` }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 15, color: log.active ? '#d0bcff' : 'var(--t3)' }}>
                      {log.type === 'Forward' ? 'forward' : log.type === 'Failed' ? 'error' : 'auto_awesome'}
                    </span>
                  </div>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#f4f0ff', lineHeight: 1 }}>{log.group}</p>
                    <p style={{ fontSize: 11, color: 'var(--t3)', marginTop: 3, fontWeight: 500 }}>{log.account} · {log.type}</p>
                  </div>
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, color: log.active ? '#8B5CF6' : 'var(--t3)' }}>{log.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ════ History Sheet ════ */}
      <BottomSheet open={showHistory} onClose={() => setShowHistory(false)} title="Campaign History">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {historyData.length === 0 ? (
            <p style={{ fontSize: 13, color: 'var(--t3)', textAlign: 'center', padding: 20 }}>No campaigns yet. Deploy your first one!</p>
          ) : historyData.map((h, i) => (
            <div key={i} className="glass-inset" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderRadius: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  background: h.status === 'active' ? 'rgba(52,211,153,0.12)' : h.status === 'paused' ? 'rgba(251,191,36,0.12)' : 'rgba(139,92,246,0.12)',
                  border: `1px solid ${h.status === 'active' ? 'rgba(52,211,153,0.3)' : h.status === 'paused' ? 'rgba(251,191,36,0.3)' : 'rgba(139,92,246,0.2)'}`,
                }}>
                  <span className="material-symbols-outlined" style={{
                    fontSize: 15,
                    color: h.status === 'active' ? '#34D399' : h.status === 'paused' ? '#fbbf24' : '#d0bcff',
                  }}>
                    {h.status === 'active' ? 'play_arrow' : h.status === 'paused' ? 'pause' : 'check_circle'}
                  </span>
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#f4f0ff', lineHeight: 1 }}>{h.name}</p>
                  <p style={{ fontSize: 11, color: 'var(--t3)', marginTop: 3, fontWeight: 500 }}>{h.sent} sent · {h.failed} failed · {h.date}</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {(h.status === 'active' || h.status === 'paused') && (
                  <button
                    onClick={() => toggleCampaign(h.id, h.status)}
                    className="btn-ghost"
                    style={{ padding: '4px 8px', fontSize: 9 }}
                  >
                    {h.status === 'active' ? 'Pause' : 'Start'}
                  </button>
                )}
                <span style={{
                  fontSize: 9, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', padding: '3px 8px', borderRadius: 99,
                  color: h.status === 'active' ? '#34D399' : h.status === 'paused' ? '#fbbf24' : 'var(--t3)',
                  background: h.status === 'active' ? 'rgba(52,211,153,0.1)' : h.status === 'paused' ? 'rgba(251,191,36,0.1)' : 'rgba(255,255,255,0.04)',
                }}>{h.status}</span>
              </div>
            </div>
          ))}
        </div>
      </BottomSheet>

      {/* ════ Media Sheet ════ */}
      <BottomSheet open={showMedia} onClose={() => setShowMedia(false)} title="Attach Media">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <p style={{ fontSize: 13, color: 'var(--t2)', fontWeight: 500 }}>Add images or videos to your campaign post.</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[
              { icon: 'image', label: 'Image', desc: 'JPG, PNG, WebP' },
              { icon: 'videocam', label: 'Video', desc: 'MP4, GIF' },
            ].map((m, i) => (
              <div key={i} className="glass-inset" style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                padding: '24px 16px', borderRadius: 16, cursor: 'pointer',
                border: '1px dashed rgba(139,92,246,0.25)',
              }}>
                <span className="material-symbols-outlined" style={{ fontSize: 28, color: '#d0bcff' }}>{m.icon}</span>
                <p style={{ fontSize: 13, fontWeight: 600, color: '#f4f0ff' }}>{m.label}</p>
                <p style={{ fontSize: 10, color: 'var(--t3)', fontWeight: 500 }}>{m.desc}</p>
              </div>
            ))}
          </div>
          <button className="btn-outline" onClick={() => setShowMedia(false)}>
            <span className="material-symbols-outlined" style={{ fontSize: 17 }}>upload</span>
            Upload from Device
          </button>
        </div>
      </BottomSheet>

      <style jsx>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

// Helper: time ago
function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
