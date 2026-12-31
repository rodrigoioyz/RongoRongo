'use strict'
// B908. Ocultar todas las palabras que siguen a to. Dar al alineador solo posiciones.
const {tabla,assert}=require('./base.cjs')
const {ed}=require('./tercera003.cjs')
const {glosa}=require('./tupu.cjs')
const {datos}=require('./cierresIhe.cjs')
const {palabras}=require('./marcasPunta.cjs')
const {opciones}=require('./eleccionPoste.cjs')
const tras=w=>palabras(w).flatMap((x,i,a)=>x==='to'&&a[i+1]?[a[i+1]]:[])
const sal=[],tab=[],res=[]
for(const c of ed){
 const M=datos(c).filter(t=>t.id[0]==='B').map(({id,g,y})=>({
   id,y,L:g.filter(t=>c==='RRC'?t.raw==='4.6':t.n===2&&t.x===4&&t.xs[1]===64),
   W:y.flatMap((w,j)=>tras(w).length?[j+1]:[])
 }))
 for(const r of [0,1,2,3]){
  const evaluados=[]
  for(const {id,y,L,W} of M){
   if(!W.length)continue
   const alternativas=opciones(L.map(t=>t.W),W,r)
   const pares=alternativas.map(sol=>sol.map(([i,j])=>({g:L[i],w:j})))
   const n=W.filter(j=>tras(y[j-1]).includes('toga')).length
   const ac=pares.map(a=>a.filter(z=>tras(y[z.w-1]).includes('toga')).length)
   const dato={c,r,id,conTo:W.length,toga:n,G:L.length,sol:pares.length,cubiertos:pares[0].length,min:Math.min(...ac),max:Math.max(...ac)}
   tab.push(dato);evaluados.push(dato)
   if(r===1)for(const j of W){
    const referencias=pares.map(a=>a.find(z=>z.w===j)?.g.ref||'-')
    sal.push({c,id,W:j,segmento:glosa(y[j-1]),X:tras(y[j-1]).join(' '),ref:[...new Set(referencias)].join(' ')})
   }
  }
  for(const grupo of ['B','sinBv10','mismasLineas']){
   const l=evaluados.filter(t=>grupo==='B'||(grupo==='sinBv10'?t.id!=='Bv10':t.toga>0))
   const d={c,r,grupo,lineas:l.length}
   for(const k of ['conTo','toga','cubiertos','min','max'])d[k]=l.reduce((n,t)=>n+t[k],0)
   res.push(d)
  }
 }
}
assert(res.length===48)
tabla('ciegoTo',sal)
tabla('lineasTo',tab)
tabla('resumenTo',res)
// Comparar con todos los tipos de dos componentes. Los 0, 128 y 999 no son candidatos.
const comp=[]
for(const c of ed){
 const tipo=t=>c==='RRC'?t.raw:t.xs.join('.')
 const m=datos(c).filter(t=>t.id[0]==='B').map(({id,g,y})=>({
  id,y,g:g.filter(t=>t.n===2&&t.xs.every(x=>x>0&&x!==128&&x<999)),W:y.flatMap((w,j)=>tras(w).length?[j+1]:[])
 }))
 const tipos=new Set(m.flatMap(q=>q.g.map(tipo)))
 for(const signo of tipos){
  const d={c,signo,n:0,seleccion:0,min:0,max:0}
  for(const {g,y,W} of m){
   const L=g.filter(t=>tipo(t)===signo)
   if(!L.length)continue
   const sol=opciones(L.map(t=>t.W),W,1)
   const H=sol.map(s=>s.filter(([i,j])=>tras(y[j-1]).includes('toga')).length)
   d.n+=L.length;d.seleccion+=sol[0].length;d.min+=Math.min(...H);d.max+=Math.max(...H)
  }
  comp.push(d)
 }
}
tabla('competidoresTo',comp)
