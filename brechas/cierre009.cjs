'use strict'
// B761. node brechas/cierre009.cjs cotejo [--verificar]
const {tabla,assert}=require('./base.cjs')
const {clases,capas,loc}=require('../signo028/base.cjs')
const {campos}=require('../variantes/literal.cjs')
const barras=new Set(campos.filter(t=>t.marca).map(t=>t.loc))
function marcas(c,a){
 // El detector sólo recibe 1 = base, -1 = límite y 0 = cualquier otro componente.
 return a.map(t=>!t.x||t.x>=999||t.x===128||(c==='T'&&barras.has(t.id+'#'+t.g))?-1:
  (t.x===65||t.x===66)?1:0)
}
function detectar(m,d){
 const grupos=[]
 let g
 for(const [i,x] of m.entries()){
  if(x===-1){g=null;continue}
  if(x!==1)continue
  if(!g||i-g[g.length-1]>d+1){g=[];grupos.push(g)}
  g.push(i)
 }
 return grupos
}
const detalle=[],serie=[],prueba=[]
for(const c of clases)for(const d of [1,2,3,4]){
 const casos=[]
 for(const [id,a] of capas[c]){
  const m=marcas(c,a)
  for(const g of detectar(m,d)){
   if(g.length<3)continue
   const f=g[0],p=g.at(-2),q=g.at(-1)
   const pareja=(i,j)=>a[i].k===1&&a[j].k===1&&a[i].n>=2&&a[j].n>=2&&
    a[j].g===a[i].g+1&&a[i].x===a[j].x&&a[i+1].x===9&&a[j+1].x===6
   const z={capa:c,salto:d,linea:id,inicio:a[f].g,fin:a[q].g,marcas:g.length,
    penultima:a[p].raw,ultima:a[q].raw,despues:a[q+a[q].n-a[q].k+1]?.raw||'-',
    cierre:+pareja(p,q),otros:g.slice(0,-2).filter((i,j)=>pareja(i,g[j+1])).length}
   casos.push(z);detalle.push(z)
   if(d===2)for(const [j,i] of g.entries()){
    const sig=g[j+1],h=sig??(i+1)
    serie.push({capa:c,linea:id,inicio:a[f].g,posicion:j+1,desdeFin:g.length-j,
     lugar:loc(a[i]),base:a[i].f,campo:a[i].raw,
     hastaProxima:sig===undefined?'-':a.slice(i+1,h).map(t=>t.f).join(' ')||'='})
   }
  }
 }
 for(const n of [3,4,5,6,7,8,9,10]){
  const a=casos.filter(z=>z.marcas>=n),b=a.filter(z=>z.cierre)
  prueba.push({capa:c,salto:d,minimo:n,series:a.length,conCierre:b.length,
   anteriores:a.reduce((s,z)=>s+z.otros,0),lineas:a.map(z=>z.linea+'#'+z.inicio).join(',')})
 }
 if(d===2){
  assert.equal(casos.filter(z=>z.cierre).length,4)
  assert.equal(casos.filter(z=>z.marcas>=6).length,4)
  assert(casos.filter(z=>z.cierre).every(z=>z.marcas>=6))
 }
}
tabla('cierre009',detalle)
tabla('marcas009',serie)
tabla('sensibilidad009',prueba)
console.log('OK',detalle.length,'series con al menos tres marcas, sumando ajustes y capas')
