'use strict'
// B959. La selección se hace por voz en B958. Un pasaje repetido no se cuenta dos veces.
const {P,D}=require('./marcos226.cjs'),{datos,emparejar}=require('./cierresIhe.cjs')
const {glosa}=require('./tupu.cjs'),{ed}=require('./tercera003.cjs'),{tabla,assert}=require('./base.cjs')
const L=new Map(),I=[],A=[]
for(const t of P.filter(t=>t.oho))for(const u of ['A','B']){
 const k=t[u],[id,w]=k.split('#'),W=+w,voz=t['texto'+u],fin=W+ +voz.includes(' / '),v=u==='A'?t.x:t.y
 if(L.has(k)){assert.equal(L.get(k).voz,voz);continue}
 L.set(k,{id,W,fin,voz,v,participante:t.marco.startsWith('ko te tagata ')?'tagata':t.marco.startsWith('koia ')?'koia':'-'})
}
for(const c of ed){
 const datosC=datos(c)
 for(const r of L.values()){
  const {id,W,fin}=r,{g}=datosC.find(t=>t.id===id)
  const zona=g.filter(t=>t.W>=W-2&&t.W<=fin+2)
  const a=[...new Set([226,...(c==='RRC'?[]:[326])])]
  for(const signo of a){
   const G=g.filter(t=>t.xs.includes(signo)),dist=t=>Math.max(W-t.W,t.W-fin,0)
   I.push({c,signo,...r,total:G.length,min:G.length?Math.min(...G.map(dist)):'-',dentro:G.filter(t=>dist(t)<=2).map(t=>t.ref).join('|')||'-',linea:G.map(t=>t.ref+'@'+t.W).join('|')||'-',vecinos:zona.map(t=>t.ref+'='+t.raw).join('|')||'-'})
  }
 }
 for(const signo of (c==='RRC'?[226]:[226,326]))for(const sub of ['todos','conNombreOPronombre','oho','otro'])for(const radio of [0,1,2,3,5]){
  const R=I.filter(t=>t.c===c&&t.signo===signo&&(sub==='todos'||(sub==='conNombreOPronombre'?t.participante!=='-':(t.v==='oho')===(sub==='oho'))))
  let esp=0,ceros=1
  for(const {id,g,y}of datosC){
   const U=R.filter(t=>t.id===id),G=g.filter(t=>t.xs.includes(signo))
   if(!U.length||!G.length)continue
   let cero=0
   for(let s=0;s<y.length;s++){
    const n=U.filter(t=>G.some(v=>{let p=(v.W-1+s)%y.length+1;return p>=t.W-radio&&p<=t.fin+radio})).length
    esp+=n/y.length;cero+=+(n===0)
   }
   ceros*=cero/y.length
  }
  A.push({c,signo,sub,radio,n:R.length,conSignoEnLinea:R.filter(t=>t.total).length,conSignoCerca:R.filter(t=>t.min!=='-'&&+t.min<=radio).length,esperado:+esp.toFixed(5),pCero:+ceros.toFixed(6)})
 }
}
assert.equal(L.size,28)
tabla('fijos226',I)
tabla('ventanasFijas',A)
