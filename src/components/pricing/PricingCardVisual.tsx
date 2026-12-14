import React from 'react';

interface PricingCardVisualProps {
  title: string;
  category: string;
  accentHex: string;
  softBgHex: string;
}

export default function PricingCardVisual({
  title,
  category,
  accentHex,
  softBgHex,
}: PricingCardVisualProps) {
  const key = `${title} ${category}`.toLowerCase();

  if (key.includes('app') || key.includes('mobile')) {
    return (
      <svg viewBox="0 0 240 140" className="w-full h-full" fill="none">
        <rect width="240" height="140" rx="20" fill="#FFFFFF" />
        <rect x="44" y="14" width="66" height="112" rx="14" fill="#0B1420" />
        <rect x="49" y="20" width="56" height="100" rx="10" fill={softBgHex} />
        <rect x="55" y="28" width="44" height="20" rx="6" fill={accentHex} />
        <rect x="55" y="54" width="44" height="10" rx="4" fill="#FFFFFF" />
        <rect x="55" y="69" width="32" height="8" rx="4" fill="#CBD5E1" />
        <circle cx="77" cy="98" r="14" fill="#FFFFFF" stroke={accentHex} strokeWidth="4" />
        <rect x="124" y="24" width="72" height="92" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
        <rect x="134" y="36" width="52" height="10" rx="4" fill={accentHex} opacity="0.2" />
        <path d="M134 86 L148 70 L162 78 L182 54" stroke={accentHex} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="182" cy="54" r="4" fill={accentHex} />
      </svg>
    );
  }

  if (key.includes('poster') || key.includes('graphic')) {
    return (
      <svg viewBox="0 0 240 140" className="w-full h-full" fill="none">
        <rect width="240" height="140" rx="20" fill="#FFFFFF" />
        <rect x="34" y="20" width="76" height="100" rx="12" transform="rotate(-6 34 20)" fill={softBgHex} stroke={accentHex} strokeOpacity="0.3" strokeWidth="1.5" />
        <rect x="76" y="16" width="84" height="108" rx="12" fill="#0B1420" />
        <circle cx="118" cy="56" r="22" fill={accentHex} />
        <rect x="90" y="90" width="56" height="7" rx="3.5" fill="#FFFFFF" />
        <rect x="98" y="103" width="40" height="5" rx="2.5" fill="#94A3B8" />
        <rect x="150" y="34" width="56" height="72" rx="10" transform="rotate(6 150 34)" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
        <circle cx="176" cy="56" r="10" fill={accentHex} opacity="0.8" />
        <circle cx="176" cy="82" r="10" fill={softBgHex} stroke={accentHex} strokeWidth="2" />
      </svg>
    );
  }

  if (key.includes('video') || key.includes('film') || key.includes('motion')) {
    return (
      <svg viewBox="0 0 240 140" className="w-full h-full" fill="none">
        <rect width="240" height="140" rx="20" fill="#FFFFFF" />
        <rect x="26" y="16" width="188" height="108" rx="14" fill="#0B1420" />
        <rect x="36" y="26" width="168" height="56" rx="8" fill={softBgHex} fillOpacity="0.14" />
        <circle cx="120" cy="54" r="18" fill={accentHex} />
        <path d="M115 46 L130 54 L115 62 Z" fill="#FFFFFF" />
        <rect x="36" y="92" width="48" height="10" rx="4" fill={accentHex} />
        <rect x="88" y="92" width="64" height="10" rx="4" fill="#38BDF8" opacity="0.7" />
        <rect x="156" y="92" width="48" height="10" rx="4" fill="#A78BFA" opacity="0.7" />
        <rect x="36" y="107" width="90" height="7" rx="3.5" fill="#334155" />
        <rect x="132" y="107" width="72" height="7" rx="3.5" fill={accentHex} opacity="0.55" />
      </svg>
    );
  }

  if (key.includes('brand') || key.includes('logo')) {
    return (
      <svg viewBox="0 0 240 140" className="w-full h-full" fill="none">
        <rect width="240" height="140" rx="20" fill="#FFFFFF" />
        <rect x="28" y="18" width="184" height="104" rx="16" fill={softBgHex} />
        <circle cx="120" cy="70" r="38" stroke={accentHex} strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="120" cy="70" r="24" stroke={accentHex} strokeWidth="2" />
        <path d="M104 86 L120 44 L136 86 L120 76 Z" fill={accentHex} />
        <circle cx="120" cy="44" r="4" fill="#FFFFFF" stroke={accentHex} strokeWidth="2" />
        <circle cx="104" cy="86" r="4" fill="#FFFFFF" stroke={accentHex} strokeWidth="2" />
        <circle cx="136" cy="86" r="4" fill="#FFFFFF" stroke={accentHex} strokeWidth="2" />
      </svg>
    );
  }

  if (key.includes('social') || key.includes('ugc') || key.includes('marketing')) {
    return (
      <svg viewBox="0 0 240 140" className="w-full h-full" fill="none">
        <rect width="240" height="140" rx="20" fill="#FFFFFF" />
        <rect x="34" y="20" width="172" height="100" rx="16" fill={softBgHex} />
        <rect x="48" y="34" width="84" height="72" rx="12" fill="#FFFFFF" />
        <path d="M58 88 L76 68 L92 76 L118 48" stroke={accentHex} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="118" cy="48" r="4.5" fill={accentHex} />
        <rect x="142" y="34" width="50" height="32" rx="10" fill={accentHex} />
        <rect x="150" y="45" width="34" height="6" rx="3" fill="#FFFFFF" />
        <rect x="150" y="55" width="22" height="4" rx="2" fill="#FFFFFF" opacity="0.7" />
        <rect x="142" y="74" width="50" height="32" rx="10" fill="#0B1420" />
        <rect x="150" y="85" width="34" height="6" rx="3" fill="#FFFFFF" />
        <rect x="150" y="95" width="26" height="4" rx="2" fill="#94A3B8" />
      </svg>
    );
  }

  // Default: Modern SaaS Web / Platform UI Showcase
  return (
    <svg viewBox="0 0 240 140" className="w-full h-full" fill="none">
      <rect width="240" height="140" rx="20" fill="#FFFFFF" />
      <rect x="24" y="16" width="192" height="108" rx="14" fill={softBgHex} stroke="#E2E8F0" strokeWidth="1.5" />
      <rect x="36" y="28" width="168" height="16" rx="6" fill="#FFFFFF" />
      <circle cx="46" cy="36" r="3" fill="#EF4444" />
      <circle cx="56" cy="36" r="3" fill="#F59E0B" />
      <circle cx="66" cy="36" r="3" fill="#10B981" />
      <rect x="36" y="52" width="102" height="60" rx="10" fill="#FFFFFF" />
      <rect x="46" y="62" width="52" height="8" rx="4" fill="#0B1420" />
      <rect x="46" y="75" width="76" height="6" rx="3" fill="#CBD5E1" />
      <rect x="46" y="90" width="44" height="14" rx="7" fill={accentHex} />
      <rect x="146" y="52" width="58" height="60" rx="10" fill={accentHex} />
      <path d="M156 96 L168 80 L178 86 L194 66" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="194" cy="66" r="3.5" fill="#FFFFFF" />
    </svg>
  );
}
