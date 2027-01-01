'use strict'
const {datos,ed,unicos,familias,unir,agrupar,num,tabla,assert}=require('./marcas85.cjs')
const {continuo,sec,clase,pos}=require('./intervalos85.cjs')
const {keys,m,val,key,familia}=require('./basesAccion.cjs')
const externos=keys.filter(k=>!'ABCE'.includes(k[0]))
// B1050. Exploración de la sustitución 790/730 y del patrón XYXY en todo el corpus externo.
const lista=t=>/^(H[vb]9|P[vb]10)$/.test(t.id)
const resultados=[],coinciden=[],bloques=[]
const par=(a,b)=>a.t.id[0]!==b.t.id[0]
const desc=w=>unir(w,t=>pos(t.t)+'='+t.x)
for(const c of ed){
 const partes=datos[c].map(continuo)
 for(const d of [1,2]){
  const singles=[],xyxy=[],xx=[]
  for(const s of partes)for(let i=0;i<s.length;i++){
   const t=s[i],x=t.f,y=s[i+1]?.f
   if(!y)continue
   const registro=n=>{
    const iz=i>=d?sec(s.slice(i-d,i)):'-',de=i+n+d<=s.length?sec(s.slice(i+n,i+n+d)):'-'
    return {t,x,y,iz,de,k:iz+' _ '+de,completo:iz!=='-'&&de!=='-'}
   }
   if(['730','790'].includes(x)&&i>=d&&i+d<s.length)singles.push(registro(1))
   if(x===y&&i>=d&&i+2+d<=s.length)xx.push(registro(2))
   if(x===y||s[i+2]?.f!==x||s[i+3]?.f!==y)continue
   const u=registro(4)
   if(d===1)bloques.push({c,ref:pos(t),x,y,iz:u.iz,de:u.de,grupos:new Set(s.slice(i,i+4).map(v=>v.ref)).size})
   if(u.completo)xyxy.push(u)
  }
  for(const fuera of [false,true]){
   const ok=t=>!fuera||!lista(t.t)
   const r={c,d,fuera:+fuera,con790:0,con730:0,canje:0,xyxy:0,con1:0,canjeX:0,canjeXcon1:0,reduceXX:0,reduceXXcon1:0}
   for(const v of singles.filter(ok))r['con'+v.x]++
   function anotar(tipo,a,b){
    r[tipo]++
    if(tipo!=='canje'&&a.y==='1')r[tipo+'con1']++
    coinciden.push({c,d,fuera:+fuera,tipo,y:tipo==='canje'?'-':a.y,marco:a.k,par:desc([a,b])})
   }
   for(const w of agrupar(singles.filter(ok),z=>z.k).values()){
    for(const a of w.filter(t=>t.x==='790'))for(const b of w.filter(t=>t.x==='730'))if(par(a,b))anotar('canje',a,b)
   }
   const rep=xyxy.filter(ok)
   r.xyxy=rep.length;r.con1=rep.filter(t=>t.y==='1').length
   for(const [i,a] of rep.entries()){
    for(const b of rep.slice(i+1))if(par(a,b)&&a.k===b.k&&a.y===b.y&&a.x!==b.x)anotar('canjeX',a,b)
    for(const b of xx.filter(ok))if(par(a,b)&&a.x===b.x&&a.k===b.k)anotar('reduceXX',a,b)
   }
   resultados.push(r)
  }
 }
}
tabla('intercambio87',resultados)
tabla('bloques87',bloques)
tabla('correspondencias87',coinciden)
// Grupo RRC opaco como unidad completa. Permitir 1.h.10 literalmente como vecino
// sin equipararlo a 001. No cruzar línea, salto, signo dudoso ni código roto.
const valido=v=>/^[1-9]\d*[A-Za-z]*(?:\.(?:[1-9]\d*[A-Za-z]*|h))*$/.test(v)&&!v.split('.').some(t=>['128','999'].includes(t))
const enteros=[],control=[]
for(const k of externos){
 const [a,x,y,b,e,f]=[-1,0,1,2,3,4].map(i=>val(k,i))
 if(x!==b||y!==e||x===y||![x,y,a,f].every(valido))continue
 enteros.push({k,a,x,y,f})
}
for(const fuera of [false,true]){
 const w=enteros.filter(t=>!fuera||!lista({id:t.k.split('-')[0]}))
 const pares=[]
 for(const [i,t] of w.entries())for(const u of w.slice(i+1)){
  if(u.k[0]!==t.k[0]&&t.x!==u.x&&t.y===u.y&&t.a===u.a&&t.f===u.f)pares.push([t,u])
 }
 control.push({fuera:+fuera,n:w.length,con1:w.filter(t=>t.y==='1').length,pares:pares.length,con1pares:pares.filter(([t])=>t.y==='1').length,
  detalle:unir(pares,([t,u])=>t.k+' '+u.k+' Y='+t.y)||'-'})
}
tabla('opacos87',enteros)
tabla('controlGrupos87',control)
console.log(bloques.length,coinciden.length)
