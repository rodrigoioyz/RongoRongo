'use strict'
// B763. node brechas/marcos009.cjs cotejo [--verificar]
const {tabla,assert}=require('./base.cjs')
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto')
const s=fs.readFileSync(path.join(process.argv[2],'corpus_transliterations.json'),'utf8').replace(/\r\n/g,'\n').trimEnd()
assert.equal(createHash('sha1').update('blob '+Buffer.byteLength(s)+'\x00'+s).digest('hex'),'8beade0bb47b0484cb2ebc332241a80f85c9151b')
const m=JSON.parse(s),keys=Object.keys(m).sort()
const key=(k,d)=>k.slice(0,-3)+String(+k.slice(-3)+d).padStart(3,'0')
const val=(k,d=0)=>m[key(k,d)]?.transliteration||'-'
const {todos,campos,agrupar}=require('../variantes/literal.cjs')
const lineas=agrupar(campos,t=>t.loc.split('#')[0])
const a=keys.filter(k=>/(^|\.)9(\.|$)/.test(val(k)))
const b=keys.filter(k=>/(^|\.)9(\.u|u|\.x|x)(\.|$)/.test(val(k)))
assert.equal(b.length,7)
assert(b.every(k=>val(k).endsWith('.9.u')))
const union=z=>z.join(',')||'-'
const fichas=[]
function compara(capa,datos){
 for(const t of datos.filter(x=>x.inv)){
  const otros=datos.filter(x=>!x.inv)
  const misma=(c,x)=>t[c]!=='-'&&x[c]===t[c]
  const filtro=fn=>union(otros.filter(fn).map(x=>x.id))
  fichas.push({capa,id:t.id,antes:t.iz,campo:t.txt,despues:t.de,confianza:t.conf,universo:datos.length,
   otroCuerpoIgual:filtro(x=>misma('base',x)),mismaIz:filtro(x=>misma('iz',x)),mismaDe:filtro(x=>misma('de',x)),
   cuerpoMasUnVecino:filtro(x=>misma('base',x)&&(misma('iz',x)||misma('de',x))),
   dosVecinos:filtro(x=>misma('iz',x)&&misma('de',x))})
 }
}
compara('RRC',a.map(k=>({id:k,inv:b.includes(k),txt:val(k),conf:m[k].confidence??'-',
 iz:val(k,-1),de:val(k,1),base:val(k).replace(/\.9\.u$/,'.9')})))
const norm=s=>(s.match(/\d+/g)||[]).map(Number).join('.')||'-'
compara('RRC_num',keys.filter(k=>norm(val(k)).split('.').includes('9')).map(k=>({
 id:k,inv:b.includes(k),txt:val(k),conf:m[k].confidence??'-',iz:norm(val(k,-1)),de:norm(val(k,1)),base:norm(val(k))})))
assert.deepEqual(keys.filter(k=>norm(val(k))==='10.1'&&norm(val(k,1))==='522'),keys.filter(k=>val(k)==='10.1.f'))
compara('T',todos.filter(t=>t.num===9).map(t=>{
 const l=lineas.get(t.id),i=t.g-1
 const n=(x,corte)=>!corte&&x?.motivo==='valido'?norm(x.txt):'-'
 return {id:t.ref,inv:t.suf.includes('x'),txt:t.raw,conf:'-',base:norm(t.raw),
  iz:n(l[i-1],l[i].marca),de:n(l[i+1],l[i+1]?.marca)}
}))
assert(fichas.every(x=>x.cuerpoMasUnVecino==='-'&&x.dosVecinos==='-'))
const anclas=[]
for(const fin of ['8.40','10.1.f']){
 const sitios=keys.filter(k=>val(k)===fin)
 assert.equal(sitios.length,3)
 for(const k of sitios){
  const p=key(k,-1),grupo=k.split('-')[0]+'-'
  const mas=keys.filter(x=>x.startsWith(grupo)&&val(x)==='700.9')
  anclas.push({ancla:k,anterior:p,valor:val(p),confianza:m[p]?.confidence??'-',
   derecha:[0,1,2,3,4,5].map(i=>val(k,i)).join(' '),pezConPuntaMismaLinea:union(mas)})
 }
}
assert(anclas.slice(0,3).every(x=>x.derecha===anclas[0].derecha&&x.pezConPuntaMismaLinea!=='-'))
tabla('marcos009',fichas)
tabla('anclas009',anclas)
