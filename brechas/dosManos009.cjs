'use strict'
// B767. node brechas/dosManos009.cjs cotejo [--verificar]
const {tabla,assert}=require('./base.cjs')
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto')
const s=fs.readFileSync(path.join(process.argv[2],'corpus_transliterations.json'),'utf8').replace(/\r\n/g,'\n').trimEnd()
assert.equal(createHash('sha1').update('blob '+Buffer.byteLength(s)+'\x00'+s).digest('hex'),'8beade0bb47b0484cb2ebc332241a80f85c9151b')
const m=JSON.parse(s),keys=Object.keys(m).sort()
const key=(k,d)=>k.slice(0,-3)+String(+k.slice(-3)+d).padStart(3,'0')
const val=(k,d=0)=>m[key(k,d)]?.transliteration||'-'
const {campos,agrupar}=require('../variantes/literal.cjs')
const a=agrupar(campos,t=>t.loc.split('#')[0])
const b=agrupar(keys,k=>k.split('-')[0])
const detalle=[],res=[]
for(const [capa,lineas] of [['T',a],['RRC',b]]){
 const inicios=[],finales=[]
 const raw=t=>capa==='T'?t.txt:val(t)
 const loc=t=>capa==='T'?t.loc:t
 const etiqueta=t=>capa==='T'?(t.motivo==='valido'?(t.txt.replace(/^999[ht]?\.?/,'').match(/\d+/g)||[]).map(Number).join('.'):'-'):val(t)
 const iz=capa==='T'?'50 755':'50a 755',de='200.70 57 40'
 for(const [id,g] of lineas){
  const seq=g.map(etiqueta)
  for(let j=0;j<g.length;j++){
   if(seq.slice(j,j+2).join(' ')===iz)inicios.push({id,j,g})
   if(seq.slice(j,j+3).join(' ')===de)finales.push({id,j,g})
  }
 }
 assert.equal(inicios.length,3);assert.equal(finales.length,3)
 for(const {id,j,g} of inicios){
  const f=finales.filter(x=>x.id===id&&x.j>j)
  assert.equal(f.length,1)
  const h=f[0].j,interior=g.slice(j+2,h)
  assert(interior.length>=3)
  if(capa==='T')assert(!g.slice(j+1,h+3).some(t=>t.marca||t.motivo!=='valido'))
  else assert(g.slice(j,h+3).every((t,i)=>t===key(g[j],i)))
  const ant=g.slice(0,j).filter(t=>capa==='T'?/(^|\D)0*9[a-zA-Z]*x/.test(t.txt):val(t).endsWith('.9.u'))
  const pos=g.slice(h+3).find(t=>etiqueta(t)==='700.9')
  assert(pos)
  res.push({capa,linea:id,inicio:loc(g[j]),fin:loc(g[h]),entre:interior.length,
   tercero:raw(interior[2]),ultimo:raw(interior.at(-1)),manos:interior.filter(t=>etiqueta(t).split('.').includes('6')).length,
   ultimo9xAnterior:ant.length?loc(ant.at(-1)):'-',primer700con9Posterior:loc(pos)})
  for(const [i,t] of g.slice(j,h+3).entries()){
   detalle.push({capa,linea:id,loc:loc(t),campo:raw(t),zona:i<2?'iz':i>=h-j?'de':'medio',
    desdeIz:i-1,desdeDe:h-j-i,tiene006:+etiqueta(t).split('.').includes('6')})
  }
 }
}
tabla('dosManos009',res)
tabla('tramo009',detalle)
