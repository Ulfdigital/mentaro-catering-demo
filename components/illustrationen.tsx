// Gezeichnete Illustrationen (SVG) – Buffet von oben gesehen. Keine Fotos nötig.
import type {ReactNode} from 'react';
const C = {tisch: '#e6dccb', tischRand: '#d6c9b2', teller: '#ffffff', rand: '#cfd8cc', kraut: '#3f7a4f', salbei: '#1f3b2d', zitrone: '#f2d45c', tomate: '#c8553d', brot: '#d9a95b', braun: '#8a5a2b', creme: '#f6efe0', beere: '#7b2d4a'};

function Teller({x, y, r, children}: {x: number; y: number; r: number; children?: ReactNode}) {
 return <g transform={`translate(${x} ${y})`}>
  <circle r={r + 4} fill="#000" opacity=".06" cy="4"/>
  <circle r={r} fill={C.teller} stroke={C.rand} strokeWidth="2"/>
  <circle r={r * .78} fill="none" stroke={C.rand} strokeWidth="1"/>
  {children}
 </g>;
}

function Crostini() {
 const pos = [[-22, -18, -20], [14, -24, 15], [-26, 14, 10], [12, 10, -12], [-4, -2, 30]];
 return <>{pos.map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
  <rect x="-13" y="-8" width="26" height="16" rx="5" fill={C.brot}/>
  <circle cx="-5" cy="-1" r="3.5" fill={C.tomate}/><circle cx="4" cy="2" r="3.5" fill={C.tomate}/>
  <circle cx="0" cy="-4" r="2" fill={C.kraut}/>
 </g>)}</>;
}

function Salat() {
 const blaetter = [[-20, -12], [6, -24], [22, -4], [-8, 10], [14, 18], [-24, 14], [0, -6]];
 return <>{blaetter.map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="13" ry="8" fill={i % 2 ? C.kraut : '#6fa35e'} transform={`rotate(${i * 50} ${x} ${y})`}/>)}
  {[[-6, -14], [16, 8], [-16, 2], [4, 20]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4.5" fill={C.tomate}/>)}
  {[[10, -10], [-2, 6]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill={C.zitrone} opacity=".9"/>)}</>;
}

function Baellchen() {
 const pos = [[-18, -16], [4, -22], [22, -6], [-22, 6], [0, 0], [18, 16], [-6, 20]];
 return <>{pos.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="9" fill={C.braun}/><circle cx={x - 3} cy={y - 3} r="3" fill={C.brot} opacity=".7"/></g>)}
  <path d="M-30 30 q10 -6 20 0" stroke={C.creme} strokeWidth="5" fill="none" strokeLinecap="round"/></>;
}

function Dessert() {
 return <>{[[-20, -14], [16, -16], [-14, 18], [20, 14]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>
  <circle r="13" fill={C.creme} stroke={C.rand}/><circle r="9" fill={i % 2 ? '#e9c9a0' : C.creme}/>
  <circle cx="-2" cy="-2" r="3.5" fill={C.beere}/><circle cx="3" cy="2" r="2.5" fill={C.beere}/>
 </g>)}</>;
}

function Tasse({x, y}: {x: number; y: number}) {
 return <g transform={`translate(${x} ${y})`}>
  <circle r="22" fill={C.teller} stroke={C.rand} strokeWidth="2"/>
  <circle r="13" fill={C.braun}/><circle r="13" fill="none" stroke="#fff" strokeWidth="2"/>
  <path d="M-4 -3 q4 -5 8 0" stroke={C.creme} strokeWidth="2" fill="none"/>
  <rect x="12" y="-4" width="14" height="8" rx="4" fill={C.teller} stroke={C.rand}/>
 </g>;
}

function Zitronenscheibe({x, y, r = 14}: {x: number; y: number; r?: number}) {
 return <g transform={`translate(${x} ${y})`}>
  <circle r={r} fill={C.zitrone}/><circle r={r - 3} fill="#f7e38c"/>
  {[0, 60, 120].map(a => <line key={a} x1={-(r - 4)} x2={r - 4} y1="0" y2="0" stroke={C.zitrone} strokeWidth="1.5" transform={`rotate(${a})`}/>)}
 </g>;
}

function Zweig({x, y, a}: {x: number; y: number; a: number}) {
 return <g transform={`translate(${x} ${y}) rotate(${a})`}>
  <path d="M0 0 L60 0" stroke={C.kraut} strokeWidth="2"/>
  {[10, 24, 38, 52].map(p => <g key={p}><ellipse cx={p} cy="-6" rx="7" ry="3.5" fill={C.kraut} transform={`rotate(-30 ${p} -6)`}/><ellipse cx={p} cy="6" rx="7" ry="3.5" fill="#6fa35e" transform={`rotate(30 ${p} 6)`}/></g>)}
 </g>;
}

/** Breites Buffet-Bild für die Startseite */
export function Tafel() {
 return <svg className="tafel" viewBox="0 0 1200 240" role="img" aria-label="Illustration: angerichtetes Buffet von oben mit Fingerfood, Salat, Falafel, Desserts und Kaffee">
  <rect x="0" y="20" width="1200" height="200" rx="28" fill={C.tisch}/>
  <rect x="0" y="20" width="1200" height="200" rx="28" fill="none" stroke={C.tischRand} strokeWidth="3"/>
  <rect x="0" y="100" width="1200" height="40" fill={C.creme} opacity=".55"/>
  <Zweig x={30} y={60} a={20}/><Zweig x={1110} y={200} a={-160}/>
  <Teller x={140} y={120} r={62}><Crostini/></Teller>
  <Teller x={330} y={115} r={70}><Salat/></Teller>
  <Zitronenscheibe x={445} y={60}/><Zitronenscheibe x={460} y={185} r={11}/>
  <Teller x={570} y={122} r={64}><Baellchen/></Teller>
  <Teller x={780} y={118} r={62}><Dessert/></Teller>
  <Tasse x={920} y={80}/><Tasse x={960} y={160}/><Tasse x={1040} y={95}/>
  <Zitronenscheibe x={1120} y={60} r={12}/>
 </svg>;
}

/** Kleines Tellerbild je Paket */
export function PaketBild({id}: {id: string}) {
 const inhalt = id === 'business-lunch' ? <Salat/> : id === 'empfang' ? <Crostini/> : <Baellchen/>;
 return <svg className="paket-bild" viewBox="-80 -80 160 160" aria-hidden="true">
  <circle r="80" fill={id === 'festbuffet' ? '#f7e9b0' : C.creme}/>
  <Teller x={0} y={0} r={60}>{inhalt}</Teller>
 </svg>;
}
