// Side-profile trucks and buses for the colour visualiser (front faces left).
// Drawn on the visualiser's 800x360 canvas and reuses its gradient ids:
// bodyPaintGradient, roofTone, glassGradient, wheelRimGradient.

const GROUND = 292;
const CHASSIS = "#27272a";
const TRIM = "#3f3f46";
const METAL = "#a1a1aa";

const Wheel = ({ x, r = 36, accent }) => (
  <g>
    <circle cx={x} cy={GROUND - r} r={r} fill="#09090b" stroke="#27272a" strokeWidth="4" />
    <circle cx={x} cy={GROUND - r} r={r * 0.62} fill="url(#wheelRimGradient)" stroke="#52525b" strokeWidth="2" />
    <circle cx={x} cy={GROUND - r} r={r * 0.22} fill="#18181b" />
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <circle
        key={a}
        cx={x + Math.cos((a * Math.PI) / 180) * r * 0.4}
        cy={GROUND - r + Math.sin((a * Math.PI) / 180) * r * 0.4}
        r="2.2"
        fill={METAL}
      />
    ))}
    <circle cx={x} cy={GROUND - r} r="3" fill={accent} />
  </g>
);

const Arch = ({ x, r = 36 }) => (
  <path
    d={`M ${x - r - 10} ${GROUND - r + 4} A ${r + 10} ${r + 10} 0 0 1 ${x + r + 10} ${GROUND - r + 4}`}
    fill="none"
    stroke={CHASSIS}
    strokeWidth="7"
    strokeLinecap="round"
  />
);

// Cab-over cab shared by tractor units and rigid trucks.
const Cab = ({ tall, accent }) => {
  const roof = tall ? 46 : 74;
  return (
    <g>
      {tall && (
        <path d={`M 150 ${roof} L 160 ${roof - 16} L 278 ${roof - 16} L 290 ${roof}`} fill="url(#roofTone)" stroke="var(--color-zinc-700)" strokeWidth="2" />
      )}
      <path
        d={`M 104 252 L 104 ${roof + 40} Q 106 ${roof + 4} 132 ${roof} L 284 ${roof} Q 296 ${roof} 296 ${roof + 12} L 296 252 Z`}
        fill="url(#bodyPaintGradient)"
        stroke="var(--color-zinc-700)"
        strokeWidth="2"
      />
      <path d={`M 110 ${roof + 30} L 200 ${roof + 30}`} stroke={TRIM} strokeWidth="5" strokeLinecap="round" />
      <path d={`M 112 ${roof + 40} Q 114 ${roof + 36} 128 ${roof + 36} L 200 ${roof + 36} L 200 ${roof + 92} L 112 ${roof + 92} Z`} fill="url(#glassGradient)" />
      <path d={`M 212 ${roof + 36} L 280 ${roof + 36} L 280 ${roof + 88} L 212 ${roof + 92} Z`} fill="url(#glassGradient)" />
      <path d={`M 206 ${roof + 36} L 206 248`} stroke="#000" strokeOpacity="0.35" strokeWidth="2" />
      <rect x="244" y={roof + 104} width="22" height="5" rx="2" fill={TRIM} />
      <path d="M 210 236 L 222 236 M 210 222 L 222 222" stroke={METAL} strokeWidth="3" strokeLinecap="round" />
      <path d={`M 98 ${roof + 50} L 98 ${roof + 80}`} stroke={TRIM} strokeWidth="4" strokeLinecap="round" />
      <rect x="96" y="214" width="26" height="40" rx="4" fill={CHASSIS} />
      <rect x="99" y="220" width="18" height="9" rx="2" fill={accent} opacity="0.9" />
      <rect x="99" y="234" width="18" height="4" rx="1" fill="#fbbf24" opacity="0.9" />
      <rect x="300" y={roof + 20} width="9" height={232 - roof - 20} rx="3" fill={METAL} />
    </g>
  );
};

const Tractor = ({ tall, axles, accent }) => {
  const rear = axles === 3 ? [560, 640] : [600];
  return (
    <g>
      <rect x="286" y="226" width="440" height="16" rx="3" fill={CHASSIS} />
      <rect x="560" y="212" width="96" height="14" rx="3" fill={TRIM} />
      <rect x="318" y="230" width="96" height="32" rx="12" fill={METAL} stroke="#71717a" strokeWidth="2" />
      <path d="M 330 240 L 402 240 M 330 252 L 402 252" stroke="#71717a" strokeWidth="2" />
      <rect x="426" y="232" width="56" height="26" rx="4" fill={TRIM} />
      <rect x="704" y="236" width="24" height="10" rx="2" fill="#ef4444" opacity="0.9" />
      <Cab tall={tall} accent={accent} />
      <Arch x={196} />
      {rear.map((x) => <Arch key={x} x={x} />)}
      <Wheel x={196} accent={accent} />
      {rear.map((x) => <Wheel key={x} x={x} accent={accent} />)}
    </g>
  );
};

