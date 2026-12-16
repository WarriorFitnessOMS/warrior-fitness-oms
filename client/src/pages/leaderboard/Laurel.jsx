// Laurel wreath badge with the place number in the middle (1 = gold, 2 = silver, 3 = bronze)
const COLORS = [
  ["#fde68a", "#f59e0b"],
  ["#f3f4f6", "#9ca3af"],
  ["#fdba74", "#b45309"],
];

// Leaf positions on the left side of the wreath. The right side is a mirror.
const leaves = [];
for (let a = 115; a <= 245; a += 18) {
  const rad = (a * Math.PI) / 180;
  leaves.push({ x: 60 + 40 * Math.cos(rad), y: 52 + 40 * Math.sin(rad), turn: a + 60 });
}

export default function Laurel({ place = 1, size = 150 }) {
  const [light, dark] = COLORS[place - 1];
  const id = "laurel" + place;

  return (
    <svg width={size} height={size * 0.85} viewBox="0 0 120 102">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
      </defs>
      {leaves.map((l, i) => (
        <g key={i} fill={`url(#${id})`}>
          <ellipse cx={l.x} cy={l.y} rx="9" ry="4" transform={`rotate(${l.turn} ${l.x} ${l.y})`} />
          <ellipse cx={120 - l.x} cy={l.y} rx="9" ry="4" transform={`rotate(${-l.turn} ${120 - l.x} ${l.y})`} />
        </g>
      ))}
      {/* ribbon under the wreath */}
      <path d="M30 86 L90 86 L96 96 L84 93 L60 96 L36 93 L24 96 Z" fill={`url(#${id})`} />
      <text x="60" y="66" textAnchor="middle" fontSize="48" fontWeight="900" fontStyle="italic" fill={`url(#${id})`} stroke={dark} strokeWidth="1">
        {place}
      </text>
    </svg>
  );
}
