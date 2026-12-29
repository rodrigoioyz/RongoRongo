'use strict'
const {csv,limpiar,salida,tabla}=require('./base.js'),assert=require('node:assert/strict')
const runs=csv('parallel_runs_fuzzy.csv'),fichas=csv('allograph_pairs.csv')
const grupos=new Map()
for(const r of runs){
 const X=r.text_a.split('-'),Y=r.text_b.split('-')
 assert.equal(X.length,+r.len);assert.equal(Y.length,+r.len)
 for(const [j,x] of X.entries()){
  const y=Y[j],a=limpiar(x).split('.')[0],b=limpiar(y).split('.')[0]
  if(a===b)continue
  const k=[a,b].sort().join('/')
  function loc(s,v){const [l,p]=s.split('@');return {l,p:+p,j,v}}
  let u=loc(r.from_a,x),v=loc(r.from_b,y)
  if(!grupos.has(k))grupos.set(k,[])
  grupos.get(k).push({fila:r.fila,iz:a<b?u:v,de:a<b?v:u})
 }
}
assert.equal(grupos.size,fichas.length)
// Mismo renglón de inicio e igual desplazamiento. Para los vértices
// compartidos se comprueba abajo que coinciden también los fragmentos.
const id=t=>t.l+'@'+(t.p+t.j)
function maximo(p,i=0,usados=[]){
 if(i===p.length)return 0
 const e=[id(p[i].iz),id(p[i].de)]
 const omitir=maximo(p,i+1,usados)
 return e.some(x=>usados.includes(x))?omitir:Math.max(omitir,1+maximo(p,i+1,usados.concat(e)))
}
const T=Object.assign({},...Object.values(JSON.parse(require('./base.js').leer('tablets.json'))))
function validar(t){
 const k=t.l.replace(/0(\d)$/,'$1')
 const g=T[k].replace(/\*$/,'').split('-')
 const j=t.p+t.j
 const pos=g.flatMap((x,r)=>limpiar(x).split('.')[0]===String(+limpiar(t.v).split('.')[0])&&Math.abs(j-r)<=2?[r]:[])
 return {k,pos:pos.map(r=>[r+1,g[r]])}
}
const resultados=fichas.map(t=>{
 const k=t.a+'/'+t.b,p=grupos.get(k)
 assert.equal(+t.count,p.length)
 const comunes=[]
 for(const lado of ['iz','de']){
  for(const [marca,n] of Object.entries(tabla(p.map(z=>id(z[lado])))))if(n>1){
   const partes=p.filter(z=>id(z[lado])===marca).map(z=>{
    const r=runs[z.fila-2],h=z[lado]
    const pref=h.l+'@'+h.p
    const s=(r.from_a===pref?r.text_a:r.text_b).split('-')
    assert.equal(s[h.j],h.v)
    return {inicio:h.p,fin:h.p+s.length,serie:s}
   })
   const a=Math.max(...partes.map(t=>t.inicio)),b=Math.min(...partes.map(t=>t.fin))
   const tramos=partes.map(t=>t.serie.slice(a-t.inicio,b-t.inicio).join('-'))
   assert.equal(new Set(tramos).size,1)
   comunes.push({marca,solapamiento:b-a})
  }
 }
 return {k,n:p.length,candidato:t.candidate==='True',max:maximo(p),comunes,...(p.length>1?{p}:{}),...(k==='400/600'?{control:p.map(r=>[validar(r.iz),validar(r.de)])}:{})}
})
salida('testigos',{filas:runs.length,cambios:resultados.reduce((s,z)=>s+z.n,0),resultados})
