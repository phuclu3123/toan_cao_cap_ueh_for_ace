// A small, deterministic star field. Only the four glints animate opacity;
// the halo is painted once, with no canvas loop or pointer tracking.
const stars = [[43,128,1.4],[119,332,1],[188,88,1.2],[311,164,1],[459,69,1.3],[636,118,1],[797,83,1.3],[906,145,1],[1038,62,1.1],[1268,93,1.5],[1448,153,1.4],[1514,327,1.2],[1467,571,1],[1552,738,1.2],[1378,811,1.2],[1220,896,1],[1020,846,1],[809,923,1.5],[628,835,1.2],[420,916,1],[182,824,1.1],[64,673,1.5],[126,539,1],[1558,99,1]];

export function NightStars() {
  return <svg className="night-stars" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
    <g className="night-star-points" fill="#e3e7ff">{stars.map(([x,y,r])=><circle cx={x} cy={y} r={r} key={`${x}-${y}`}/>)}</g>
    <g className="night-constellation" stroke="#b9deeb" strokeWidth=".8"><path d="M43 128l145-40 123 76M1448 153l66 174 38 411"/><circle cx="188" cy="88" r="5"/><circle cx="1514" cy="327" r="4"/></g>
    {[[80,254,'#bec9ed'],[714,179,'#f1c7b0'],[1433,464,'#b9deeb'],[1217,780,'#f8e6a4']].map(([x,y,color],index)=><g className={`night-glint night-glint-${index}`} transform={`translate(${x} ${y})`} key={x} fill={color}>
      <path d="M0-10C1-2 2-1 10 0 2 1 1 2 0 10-1 2-2 1-10 0-2-1-1-2 0-10Z"/>
      <circle r="2.3" fill="#fff7ef"/>
    </g>)}
  </svg>;
}

export function BookHalo() {
  return <svg className="night-book-halo" viewBox="0 0 800 660" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="book-halo-spectrum" x1="80" y1="200" x2="700" y2="480" gradientUnits="userSpaceOnUse"><stop stopColor="#f1c7b0"/><stop offset=".27" stopColor="#f8e6a4"/><stop offset=".5" stopColor="#acd6af"/><stop offset=".72" stopColor="#b9deeb"/><stop offset="1" stopColor="#bec9ed"/></linearGradient>
      <filter id="book-halo-wide" x="-40%" y="-60%" width="180%" height="220%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="23"/></filter>
      <filter id="book-halo-near" x="-20%" y="-30%" width="140%" height="160%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation="5"/></filter>
    </defs>
    <g transform="rotate(-18 400 330)" stroke="url(#book-halo-spectrum)">
      <ellipse cx="400" cy="330" rx="309" ry="230" strokeWidth="40" opacity=".45" filter="url(#book-halo-wide)"/>
      <ellipse cx="400" cy="330" rx="309" ry="230" strokeWidth="11" opacity=".65" filter="url(#book-halo-near)"/>
      <ellipse cx="400" cy="330" rx="309" ry="230" strokeWidth="2.2" opacity=".95"/>
      <ellipse cx="400" cy="330" rx="331" ry="251" strokeWidth=".65" strokeDasharray="2 10" opacity=".26"/>
    </g>
    <g fill="#fff6e4"><circle cx="145" cy="457" r="3"/><circle cx="646" cy="205" r="2.8"/><path d="M647 192l2 10 9 3-9 2-2 10-3-10-9-2 9-3 3-10Z" opacity=".9"/></g>
  </svg>;
}
