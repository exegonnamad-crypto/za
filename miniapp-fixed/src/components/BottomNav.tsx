'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const tabs = [
  { name: 'Plans',   href: '/',          icon: 'bolt'          },
  { name: 'Deploy',  href: '/campaigns', icon: 'rocket_launch' },
  { name: 'Router',  href: '/router',    icon: 'alt_route'     },
  { name: 'Profile', href: '/profile',   icon: 'person'        },
];

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav style={{
      position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)',
      width: 'calc(100% - 32px)', maxWidth: 398, zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'space-around',
      padding: '8px 6px',
      background: 'rgba(10,6,20,0.88)',
      backdropFilter: 'blur(40px) saturate(180%)',
      WebkitBackdropFilter: 'blur(40px) saturate(180%)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 99,
      boxShadow: '0 20px 60px rgba(0,0,0,0.7), 0 1px 0 rgba(255,255,255,0.05) inset',
    }}>
      {tabs.map((tab) => {
        const active = pathname === tab.href;
        return (
          <Link key={tab.name} href={tab.href} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            flex: 1, height: 46, borderRadius: 99, position: 'relative',
            background: active ? 'rgba(139,92,246,0.16)' : 'transparent',
            transition: 'background 0.2s',
            textDecoration: 'none',
          }}>
            <span
              className="material-symbols-outlined"
              style={{
                fontSize: 21, lineHeight: 1,
                color: active ? '#d0bcff' : 'rgba(200,190,220,0.32)',
                fontVariationSettings: active ? "'FILL' 1, 'wght' 600" : "'FILL' 0, 'wght' 400",
                filter: active ? 'drop-shadow(0 0 7px rgba(208,188,255,0.65))' : 'none',
                transition: 'all 0.2s',
              }}
            >
              {tab.icon}
            </span>
            {active && (
              <span style={{
                position: 'absolute', bottom: 6, width: 4, height: 4, borderRadius: '50%',
                background: '#8B5CF6', boxShadow: '0 0 7px rgba(139,92,246,0.9)',
              }} />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
