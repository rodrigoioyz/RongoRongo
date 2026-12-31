'use strict'
// B770. node brechas/doble027.cjs cotejo [--verificar]
const {tabla,assert}=require('./base.cjs')
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto')
const s=fs.readFileSync(path.join(process.argv[2],'corpus_transliterations.json'),'utf8').replace(/\r\n/g,'\n').trimEnd()
assert.equal(createHash('sha1').update('blob '+Buffer.byteLength(s)+'\x00'+s).digest('hex'),'8beade0bb47b0484cb2ebc332241a80f85c9151b')
const m=JSON.parse(s),keys=Object.keys(m).sort()
const key=(k,d)=>k.slice(0,-3)+String(+k.slice(-3)+d).padStart(3,'0')
const val=(k,d=0)=>m[key(k,d)]?.transliteration||'-'
const {campos}=require('../variantes/literal.cjs')
const t=new Map(campos.map(c=>[c.loc,c.txt]))
const forma=k=>['27','27.6'].includes(val(k))
const centro=k=>forma(k)&&/(^|\.)600$/.test(val(k,-1))
const pez=k=>/^700(?:\.|$)/.test(val(k,1))
const mano=k=>val(k)==='27.6'
const candidatos=keys.filter(k=>centro(k)||mano(k))
assert.equal(candidatos.filter(centro).length,8)
assert.equal(candidatos.filter(mano).length,6)
assert.equal(candidatos.filter(k=>mano(k)&&pez(k)).length,1)
assert.ok(candidatos.filter(centro).every(k=>m[k].confidence===4))
tabla('doble027',candidatos.map(k=>({grupo:k,c600:+centro(k),mano:+mano(k),pez:+pez(k),
 centro:val(k),conf:m[k].confidence,ventana:[-2,-1,0,1,2,3].map(d=>val(k,d)).join(' ')})))
// Vecindad elegida para inspección. El mapa entre ediciones es manual, no por resta fija.
const mapa=[['Bb5-009','Bv5',9],['Bb6-021','Bv6',21],['Hv1-020','Hv1',24],
 ['Pv3-029','Pv3',30],['Qv4-015','Qv4',15],
 ['Pv4-005','Pv4',5],['Qv4-031','Qv4',30],['Hv8-038','Hv8',39],['Pv10-005','Pv10',5]]
const lista=mapa.map(([k,id,g])=>{
 const tt=d=>t.get(id+'#'+(g+d))||'-'
 assert.equal(tt(0),val(k),id+'#'+g)
 const d=Array.from({length:12},(_,i)=>i-3)
 return {RRC:k,T:id+'#'+g,izT:[-3,-2,-1].map(tt).join(' '),foco:tt(0),
 deT:d.slice(4).map(tt).join(' '),izRRC:[-3,-2,-1].map(i=>val(k,i)).join(' '),
 deRRC:d.slice(4).map(i=>val(k,i)).join(' ')}
})
tabla('testigos027',lista)
