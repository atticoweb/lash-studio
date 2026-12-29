/* Ilustrações originais de olhos e cílios, desenhadas em SVG. */
var LashArt = (function () {
  const P = [[90,160],[185,245],[395,250],[512,148]]; // linha da pálpebra (olho fechado)
  const at = t => [0,1].map(i => (1-t)**3*P[0][i] + 3*(1-t)**2*t*P[1][i] + 3*(1-t)*t*t*P[2][i] + t**3*P[3][i]);
  const f = n => n.toFixed(1);
  function rng(seed){ return () => (seed = (seed*16807) % 2147483647) / 2147483647; }
  // comprimento (mm) em 5 zonas, do canto interno ao externo
  const MAPS = { natural:[8,9,10,10,9], boneca:[8,10,12,10,9], gatinho:[8,9,10,12,13], esquilo:[8,10,11,13,10] };
  function mm(map,t){
    const x = Math.min(3.999, Math.max(0, t*5-.5)), i = Math.floor(x), k = x-i;
    return map[i] + (map[i+1]-map[i])*k;
  }
  // um fio afinando da raiz até a ponta
  function hair(p, ang, len, width, curl, extra){
    const d=[Math.cos(ang),Math.sin(ang)], n=[-d[1],d[0]];
    const c=[p[0]+d[0]*len*.62, p[1]+d[1]*len*.62];
    const e=[c[0]+Math.cos(ang-curl)*len*.45, c[1]+Math.sin(ang-curl)*len*.45];
    const w=width/2;
    return `<path ${extra||''} d="M${f(p[0]+n[0]*w)} ${f(p[1]+n[1]*w)}Q${f(c[0]+n[0]*w*.6)} ${f(c[1]+n[1]*w*.6)} ${f(e[0])} ${f(e[1])}Q${f(c[0]-n[0]*w*.6)} ${f(c[1]-n[1]*w*.6)} ${f(p[0]-n[0]*w)} ${f(p[1]-n[1]*w)}Z" fill="currentColor"/>`;
  }
  function brow(r, strong){
    let s='';
    for(let i=0;i<150;i++){
      const t=i/150, x=92+t*430, y=92 - Math.sin(t*Math.PI*.82)*68 + (r()-.5)*(15-t*11);
      const ang = -1.15 + t*1.55 + (r()-.5)*.25;
      s+=hair([x,y], ang, 20+r()*12-t*8, strong?3.2:2.3, -.15, `opacity="${f(.55+r()*.4)}"`);
    }
    return s;
  }
  function eye(style, opts){
    opts = opts || {};
    const r = rng(7), map = MAPS[opts.map || 'gatinho'];
    let s = brow(r, style==='brow');
    s += `<path d="M112 143C205 112 388 104 494 134" fill="none" stroke="currentColor" stroke-width="2" opacity=".3" stroke-linecap="round"/>`;
    s += `<path d="M90 160C185 245 395 250 512 148" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>`;
    const cfg = {
      natural:{n:52,fan:1,w:2.6,k:6.6,curl:.45}, classic:{n:54,fan:1,w:3.6,k:8,curl:.55},
      volume:{n:38,fan:5,w:1.8,k:8,curl:.55},   hybrid:{n:48,fan:1,w:3,k:8,curl:.55},
      lifting:{n:48,fan:1,w:3,k:7.4,curl:1.2},  refill:{n:52,fan:1,w:3.2,k:8,curl:.55},
      brow:{n:46,fan:1,w:2.2,k:5.2,curl:.4}
    }[style] || {n:66,fan:1,w:3.4,k:8,curl:.55};
    for(let i=0;i<cfg.n;i++){
      const t=.04 + .95*i/(cfg.n-1), p=at(t);
      const ang = 2.12 - t*1.5 + (r()-.5)*.08;           // abre para fora no canto externo
      const len = mm(map,t)*cfg.k*(.9+r()*.18);
      const fan = style==='hybrid' && i%3===0 ? 4 : cfg.fan;
      const fresh = style==='refill' && i%4===1;
      for(let j=0;j<fan;j++){
        const spread = fan>1 ? (j-(fan-1)/2)*.075 : 0;
        s += hair(p, ang+spread, len*(1-Math.abs(spread)*.5), fan>1?cfg.w*(style==='hybrid'?.65:1):cfg.w,
                  cfg.curl, fresh?'style="color:#fff"':'');
      }
    }
    if(opts.labels){
      s += '<g font-family="Manrope,sans-serif" font-size="17" font-weight="700" text-anchor="middle" fill="currentColor">';
      [[112,318],[196,362],[303,380],[414,362],[505,312]].forEach((c,i)=>{ s+=`<text x="${c[0]}" y="${c[1]}">${map[i]} mm</text>`; });
      s += '</g>';
    }
    return s;
  }
  return { eye, MAPS };
})();
