'use strict'
// B953. Los extremos se eligen sin exigir oho ni fijar el valor de los dos grupos.
const {tabla,assert}=require('./base.cjs'),{datos}=require('./cierresIhe.cjs'),{glosa}=require('./tupu.cjs'),{ed}=require('./tercera003.cjs')
const {m}=require('./basesAccion.cjs'),{imagen,git,leer}=require('./calcosMoko.cjs')
const ya=new Set([...leer('vista26').map(t=>t[0]),...leer('gesto226').map(t=>t[3])])
const vis=["Ba2-012","Ba2-013","Ba2-014","Ba2-015","Ba2-033","Ba2-034","Ba2-035","Ba2-036","Ba2-037","Bb7-005","Bb9-006","Bb9-007","Bb9-008","Bb9-009","Cr12-009","Cr12-013","Cr12-016","Cr12-018","Cv9-015","Cv9-017","Cv9-019","Er9-003","Bb9-002","Ba5-037","Ba5-038","Ba5-039","Ba5-040","Ba5-041","Ba5-042","Ba5-043","Ar1-055","Ar3-021","Ar3-026","Ar5-072","Ar6-030","Ar8-039","Ar8-083","Av2-086","Av3-037","Av7-065","Av7-083","Av8-029","Cr12-024","Cr13-017","Cv12-006","Cv13-027","Ba7-027","Ba8-023","Bb1-027","Bb2-028","Bb2-031","Bb4-014","Bb4-019","Bb8-036","Bb12-027","Er3-015","Ev2-008","Ev3-008","Cr12-023","Cr12-025","Ar3-037","Ar3-041","Ar3-066","Ar4-023","Ar5-052","Ar6-014","Ar6-059","Av4-074","Av6-009","Cr2-002","Cr2-004","Cr2-007","Cr2-015","Cr12-011","Cr13-004","Cr13-005","Cr13-006","Ba1-021","Ba7-014","Bb6-037","Bb6-038","Bb7-029","Bb10-021","Bb11-016","Bb11-026","Bb11-027","Er5-001","Ev3-005","Ev8-036","Bb6-036","Bb6-033","Bb6-034","Bb6-035","Bb6-039","Bb7-006","Bb7-007","Bb7-010","Bb7-011","Bb11-025","Bb11-028","Bb11-029","Bb4-020","Ar7-057","Ba8-024","Er9-001","Ba5-044","Av6-006","Ar7-078","Ar7-079","Bb8-021","Bb8-022","Bb8-023"].filter(k=>!ya.has(k))
tabla('calcosOho78',vis.map(ref=>({ref,raw:m[ref].transliteration,git:git(imagen(ref))})))
const pares=[],pruebas=[],resumen=[]
for(const c of ed){
 const [par,iz,de]=c==='RRC'?['226','2b','633']:['326','2','608']
 for(const {id,g,y} of datos(c))for(let j=0;j+1<g.length;j++){
  if(g[j].raw!==par||g[j+1].raw!==par)continue
  const a=g.findLastIndex((t,i)=>i<j&&j-i<=5&&t.raw===iz),b=g.findIndex((t,i)=>i>j+1&&i-j<=3&&t.raw===de)
  const z=a>=0&&b>=0
  pares.push({c,id,G:g[j].g,G2:g[j+1].g,L:g[a]?.g||'-',R:g[b]?.g||'-',contexto:g.slice(z?a:j-2,z?b+2:j+4).map(t=>t.raw).join(' '),W:g[j].W,W2:g[j+1].W})
  if(!z||c!=='RRC')continue
  const voz=y.map(glosa),oho=voz.map(t=>/\boho\b/.test(t))
  for(const [min,max] of [[1,2],[0,3]]) {
   const F=[]
   for(let l=1;l<=y.length;l++)for(let r=l+1;r<=y.length;r++){
    const radio=Math.max(Math.abs(l-g[a].W),Math.abs(r-g[b].W))
    const lex=+(/\bmaitaki\b/.test(voz[l-1])&&/\bmanu\b/.test(voz[r-1]))
    if(!lex&&radio>3)continue
    let total=0,uno=0,dos=0,sinVoz=0
    function rec(i,u,x,v){
     if(i===b){
      if(u!==r)return
      total++;uno+=+(x>=1);dos+=+(x===2);sinVoz+=+(v===0);return
     }
     for(let n=min;n<=max;n++){
      const resto=r-u-n
      if(resto<(b-i-1)*min||resto>(b-i-1)*max)continue
      const activo=i===j||i===j+1
      rec(i+1,u+n,x+ +(activo&&oho.slice(u-1,u-1+n).some(Boolean)),v+(activo?n:0))
     }
    }
    rec(a+1,l+1,0,0)
    const row={id,min,max,l,r,radio,lex,total,uno,dos,sinVoz,voz:voz.slice(l-1,r).join(' / ')}
    F.push(row);pruebas.push(row)
   }
   for(const lex of [1,0])for(const radio of (lex?[2,3,99]:[0,1,2,3])){
    const K=F.filter(t=>(!lex||t.lex)&&t.radio<=radio&&t.total)
    const suma=k=>K.reduce((s,t)=>s+t[k],0)
    resumen.push({id,min,max,lex,radio,extremos:K.length,conAlguno:K.filter(t=>t.uno).length,siempreAmbos:K.filter(t=>t.dos===t.total).length,total:suma('total'),uno:suma('uno'),dos:suma('dos'),sinVoz:suma('sinVoz')})
   }
  }
 }
}
assert.equal(pares.length,12)
tabla('iguales226',pares)
tabla('extremos226',pruebas)
tabla('mismoPar226',resumen)
