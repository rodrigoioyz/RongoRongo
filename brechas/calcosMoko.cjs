'use strict'
// B914. Descubrir el orden ya fijado y conservar la referencia de cada imagen.
const {S}=require('./tupu.cjs')
const {tabla,assert}=require('./base.cjs')
const {m,keys}=require('./basesAccion.cjs')
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto')
const png=process.argv.find(t=>t.startsWith('--png='))?.slice(6)||path.join(process.argv[2],'RRC-64%')
const leer=p=>fs.readFileSync(path.join(__dirname,p+'.tsv'),'utf8').trim().split(/\r?\n/).slice(1).map(t=>t.split('\t'))
const hash=k=>createHash('sha256').update('B912/'+k).digest('hex')
const forma=leer('fichaMoko'),seg=leer('segundaMoko')
const claves=[...S.RRC.values()].flatMap(l=>l.filter((t,j)=>t.x===760||t.x===200&&l[j-1]?.x===6&&l[j+1]?.x===6&&l[j-1].g===l[j+1].g).map(t=>t.ref)).concat('Hr8-015')
claves.sort((a,b)=>hash(a).localeCompare(hash(b)))
assert.equal(new Set(claves).size,89)
assert.equal(claves.length,89)
const a=claves.map((ref,i)=>{
 const [n,cabeza,brazos,piernas,punta,manos]=forma[i]
 const [j,brazos2,piernas2]=seg[i]
 assert(+n===i+1&&+j===i+1&&/^[CFNLU][ADMU][JXU][01U][SBRU][ADMU][JXU]$/.test([cabeza,brazos,piernas,punta,manos,brazos2,piernas2].join('')))
 const raw=m[ref].transliteration,tipo=ref==='Hr8-015'?'extra':raw.includes('760')?'760':'6.200.6'
 return {n,ref,raw,tipo,conf:m[ref].confidence??'-',cabeza,brazos,piernas,punta,manos,brazos2,piernas2,aislado:+['760','6.200.6'].includes(raw)}
})
const imagen=k=>fs.readFileSync(path.join(png,k[0],k+'.png'))
const git=b=>createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')
module.exports={a,imagen,git,leer}
if(require.main===module){
 assert.equal(keys.filter(k=>['transliteration','alternates_str','labels_str'].some(q=>String(m[k][q]||'').includes('214'))).length,0)
 const tasas=[],acuerdo=[]
 for(const clase of ['760','6.200.6','extra'])for(const campo of ['cabeza','brazos','piernas','punta','manos','brazos2','piernas2']){
  const L=a.filter(t=>t.tipo===clase)
  for(const x of [...new Set(L.map(t=>t[campo]))].sort())tasas.push({clase,campo,x,n:L.filter(t=>t[campo]===x).length,total:L.length})
 }
 for(const campo of ['brazos','piernas'])for(const filtrar of [0,1]){
  const k=campo+'2',L=a.filter(t=>!filtrar||![t[k],t[campo]].includes('U'))
  const iguales=L.filter(t=>t[k]===t[campo]).length
  const esp=L.reduce((s,t)=>s+L.filter(z=>z[k]===t[campo]).length,0)/L.length
  acuerdo.push({campo,filtrar,n:L.length,iguales,kappa:+((iguales-esp)/(L.length-esp)).toFixed(4)})
 }
 tabla('calcosMoko',a.map(t=>({...t,git:git(imagen(t.ref))})))
 tabla('tasasCalcosMoko',tasas)
 tabla('acuerdoMoko',acuerdo)
}
