'use strict'
const {assert,tramos,tabla,tsv,agrupar,unicos}=require('../familiaF/base.cjs')
const {a,mostrar}=require('../familiaF/paralelos.cjs')
function tomar(t,dir,n=8){
 const v=[]
 for(let k=1;k<=n&&a(t,k*dir);k++)v.push(a(t,k*dir))
 return v
}
const etiqueta=x=>x.suf.includes('f')?'F':x.k<x.tam&&a(x,1).base==='006'?'S':x.k<x.tam&&a(x,1).base==='064'?'D':'O'
const series=tramos.flat().filter(t=>t.num===73).map(t=>{
 const clase=etiqueta(t),u='SD'.includes(clase)?a(t,1):t
 const exacta=t.objetivo&&(u===t||['006','064','064a'].includes(u.forma))
 return {t,u,clase,exacta,izq:tomar(t,-1),der:tomar(u,1)}
})
const centros=series.filter(t=>t.exacta)
assert.deepEqual(centros.map(t=>t.clase).sort().join(''),'D'.repeat(9)+'F'.repeat(17)+'O'.repeat(5)+'S'.repeat(38))
// Se enumeran todos los caminos con cero o una edición por lado, prefijos incluidos.
function caminos(a,b){
 const pref=[]
 function explorar(i,j,m,e,s){
  pref.push({i,j,m,e,s})
  if(i<a.length&&j<b.length&&a[i].num===b[j].num&&a[i].num!==73)
   explorar(i+1,j+1,m+1,e,s+'=')
  if(!e){
   if(i<a.length&&j<b.length)explorar(i+1,j+1,m,1,s+'x')
   if(i<a.length)explorar(i+1,j,m,1,s+'a')
   if(j<b.length)explorar(i,j+1,m,1,s+'b')
  }
 }
 explorar(0,0,0,0,'')
 return pref.filter(t=>!t.s||t.s.endsWith('=')).sort((x,y)=>y.m-x.m||x.e-y.e)
}
function separar(x,y,l,r){
 return x.t.j!==y.t.j||x.u.i+r.i<y.t.i-l.j||y.u.i+r.j<x.t.i-l.i
}
function elegir(x,y){
 const iz=caminos(x.izq,y.izq),de=caminos(x.der,y.der)
 const pares=[]
 for(const l of iz)for(const r of de){
  if(!separar(x,y,l,r))continue
  const n=l.m+r.m,min=Math.min(l.m,r.m)
  pares.push({l,r,n,min,apto:+(n>=6&&min>=2)})
 }
 const orden=(p,q)=>q.apto-p.apto||q.min-p.min||q.n-p.n||p.l.e+p.r.e-q.l.e-q.r.e
 const mejor=pares.sort(orden)[0]
 const lado=k=>Math.max(...pares.map(t=>t[k].m))
 return {...mejor,izq:lado('l'),der:lado('r')}
}
const cadena=(x,l,r)=>mostrar(tramos[x.t.j].slice(x.t.i-l,x.u.i+r+1))
const pares=[]
for(const [i,x] of series.entries())for(const y of series.slice(0,i)){
 const {l,r,n,min,apto,izq,der}=elegir(x,y)
 const familia=x.t.familia===y.t.familia
 pares.push({clases:[x.clase,y.clase].sort().join(''),a:x.t.ref,b:y.t.ref,exactas:+(x.exacta&&y.exacta),
  familia:+familia,apto,n,min,izq,der,camino_izq:l.s,camino_der:r.s,
  A:cadena(x,l.i,r.i),B:cadena(y,l.j,r.j)})
}
function resumen(a){
 return [...agrupar(a,t=>t.clases)].map(([clases,g])=>({clases,pares:g.length,
   aptos:g.filter(t=>t.apto).length,dos_por_lado:g.filter(t=>t.min>=2).length,
   seis_un_lado:g.filter(t=>Math.max(t.izq,t.der)>=6).length,
   max_un_lado:Math.max(...g.map(t=>Math.max(t.izq,t.der))),max_equilibrado:Math.max(...g.map(t=>t.min)),
   max_con_ambos:Math.max(0,...g.filter(t=>t.min>0).map(t=>t.n))})).sort((x,y)=>x.clases.localeCompare(y.clases))
}
const principal=pares.filter(t=>t.exactas)
const informe={clases:tabla(centros,t=>t.clase),ampliadas:tabla(series,t=>t.clase),principal:resumen(principal),extra:resumen(pares.filter(t=>!t.exactas)),
 aciertos:pares.filter(t=>t.apto),cercanos:principal.filter(t=>['DF','FS','DS'].includes(t.clases)&&(t.min>=1||t.izq>=3||t.der>=3))}
if(require.main===module){
 if(process.argv.includes('--tabla'))console.log(tsv(Object.keys(pares[0]),pares))
 else console.log(JSON.stringify(informe,null,1))
}
module.exports={centros,series,pares,tomar,caminos,elegir,etiqueta,mostrar,agrupar,tsv,assert,tramos,a,tabla,unicos}
