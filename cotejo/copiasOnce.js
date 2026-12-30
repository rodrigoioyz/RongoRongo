'use strict'
// Alineacion de P, H y Q sin usar 1 ni 11 como anclas. Cada objeto se toma
// en el orden de tablets.json (recto seguido de verso). # cuenta grupos, / componentes.
const assert=require('node:assert/strict'),{leer,salida,tabla}=require('./base.js')
const T=JSON.parse(leer('tablets.json')),piezas=['P','H','Q']
const valido=a=>/^\d+[A-Za-z]*(?:[.:;]\d+[A-Za-z]*)*$/.test(a)&&a.match(/\d+/g).every(v=>+v!==0&&+v!==999)
function unidad(id,g){
 const n=valido(g)?g.replace(/[A-Za-z]/g,''):''
 const foco=n==='1'||n==='11'
 const ancla=n&&!n.split(/[.:;]/).some(v=>v==='1'||v==='11')?n:null
 return {id,g,n,foco,ancla}
}
const grupos=p=>Object.entries(T[p]).flatMap(([id,s])=>s.replace(/\*$/,'').split('-').map((raw,z)=>
 unidad(id+'#'+(z+1),raw.trim().replace(/\d+/g,k=>String(+k)))))
// Una duda desactiva todo el grupo tambien al descomponerlo. Se mantiene su longitud.
const listas=componentes=>Object.fromEntries(piezas.map(p=>[p,componentes?
 grupos(p).flatMap(a=>a.g.split(/[.:;]/).map((v,r)=>unidad(a.id+'/'+(r+1),a.n?v:'?'))):grupos(p)]))
