import { useId } from 'react';

// An M4A study print: row-echelon matrix, integral sign and area under a curve.
// Paper, black ink and the brand's red connect it to our own course material.
export default function GuideWelcomeArtwork() {
  const prefix=useId().replaceAll(':','');
  return <svg viewBox="0 0 320 280" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <defs>
      <pattern id={`${prefix}-grid`} width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="#697969" strokeOpacity=".12" strokeWidth=".5"/></pattern>
      <filter id={`${prefix}-grain`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
    </defs>
    <path fill="#f3eee2" d="M0 0H320V280H0Z"/>
    <rect x="24" y="160" width="132" height="96" fill={`url(#${prefix}-grid)`}/>
    <path d="M24 16H296M24 264H296" stroke="#252a26" strokeWidth=".7"/>
    <rect x="182" y="24" width="114" height="170" fill="#e94435"/>
    <text x="202" y="156" fill="#fff4df" fontFamily="Georgia, 'Times New Roman', serif" fontSize="148" fontStyle="italic">∫</text>
    <g fill="#262c27" fontFamily="Georgia, 'Times New Roman', serif" fontSize="20" textAnchor="middle">
      <path d="M42 42H34V122H42M134 42H142V122H134" stroke="#262c27" fill="none" strokeWidth="1.5"/>
      <rect x="44" y="69" width="88" height="25" fill="#dce3cf"/>
      <text x="56" y="62">1</text><text x="88" y="62">2</text><text x="120" y="62">0</text>
      <text x="56" y="89">0</text><text x="88" y="89" fill="#b73328">1</text><text x="120" y="89">3</text>
      <text x="56" y="116">0</text><text x="88" y="116">0</text><text x="120" y="116">1</text>
    </g>
    <path d="M34 242C56 241 60 226 74 217S107 209 121 189L136 173V247H34Z" fill="#c7d4b7"/>
    <path d="M26 247H155M34 255V161" stroke="#343c33" fill="none" strokeWidth="1"/>
    <path d="M34 242C56 241 60 226 74 217S107 209 121 189L136 173" fill="none" stroke="#262c27" strokeWidth="2.2"/>
    <path d="M136 173V247" stroke="#637359" strokeWidth=".7" strokeDasharray="3 3"/>
    <text x="146" y="260" fill="#343c33" fontFamily="Georgia, serif" fontSize="12" fontStyle="italic">x</text>
    <text x="23" y="169" fill="#343c33" fontFamily="Georgia, serif" fontSize="12" fontStyle="italic">y</text>
    <text x="181" y="239" fill="#252a26" fontFamily="Arial, sans-serif" fontSize="26" fontWeight="800" letterSpacing="-1">M4A</text>
    <text x="182" y="253" fill="#545c51" fontFamily="Arial, sans-serif" fontSize="7" letterSpacing="1.5">MATH FOR ALL</text>
    <rect width="320" height="280" opacity=".055" filter={`url(#${prefix}-grain)`}/>
  </svg>;
}
