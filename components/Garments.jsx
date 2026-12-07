// Simple flat garment illustrations used on the coming-soon page.

export function Hoodie({ fill = "#C9C4B9", line = "#AFA99D", ink = "#1B1B1B", size = 220 }) {
  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 200 220" aria-hidden="true">
      <path d="M62 52 L30 64 L8 152 L30 158 L46 104 L46 212 L154 212 L154 104 L170 158 L192 152 L170 64 L138 52 Z" fill={fill} />
      <path d="M62 54 Q64 14 100 12 Q136 14 138 54 Q122 70 100 70 Q78 70 62 54 Z" fill={fill} stroke={line} strokeWidth="2" />
      <path d="M70 164 L130 164 L138 200 L62 200 Z" fill="none" stroke={line} strokeWidth="2" />
      <line x1="92" y1="70" x2="90" y2="104" stroke={ink} strokeWidth="2" />
      <line x1="108" y1="70" x2="110" y2="104" stroke={ink} strokeWidth="2" />
      <rect x="46" y="200" width="108" height="12" fill={line} opacity="0.6" />
      <path d="M90 112 H110 M100 112 V132 H110" fill="none" stroke={ink} strokeWidth="3.5" />
    </svg>
  );
}

export function TrackTop({ fill = "#C9C4B9", line = "#AFA99D", ink = "#1B1B1B", size = 220 }) {
  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 200 220" aria-hidden="true">
      <path d="M66 30 L30 44 L8 152 L30 158 L46 96 L46 212 L154 212 L154 96 L170 158 L192 152 L170 44 L134 30 Q120 44 100 44 Q80 44 66 30 Z" fill={fill} />
      <path d="M66 30 Q80 50 100 50 Q120 50 134 30" fill="none" stroke={line} strokeWidth="5" />
      <rect x="46" y="200" width="108" height="12" fill={line} opacity="0.6" />
      <rect x="8" y="146" width="22" height="8" fill={line} opacity="0.6" transform="rotate(14 19 150)" />
      <rect x="170" y="146" width="22" height="8" fill={line} opacity="0.6" transform="rotate(-14 181 150)" />
      <path d="M112 84 H130 M121 84 V102 H130" fill="none" stroke={ink} strokeWidth="3.5" />
    </svg>
  );
}

export function StraightLeg({ fill = "#C9C4B9", line = "#AFA99D", ink = "#1B1B1B", size = 130 }) {
  return (
    <svg width={size} height={size * (220 / 120)} viewBox="0 0 120 220" aria-hidden="true">
      <path d="M14 8 L106 8 L112 212 L68 212 L60 64 L52 212 L8 212 Z" fill={fill} />
      <rect x="14" y="8" width="92" height="14" fill={line} opacity="0.6" />
      <line x1="56" y1="22" x2="54" y2="34" stroke={ink} strokeWidth="1.5" />
      <line x1="64" y1="22" x2="66" y2="34" stroke={ink} strokeWidth="1.5" />
      <path d="M24 40 H38 M31 40 V54 H38" fill="none" stroke={ink} strokeWidth="2.5" />
    </svg>
  );
}
