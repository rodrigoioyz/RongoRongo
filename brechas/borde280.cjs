'use strict'
// B788. node brechas/borde280.cjs cotejo [--verificar]
const {keys,key,val,m,tabla,assert}=require('./basesAccion.cjs')
const {campos}=require('../variantes/literal.cjs')
const t=new Map(campos.map(x=>[x.loc,x.txt]))
const target=k=>['600.6.75','600.6.711'].includes(val(k))
const f=k=>val(k).split('.')
const mano=k=>f(k).includes('600')&&f(k).includes('6')
const serie=keys.filter(k=>val(k,-1)==='280'&&f(k).includes('600')||target(k))
const map={
 'Ar8-069':'Aa8#70','Cr1-009':'Ca1#10','Hv7-008':'Hv7#8','Hv7-011':'Hv7#11',
 'Hv7-014':'Hv7#14','Pv8-043':'Pv8#43','Pv8-045':'Pv8#45','Pv8-047':'Pv8#47',
 'Rr8-009':'Rb8#9','Rr8-012':'Rb8#12','Rv7-006':'Ra6#6','Sr8-001':'Sb8#1'
}
assert.deepEqual(serie,Object.keys(map).sort())
const anterior=keys.filter(k=>k.startsWith('Sr7-')).at(-1)
const finT=campos.filter(c=>c.loc.startsWith('Sb7#')).at(-1)
tabla('borde280',serie.map(k=>{
 const borde=k==='Sr8-001',pre=borde?anterior:key(k,-1)
 const [id,g]=map[k].split('#')
 const ti=borde?finT.loc:id+'#'+(+g-1)
 return {RRC:k,conf:m[k].confidence??'NA',objetivo:+target(k),cambio:+borde,
  previo:pre,iz:val(pre),ave:val(k),der:val(k,1),acierto:+(val(pre)==='280'),
  T:map[k],Tprevio:ti,Tiz:t.get(ti),Tave:t.get(map[k]),Tder:t.get(id+'#'+(+g+1))}
}))
const contraste=keys.filter(mano).map(k=>({RRC:k,forma:val(k),objetivo:+target(k),
 previo:val(k,-1),util:+(val(k,-1)!=='-'),es280:+(val(k,-1)==='280')}))
tabla('otros280',contraste)
const prev=keys.filter(k=>val(k)==='280'&&val(k,1)!=='-').map(k=>({
 grupo:k,previo:val(k,-1),siguiente:val(k,1),objetivo:+target(key(k,1)),ave:+f(key(k,1)).includes('600')
}))
tabla('desde280',prev)
