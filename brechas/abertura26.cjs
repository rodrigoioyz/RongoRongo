'use strict'
// B945. Solo grupos enteros. No restaurar huecos. Conservar el literal aun cuando se omiten los puntos para cotejar.
const {tabla,assert}=require('./base.cjs'),{S}=require('./tupu.cjs')
const {ed,ok}=require('./tercera003.cjs'),{imagen,git}=require('./calcosMoko.cjs'),{m}=require('./basesAccion.cjs')
const nombres=["Ba2-013","Ba2-034","Gv1-021","Hr4-043","Hv4-044","Ia12-002","Ia12-050","Ia14-086","Ia2-031","Ma3-006","Pr4-024","Pv6-043","Qr4-024","Qv7-035","Sr6-034","Ma3-005","Ma3-007","Ma3-008","Ma3-009","Ma3-010","Hv4-045","Hv4-046","Pv6-044","Pv6-045","Qv7-036","Qv7-037","Ba2-016","Ba2-011","Ba2-032","Ba2-038"]
const arriba=[2,5,12,14],inciertos=[3]
const imagenes=nombres.map((ref,k)=>({ref,raw:m[ref].transliteration,abertura:k>14?'-':inciertos.includes(k+1)?'?':arriba.includes(k+1)?'arriba':'abajo',conf:m[ref].confidence??'-',git:git(imagen(ref))}))
const cuadros=[],largos=[],vecinos=[]
for(const c of ed){
 const total={}
 for(const [id,L]of S[c])for(let [j,t]of L.entries()){
  if(t.k!==1)continue
  if(t.x===26){
   const sig=L[j+t.n]
   vecinos.push({c,id,ref:t.ref,raw:t.raw,prev:L[j-1]?.raw||'-',sig:sig?.raw||'-',mano:+(t.n===1&&sig?.x===6&&sig.n===1),abertura:c==='RRC'?imagenes.find(z=>z.ref===t.ref).abertura:'-'})
  }
  for(const serie of ['26.6','26.6.430','26.6.200.200.10','6.200.200.10','26.6.208','26.6.710','26.6.700','26.6.702']){
   const a=serie.split('.').map(Number)
   if(a[0]!==t.x)continue
   const b=L.slice(j,j+a.length)
   if(b.length!==a.length||!b.every((q,k)=>ok(q.x)&&q.x===a[k])||b.at(-1).k!==b.at(-1).n)continue
   const g=b.filter(v=>v.k===1)
   const grupos=g.map(q=>q.raw).join(' ')
   if(g.length>1&&g[0].n===1&&g[1].n===1&&serie.startsWith('26.6')){
    if(serie==='26.6')cuadros.push({c,id,ref:t.ref,prev:L[j-1]?.raw||'-',grupos,despues:L[j+2]?.raw||'-'})
   }
   largos.push({c,id,serie,grupos,ref:g.map(q=>q.ref).join('|'),prev:L[j-1]?.raw||'-',despues:L[j+b.length]?.raw||'-'})
  }
 }
}
assert.equal(cuadros.filter(t=>t.c==='RRC').length,6)
tabla('vista26',imagenes)
tabla('pares26',cuadros)
tabla('marcos26',largos)
tabla('vecinos26',vecinos)
