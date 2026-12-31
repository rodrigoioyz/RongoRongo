'use strict'
// B779. node brechas/basesAccion.cjs cotejo [--verificar]
const {tabla,assert}=require('./base.cjs')
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto')
const s=fs.readFileSync(path.join(process.argv[2],'corpus_transliterations.json'),'utf8').replace(/\r\n/g,'\n').trimEnd()
assert.equal(createHash('sha1').update('blob '+Buffer.byteLength(s)+'\x00'+s).digest('hex'),'8beade0bb47b0484cb2ebc332241a80f85c9151b')
const m=JSON.parse(s),keys=Object.keys(m).sort()
const key=(k,d)=>k.slice(0,-3)+String(+k.slice(-3)+d).padStart(3,'0')
const val=(k,d=0)=>m[key(k,d)]?.transliteration||'-'
const bases=['600','230','27']
// B770, B774, B777. No excluir ejemplos solo por estar en el inventario de B770:
// se retiran los comparados en los tres informes y se añade un control más amplio.
const semilla=new Set(('Bb5-009 Bb6-021 Hv1-020 Hv1-036 Pv3-029 Pv4-005 Qv4-015 Qv4-031 Hv8-038 Pv10-005 '+
 'Hr3-042 Hr3-048 Pr3-034 Pr3-039 Qr3-030 Qr3-036 Hr9-040 Pr9-010 Qr9-036 Pr11-018 Qv2-007').split(' '))
const lineas=new Set([...semilla].map(k=>k.split('-')[0]))
const familia=k=>'HPQ'.includes(k[0])?'HPQ':'GK'.includes(k[0])?'GK':k[0]
function vecino(k,d){
 const v=val(k,d).split('.')
 const xs=v.map(x=>Number(/^(\d+)[a-zA-Z]*$/.exec(x)?.[1]))
 return xs.some(x=>!(x>0&&x<999&&x!==128))?0:xs.at(d<0?-1:0)
}
const simple=[],todas=[],res=[]
for(const base of bases){
 for(const k of keys){
  const forma=val(k),a=forma.split('.')
  if(!a.includes(base))continue
  const tipo=forma===base?'base':forma===base+'.6'?'derecha':forma==='6.'+base?'izquierda':
    a.some((x,i)=>x===base&&(a[i-1]==='6'||a[i+1]==='6'))?'compuesto6':
    a.includes('6')?'otro6':'resto'
  const r={grupo:k,base,tipo,forma,conf:m[k].confidence??'NA',iz:val(k,-1),de:val(k,1),
   i:vecino(k,-1),d:vecino(k,1),semilla:+semilla.has(k),linea:+lineas.has(k.split('-')[0])}
  todas.push(r)
  if(['base','derecha','izquierda'].includes(tipo))simple.push({...r,mano:+(tipo!=='base'),familia:familia(k)})
 }
 const contar=t=>todas.filter(r=>r.base===base&&r.tipo===t).length
 res.push({base,sola:contar('base'),despues:contar('derecha'),antes:contar('izquierda'),
  mayorAdyacente:contar('compuesto6'),otro6:contar('otro6'),resto:contar('resto')})
}
if(require.main===module){
 tabla('basesAccion',res)
 tabla('gruposAccion',todas)
 tabla('simplesAccion',simple)
}
module.exports={bases,keys,m,val,key,familia,simple,todas,tabla,assert}
