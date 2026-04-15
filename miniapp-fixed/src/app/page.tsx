'use client';
import { useRouter } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { useApp } from '@/context/AppContext';

const plans = [
  {
    id: 'starter', name: 'Starter', monthly: 4, weekly: 1.99,
    tagline: 'Perfect to get started',
    features: ['2 Accounts', '80+ Groups', 'Posts every 30 min', '1 Active Campaign', 'AI message variants'],
    popular: false, icon: 'flash_on',
  },
  {
    id: 'pro', name: 'Pro', monthly: 9, weekly: 3.49, badge: 'Most Popular',
    tagline: 'Best value for growth',
    features: ['4 Accounts', '180+ Groups', 'Posts every 15 min', '2 Active Campaigns', 'AI-written variants', 'Priority replacements', 'Fully automated'],
    popular: true, icon: 'rocket_launch',
  },
  {
    id: 'scale', name: 'Scale', monthly: 18, weekly: 5.99,
    tagline: 'For serious marketers',
    features: ['8 Accounts', '400+ Groups', 'Posts every 10 min', '3 Active Campaigns', 'Advanced rotation', 'Fast replacements'],
    popular: false, icon: 'trending_up',
  },
  {
    id: 'dominate', name: 'Dominate', monthly: 29, weekly: 8.99,
    tagline: 'Maximum reach & power',
    features: ['14 Accounts', '800+ Groups', 'Posts every 10 min', '5 Active Campaigns', 'Max reach system', 'Instant replacements', 'Priority support'],
    popular: false, icon: 'military_tech',
  },
];

/* Animated counter hook */
function useCounter(end: number, suffix: string, duration = 2000) {
  const [display, setDisplay] = useState('0');
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 4);
      const val = ease * end;
      if (end >= 1000000) setDisplay(`${(val / 1000000).toFixed(1)}M`);
      else if (end >= 1000) setDisplay(`${(val / 1000).toFixed(1)}k`);
      else setDisplay(`${val.toFixed(1)}`);
      if (t < 1) requestAnimationFrame(tick);
      else {
        if (end >= 1000000) setDisplay(`${(end / 1000000).toFixed(1)}M`);
        else if (end >= 1000) setDisplay(`${(end / 1000).toFixed(1)}k`);
        else setDisplay(`${end}`);
      }
    };
    requestAnimationFrame(tick);
  }, [end, duration]);
  return display + suffix;
}

const capabilities = [
  { icon: 'smart_toy',       label: 'AI Rewrite',    desc: 'Auto-rewrite ads',  color: '#8B5CF6' },
  { icon: 'speed',           label: 'Instant',       desc: 'Deploy in seconds', color: '#d0bcff' },
  { icon: 'shield',          label: '99.8% Up',      desc: 'Always running',    color: '#34D399' },
  { icon: 'currency_bitcoin',label: 'Crypto',        desc: 'BTC, ETH, USDT',    color: '#f59e0b' },
  { icon: 'visibility_off',  label: 'Stealth',       desc: 'Anti-detect',       color: '#a78bfa' },
  { icon: 'hub',             label: '800+ Groups',   desc: 'Global reach',      color: '#8B5CF6' },
];

