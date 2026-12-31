'use strict'
// B851. Exploración POSTERIOR a B850. node brechas/contextoTiras.cjs cotejo [--verificar]
const {tabla,assert}=require('./base.cjs')
const {D,nombre}=require('./voz062.cjs')
const {series,ed}=require('./tercera003.cjs')
const {pruebas}=require('./predecirTiras.cjs')
const S=Object.fromEntries(ed.map(c=>[c,series(c)]))
const unir=a=>a.join(',')||'-'
const foco=t=>t.x===30||t.x===3
const pista=w=>unir((w||[]).filter(x=>x===95||x===176))
function orientar(a,inv){
 if(!inv)return a
 const grupos=[]
 for(const t of a){
  if(t.k===1||t.raw==='|')grupos.push([])
  grupos.at(-1).push(t)
 }
 return grupos.reverse().flat()
}
function datos(y){
 const v=y.flatMap((w,i)=>w.map((x,j)=>({x,w:i+1,pos:j+1})))
 return v.flatMap((t,i)=>{
  if(![76,123].includes(t.x))return []
  const inicio=v[i-2]?.x===125&&v[i-1]?.x===3?v[i-2].w:0
  return [{w:t.w,pos:t.pos,voz:t.x===123?'K':'M',tupu:inicio?inicio===t.w?'W':'cruce':'-',
   anterior:pista(y[t.w-2]),posterior:pista(y[t.w]),segmento:y[t.w-1].join('.') }]
 })
}
const ord=[...pruebas.orden,...pruebas.diagnostico]
const lineas=[],pares=[],frases=[],ext=[]
for(const {id,y} of D){
 const v=datos(y),f=v.filter(t=>t.tupu!=='-')
 const graf={},lista={}
 for(const c of ed){
  const a=orientar(S[c].get(nombre(id,c)),id.startsWith('Ev'))
  const b=a.filter(foco),simple=b.length===v.length&&new Set(b.map(t=>t.ref)).size===b.length
  lista[c]=b
  graf[c]=unir(b.filter(t=>t.x===30).map(t=>t.g))
  for(const [i,t] of a.entries()){
   if(!foco(t))continue
   const r=simple?v[b.indexOf(t)]:null
   if(c==='RRC'&&r)assert(ord.some(u=>u.ref===t.ref&&r.w===u.w&&u.y===r.voz))
   for(const d of [-1,1]){
    const q=a[i+d]
    if(q?.x!==4)continue
    pares.push({c,id,objetivo:t.x,ref:t.ref,grupo:t.raw,lado4:d<0?'antes':'despues',ref4:q.ref,grupo4:q.raw,
     libres:+(t.n===1&&q.n===1),orden:+simple,W:r?.w||'-',voz:r?.voz||'-',tupu:r?.tupu||'-',
     Wvecino:r?r.w+d:'-',pista:r?(d<0?r.anterior:r.posterior):'-',pistaInversa:r?(d<0?r.posterior:r.anterior):'-'})
   }
  }
 }
 const p=pares.filter(t=>t.id===id)
 const vec=(x,c)=>p.some(t=>t.objetivo===x&&t.c===c)
 lineas.push({id,...graf,con30:+ed.every(c=>graf[c]!=='-'),par30_4:unir(ed.filter(c=>vec(30,c))),
  par3_4:unir(ed.filter(c=>vec(3,c))),K:unir(v.filter(t=>t.voz==='K').map(t=>t.w)),M:unir(v.filter(t=>t.voz==='M').map(t=>t.w)),
  tupuTeK:unir(f.filter(t=>t.voz==='K'&&t.tupu==='W').map(t=>t.w)),cruceK:unir(f.filter(t=>t.voz==='K'&&t.tupu==='cruce').map(t=>t.w))})
 for(const t of f){
  const g={}
  for(const c of ed){
   const b=lista[c]
   g[c]=b.length===v.length&&new Set(b.map(t=>t.ref)).size===b.length?b[v.indexOf(t)].raw:'-'
  }
  frases.push({id,...t,...g,par30_4:unir(ed.filter(c=>vec(30,c)))})
 }
}
for(const c of ed)for(const [linea,a] of S[c]){
 if('ABCE'.includes(linea[0]))continue
 for(const [i,t] of a.entries())if(t.x===30)for(const d of [-1,1]){
  const q=a[i+d]
  if(q?.x===4)ext.push({c,linea,ref:t.ref,grupo:t.raw,lado4:d<0?'antes':'despues',ref4:q.ref,grupo4:q.raw})
 }
}
// Contraste local sugerido por las tiras sueltas. Se muestran también los fallos fuera de Keiti.
const sueltas=ord.filter(t=>t.grupo==='3'&&t.ejes===1&&t.union==='S'&&t.sent==='D').map(t=>{
 const pred=t.niv===5?'K':t.niv===6?'M':'-'
 return {id:t.id,ref:t.ref,forma:t.final,W:t.w,voz:t.y,pred,acierto:+(pred===t.y),ajuste:+(t.o==='E'),
  unica:+pruebas.unico.some(u=>u.ref===t.ref)}
})
assert.equal(lineas.length,83)
assert.deepEqual(lineas.filter(t=>t.con30).map(t=>t.id).sort(),['Bv12','Ca6','Cb6','Ev6'])
assert.equal(frases.filter(t=>t.voz==='K'&&t.tupu==='W').length,4)
assert.equal(pares.filter(t=>t.c==='RRC'&&t.objetivo===30&&t.voz==='K'&&t.tupu==='W'&&t.pista!=='-').length,3)
for(const [k,a] of Object.entries({contextoLineas:lineas,tirasJunto4:pares,tupuTiras:frases,otros30con4:ext,sueltasTiras:sueltas}))tabla(k,a)
