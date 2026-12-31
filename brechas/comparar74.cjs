'use strict'
// B801. Buscar coincidencias por ambos lados, para todos los cuerpos ante 074.
const {extraer,tabla,assert}=require('./base.cjs')
const {val}=require('./basesAccion.cjs')
const pares=[],resumen=[],sitios=[],dibujos=[]
for(const c of ['T','D1','D2']){
 const filas=[],clases=new Map()
 for(const {f,id,a} of extraer(c,()=>true).tramos){
  const grupos=new Map()
  for(let i=0;i<a.length;i++){
   const t=a[i]
   if(t.k!==1||a[i+t.n-1]?.g!==t.g)continue
   const v=a.slice(i,i+t.n).map(x=>x.x)
   grupos.set(t.g,{v,n:v.join('.'),raw:t.raw})
  }
  for(const [g,t] of grupos){
   const ant=grupos.get(g-1),sig=grupos.get(g+1)
   if(!sig)continue
   const inicio=t.v[0],fin=t.v.at(-1)
   if(fin!==74&&![206,204,306,606,607].includes(inicio))continue
   const z={capa:c,ref:id+'#'+g,fam:f,inicio,fin,antes:ant?.n||'-',grupo:t.n,despues:sig.n,
    original:t.raw,vecino:sig.raw}
   filas.push(z)
   if(fin!==74)continue
   if(!clases.has(t.n))clases.set(t.n,[])
   clases.get(t.n).push(z)
  }
 }
 sitios.push(...filas)
 for(const [tipo,lista] of clases)for(const [j,x] of lista.entries())for(const y of lista.slice(j+1)){
  if(x.fam===y.fam)continue
  pares.push({capa:c,tipo,a:x.ref,b:y.ref,izqA:x.antes,izqB:y.antes,derA:x.despues,derB:y.despues,
   izq:x.antes==='-'||y.antes==='-'?'-':+(x.antes===y.antes),der:+(x.despues===y.despues)})
 }
 const sub=pares.filter(z=>z.capa===c)
 for(const n of ['todos','dos_o_mas']){
  const l=sub.filter(z=>n==='todos'||z.tipo.includes('.'))
  const hits=l.filter(z=>z.der)
  resumen.push({capa:c,clase:n,tipos:new Set(l.map(z=>z.tipo)).size,pares:l.length,
   comparablesIzq:l.filter(z=>z.izq!=='-').length,mismoIzq:l.filter(z=>z.izq===1).length,
   mismoDer:hits.length,detalle:hits.map(z=>z.a+'='+z.b+'>'+z.derA).join(',')||'-'})
 }
}
for(const k of ['Bb3-004','Rv5-018','Nv2-005','Nv2-006']){
 dibujos.push({ref:k,antes:val(k,-1),grupo:val(k),despues:val(k,1),masDos:val(k,2)})
}
assert.equal(sitios.filter(z=>z.capa==='T'&&z.fin===74).length,107)
assert.equal(sitios.filter(z=>z.capa==='T'&&z.grupo==='206.74'&&z.despues==='50').length,2)
tabla('comparar74',resumen)
tabla('pares74',pares)
tabla('flancos74',sitios)
tabla('figuras206',dibujos)
