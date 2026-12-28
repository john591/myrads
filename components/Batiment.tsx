/** Bâtiment en coupe : une pièce par famille de services. */
const V = "#0f2a4a", V2 = "#2a5080", O = "#c9a227", O2 = "#94751a", B = "#ffffff", P = "#6b4028", N = "#0a1b30";

function Personne({ x, y, haut, bas = N, bras }: { x: number; y: number; haut: string; bas?: string; bras: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-11 0V-44H11V0H2V-36H-2V0Z" fill={bas} />
      <path d="M-15-42V-76Q-15-90 0-90T15-76V-42Z" fill={haut} />
      <path d="M4-42V-89Q15-88 15-76V-42Z" fill={N} opacity=".14" />
      <path d={bras} fill="none" stroke={haut} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-5-86h10v-10H-5z" fill={P} />
      <circle cy="-105" r="13" fill={P} />
      <path d="M-13-105a13 13 0 0 1 26 0q-6-7-13-7t-13 7Z" fill={N} />
    </g>
  );
}

const Etiquette = ({ x, y, l, children }: { x: number; y: number; l: number; children: string }) => (
  <g>
    <rect x={x} y={y} width={l} height="30" rx="4" fill={V} />
    <text x={x + l / 2} y={y + 20.5} fill={B} fontSize="14" fontWeight="600" textAnchor="middle">{children}</text>
  </g>
);

export default function Batiment() {
  return (
    <svg className="batiment" viewBox="0 0 720 660" role="img" aria-label="Bâtiment en coupe : administration, informatique, entretien et achats, une pièce pour chaque service.">
      <defs>
        <linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#dcbb52" /><stop offset="1" stopColor="#f6ebc8" /></linearGradient>
        <linearGradient id="eau" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#9db8d3" /><stop offset="1" stopColor="#5f86ae" /></linearGradient>
      </defs>
      <rect width="720" height="660" fill="url(#ciel)" />
      <circle cx="96" cy="118" r="46" fill="#fffaea" />
      <path d="M0 420q90-46 190-26t210-14 320 22v60H0Z" fill="#b9b285" />
      <path d="M0 442h720v130H0Z" fill="url(#eau)" />
      <path d="M8 486h54M30 520h40M650 478h52M664 512h40" stroke="#dde8f3" strokeWidth="4" strokeLinecap="round" />
      <path d="M0 560q180-18 360-8t360-4v112H0Z" fill="#365f8c" />
      <path d="M0 604h720v56H0Z" fill={V} />

      {/* palmier */}
      <path d="M52 606q14-90 2-196l12-2q16 100 4 198Z" fill="#7a5426" />
      <g fill={V2}>
        <path d="M60 410q-34-44-66-20 40-4 66 20Z" /><path d="M60 410q-50-8-62 34 28-30 62-34Z" />
        <path d="M60 410q34-46 62-14-36-6-62 14Z" /><path d="M60 410q46-4 54 38-22-30-54-38Z" /><path d="M60 410q-8-46 22-60-8 30-22 60Z" />
      </g>

      {/* toit */}
      <path d="M470 92h84v52h-84z" fill={V2} /><path d="M524 92h30v52h-30z" fill={V} /><path d="M462 84h100v12H462z" fill={V} />
      <path d="M250 144V70M232 84h36M238 100h24" stroke={V} strokeWidth="6" strokeLinecap="round" />
      <path d="M112 140h512v26H112z" fill={O} /><path d="M112 158h512v8H112z" fill={O2} />

      {/* structure */}
      <path d="M128 166h480v440H128z" fill={B} />
      <path d="M608 166h16v440h-16z" fill="#c8ced6" />
      <path d="M142 180h219v196H142z" fill="#f6ecce" /><path d="M375 180h219v196H375z" fill="#d3dfec" />
      <path d="M142 392h219v200H142z" fill="#e2eaf3" /><path d="M375 392h219v200H375z" fill="#ead797" />
      <path d="M142 364h219v12H142zM142 580h219v12H142z" fill={O2} opacity=".55" />
      <path d="M375 364h219v12H375zM375 580h219v12H375z" fill={V2} opacity=".6" />

      {/* administration */}
      <path d="M156 228h86v10h-86zM156 276h86v10h-86z" fill={O2} />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${160 + i * 13} ${i % 3 === 2 ? 234 : 229}v-${i % 3 === 2 ? 0 : 1}h11v47h-11z`} transform="translate(0 0)" fill={[V, O, V2, V, O2, V2][i]} />)}
      <Personne x={312} y={364} haut={V2} bras="M-10-76L-26-54L-44-56" />
      <path d="M196 312h96v10h-96zM204 322h8v42h-8zM276 322h8v42h-8z" fill={N} />
      <path d="M214 280h42l6 32h-42z" fill={B} stroke={N} strokeWidth="4" />

      {/* informatique */}
      <path d="M388 226h58v138h-58zM452 226h58v138h-58z" fill={N} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(0 ${i * 26})`}>
          <path d="M394 233h46v18h-46zM458 233h46v18h-46z" fill={V2} />
          <path d="M418 242h16M482 242h16" stroke="#9db8d3" strokeWidth="3" />
          <circle cx="402" cy="242" r="3.5" fill={O} /><circle cx="466" cy="242" r="3.5" fill={i % 2 ? O : "#d3dfec"} />
        </g>
      ))}
      <Personne x={558} y={364} haut={O} bras="M-10-76L-20-54L-36-60" />
      <path d="M508 300l28 6-3 6-30-6z" fill={B} /><path d="M503 276l6 26-5 3-7-26z" fill={B} />

      {/* entretien */}
      <path d="M158 438h112v84H158z" fill="#9db8d3" /><path d="M158 498q50-14 112-4v28H158z" fill="#365f8c" />
      <path d="M158 438h112v84H158zM214 438v84" fill="none" stroke={B} strokeWidth="7" />
      <path d="M176 480l24-28M232 486l24-28" stroke={B} strokeWidth="4" strokeLinecap="round" opacity=".8" />
      <Personne x={306} y={580} haut={O} bas={V} bras="M-10-76L-30-88L-46-104" />
      <path d="M250 466h22v14h-22z" fill={O2} transform="rotate(-20 261 473)" />
      <path d="M194 546h42l-5 34h-32z" fill={V2} /><path d="M196 546q19-26 38 0" fill="none" stroke={N} strokeWidth="3" />

      {/* achats */}
      <path d="M388 436h6v144h-6zM500 436h6v144h-6zM388 480h118v7H388zM388 532h118v7H388z" fill={N} />
      <g fill={O2}><path d="M398 450h36v30h-36zM440 442h28v38h-28zM400 500h44v32h-44zM398 547h32v33h-32zM436 541h52v39h-52z" /></g>
      <g fill={V2}><path d="M474 456h22v24h-22zM452 506h42v26h-42z" /></g>
      <path d="M412 450h8v30h-8zM450 442h8v38h-8zM418 500h8v32h-8zM458 541h8v39h-8z" fill={O} />
      <Personne x={552} y={580} haut={V} bras="M-11-76L-18-56L-34-54" />
      <path d="M506 502h34v32h-34z" fill={B} /><path d="M519 502h8v32h-8z" fill={O} />

      <Etiquette x={142} y={180} l={132}>Administration</Etiquette>
      <Etiquette x={375} y={180} l={116}>Informatique</Etiquette>
      <Etiquette x={142} y={392} l={92}>Entretien</Etiquette>
      <Etiquette x={375} y={392} l={74}>Achats</Etiquette>
    </svg>
  );
}
