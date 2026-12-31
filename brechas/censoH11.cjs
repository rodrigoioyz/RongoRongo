'use strict'
// B755. node brechas/censoH11.cjs cotejo [--verificar]
const {tabla,assert}=require('./base.cjs')
const {campos,agrupar}=require('../variantes/literal.cjs')
const {sitios,clases,seq}=require('../signo028/base.cjs')
const lineas=agrupar(campos,t=>t.loc.split('#')[0])
const tiene=(s,n)=>(s?.txt.match(/\d+/g)||[]).some(u=>+u===n)
const censo=[],otros=[],resultados=[]
const corte=t=>!t||!!t.marca
for(const [id,a] of lineas)for(const [i,t] of a.entries()){
 const iz=a[i-1],de=a[i+1],e={lugar:t.loc,antes:iz?.txt||'-',campo:t.txt,despues:de?.txt||'-',estado:t.motivo}
 if(tiene(t,406)||t.loc==='Ia06#85'){
  const contacto=n=>[iz,de].map((r,j)=>corte(r)?'|':tiene(r,n)?(j?'D':'I'):r.motivo==='valido'?'-':'?').join('')
  censo.push({...e,BarthelSolo:+!tiene(t,406),contacto700:contacto(700),contacto065:contacto(65),contacto066:contacto(66)})
 }
 if(id.startsWith('I')&&(/064\.700\.071|071\.065\.(071|076)|009x/.test(t.txt)))otros.push(e)
}
const forma=censo.filter(t=>!t.BarthelSolo),baston=forma.filter(t=>t.lugar.startsWith('I'))
assert.equal(forma.length,8)
assert.equal(baston.length,6)
assert.deepEqual(forma.filter(t=>/[ID]/.test(t.contacto700)).map(t=>t.lugar),['Ia13#2'])
assert.equal(censo.find(t=>t.BarthelSolo).campo,'404.076')
assert.equal(otros.length,7)
for(const c of clases){
 const n={capa:c,base406:0,compuesto:0,grupoPez:0,serie:0}
 for(const {t,ref,v,a,i,tramo} of sitios(c)){
  const es406=t.x===406
  const comp=seq(a,i,[406,9]),pez=seq(a,i,[64,700,71])
  const larga=seq(a,i,[606,76,406,9,64,700,71,76,55,280])
  if(!(es406||pez||larga))continue
  n.base406+=+es406;n.compuesto+=+comp;n.grupoPez+=+pez;n.serie+=+larga
  resultados.push({capa:c,ref,clase:larga?'diez':comp?'406+009':pez?'064+700+071':'406',contexto:tramo(-2,larga?9:4)})
 }
 assert.deepEqual([n.base406,n.compuesto,n.grupoPez,n.serie],[c==='T'?6:8,1,2,1])
}
tabla('censoH11',censo)
tabla('otrosH11',otros)
tabla('capasH11',resultados)
