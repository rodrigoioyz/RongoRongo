'use strict'
// B766. node brechas/techo009.cjs cotejo [--verificar]
const {tabla,assert}=require('./base.cjs')
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto')
const s=fs.readFileSync(path.join(process.argv[2],'corpus_transliterations.json'),'utf8').replace(/\r\n/g,'\n').trimEnd()
assert.equal(createHash('sha1').update('blob '+Buffer.byteLength(s)+'\x00'+s).digest('hex'),'8beade0bb47b0484cb2ebc332241a80f85c9151b')
const m=JSON.parse(s),keys=Object.keys(m).sort()
const key=(k,d)=>k.slice(0,-3)+String(+k.slice(-3)+d).padStart(3,'0')
const val=(k,d=0)=>m[key(k,d)]?.transliteration||'-'
const {campos,agrupar}=require('../variantes/literal.cjs')
const lineas=agrupar(campos,t=>t.loc.split('#')[0])
const r=[],detalle=[]
function programa(capa,pares,ochos,arcos){
 const presencia=(c,a)=>c.some(n=>a.includes(n))
 const cuenta={capa,ochos:ochos.join(','),arcos:arcos.join(','),pares:pares.length,con9:0,conLosTres:0,arcoCon9:0,arcoCon8:0}
 for(const [loc,iz,de,li,ld] of pares){
  const ns=[...li,...ld]
  if(!ns.includes(9))continue
  cuenta.con9++
  if(!presencia(ns,ochos)||!presencia(ns,arcos))continue
  const en=(x,y)=>[li,ld].some(n=>presencia(n,x)&&presencia(n,y))
  const a=+en([9],arcos),b=+en(ochos,arcos)
  cuenta.conLosTres++;cuenta.arcoCon9+=a;cuenta.arcoCon8+=b
  detalle.push({capa,loc,iz,de,arcoCon9:a,arcoCon8:b})
 }
 r.push(cuenta)
}
const rr=keys.filter(k=>m[key(k,1)]&&![val(k),val(k,1)].some(x=>x==='-'||x==='999')).map(k=>
 [k,val(k),val(k,1),...[val(k),val(k,1)].map(s=>s.split('.').filter(t=>/^\d+$/.test(t)).map(Number))])
programa('RRC',rr,[8],[40])
const cifras=s=>(s.match(/\d+/g)||[]).map(Number)
const tt=[]
for(const a of lineas.values())for(let i=1;i<a.length;i++){
 const l=a[i-1],d=a[i]
 if(d.marca||[l,d].some(x=>x.motivo!=='valido'))continue
 tt.push([l.loc,l.txt,d.txt,cifras(l.txt.replace(/^999[ht]?\.?/,'')),cifras(d.txt)])
}
programa('T_literal',tt,[8],[40])
programa('T_Mamari',tt,[81],[42])
programa('T_P',tt,[8],[43])
programa('T_amplia',tt,[8,81],[40,41,42,43])
assert.deepEqual(r.map(x=>x.conLosTres),[5,0,1,1,3])
tabla('techo009',r)
tabla('distribucion009',detalle)
