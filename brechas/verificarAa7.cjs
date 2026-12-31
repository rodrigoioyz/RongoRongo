'use strict'
// B883. Verificar los enlaces de B873–B882 y la unión con la lectura visual de B877.
const {assert}=require('./base.cjs')
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto')
const {m}=require('./basesAccion.cjs')
const png=process.argv.find(t=>t.startsWith('--png='))?.slice(6)
const leer=p=>fs.readFileSync(path.join(__dirname,p),'utf8')
const lista=leer('calcosAa7.tsv').trim().split(/\r?\n/).slice(1).map(s=>s.split('\t'))
const informes=['planAa7','frasesAa7','cierresIhe','azarIhe','divisorAa7','ventanaVai','cierreHenua','avesIhe','copiaOculta','lexicoAa7','guia73'].map(t=>t+'.md')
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
assert.equal(lista.length,54)
assert.equal(new Set(lista.map(t=>t[0])).size,refs.size)
for(const [k,git,docs] of lista){
 assert(m[k]&&/^[a-f0-9]{40}$/.test(git),k)
 assert.equal([...refs.get(k)].join(','),docs)
 if(png){
  const b=fs.readFileSync(path.join(png,k[0],k+'.png'))
  assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),git,k)
 }
}
const union=new Map(lista.map(([k,git])=>[k,git]))
for(const r of leer('lecturaRasgosAa7.tsv').trim().split(/\r?\n/).slice(1)){
 const [,,k,,git]=r.split('\t')
 if(union.has(k))assert.equal(union.get(k),git)
 else union.set(k,git)
}
assert.equal(union.size,105)
for(const [k,git] of union)if(png&&!refs.has(k)){
 const b=fs.readFileSync(path.join(png,k[0],k+'.png'))
 assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),git,k)
}
console.log('OK',lista.length,'calcos enlazados y',union.size,png?'PNG comprobados':'referencias totales sin validar los PNG')
