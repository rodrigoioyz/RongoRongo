'use strict'
// B850. node brechas/predecirTiras.cjs cotejo [--verificar]
const {tabla,assert,frac}=require('./base.cjs')
const {obs}=require('./grafiaTiras.cjs')
const {D,nombre}=require('./voz062.cjs')
const {series,ed}=require('./tercera003.cjs')
const S=Object.fromEntries(ed.map(c=>[c,series(c)]))
const es=t=>t.x===3||t.x===30
const extraer=(c,id)=>S[c].get(nombre(id,c)).filter(es)
const voz=x=>x===123?'K':'M'
const registros=[],lineas=[],pruebas={unico:[],orden:[],homogenea:[],diagnostico:[]}
const firma=g=>g.map(t=>t.x).join(',')||'-'
for(const {id,y} of D){
 const G=extraer('RRC',id)
 if(id.startsWith('Ev'))G.sort((a,b)=>b.g-a.g||a.k-b.k)
 const V=y.flatMap((w,i)=>w.flatMap((x,k)=>x===76||x===123?[{v:voz(x),w:i+1,pos:k+1}]:[]))
 const unico=G.length===1&&V.length===1,hay=G.length>0&&V.length>0
 const simple=new Set(G.map(t=>t.ref)).size===G.length
 const diag=['Cb10','Cb12'].includes(id)
 const orden=hay&&G.length===V.length&&simple
 const hom=hay&&new Set(V.map(t=>t.v)).size===1
 const acuerdo=ed.every(c=>firma(extraer(c,id))===firma(extraer('RRC',id)))
 lineas.push({id,RRC:firma(G),voces:V.map(t=>t.v).join('')||'-',W:V.map(t=>t.w).join(',')||'-',
  nG:G.length,nV:V.length,unico:+unico,orden:+orden,homogenea:+hom,diagnostico:+diag,
  T:firma(extraer('T',id)),D1:firma(extraer('D1',id)),D2:firma(extraer('D2',id)),acuerdo:+acuerdo})
 for(const [i,t] of G.entries()){
  if(G.findIndex(z=>z.ref===t.ref)!==i)continue
  const p=obs[t.ref],v=orden?V[i]:hom?{v:V[0].v,w:'-',pos:'-'}:null
  assert(p&&p.grupo===t.raw)
  const r={...p,id,o:id[0],y:v?.v,w:v?.w,pos:v?.pos,acuerdo}
  if(diag){assert(orden);pruebas.diagnostico.push(r);continue}
  if(unico)pruebas.unico.push(r)
  if(orden)pruebas.orden.push(r)
  // Sensibilidad débil de coaparición, una fila por calco, sin repartir un dibujo entre dos signos.
  if(hom)pruebas.homogenea.push(r)
 }
}
assert.equal(lineas.length,83)
assert.equal(lineas.reduce((s,t)=>s+t.nV,0),160)
const dist=(a,b)=>Math.abs(a.niv-b.niv)+3*((a.sent!==b.sent)+(a.union!==b.union)+(a.ejes!==b.ejes))
const cat=t=>t.real?'K':'M',regla=t=>t.pred?'K':'M'
function vecinos(t,a){
 const c=a.filter(r=>r.o!==t.o).map(u=>({u,d:dist(t,u)})).sort((a,b)=>a.d-b.d)
 assert(c.length)
 return c.filter(r=>r.d<=(c[2]||c.at(-1)).d).map(r=>r.u)
}
const votar=s=>s.filter(r=>r.y==='K').length*2>s.length?'K':'M'
const resultados=[]
function medir(prueba,sub,a){
 const con=a.map(t=>{
  const v=vecinos(t,a)
  const z={prueba,sub,id:t.id,ref:t.ref,grupo:t.grupo,forma:t.final,W:t.w,pos:t.pos,voz:t.y,
   siempreM:'M',catalogo:cat(t),grafia:regla(t),vecinos:votar(v),nVec:v.length,nK:v.filter(x=>x.y==='K').length}
  registros.push(z);return z
 })
 for(const fuera of ['ABCE','A','B','C','E']){
  const q=con.filter(r=>fuera.includes(r.id[0]))
  if(!q.length)continue
  for(const metodo of ['siempreM','catalogo','grafia','vecinos']){
   const m=q.filter(x=>x.voz==='M'),k=q.filter(x=>x.voz==='K')
   const ok=a=>a.filter(r=>r[metodo]===r.voz).length
   resultados.push({prueba,sub,fuera,metodo,lineas:new Set(q.map(r=>r.id)).size,n:q.length,ok:ok(q),
    M:m.length,okM:ok(m),K:k.length,okK:ok(k),exactitud:frac(ok(q),q.length),
    equilibrada:m.length&&k.length?+((ok(m)/m.length+ok(k)/k.length)/2).toFixed(6):'-'})
  }
 }
}
for(const [p,v] of Object.entries(pruebas))if(p!=='diagnostico'){
 medir(p,'todos',v)
 medir(p,'solo3',v.filter(x=>!x.real))
 medir(p,'acuerdo',v.filter(x=>x.acuerdo))
}
function* formas(n,k){
 if(k===0||k===n){yield (k?'K':'M').repeat(n);return}
 for(const s of formas(n-1,k))yield 'M'+s
 for(const s of formas(n-1,k-1))yield 'K'+s
}
function* permutar(a,orden='ABCE'){
 if(!orden){yield a;return}
 const g=a.filter(t=>t.o===orden[0])
 for(const s of formas(g.length,g.filter(t=>t.y==='K').length)){
  let i=0
  yield* permutar(a.map(t=>t.o===orden[0]?{...t,y:s[i++]}:t),orden.slice(1))
 }
}
function diferencia(a){
 let d=0
 for(const t of a)d+=+(votar(vecinos(t,a))===t.y)-(cat(t)===t.y)
 return d
}
const perm=[]
for(const sub of ['todos','solo3']){
 const a=pruebas.unico.filter(t=>sub==='todos'||!t.real)
 const obs=diferencia(a),h={}
 let n=0,mayor=0
 for(const u of permutar(a)){
  const d=diferencia(u);n++;mayor+=+(d>=obs);h[d]=(h[d]||0)+1
 }
 for(const d of Object.keys(h).map(Number).sort((x,y)=>x-y))perm.push({sub,delta:d,veces:h[d],observado:obs,n,cola:mayor,p:frac(mayor,n)})
}
const pares=[]
for(const [p,a] of Object.entries(pruebas))for(const x of a)for(const y of a){
 if(x.y!=='M'||y.y!=='K'||dist(x,y)||x.real!==y.real)continue
 pares.push({p,M:x.ref,wM:x.w,gM:x.grupo,K:y.ref,wK:y.w,gK:y.grupo,formaM:x.final,formaK:y.final,
  mismoGrupo:+(x.grupo===y.grupo),mismaPieza:+(x.o===y.o)})
}
const diag=pruebas.diagnostico.map(t=>({id:t.id,ref:t.ref,grupo:t.grupo,forma:t.final,W:t.w,pos:t.pos,voz:t.y,
  catalogo:cat(t),grafia:regla(t),vecinos:votar(vecinos(t,pruebas.orden))}))
module.exports={lineas,pruebas,extraer,vecinos,votar,dist}
if(require.main===module){
 tabla('lineasForma',lineas);tabla('prediccionesForma',registros);tabla('balanceForma',resultados)
 tabla('permutaForma',perm);tabla('choquesForma',pares);tabla('controlMamari',diag)
 console.table(resultados.filter(t=>t.fuera==='ABCE'&&t.sub!=='acuerdo'))
 console.table(perm)
}
