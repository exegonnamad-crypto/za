'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';
import { api } from '@/lib/api';

const PLANS: Record<string, { name: string; monthly: number; weekly: number }> = {
  starter:  { name: 'Starter',  monthly: 4,   weekly: 1.99 },
  pro:      { name: 'Pro',      monthly: 9,   weekly: 3.49 },
  scale:    { name: 'Scale',    monthly: 18,  weekly: 5.99 },
  dominate: { name: 'Dominate', monthly: 29,  weekly: 8.99 },
};

const COINS = [
  { id: 'usdttrc20', name: 'USDT TRC20', symbol: 'USDT', tag: 'TRC20 Network', recommended: true,
    img: 'https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/svg/color/usdt.svg' },
  { id: 'usdterc20', name: 'USDT ERC20', symbol: 'USDT', tag: 'ERC20 Network', recommended: false,
    img: 'https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/svg/color/usdt.svg' },
  { id: 'btc',    name: 'Bitcoin',   symbol: 'BTC', tag: null, recommended: false,
    img: 'https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/svg/color/btc.svg' },
  { id: 'eth',    name: 'Ethereum',  symbol: 'ETH', tag: null, recommended: false,
    img: 'https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/svg/color/eth.svg' },
  { id: 'ltc',    name: 'Litecoin',  symbol: 'LTC', tag: null, recommended: false,
    img: 'https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/svg/color/ltc.svg' },
  { id: 'bnbbsc', name: 'BNB (BSC)', symbol: 'BNB', tag: 'BSC Network', recommended: false,
    img: 'https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/svg/color/bnb.svg' },
];

interface PaymentData {
  paymentId: string; address: string; amount: number;
  currency: string; usdAmount: number; plan: string; billing: string;
}

const POLL_MS = 15000;