const Rigid = ({ accent }) => (
  <g>
    <rect x="286" y="226" width="440" height="16" rx="3" fill={CHASSIS} />
    <path d="M 312 222 L 312 118 L 730 106 L 730 222 Z" fill={TRIM} stroke="#27272a" strokeWidth="2" />
    {[380, 450, 520, 590, 660].map((x) => (
      <path key={x} d={`M ${x} ${222} L ${x} ${118 - ((x - 312) / 418) * 12}`} stroke="#52525b" strokeWidth="4" />
    ))}
    <path d="M 312 140 L 730 128" stroke="#52525b" strokeWidth="3" />
    <rect x="712" y="232" width="20" height="10" rx="2" fill="#ef4444" opacity="0.9" />
    <Cab accent={accent} />
    <Arch x={196} />
    <Arch x={560} />
    <Arch x={640} />
    <Wheel x={196} accent={accent} />
    <Wheel x={560} accent={accent} />
    <Wheel x={640} accent={accent} />
  </g>
);

const CityBus = ({ accent }) => {
  const windows = [230, 300, 370, 500, 570, 640];
  return (
    <g>
      <rect x="390" y="66" width="190" height="16" rx="6" fill={TRIM} />
      <path
        d="M 92 258 L 92 104 Q 92 80 118 80 L 704 80 Q 722 80 722 100 L 722 258 Z"
        fill="url(#bodyPaintGradient)"
        stroke="var(--color-zinc-700)"
        strokeWidth="2"
      />
      <path d="M 100 96 Q 100 90 112 90 L 140 90 L 140 228 L 100 228 Z" fill="url(#glassGradient)" />
      <rect x="150" y="96" width="64" height="150" rx="3" fill="url(#glassGradient)" stroke={TRIM} strokeWidth="2" />
      <path d="M 182 96 L 182 246" stroke={TRIM} strokeWidth="2" />
      <rect x="430" y="96" width="60" height="150" rx="3" fill="url(#glassGradient)" stroke={TRIM} strokeWidth="2" />
      <path d="M 460 96 L 460 246" stroke={TRIM} strokeWidth="2" />
      {windows.map((x) => (
        <rect key={x} x={x} y="98" width="62" height="78" rx="4" fill="url(#glassGradient)" />
      ))}
      <rect x="106" y="86" width="40" height="8" rx="2" fill="#09090b" />
      <text x="126" y="93" textAnchor="middle" fontSize="7" fill="#fbbf24" fontFamily="monospace">CITY</text>
      <rect x="94" y="238" width="16" height="10" rx="2" fill={accent} opacity="0.9" />
      <rect x="708" y="200" width="12" height="30" rx="2" fill="#ef4444" opacity="0.9" />
      <rect x="92" y="250" width="630" height="8" fill={CHASSIS} />
      <Arch x={250} r={34} />
      <Arch x={610} r={34} />
      <Wheel x={250} r={34} accent={accent} />
      <Wheel x={610} r={34} accent={accent} />
    </g>
  );
};

const Coach = ({ accent }) => (
  <g>
    <path
      d="M 92 252 L 92 120 Q 96 66 150 60 L 704 60 Q 724 60 724 82 L 724 252 Z"
      fill="url(#bodyPaintGradient)"
      stroke="var(--color-zinc-700)"
      strokeWidth="2"
    />
    <path d="M 100 168 L 100 124 Q 104 76 152 70 L 170 70 L 170 168 Z" fill="url(#glassGradient)" />
    <rect x="180" y="76" width="530" height="80" rx="6" fill="url(#glassGradient)" />
    {[270, 360, 450, 540, 630].map((x) => (
      <path key={x} d={`M ${x} 76 L ${x} 156`} stroke={TRIM} strokeWidth="3" />
    ))}
    <rect x="112" y="176" width="44" height="72" rx="3" fill="url(#glassGradient)" stroke={TRIM} strokeWidth="2" />
    <path d="M 180 166 L 716 166" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="3" />
    {[300, 400, 470].map((x) => (
      <rect key={x} x={x} y="186" width="62" height="52" rx="3" fill="none" stroke="#000" strokeOpacity="0.3" strokeWidth="2" />
    ))}
    <rect x="94" y="226" width="16" height="10" rx="2" fill={accent} opacity="0.9" />
    <rect x="712" y="190" width="10" height="34" rx="2" fill="#ef4444" opacity="0.9" />
    <rect x="92" y="246" width="632" height="8" fill={CHASSIS} />
    <Arch x={230} />
    <Arch x={600} />
    <Arch x={668} />
    <Wheel x={230} accent={accent} />
    <Wheel x={600} accent={accent} />
    <Wheel x={668} accent={accent} />
  </g>
);

export const COMMERCIAL_SHAPES = ["tractor", "rigid", "citybus", "coach"];

export function commercialKind(model) {
  const type = (model?.bodyType || "").toLowerCase();
  if (type.includes("city bus")) return "citybus";
  if (type.includes("coach")) return "coach";
  if (type.includes("heavy truck")) return "rigid";
  if (type.includes("tractor")) return "tractor";
  return null;
}

// `flagship` draws the tall-cab, three-axle tractor (Scania S 730, MAN TGX).
export const CommercialVehicle = ({ kind, flagship = false, accent }) => {
  if (kind === "citybus") return <CityBus accent={accent} />;
  if (kind === "coach") return <Coach accent={accent} />;
  if (kind === "rigid") return <Rigid accent={accent} />;
  return <Tractor tall={flagship} axles={flagship ? 3 : 2} accent={accent} />;
};
