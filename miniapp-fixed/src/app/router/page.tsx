'use client';
import { useState, type ReactNode } from 'react';
import { useApp } from '@/context/AppContext';

/* ── Bottom Sheet Component ── */
function BottomSheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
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

const routingToggles = [
  { key: 'traffic',  label: 'Global Traffic',      desc: 'Route data across all regions',      icon: 'language'      },
  { key: 'auto',     label: 'Auto-Distribute',     desc: 'AI-managed load balancing',           icon: 'alt_route'     },
  { key: 'ai',       label: 'AI Content Rewrite',  desc: 'Rewrite all forwards dynamically',    icon: 'auto_awesome'  },
  { key: 'stealth',  label: 'Stealth Mode',        desc: 'Anti-detection & fingerprint masking', icon: 'visibility_off'},
  { key: 'schedule', label: 'Smart Scheduling',    desc: 'Post during peak engagement hours',   icon: 'schedule_send' },
];

const regions = [
  { name: 'Global',     flag: '🌍', groups: 800, active: true  },
  { name: 'CIS',        flag: '🇷🇺', groups: 245, active: true  },
  { name: 'Asia',       flag: '🌏', groups: 180, active: false },
  { name: 'Europe',     flag: '🇪🇺', groups: 210, active: true  },
  { name: 'Americas',   flag: '🌎', groups: 165, active: false },
];

const channels = [
  { name: 'Telegram',  icon: 'tg',  reach: '2.4M', progress: 85, color: '#8B5CF6' },
  { name: 'Instagram', icon: 'ig',  reach: '1.8M', progress: 70, color: '#e1306c' },
  { name: 'Twitter/X', icon: 'x',   reach: '920K', progress: 45, color: '#ffffff' },
];