function CheckoutContent() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const planId       = searchParams.get('plan')    || 'starter';
  const billing      = (searchParams.get('billing') || 'monthly') as 'monthly' | 'weekly';
  const walletBal    = parseFloat(searchParams.get('wallet') || '0');

  const plan  = PLANS[planId] ?? PLANS.starter;
  const price = plan[billing];

  const [step,         setStep]         = useState<'select' | 'paying' | 'done'>('select');
  const [selectedCoin, setSelectedCoin] = useState('usdttrc20');
  const [payment,      setPayment]      = useState<PaymentData | null>(null);
  const [loading,      setLoading]      = useState(false);
  const [error,        setError]        = useState('');
  const [copied,       setCopied]       = useState(false);
  const [statusLabel,  setStatusLabel]  = useState('Waiting for payment');

  const handleCryptoPay = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.post<PaymentData>('/api/payments/create', {
        plan: planId, billing, currency: selectedCoin,
      });
      setPayment(res as PaymentData);
      setStep('paying');
      // Store in DB so it survives page refreshes / restarts
      api.post('/api/payments/pending', {
        paymentId: (res as PaymentData).paymentId, plan: planId, billing,
      }).catch(() => {});
    } catch (e: any) {
      setError(e.message || 'Failed to create payment. Try again or use Pay via Bot.');
    } finally {
      setLoading(false);
    }
  };

  const handleWalletPay = async () => {
    setLoading(true);
    setError('');
    try {
      await api.post('/api/payments/wallet', { plan: planId, billing });
      setStep('done');
    } catch (e: any) {
      setError(e.message || 'Wallet payment failed.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (step !== 'paying' || !payment) return;
    const poll = async () => {
      try {
        const res = await api.get<{ status: string; label: string; confirmed: boolean }>(
          `/api/payments/status/${payment.paymentId}`
        );
        setStatusLabel(res.label);
        if (res.confirmed) setStep('done');
      } catch {}
    };
    poll();
    const iv = setInterval(poll, POLL_MS);
    return () => clearInterval(iv);
  }, [step, payment]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text).catch(() => {
      // Fallback for older mobile browsers
      const el = document.createElement('textarea');
      el.value = text; document.body.appendChild(el);
      el.select(); document.execCommand('copy');
      document.body.removeChild(el);
    });
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePayViaBot = () => {
    const bot = process.env.NEXT_PUBLIC_BOT_USERNAME || 'raveads_bot';
    const tg  = (window as any).Telegram?.WebApp;
    const url = `https://t.me/${bot}?start=plan_${planId}_${billing}`;
    if (tg?.openTelegramLink) { tg.openTelegramLink(url); }
    else window.open(url, '_blank');
  };

  const coinInfo  = COINS.find(c => c.id === selectedCoin);
  const canWallet = walletBal >= price;

  return (
    <div className="min-h-screen pb-32" style={{ background: '#020006' }}>
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
        background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,92,246,0.1) 0%, transparent 60%)' }} />

      {/* Header */}
      <header style={{ position: 'sticky', top: 0, zIndex: 50, display: 'flex',
        alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px',
        background: 'rgba(2,0,6,0.88)', backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
        <button className="icon-btn" onClick={() => step === 'paying' ? setStep('select') : router.back()}>
          <span className="material-symbols-outlined" style={{ fontSize: 20, color: 'var(--t2)' }}>arrow_back</span>
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="logo-circle" style={{ width: 32, height: 32 }}><img src="/logo.png" alt="RaveAds" /></div>
          <span style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#f4f0ff' }}>Checkout</span>
        </div>
        <div style={{ width: 38 }} />
      </header>

      <div className="page-content" style={{ paddingTop: 20, position: 'relative', zIndex: 1 }}>

        {/* ── SELECT COIN ── */}
        {step === 'select' && (
          <>
            {/* Order summary */}
            <div className="glass-purple" style={{ padding: 28, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: -50, right: -50, width: 160, height: 160, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(139,92,246,0.25) 0%, transparent 70%)', pointerEvents: 'none' }} />
              <p className="section-label" style={{ marginBottom: 8, letterSpacing: '0.16em' }}>Order Summary</p>
              <h2 style={{ fontSize: 26, fontWeight: 800, color: '#f4f0ff', textTransform: 'capitalize', marginBottom: 6 }}>
                {plan.name} Plan
              </h2>
              <p style={{ fontSize: 22, fontWeight: 800, color: '#34D399' }}>
                ${price.toFixed(2)}
                <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--t3)' }}> /{billing === 'weekly' ? 'week' : 'month'}</span>
              </p>
            </div>

            {/* Wallet option */}
            {canWallet && (
              <div className="glass" style={{ padding: 20, border: '1px solid rgba(52,211,153,0.25)' }}>
                <p className="section-label" style={{ marginBottom: 10, color: '#34D399' }}>⚡ Pay from Wallet</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <span style={{ fontSize: 13, color: 'var(--t2)' }}>Your balance</span>
                  <span style={{ fontSize: 15, fontWeight: 700, color: '#34D399' }}>${walletBal.toFixed(2)}</span>
                </div>
                <button className="btn-primary" onClick={handleWalletPay} disabled={loading}
                  style={{ background: 'linear-gradient(135deg,#059669,#34D399)', opacity: loading ? 0.7 : 1 }}>
                  {loading ? 'Processing...' : `Pay $${price.toFixed(2)} from Wallet`}
                </button>
              </div>
            )}

            {/* Coin list */}
            <div className="glass" style={{ padding: 20 }}>
              <p className="section-label" style={{ marginBottom: 14 }}>Pay with Crypto</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {COINS.map(coin => {
                  const active = selectedCoin === coin.id;
                  return (
                    <div key={coin.id} onClick={() => setSelectedCoin(coin.id)}
                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '14px 16px', borderRadius: 16, cursor: 'pointer',
                        background: active ? 'rgba(139,92,246,0.12)' : 'rgba(255,255,255,0.03)',
                        border: `1px solid ${active ? 'rgba(139,92,246,0.4)' : 'rgba(255,255,255,0.07)'}`,
                        transition: 'all 0.2s' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <img src={coin.img} alt={coin.symbol} style={{ width: 32, height: 32, borderRadius: '50%' }} />
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <p style={{ fontSize: 14, fontWeight: 600, color: '#f4f0ff', lineHeight: 1 }}>{coin.name}</p>
                            {coin.recommended && (
                              <span style={{ fontSize: 8, fontWeight: 800, textTransform: 'uppercase',
                                color: '#34D399', background: 'rgba(52,211,153,0.12)',
                                border: '1px solid rgba(52,211,153,0.25)', borderRadius: 99, padding: '2px 7px' }}>
                                Best
                              </span>
                            )}
                          </div>
                          {coin.tag && <p style={{ fontSize: 10, color: 'var(--t3)', marginTop: 3, fontWeight: 500 }}>{coin.tag}</p>}
                        </div>
                      </div>
                      <div style={{ width: 20, height: 20, borderRadius: '50%', flexShrink: 0,
                        border: `2px solid ${active ? '#8B5CF6' : 'rgba(255,255,255,0.15)'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
                        {active && <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#8B5CF6' }} />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {error && (
              <div className="glass" style={{ padding: '14px 16px',
                border: '1px solid rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.08)' }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#ef4444', flexShrink: 0, marginTop: 1 }}>error</span>
                  <p style={{ fontSize: 12, color: '#ef4444', fontWeight: 600, lineHeight: 1.5 }}>{error}</p>
                </div>
              </div>
            )}

            <button className="btn-primary" onClick={handleCryptoPay} disabled={loading} style={{ opacity: loading ? 0.7 : 1 }}>
              {loading ? (
                <><div style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff',
                  borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />Generating address...</>
              ) : (
                <><span className="material-symbols-outlined" style={{ fontSize: 17 }}>payment</span>
                  Pay ${price.toFixed(2)} with {coinInfo?.symbol}</>
              )}
            </button>

            <button className="btn-outline" onClick={handlePayViaBot} style={{ marginTop: -8 }}>
              <span className="material-symbols-outlined" style={{ fontSize: 17 }}>smart_toy</span>
              Pay via Bot Instead
            </button>

            <p style={{ fontSize: 11, color: 'var(--t3)', textAlign: 'center', fontWeight: 500 }}>
              Powered by NOWPayments · Activates automatically after confirmation
            </p>
          </>
        )}

        {/* ── PAYING ── */}
        {step === 'paying' && payment && (
          <>
            <div className="glass" style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#f59e0b', flexShrink: 0,
                boxShadow: '0 0 10px rgba(245,158,11,0.7)', animation: 'pulse 2s infinite' }} />
              <div>
                <p style={{ fontSize: 13, fontWeight: 700, color: '#f4f0ff', lineHeight: 1 }}>{statusLabel}</p>
                <p style={{ fontSize: 10, color: 'var(--t3)', marginTop: 4, fontWeight: 500 }}>
                  Auto-checking every {POLL_MS / 1000}s — page can stay open or close
                </p>
              </div>
            </div>

            <div className="glass-purple" style={{ padding: 26, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              <p className="section-label" style={{ marginBottom: 10 }}>Send Exactly</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 6 }}>
                <img src={coinInfo?.img} alt={payment.currency} style={{ width: 32, height: 32, borderRadius: '50%' }} />
                <p style={{ fontSize: 32, fontWeight: 900, letterSpacing: '-0.04em', color: '#f4f0ff', lineHeight: 1 }}>
                  {payment.amount}
                </p>
                <p style={{ fontSize: 16, fontWeight: 700, color: 'var(--t2)' }}>{payment.currency}</p>
              </div>
              <p style={{ fontSize: 12, color: 'var(--t3)', fontWeight: 500 }}>= ${payment.usdAmount.toFixed(2)} USD</p>
            </div>

            <div className="glass" style={{ padding: 20 }}>
              <p className="section-label" style={{ marginBottom: 12 }}>To This Address</p>
              <div className="glass-inset" style={{ padding: '14px 16px', borderRadius: 14, marginBottom: 12 }}>
                <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--t2)', wordBreak: 'break-all',
                  lineHeight: 1.6, fontFamily: 'monospace' }}>
                  {payment.address}
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <button className="btn-primary" onClick={() => handleCopy(payment.address)}
                  style={{ background: copied ? 'linear-gradient(135deg,#059669,#34D399)' : undefined }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 17 }}>
                    {copied ? 'check_circle' : 'content_copy'}
                  </span>
                  {copied ? 'Copied!' : 'Copy Address'}
                </button>
                <button className="btn-outline" onClick={() => handleCopy(`${payment.amount}`)}>
                  <span className="material-symbols-outlined" style={{ fontSize: 17 }}>tag</span>
                  Copy Amount
                </button>
              </div>
            </div>

            <div className="glass" style={{ padding: '14px 16px',
              border: '1px solid rgba(245,158,11,0.2)', background: 'rgba(245,158,11,0.05)' }}>
              <div style={{ display: 'flex', gap: 10 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 16, color: '#f59e0b', flexShrink: 0 }}>warning</span>
                <p style={{ fontSize: 12, color: 'rgba(245,158,11,0.9)', fontWeight: 500, lineHeight: 1.5 }}>
                  Send <strong>only {payment.currency}</strong> to this address. Wrong coin = permanent loss.
                </p>
              </div>
            </div>

            <p style={{ fontSize: 10, color: 'var(--t3)', textAlign: 'center' }}>
              Payment ID: {payment.paymentId}
            </p>

            <button className="btn-outline" onClick={() => setStep('select')}>← Change currency</button>
          </>
        )}

        {/* ── DONE ── */}
        {step === 'done' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'center', minHeight: '60vh', textAlign: 'center', gap: 20 }}>
            <div style={{ width: 88, height: 88, borderRadius: '50%', display: 'flex', alignItems: 'center',
              justifyContent: 'center', background: 'rgba(52,211,153,0.15)',
              border: '2px solid rgba(52,211,153,0.4)', boxShadow: '0 0 40px rgba(52,211,153,0.25)',
              animation: 'scaleIn 0.5s cubic-bezier(.22,1,.36,1) both' }}>
              <span className="material-symbols-outlined"
                style={{ fontSize: 48, color: '#34D399', fontVariationSettings: "'FILL' 1" }}>
                check_circle
              </span>
            </div>
            <div>
              <h2 style={{ fontSize: 26, fontWeight: 900, letterSpacing: '-0.03em', color: '#f4f0ff', marginBottom: 10 }}>
                Payment Confirmed
              </h2>
              <p style={{ fontSize: 14, color: 'var(--t2)', fontWeight: 500, lineHeight: 1.6, maxWidth: 280 }}>
                Your <strong style={{ color: '#f4f0ff' }}>{plan.name} plan</strong> is now active.
              </p>
            </div>
            <button className="btn-primary" onClick={() => router.push('/campaigns')}
              style={{ width: '100%', maxWidth: 320 }}>
              <span className="material-symbols-outlined" style={{ fontSize: 17 }}>rocket_launch</span>
              Launch Campaign
            </button>
            <button className="btn-ghost" onClick={() => router.push('/')}
              style={{ fontSize: 13, color: 'var(--t3)' }}>
              Back to Home
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes spin    { to { transform: rotate(360deg); } }
        @keyframes scaleIn { from { opacity:0; transform:scale(0.7); } to { opacity:1; transform:scale(1); } }
      `}</style>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div style={{ minHeight: '100vh', background: '#020006', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 24, height: 24, border: '2px solid rgba(139,92,246,0.3)',
          borderTopColor: '#8B5CF6', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  );
}
