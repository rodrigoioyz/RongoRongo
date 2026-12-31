'use strict'
// B782. node brechas/ocultarI.cjs cotejo [--verificar]
const {keys,val,m,tabla,assert}=require('./basesAccion.cjs')
const {campos}=require('../variantes/literal.cjs')
const numeros=s=>[...s.matchAll(/\d+/g)].map(x=>+x[0]).filter(x=>x>0&&x<999&&x!==128)
const T=[...new Set(campos.filter(c=>c.loc.startsWith('Ia')).map(c=>c.loc.split('#')[0]))]
assert.equal(T.length,14)
const letras=s=>s.split('.').filter(z=>/^[0-9]/.test(z)).join('.')
const score=(a,b,sub)=>{
 if(!a.length||!b.length)return sub
 if(a.join('.')===b.join('.'))return 0
 return a.some(x=>b.includes(x))?Math.ceil(sub/2):sub
}
function matriz(a,b,sub){
 const r=Array.from({length:a.length+1},()=>new Int32Array(b.length+1))
 for(let i=0;i<=a.length;i++)r[i][0]=2*i
 for(let j=0;j<=b.length;j++)r[0][j]=2*j
 for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){
  r[i][j]=Math.min(r[i-1][j]+2,r[i][j-1]+2,r[i-1][j-1]+score(a[i-1],b[j-1],sub))
 }
 return r
}
const filas=[],lineas=[]
for(let l=0;l<T.length;l++){
 const id='Ia'+(l+1),r=keys.filter(k=>k.startsWith(id+'-'))
 const t=campos.filter(c=>c.loc.startsWith(T[l]+'#'))
 assert(r.every((k,i)=>+k.slice(-3)===i+1))
 const a=r.map(k=>numeros(letras(val(k)))),b=t.map(c=>numeros(c.txt))
 const n=a.length,q=b.length
 lineas.push({RRC:id,T:T[l],nRRC:n,nT:q,iniRRC:r.slice(0,5).map(k=>val(k)).join(' '),iniT:t.slice(0,5).map(c=>c.txt).join(' ')})
 const matrices=[2,3].map(sub=>[matriz(a,b,sub),matriz([...a].reverse(),[...b].reverse(),sub)])
 for(const [i,k] of r.entries()){
  const f=val(k)
  if(!['600.6.76','600.76','230.6'].includes(f))continue
  const opciones=matrices.map(([u,v])=>{
   // El centro de ninguna edición aporta puntos. Se permite que quede sin corresponder.
   const costos=b.map((_,j)=>u[i][j]+2+v[n-1-i][q-1-j])
   const vacio=Math.min(...Array.from({length:q+1},(_,j)=>u[i][j]+2+v[n-1-i][q-j]))
   const mejor=Math.min(vacio,...costos)
   return [...costos.flatMap((c,j)=>c===mejor?[j]:[]),...(vacio===mejor?[-1]:[])]
  })
  const unir=xs=>xs.map(j=>j===-1?'X':j+1).join(',')
  const solo=[...new Set(opciones.flat())],j=solo.length===1?solo[0]:-1
  const tramo=(v,j)=>v.slice(Math.max(0,j-3),j+4).join(' ')
  filas.push({k,forma:f,conf:m[k].confidence??'NA',T:T[l],coste2:unir(opciones[0]),coste3:unir(opciones[1]),
   sitio:j<0?'-':t[j].loc,lectura:j<0?'-':t[j].txt,estado:j<0?'ambiguo':t[j].motivo,
   entornoRRC:tramo(r.map(z=>val(z)),i),entornoT:j<0?'-':tramo(t.map(z=>z.txt),j)})
 }
}
tabla('lineasBrazoI',lineas)
tabla('ocultarI',filas)
// Inspección visual de los ocho calcos. Observaciones manuales, no clasificación automática.
const vista={'Ia14-057':'dedos_arriba','Bb5-040':'sin_dedos_claros','Pr8-039':'sin_dedos_claros',
 'Ia14-068':'sin_dedos_claros','Ia12-031':'sin_dedos_claros','Ia13-080':'sin_dedos_claros',
 'Ia2-044':'sin_dedos_claros','Ia5-013':'sin_dedos_claros'}
const extra=keys.filter(k=>val(k)==='600.76')
assert.deepEqual(extra,Object.keys(vista).sort())
tabla('dibujosSin6',extra.map(k=>({k,etiqueta:val(k),conf:m[k].confidence??'NA',calco:vista[k],
 lecturaT:filas.find(t=>t.k===k)?.lectura??'no_alineada'})))
