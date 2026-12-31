'use strict'
// B872. Comprobar los calcos usados en los informes B864–B871.
const {assert}=require('./base.cjs')
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto')
const {m}=require('./basesAccion.cjs')
const png=process.argv.find(t=>t.startsWith('--png='))?.slice(6)
const leer=p=>fs.readFileSync(path.join(__dirname,p),'utf8')
const lista=leer('calcosDobles.tsv').trim().split(/\r?\n/).slice(1).map(s=>s.split('\t'))
const informes=['planDoble','doblarEjes','marcosDobles','numeroLocal','numeroNombres','estrellas','maharoga','alternarUnion'].map(t=>t+'.md')
const refs=new Map()
for(const p of informes){
 const doc=leer(p)
 for(const [,k,url] of doc.matchAll(/!\[([^\]]+)\]\(([^)]+)\)/g)){
  assert.equal(url,'https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/'+k[0]+'/'+k+'.png')
  assert(doc.includes(']('+url.replace('raw.githubusercontent.com/gpblaney/rongorongo/','github.com/gpblaney/rongorongo/blob/')+')'))
  if(!refs.has(k))refs.set(k,new Set())
  refs.get(k).add(p)
 }
}
assert.equal(lista.length,138)
assert.equal(new Set(lista.map(t=>t[0])).size,refs.size)
for(const [k,git,docs] of lista){
 assert(m[k]&&/^[a-f0-9]{40}$/.test(git),k)
 assert.equal([...refs.get(k)].join(','),docs)
 if(png){
  const b=fs.readFileSync(path.join(png,k[0],k+'.png'))
  assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),git,k)
 }
}
console.log('OK',lista.length,png?'calcos y referencias':'referencias sin validar los PNG')
