'use strict'
// B1014. node brechas/sustituciones84.cjs cotejo [--verificar]
const {capas,loc,seq}=require('../signo028/base.cjs')
const {campos}=require('../variantes/literal.cjs')
const {tabla,assert}=require('./base.cjs')
const marcas=new Set(campos.filter(t=>t.marca).map(t=>t.loc))
const reglas=[['005','052'],['208','200.200'],['308','300.300'],['208','209'],['208','308'],
 ['577','561'],['430','670'],['430','600'],['670','600']]
const familia=id=>'GK'.includes(id[0])?'GK':id[0]
const ok=t=>t&&t.x>0&&t.x<999&&t.x!==128
const junta=(a,b)=>a.g===b.g?'.':'-'
function buscar(c,centro,excluir){
 const p=centro.split('.').map(Number),filas=[]
 let n=0
 for(const [id,a] of capas[c]){
  if(excluir.includes(id[0]))continue
  const usable=(i,j)=>i>=0&&j<a.length&&a.slice(i,j+1).every((t,r)=>ok(t)&&
     !(r&&c==='T'&&t.k===1&&marcas.has(id+'#'+t.g)))
  for(let i=0;i<a.length;i++){
   const j=i+p.length-1
   if(!seq(a,i,p)||!usable(i,j))continue
   n++
   if(!usable(i-1,j+1))continue
   const marco=(d,literal)=>{if(!usable(i-d,j+d))return ''
    const b=a.slice(i-d,i).concat([{g:a[i].g,x:'*',f:'*'}],a.slice(j+1,j+d+1))
    return b.map((t,r)=>(r?junta(r===d+1?a[j]:b[r-1],t):'')+(literal?t.f:t.x)).join('')
   }
   const contexto=a.slice(i-1,j+2).map((t,r)=>(r?junta(a[i-2+r],t):'')+t.f).join('')
   filas.push({id,ref:loc(a[i]),fam:familia(id),vecinos:a[i-1].x+'/'+a[j+1].x,
      unido:marco(1,false),doble:marco(2,false),literal:marco(1,true),contexto})
  }
 }
 return {n,filas}
}
function comparar(A,B,clave){
 const z=new Map()
 for(const a of A.filas)for(const b of B.filas){
  if(a.fam===b.fam||!a[clave]||a[clave]!==b[clave])continue
  if(!z.has(a[clave]))z.set(a[clave],[])
  z.get(a[clave]).push([a,b])
 }
 return z
}
const resumen=[],pares=[],vista=[]
for(const c in capas)for(const [x,y] of reglas){
 const excl='ABCEHPQ'+(x==='577'?'RN':'')
 const a=buscar(c,x,excl),b=buscar(c,y,excl)
 const v=comparar(a,b,'vecinos'),u=comparar(a,b,'unido'),w=comparar(a,b,'doble')
 const mismo=A=>comparar(A,A,'unido').size
 const literal=comparar(a,b,'literal')
 assert([...literal.values()].every(xs=>xs.every(([f,g])=>f.unido===g.unido)))
 resumen.push({c,x,y,totalX:a.n,totalY:b.n,flancosX:a.filas.length,flancosY:b.filas.length,
  vecinos:v.size,bordes:u.size,dos_lados_2:w.size,literalT:c==='T'?literal.size:'NA',
  controlX:mismo(a),controlY:mismo(b)})
 for(const [k,ps] of v)for(const [f,g] of ps)pares.push({c,x,y,vecinos:k,posX:f.ref,posY:g.ref,
  marcoX:f.contexto,marcoY:g.contexto,bordes:+(f.unido===g.unido),doble:+!!(f.doble&&f.doble===g.doble),
  literalT:c==='T'?+(f.literal===g.literal):'NA'})
 if(x==='005'&&c==='T')for(const f of b.filas)vista.push({pos:f.ref,marco:f.contexto,
   comparables_005:a.filas.filter(g=>g.fam!==f.fam&&g.vecinos===f.vecinos).length})
}
tabla('sustituciones84',resumen)
tabla('control052',vista)
if(pares.length)tabla('pares84',pares)
console.log('Pares con dos vecinos',pares.length)
