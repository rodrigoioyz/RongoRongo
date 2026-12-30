'use strict'
// B713. El diccionario condicional precede al recuento. No se eligen variantes por frecuencia.
const {capas,clases,loc,fmt,assert}=require('../../signo028/base.cjs')
const {fam,tres}=require('../../variantes/literal.cjs')
const fs=require('node:fs'), path=require('node:path')
const grupos={ma:[600],ra:[68],pa:[730,790],ki:[1]}
const claves=Object.keys(grupos)
const orden={ABA:[0,1,0],AAB:[0,0,1],BAA:[1,0,0]}
const expandir=(a,b,pat)=>orden[pat].reduce((r,j)=>
 r.flatMap(pre=>grupos[[a,b][j]].map(v=>pre.concat(v))),[[]])
assert.deepEqual(expandir('ma','ra','ABA'),[[600,68,600]])
assert.deepEqual(expandir('pa','ki','AAB'),[[730,730,1],[730,790,1],[790,730,1],[790,790,1]])
const barra=t=>t.k===1&&/^999[ht]?(\.|$)/.test(t.raw)
function valida(v){
 return v.length===3&&v.every((t,j)=>t.x&&![999,128].includes(t.x)&&(!j||!barra(t)))
}
const t=x=>({x,k:1,raw:String(x)})
assert(!valida([t(600),t(0),t(600)]))
assert(!valida([t(600),{...t(68),raw:'999h.068'},t(600)]))
assert(!valida([t(600),t(68)]))
const salida=[['capa','serie','patron','A','B','numeros','n','sin_HPQ','familias_sin_HPQ','inicios_y_formas']]
const parciales=[['capa','candidato','prefijo_en_ventanas','sufijo_en_ventanas','un_campo_omitido','sitios_y_campo_bruto','Da5_grupos_4_a_6']]
const resumen=[['capa','ventanas','sin_HPQ','maneras_ABA_con_acierto_sin_HPQ_de_12','maneras_AAB_con_acierto_sin_HPQ_de_12','maneras_BAA_con_acierto_sin_HPQ_de_12','claves_con_ambas_sin_HPQ_de_24']]
for(const c of clases){
 const ix=new Map()
 const da5=capas[c].find(([id])=>id==='Da5')[1]
  .filter(t=>t.k===1&&t.g>=4&&t.g<=6).map(t=>t.raw).join(' / ')
 assert.equal(da5,{T:'730 / 001.600? / 001',D1:'730 / 1.0 / 1',D2:'730 / 1.0 / 0'}[c])
 const incompletas=[]
 let ventanas=0,fuera=0
 for(const [id,a] of capas[c]) for(let i=0;i+2<a.length;i++){
  const v=a.slice(i,i+3)
  if(v.filter(t=>t.x===0).length===1&&!v.some((t,j)=>j&&barra(t)))incompletas.push(v)
  if(!valida(v)) continue
  ventanas++
  if(fam(id[0])!=='HPQ') fuera++
  const k=v.map(e=>e.x).join('-')
  if(!ix.has(k))ix.set(k,[])
  ix.get(k).push({familia:fam(id[0]),lugar:loc(v[0])+' '+fmt(v)})
 }
 const tienen={}
 for(const p of Object.keys(orden)){
  tienen[p]=[]
  for(const a of claves)for(const b of claves)if(a!==b){
   const pred=(a==='ma'&&b==='ra'&&p==='ABA')||(a==='pa'&&b==='ki'&&p==='AAB')
   let aciertos=0
   for(const nums of expandir(a,b,p)){
    const casos=ix.get(nums.join('-'))||[]
    if(pred){
     let iz=0,der=0
     for(const [s,lista] of ix){
      if(s.startsWith(nums.slice(0,2).join('-')+'-'))iz+=lista.length
      if(s.endsWith('-'+nums.slice(1).join('-')))der+=lista.length
     }
     const sitios=incompletas.filter(v=>v.every((t,j)=>t.x===0||t.x===nums[j]))
     parciales.push([c,nums.map(tres).join('-'),iz,der,sitios.length,
      sitios.map(v=>loc(v[0])+' '+fmt(v)+' ['+v.find(t=>!t.x).raw+']').join(' | ')||'-',da5])
    }
    const otros=casos.filter(x=>x.familia!=='HPQ')
    aciertos+=otros.length
    const f=[...new Set(otros.map(x=>x.familia))].sort()
    salida.push([c,pred?'B713':'control',p,a,b,nums.map(tres).join('-'),casos.length,
     otros.length,f.join(',')||'-',casos.map(x=>x.lugar).join(' | ')||'-'])
   }
   if(aciertos)tienen[p].push([a,b])
  }
 }
 let dobles=0
 for(const ab of tienen.ABA)for(const cd of tienen.AAB)
  if(new Set(ab.concat(cd)).size===4)dobles++
 resumen.push([c,ventanas,fuera,...Object.keys(orden).map(p=>tienen[p].length),dobles])
}
assert.equal(salida.filter(r=>r[1]==='B713').length,5*clases.length)
for(const [nombre,filas] of Object.entries({series:salida,cobertura:resumen,parciales})){
 const p=path.join(__dirname,nombre+'.tsv')
 const s=filas.map(r=>r.join('\t')).join('\n')+'\n'
 if(process.argv.includes('--verificar')){
  assert.equal(fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n'),s,nombre)
  console.log('OK',nombre,filas.length-1)
 }else fs.writeFileSync(p,s)
}