export default function HomePage() {
  const router = useRouter();
  const { user } = useApp();
  const [billing, setBilling] = useState<'monthly' | 'weekly'>('monthly');
  const [expandedPlan, setExpandedPlan] = useState<string | null>('pro');

  const stat1 = useCounter(12400000, '+', 2400);
  const stat2 = useCounter(4200, '+', 2000);

  return (
    <div className="min-h-screen pb-36" style={{ background: '#020006' }}>
      {/* Ambient backgrounds */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none', zIndex: 0,
        background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,92,246,0.12) 0%, transparent 60%)',
      }} />
      <div style={{
        position: 'fixed', top: '40%', left: '50%', transform: 'translate(-50%, -50%)',
        width: 600, height: 600, borderRadius: '50%', pointerEvents: 'none', zIndex: 0,
        background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 55%)',
      }} />

      <div className="relative z-10 px-5">

        {/* ═══════ HERO SECTION ═══════ */}
        <div style={{ paddingTop: 48, textAlign: 'center' }}>

          {/* Logo */}
          <div className="anim-1" style={{ position: 'relative', display: 'inline-block', marginBottom: 28 }}>
            {/* Glow behind logo */}
            <div style={{
              position: 'absolute', inset: -20, borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(139,92,246,0.35) 0%, transparent 65%)',
              filter: 'blur(12px)', pointerEvents: 'none',
            }} />
            {/* Spinning ring */}
            <div style={{
              position: 'absolute', inset: -6, borderRadius: '50%',
              background: 'conic-gradient(from 0deg, rgba(139,92,246,0.6), rgba(208,188,255,0.2), transparent, rgba(139,92,246,0.6))',
              animation: 'spin 6s linear infinite', opacity: 0.7,
            }} />
            {/* Pulse ring */}
            <div style={{
              position: 'absolute', inset: -12, borderRadius: '50%',
              border: '1px solid rgba(139,92,246,0.12)',
              animation: 'ringPulse 3s ease-in-out infinite',
            }} />
            <div className="logo-circle" style={{ width: 76, height: 76, position: 'relative' }}>
              <img src="/logo.png" alt="RaveAds" />
            </div>
          </div>

          {/* Gradient tagline */}
          <h1 className="anim-2" style={{
            fontSize: 24, fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.2, marginBottom: 12,
            background: 'linear-gradient(135deg, #e0d4ff 0%, #c084fc 30%, #8B5CF6 60%, #a78bfa 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            filter: 'drop-shadow(0 0 20px rgba(139,92,246,0.45))',
          }}>
            #1 Telegram Ads Bot<br />with Highest Market Reach
          </h1>

          {/* Brand name */}
          <p className="anim-3" style={{
            fontSize: 38, fontWeight: 900, letterSpacing: '-0.05em', color: '#f4f0ff', lineHeight: 1, marginBottom: 12,
            textShadow: '0 0 40px rgba(139,92,246,0.2)',
          }}>
            RaveAds
          </p>

          {/* Subtitle */}
          <p className="anim-3" style={{ fontSize: 13, fontWeight: 500, color: 'var(--t3)', lineHeight: 1.6, maxWidth: 250, margin: '0 auto 28px' }}>
            Fully automated advertising engine.<br />Deploy across 800+ groups instantly.
          </p>

          {/* ── Live Stats ── */}
          <div className="anim-4 glass" style={{ display: 'flex', alignItems: 'stretch', padding: 0, overflow: 'hidden', marginBottom: 20 }}>
            {[
              { val: stat1, label: 'Messages' },
              { val: stat2, label: 'Users' },
              { val: '99.8%', label: 'Uptime' },
            ].map((s, i) => (
              <div key={i} style={{
                flex: 1, padding: '18px 6px', textAlign: 'center',
                borderRight: i < 2 ? '1px solid rgba(255,255,255,0.05)' : 'none',
              }}>
                <p style={{ fontSize: 19, fontWeight: 800, letterSpacing: '-0.03em', color: '#f4f0ff', lineHeight: 1, marginBottom: 5 }}>{s.val}</p>
                <p style={{ fontSize: 8, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--t3)' }}>{s.label}</p>
              </div>
            ))}
          </div>

          {/* ── Capabilities Grid ── */}
          <div className="anim-5" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 32 }}>
            {capabilities.map((c, i) => (
              <div key={i} className="glass-inset" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, padding: '14px 8px', textAlign: 'center' }}>
                <span className="material-symbols-outlined" style={{
                  fontSize: 20, color: c.color, fontVariationSettings: "'FILL' 1",
                }}>{c.icon}</span>
                <p style={{ fontSize: 11, fontWeight: 700, color: '#f4f0ff', lineHeight: 1 }}>{c.label}</p>
                <p style={{ fontSize: 9, color: 'var(--t3)', fontWeight: 500 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ═══════ PLANS SECTION ═══════ */}

        {/* Section header */}
        <div className="anim-6" style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.2), transparent)' }} />
          <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--t3)', whiteSpace: 'nowrap' }}>Choose Your Plan</p>
          <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.2), transparent)' }} />
        </div>

        {/* Billing Toggle */}
        <div className="anim-6" style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
          <div className="pill-toggle">
            {(['monthly', 'weekly'] as const).map((p) => (
              <button key={p} onClick={() => setBilling(p)} className={billing === p ? 'active' : ''}>
                {p}
                {p === 'weekly' && (
                  <span style={{ marginLeft: 6, fontSize: 9, color: '#34D399', background: 'rgba(52,211,153,0.12)', padding: '2px 6px', borderRadius: 99, fontWeight: 800 }}>
                    SAVE
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Plan Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {plans.map((plan, idx) => {
            const price = billing === 'monthly' ? plan.monthly : plan.weekly;
            const isExpanded = expandedPlan === plan.id;

            return (
              <div
                key={plan.id}
                className={`anim-${Math.min(idx + 7, 8)} ${plan.popular ? 'glass-purple' : 'glass'}`}
                onClick={() => setExpandedPlan(isExpanded ? null : plan.id)}
                style={{
                  padding: isExpanded ? '22px 22px 24px' : '16px 20px',
                  position: 'relative', overflow: 'hidden', cursor: 'pointer',
                  transition: 'all 0.35s cubic-bezier(.22,1,.36,1)',
                }}
              >
                {/* Glow for popular */}
                {plan.popular && (
                  <div style={{ position: 'absolute', top: -40, right: -40, width: 140, height: 140, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%)', pointerEvents: 'none' }} />
                )}

                {/* Header row */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', zIndex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{
                      width: 42, height: 42, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      background: plan.popular ? 'rgba(139,92,246,0.22)' : 'rgba(255,255,255,0.04)',
                      border: `1px solid ${plan.popular ? 'rgba(139,92,246,0.35)' : 'rgba(255,255,255,0.07)'}`,
                      transition: 'all 0.3s',
                    }}>
                      <span className="material-symbols-outlined" style={{
                        fontSize: 20, color: plan.popular ? '#d0bcff' : 'var(--t3)',
                        fontVariationSettings: plan.popular ? "'FILL' 1" : "'FILL' 0",
                      }}>{plan.icon}</span>
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <p style={{ fontSize: 16, fontWeight: 700, color: '#f4f0ff', lineHeight: 1 }}>{plan.name}</p>
                        {plan.badge && (
                          <span style={{ fontSize: 8, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#d0bcff', background: 'rgba(139,92,246,0.2)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: 99, padding: '2px 8px' }}>
                            {plan.badge}
                          </span>
                        )}
                      </div>
                      <p style={{ fontSize: 11, color: 'var(--t3)', marginTop: 4, fontWeight: 500 }}>{plan.tagline}</p>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', display: 'flex', alignItems: 'baseline', gap: 1 }}>
                    <span style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.03em', color: '#f4f0ff', lineHeight: 1 }}>
                      ${price.toFixed(2)}
                    </span>
                    <span style={{ fontSize: 10, fontWeight: 600, color: 'var(--t3)' }}>
                      /{billing === 'monthly' ? 'mo' : 'wk'}
                    </span>
                  </div>
                </div>

                {/* Expanded content */}
                {isExpanded && (
                  <div style={{
                    marginTop: 18, position: 'relative', zIndex: 1,
                    animation: 'fadeInUp 0.3s cubic-bezier(.22,1,.36,1) both',
                  }}>
                    <div style={{ height: 1, background: plan.popular ? 'rgba(139,92,246,0.2)' : 'rgba(255,255,255,0.06)', marginBottom: 16 }} />
                    <ul style={{ listStyle: 'none', marginBottom: 18, display: 'flex', flexDirection: 'column', gap: 9 }}>
                      {plan.features.map((f, i) => (
                        <li key={i} style={{
                          display: 'flex', alignItems: 'center', gap: 10,
                          animation: `fadeInUp 0.3s cubic-bezier(.22,1,.36,1) ${0.05 * i}s both`,
                        }}>
                          <span className="material-symbols-outlined" style={{ fontSize: 14, color: plan.popular ? '#8B5CF6' : '#34D399', fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                          <span style={{ fontSize: 13, fontWeight: 500, color: 'rgba(240,235,255,0.8)' }}>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={(e) => { e.stopPropagation(); router.push(`/checkout?plan=${plan.id}&billing=${billing}&wallet=${user?.walletBalance ?? 0}`); }}
                      className={plan.popular ? 'btn-white' : 'btn-outline'}
                    >
                      Get Started — ${price.toFixed(2)}/{billing === 'monthly' ? 'mo' : 'wk'}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ── Trust Footer ── */}
        <div className="anim-8" style={{ textAlign: 'center', marginTop: 28, paddingBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, marginBottom: 14 }}>
            {['🔒 Encrypted', '⚡ Instant', '🌍 Global'].map((t, i) => (
              <span key={i} style={{ fontSize: 10, fontWeight: 600, color: 'var(--t3)', letterSpacing: '0.02em' }}>{t}</span>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <span className="material-symbols-outlined" style={{ fontSize: 13, color: '#34D399', fontVariationSettings: "'FILL' 1" }}>verified_user</span>
            <span style={{ fontSize: 10, fontWeight: 600, color: 'var(--t3)' }}>Crypto payments · Cancel anytime · Instant activation</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes ringPulse {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.2); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