// Needleman-Wunsch con coste lineal. Un paso pertenece a alguna solucion
// optima si prefijo + paso + sufijo da el valor global. No se rompen empates.
function alinear(A,B,hueco){
 const m=A.length,n=B.length,N=n+1
 const peso=(a,b)=>a.ancla&&a.ancla===b.ancla?4:-1
 const F=new Int32Array((m+1)*N),R=new Int32Array((m+1)*N)
 for(let i=0;i<=m;i++)for(let j=0;j<=n;j++){
  const k=i*N+j
  F[k]=!i||!j?(i+j)*hueco:Math.max(F[k-N]+hueco,F[k-1]+hueco,F[k-N-1]+peso(A[i-1],B[j-1]))
  const r=(m-i)*N+n-j
  R[r]=!i||!j?(i+j)*hueco:Math.max(R[r+N]+hueco,R[r+1]+hueco,R[r+N+1]+peso(A[m-i],B[n-j]))
 }
 assert.equal(F[m*N+n],R[0])
 const pares=A.map(()=>new Set()),inversos=B.map(()=>new Set())
 for(let i=0;i<=m;i++)for(let j=0;j<=n;j++){
  const k=i*N+j
  if(i<m&&F[k]+hueco+R[k+N]===R[0])pares[i].add(-1)
  if(j<n&&F[k]+hueco+R[k+1]===R[0])inversos[j].add(-1)
  if(i<m&&j<n&&F[k]+peso(A[i],B[j])+R[k+N+1]===R[0]){pares[i].add(j);inversos[j].add(i)}
 }
 return [pares,inversos]
}
function medir(listas){
 const pares={}
 for(const [p,q] of ['PH','PQ','HQ']){
  const a=listas[p],b=listas[q]
  const F=[-1,-2,-3].map(v=>alinear(a,b,v))
  pares[p+q]=a.map((_,i)=>[...new Set(F.flatMap(x=>[...x[0][i]]))])
  pares[q+p]=b.map((_,i)=>[...new Set(F.flatMap(x=>[...x[1][i]]))])
 }
 function evaluar(p,q,i){
  const a=listas[p],b=listas[q],f=pares[p+q],dest=f[i]
  if(dest.length!==1){
   const d=dest.filter(j=>j!==-1)
   return {estado:'empate',opciones:dest.length,hueco:dest.includes(-1),
     desde:b[Math.min(...d)].id,hasta:b[Math.max(...d)].id}
  }
  const j=dest[0]
  if(j===-1)return {estado:'hueco'}
  assert.deepEqual(pares[q+p][j],[i])
  function apoyo(s){
   const t=[]
   for(let x=i+s;x>=0&&x<a.length&&Math.abs(x-i)<=25;x+=s){
    const [y]=f[x]
    if(f[x].length===1&&y>=0&&Math.abs(j-y)<=25&&a[x].ancla&&a[x].ancla===b[y].ancla)t.push([x,y])
   }
   return t
  }
  const iz=apoyo(-1),de=apoyo(1)
  const extremo=t=>t.length?[a[t.at(-1)[0]].id,b[t.at(-1)[1]].id]:[]
  const firme=iz.length>=3&&de.length>=3&&[...iz,...de].some(([x,y])=>Math.min(Math.abs(x-i),Math.abs(y-j))>4)
  return {estado:!firme?'poco apoyo':b[j].n?'fijo':'ilegible',id:b[j].id,g:b[j].g,n:b[j].n,
   apoyos:[iz.length,de.length],extremos:[extremo(iz),extremo(de)]}
 }
 return (id,q)=>{
  const p=id[0],i=listas[p].findIndex(a=>a.id===id)
  assert(i>=0)
  return evaluar(p,q,i)
 }
}
const G=listas(false),C=listas(true),porG=medir(G),porC=medir(C)
const filas=[],otras=[],rotulos=['PH','PQ','HQ']
const cruces=(a,b)=>a==='1'&&b==='11'||a==='11'&&b==='1'
for(const p of piezas)for(const a of G[p])if(a.foco)for(const q of piezas)if(p!==q){
 const g=porG(a.id,q),c=porC(a.id+'/1',q)
 const doble=g.estado==='fijo'&&c.estado==='fijo'&&g.id+'/1'===c.id&&g.n===c.n
 const estado=doble?a.n===g.n?'igual':cruces(a.n,g.n)?'alternancia':'otro':'sin resolver'
 filas.push({id:a.id,g:a.g,q,grupos:g,componentes:c,estado})
}
for(const p of piezas)for(const a of C[p])if(a.n==='1')for(const q of piezas)if(p!==q){
 const c=porC(a.id,q)
 if(c.estado==='fijo'&&c.n==='11')otras.push({id:a.id,q,componentes:c,grupos:porG(a.id.split('/')[0],q)})
}
// Cada par se registra en los dos sentidos si ambos centros son 1 u 11.
// Contar una vez por pareja, y conservar por separado las lecturas alternativas.
const resumen=rotulos.map(pq=>{
 const l=filas.filter(t=>t.id[0]+t.q===pq)
 return {pq,n:l.length,estados:tabla(l.map(t=>t.estado)),pares:l.filter(t=>t.estado!=='sin resolver')
  .map(t=>[t.id,t.g,t.grupos.id,t.grupos.g])}
})
const casos=filas.filter(t=>t.estado==='alternancia'&&t.g.replace(/[A-Za-z]/g,'')==='1').map(t=>[t.id,t.grupos.id])
assert.equal(2*casos.length,filas.filter(t=>t.estado==='alternancia').length)
const masApoyo=filas.filter(t=>t.estado==='alternancia'&&t.id[0]==='P'&&
 Math.min(...t.grupos.apoyos,...t.componentes.apoyos)>=5).map(t=>[t.id,t.grupos.id])
const compuestos=[]
for(const p of Object.keys(T)){
 const l=grupos(p)
 for(const [i,a] of l.entries())if(/^(1|11)\.95\.3$/.test(a.n)){
  const pares={}
  if(piezas.includes(p))for(const q of piezas)if(p!==q){
   pares[q]=[porG(l[i-1].id,q),porG(a.id,q),porC(a.id+'/1',q)]
  }
  compuestos.push({id:a.id,pasaje:l.slice(i-2,i+3).map(x=>x.g),pares})
 }
}
const ejemplo=['Pr11#19','Qv2#11','Pv10#46','Hv9#39','Pr6#8','Hr6#41','Qr6#10','Pr7#9','Hr7#39','Qr7#24','Pv3#19','Qv4#4','Hv1#9','Pv3#32','Qv4#17','Pv4#7','Hv1#26','Qv4#32','Pv11#14','Hv10#1','Pr1#42','Hr1#52','Hv7#45','Pv9#14']
const ventanas=ejemplo.map(id=>{
 const l=G[id[0]],i=l.findIndex(x=>x.id===id)
 assert(i>=6)
 return {id,desde:l[i-6].id,hasta:l[i+6].id,grupos:l.slice(i-6,i+7).map(x=>x.g)}
})
salida('copiasOnce',{resumen,casos,masApoyo,otras,compuestos,ventanas,filas})