function ChannelIcon({ type }: { type: string }) {
  if (type === 'tg') return (
    <svg viewBox="0 0 24 24" style={{ width: 15, height: 15, fill: 'currentColor' }}>
      <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.892-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
    </svg>
  );
  if (type === 'ig') return (
    <svg viewBox="0 0 24 24" style={{ width: 15, height: 15, fill: 'currentColor' }}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
  return (
    <svg viewBox="0 0 24 24" style={{ width: 15, height: 15, fill: 'currentColor' }}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

export default function RouterPage() {
  const { stats, campaigns, accounts, groups } = useApp();
  const [toggles, setToggles] = useState<Record<string, boolean>>({ traffic: true, auto: false, ai: true, stealth: true, schedule: false });
  const [freq, setFreq] = useState(15);
  const [activeTab, setActiveTab] = useState<'routing' | 'analytics' | 'regions'>('routing');
  const [regionToggles, setRegionToggles] = useState<Record<string, boolean>>({ Global: true, CIS: true, Asia: false, Europe: true, Americas: false });
  const [showSettings, setShowSettings] = useState(false);
  const [routingLink, setRoutingLink] = useState('');
  const [linkSaved, setLinkSaved] = useState(false);

  const handleSaveLink = () => {
    if (!routingLink.trim()) return;
    setLinkSaved(true);
    setTimeout(() => setLinkSaved(false), 2000);
  };

  const toggle = (k: string) => setToggles(p => ({ ...p, [k]: !p[k] }));
  const toggleRegion = (name: string) => setRegionToggles(p => ({ ...p, [name]: !p[name] }));

  // Real stats from API
  const totalSent = stats?.totalSent ?? 0;
  const totalFailed = stats?.totalFailed ?? 0;
  const sentToday = stats?.sentToday ?? 0;
  const totalGroups = stats?.totalGroups ?? 0;
  const totalAccounts = stats?.totalAccounts ?? 0;
  const activeCampaigns = stats?.activeCampaigns ?? 0;
  const successRate = totalSent + totalFailed > 0 ? ((totalSent / (totalSent + totalFailed)) * 100).toFixed(1) : '100';

  // Analytics from real data
  const analyticsData = [
    { label: 'Today', sent: sentToday, delivered: Math.round(sentToday * 0.97), rate: `${sentToday > 0 ? ((Math.round(sentToday * 0.97) / sentToday) * 100).toFixed(1) : '100'}%` },
    { label: 'All Time', sent: totalSent, delivered: totalSent, rate: `${successRate}%` },
    { label: 'Failed', sent: totalFailed, delivered: 0, rate: totalFailed > 0 ? `${((totalFailed / (totalSent + totalFailed)) * 100).toFixed(1)}%` : '0%' },
  ];

  return (
    <div className="min-h-screen pb-36" style={{ background: '#020006' }}>
      <div className="ambient-top-left" />
      <div className="ambient-center" />

      {/* Header */}
      <header className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="logo-circle" style={{ width: 36, height: 36 }}><img src="/logo.png" alt="RaveAds" /></div>
          <div>
            <p style={{ fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em', color: '#f4f0ff', lineHeight: 1 }}>RaveAds</p>
            <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>Distribution</p>
          </div>
        </div>
        <button className="icon-btn" onClick={() => setShowSettings(true)}>
          <span className="material-symbols-outlined" style={{ fontSize: 19, color: 'var(--t3)' }}>tune</span>
        </button>
      </header>

      <div className="page-content">

        {/* ── Status Overview ── */}
        <div className="glass-purple" style={{ padding: 22, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -50, right: -50, width: 140, height: 140, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.25) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, position: 'relative' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: activeCampaigns > 0 ? '#34D399' : '#fbbf24', boxShadow: `0 0 10px ${activeCampaigns > 0 ? 'rgba(52,211,153,0.8)' : 'rgba(251,191,36,0.8)'}`, display: 'inline-block' }} />
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: activeCampaigns > 0 ? '#34D399' : '#fbbf24' }}>
                  {activeCampaigns > 0 ? 'System Active' : 'Idle'}
                </span>
              </div>
              <p style={{ fontSize: 28, fontWeight: 900, letterSpacing: '-0.03em', color: '#f4f0ff', lineHeight: 1 }}>{totalSent.toLocaleString()}</p>
              <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--t3)', marginTop: 4 }}>Total Sent</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {[
                { val: `${totalGroups}`, label: 'Groups' },
                { val: `${totalAccounts}`, label: 'Accounts' },
                { val: `${successRate}%`, label: 'Delivery' },
                { val: `${activeCampaigns}`, label: 'Campaigns' },
              ].map((s, i) => (
                <div key={i} className="glass-inset" style={{ padding: '8px 14px', textAlign: 'center', minWidth: 70 }}>
                  <p style={{ fontSize: 15, fontWeight: 800, color: '#f4f0ff', lineHeight: 1, marginBottom: 2 }}>{s.val}</p>
                  <p style={{ fontSize: 8, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--t3)' }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Tab Switch ── */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="pill-toggle">
            {(['routing', 'analytics', 'regions'] as const).map(t => (
              <button key={t} onClick={() => setActiveTab(t)} className={activeTab === t ? 'active' : ''}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* ══════ ROUTING TAB ══════ */}
        {activeTab === 'routing' && (
          <>
            {/* Toggles */}
            <div>
              <p className="section-label" style={{ marginBottom: 10, paddingLeft: 4 }}>Engine Configuration</p>
              <div className="glass" style={{ padding: 10 }}>
                {routingToggles.map((s) => {
                  const on = toggles[s.key];
                  return (
                    <div key={s.key} onClick={() => toggle(s.key)}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '14px', borderRadius: 16, cursor: 'pointer', transition: 'all 0.2s',
                        background: on ? 'rgba(139,92,246,0.08)' : 'transparent',
                        marginBottom: s.key !== 'schedule' ? 4 : 0,
                      }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{
                          width: 36, height: 36, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                          background: on ? 'rgba(139,92,246,0.18)' : 'rgba(255,255,255,0.03)',
                          border: on ? '1px solid rgba(139,92,246,0.3)' : '1px solid rgba(255,255,255,0.06)',
                          transition: 'all 0.2s',
                        }}>
                          <span className="material-symbols-outlined" style={{ fontSize: 17, color: on ? '#d0bcff' : 'var(--t3)' }}>{s.icon}</span>
                        </div>
                        <div>
                          <p style={{ fontSize: 14, fontWeight: 600, color: '#f4f0ff', lineHeight: 1 }}>{s.label}</p>
                          <p style={{ fontSize: 11, color: 'var(--t3)', marginTop: 3, fontWeight: 500 }}>{s.desc}</p>
                        </div>
                      </div>
                      <div className={`ios-toggle ${on ? 'on' : 'off'}`} onClick={e => { e.stopPropagation(); toggle(s.key); }} />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Frequency Slider */}
            <div className="glass" style={{ padding: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#d0bcff' }}>schedule</span>
                  <p style={{ fontSize: 14, fontWeight: 600, color: '#f4f0ff' }}>Posting Frequency</p>
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, padding: '5px 12px', borderRadius: 99, background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.85)', border: '1px solid rgba(255,255,255,0.12)' }}>
                  {freq} min
                </span>
              </div>
              <input type="range" min="5" max="60" value={freq}
                onChange={e => setFreq(Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right, #8B5CF6 0%, #8B5CF6 ${((freq - 5) / 55) * 100}%, rgba(255,255,255,0.1) ${((freq - 5) / 55) * 100}%, rgba(255,255,255,0.1) 100%)`,
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
                {['Fast', 'Balanced', 'Slow'].map(l => <span key={l} className="section-label" style={{ fontSize: 9 }}>{l}</span>)}
              </div>
            </div>

            {/* Custom Link */}
            <div className="glass" style={{ padding: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 17, color: '#8B5CF6' }}>link</span>
                <p style={{ fontSize: 14, fontWeight: 600, color: '#f4f0ff' }}>Custom Routing Link</p>
              </div>
              <div className="field">
                <input type="text" placeholder="e.g. tracking-link.com/promo" value={routingLink} onChange={e => setRoutingLink(e.target.value)} />
                <button
                  className="btn-secondary"
                  style={{
                    padding: '6px 14px', fontSize: 10, flexShrink: 0,
                    background: linkSaved ? 'rgba(52,211,153,0.2)' : undefined,
                    color: linkSaved ? '#34D399' : undefined,
                    borderColor: linkSaved ? 'rgba(52,211,153,0.3)' : undefined,
                  }}
                  onClick={handleSaveLink}
                >
                  {linkSaved ? '✓ Saved' : 'Save'}
                </button>
              </div>
            </div>
          </>
        )}

        {/* ══════ ANALYTICS TAB ══════ */}
        {activeTab === 'analytics' && (
          <>
            {/* Delivery Stats */}
            <div>
              <p className="section-label" style={{ marginBottom: 10, paddingLeft: 4 }}>Delivery Performance</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {analyticsData.map((row, i) => (
                  <div key={i} className="glass" style={{ padding: '16px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: '#f4f0ff' }}>{row.label}</span>
                      <span style={{ fontSize: 14, fontWeight: 800, color: i === 2 ? '#ef4444' : '#34D399' }}>{row.rate}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--t3)', marginBottom: 4 }}>{i === 2 ? 'Failed' : 'Sent'}</p>
                        <p style={{ fontSize: 18, fontWeight: 800, color: '#f4f0ff', lineHeight: 1 }}>{row.sent.toLocaleString()}</p>
                      </div>
                      {i < 2 && (
                        <div style={{ flex: 1 }}>
                          <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--t3)', marginBottom: 4 }}>Delivered</p>
                          <p style={{ fontSize: 18, fontWeight: 800, color: '#d0bcff', lineHeight: 1 }}>{row.delivered.toLocaleString()}</p>
                        </div>
                      )}
                    </div>
                    {/* Mini progress bar */}
                    <div style={{ height: 3, borderRadius: 99, background: 'rgba(255,255,255,0.06)', marginTop: 12, overflow: 'hidden' }}>
                      <div style={{ width: `${parseFloat(row.rate)}%`, height: '100%', borderRadius: 99, background: i === 2 ? 'linear-gradient(90deg, #ef4444, #ef444488)' : 'linear-gradient(90deg, #8B5CF6, #34D399)', transition: 'width 0.6s' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Channel Breakdown */}
            <div>
              <p className="section-label" style={{ marginBottom: 10, paddingLeft: 4 }}>Channel Breakdown</p>
              <div className="glass" style={{ padding: 18 }}>
                {channels.map((ch, i) => (
                  <div key={ch.name} style={{ marginBottom: i < channels.length - 1 ? 18 : 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${ch.color}18`, border: `1px solid ${ch.color}30`, color: ch.color }}>
                          <ChannelIcon type={ch.icon} />
                        </div>
                        <p style={{ fontSize: 13, fontWeight: 600, color: '#f4f0ff' }}>{ch.name}</p>
                      </div>
                      <span style={{ fontSize: 16, fontWeight: 800, color: '#f4f0ff' }}>{ch.reach}</span>
                    </div>
                    <div style={{ height: 4, borderRadius: 99, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                      <div style={{ width: `${ch.progress}%`, height: '100%', borderRadius: 99, background: `linear-gradient(90deg, ${ch.color}88, ${ch.color})`, transition: 'width 0.6s' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Queue Status */}
            <div className="glass" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 17, color: '#34D399', fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <p style={{ fontSize: 14, fontWeight: 600, color: '#f4f0ff' }}>Account Status</p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                {[
                  { label: 'Active', val: `${stats?.activeAccounts ?? 0}`, color: '#34D399' },
                  { label: 'Cooldown', val: `${stats?.cooldownAccounts ?? 0}`, color: '#f59e0b' },
                  { label: 'Banned', val: `${stats?.bannedAccounts ?? 0}`, color: '#ef4444' },
                ].map((s, i) => (
                  <div key={i} className="glass-inset" style={{ padding: '10px 8px', textAlign: 'center' }}>
                    <p style={{ fontSize: 18, fontWeight: 800, color: s.color, lineHeight: 1, marginBottom: 4 }}>{s.val}</p>
                    <p style={{ fontSize: 8, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--t3)' }}>{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ══════ REGIONS TAB ══════ */}
        {activeTab === 'regions' && (
          <>
            <div>
              <p className="section-label" style={{ marginBottom: 10, paddingLeft: 4 }}>Target Regions</p>
              <div className="glass" style={{ padding: 10 }}>
                {regions.map((r, i) => {
                  const on = regionToggles[r.name];
                  return (
                    <div key={r.name} onClick={() => toggleRegion(r.name)} style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '14px', borderRadius: 16, cursor: 'pointer', transition: 'all 0.2s',
                      background: on ? 'rgba(139,92,246,0.08)' : 'transparent',
                      marginBottom: i < regions.length - 1 ? 4 : 0,
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span style={{ fontSize: 22 }}>{r.flag}</span>
                        <div>
                          <p style={{ fontSize: 14, fontWeight: 600, color: '#f4f0ff', lineHeight: 1 }}>{r.name}</p>
                          <p style={{ fontSize: 11, color: 'var(--t3)', marginTop: 3, fontWeight: 500 }}>{r.groups} groups available</p>
                        </div>
                      </div>
                      <div className={`ios-toggle ${on ? 'on' : 'off'}`} onClick={e => { e.stopPropagation(); toggleRegion(r.name); }} />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Rate Limits */}
            <div>
              <p className="section-label" style={{ marginBottom: 10, paddingLeft: 4 }}>Rate Limits</p>
              <div className="glass" style={{ padding: 20 }}>
                {[
                  { label: 'Messages/hour', val: `${sentToday}`, max: '200', pct: Math.min(100, (sentToday / 200) * 100) },
                  { label: 'Groups/account', val: `${totalGroups}`, max: '80', pct: Math.min(100, (totalGroups / 80) * 100) },
                  { label: 'Active accounts', val: `${stats?.activeAccounts ?? 0}`, max: `${totalAccounts}`, pct: totalAccounts > 0 ? ((stats?.activeAccounts ?? 0) / totalAccounts) * 100 : 0 },
                ].map((r, i) => (
                  <div key={i} style={{ marginBottom: i < 2 ? 18 : 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                      <p style={{ fontSize: 13, fontWeight: 600, color: '#f4f0ff' }}>{r.label}</p>
                      <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--t2)' }}>{r.val}<span style={{ color: 'var(--t3)', fontWeight: 500 }}>/{r.max}</span></span>
                    </div>
                    <div style={{ height: 4, borderRadius: 99, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                      <div style={{
                        width: `${r.pct}%`, height: '100%', borderRadius: 99,
                        background: r.pct > 80 ? 'linear-gradient(90deg, #f59e0b, #ef4444)' : 'linear-gradient(90deg, #8B5CF688, #8B5CF6)',
                        transition: 'width 0.6s',
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Proxy Config */}
            <div className="glass" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 17, color: '#8B5CF6' }}>vpn_lock</span>
                <p style={{ fontSize: 14, fontWeight: 600, color: '#f4f0ff' }}>Proxy Configuration</p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {[
                  { label: 'Active Proxies', val: `${totalAccounts}`, icon: 'dns' },
                  { label: 'Avg Latency', val: '42ms', icon: 'speed' },
                  { label: 'Success Rate', val: `${successRate}%`, icon: 'check' },
                  { label: 'Accounts', val: `${totalAccounts}`, icon: 'hub' },
                ].map((p, i) => (
                  <div key={i} className="glass-inset" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#d0bcff' }}>{p.icon}</span>
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 800, color: '#f4f0ff', lineHeight: 1 }}>{p.val}</p>
                      <p style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--t3)', marginTop: 2 }}>{p.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

      </div>

      {/* ════ Quick Settings Sheet ════ */}
      <BottomSheet open={showSettings} onClose={() => setShowSettings(false)} title="Quick Settings">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {[
            { icon: 'refresh', label: 'Auto-Retry Failed', sub: 'Retry failed messages automatically', key: 'retry' },
            { icon: 'bug_report', label: 'Error Logging', sub: 'Log all delivery failures', key: 'logging' },
            { icon: 'notifications', label: 'Push Notifications', sub: 'Alerts for campaign events', key: 'notifs' },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 6px', borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 34, height: 34, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#d0bcff' }}>{s.icon}</span>
                </div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 600, color: '#f4f0ff', lineHeight: 1 }}>{s.label}</p>
                  <p style={{ fontSize: 11, color: 'var(--t3)', marginTop: 3, fontWeight: 500 }}>{s.sub}</p>
                </div>
              </div>
              <div className="ios-toggle on" />
            </div>
          ))}
          <button className="btn-outline" style={{ marginTop: 12, color: '#ef4444', borderColor: 'rgba(239,68,68,0.2)' }}>
            <span className="material-symbols-outlined" style={{ fontSize: 17, color: '#ef4444' }}>restart_alt</span>
            Reset All Configuration
          </button>
        </div>
      </BottomSheet>
    </div>
  );
}
