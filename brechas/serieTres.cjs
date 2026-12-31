'use strict'
// B774. node brechas/serieTres.cjs cotejo [--verificar]
const {tabla,assert}=require('./base.cjs')
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto')
const s=fs.readFileSync(path.join(process.argv[2],'corpus_transliterations.json'),'utf8').replace(/\r\n/g,'\n').trimEnd()
assert.equal(createHash('sha1').update('blob '+Buffer.byteLength(s)+'\x00'+s).digest('hex'),'8beade0bb47b0484cb2ebc332241a80f85c9151b')
const m=JSON.parse(s),keys=Object.keys(m).sort()
const key=(k,d)=>k.slice(0,-3)+String(+k.slice(-3)+d).padStart(3,'0')
const val=(k,d=0)=>m[key(k,d)]?.transliteration||'-'
const {campos}=require('../variantes/literal.cjs')
const t=new Map(campos.map(c=>[c.loc,c.txt]))
// Consulta acotada a campos completos o a una base aislada y 3 al comienzo del siguiente.
const a=[]
for(const k of keys){
 const unida=/^(40|600)(\.6)?\.3$/.test(val(k))
 const separada=/^(40|600)(\.6)?$/.test(val(k))&&/^3(?:\.|$)/.test(val(k,1))
 if(!unida&&!separada)continue
 a.push({grupo:k,base:val(k).split('.')[0],mano:+val(k).split('.').includes('6'),
  separada:+separada,ant2:val(k,-2),ant1:val(k,-1),centro:val(k),
  sig1:val(k,1),sig2:val(k,2),conf:m[k].confidence??'NA'})
}
tabla('serieTres',a)
const lista=a.filter(r=>r.ant2==='450.52u'&&['381.8.3','8.381.3'].includes(r.ant1))
assert.equal(lista.length,6)
assert.deepEqual(lista.filter(r=>r.mano).map(r=>r.grupo),['Pr3-039'])
const mapa=[['Av3-005','Ab3',5],['Hr3-029','Hr3',29],['Pr3-022','Pr3',22],
 ['Qr3-017','Qr3',17],['Hr3-042','Hr3',42],['Hr3-048','Hr3',48],
 ['Pr3-034','Pr3',35],['Pr3-039','Pr3',41],['Qr3-030','Qr3',30],['Qr3-036','Qr3',36]]
const pares=mapa.map(([k,id,g])=>{
 const ds=[-2,-1,0,1,2]
 assert(a.some(r=>r.grupo===k))
 return {RRC:k,T:id+'#'+g,entornoRRC:ds.map(d=>val(k,d)).join(' '),
  entornoT:ds.map(d=>t.get(id+'#'+(g+d))).join(' ')}
})
tabla('serieTresT',pares)
const d3=['244/254','55','9','44/79','608V/633','6/55','7'] // Lastilla et al. p. 510
tabla('testigoDb6',d3.map((n,i)=>({lugar:'Db6.'+(i+1),T:t.get('Db6#'+(i+1)),revision:n})))
