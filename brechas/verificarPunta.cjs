'use strict'
// B898. Cotejar identificadores Git, códigos y enlaces con el corpus fijado.
const {assert}=require('./base.cjs')
const {m}=require('./basesAccion.cjs')
const path=require('node:path'),fs=require('node:fs'),{createHash}=require('node:crypto')
const png=process.argv.find(t=>t.startsWith('--png='))?.slice(6)||path.join(process.argv[2],'RRC-64%')
const leer=p=>fs.readFileSync(path.join(__dirname,p),'utf8')
const tabla=p=>leer(p+'.tsv').trim().split(/\r?\n/).slice(1).map(t=>t.split('\t'))
const docs=['planPunta','marcasPunta','anclasPunta','huecosKiore','tasasPunta','formasTuu','pruebasSilaba','recambioPunta','dedosPunta','transferenciaMano','planPerfil','perfilPunta','elegirPunta','fuentesPunta','guia74']
const sha=new Map(),refs=new Set()
for(const p of ['rasgosPunta','perfilPunta'])for(const row of tabla(p)){
 const k=row[2],h=row[3]
 assert(m[k]&&/^[a-f0-9]{40}$/.test(h),k)
 if(sha.has(k))assert.equal(sha.get(k),h)
 if(p==='perfilPunta')assert.equal(m[k].transliteration,row[4])
 sha.set(k,h)
}
for(const p of docs){
 const a=leer(p+'.md')
 for(const [,k,url] of a.matchAll(/!\[([^\]]+)\]\(([^)]+)\)/g)){
  assert.equal(url,'https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/'+k[0]+'/'+k+'.png')
  assert(a.includes(']('+url.replace('raw.githubusercontent.com/gpblaney/rongorongo/','github.com/gpblaney/rongorongo/blob/')+')'))
  assert(sha.has(k),k)
  refs.add(k)
 }
}
assert.equal(sha.size,296)
for(const [k,h] of sha){
 const b=fs.readFileSync(path.join(png,k[0],k+'.png'))
 assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),h,k)
}
for(const [d,n] of [[8,110],[12,108],[20,89]]){
 const L=tabla('predicePerfil').filter(t=>+t[1]===d)
 assert.equal(L.reduce((s,t)=>s+Number(t[4])+Number(t[6]),0),n)
}
for(const [regla,n] of [['perfil',23],['pieza',33],['perfilSinPieza',18]]){
 const fila=tabla('resElegirPunta').find(t=>t[0]===regla&&t[1]==='total')
 assert.equal(+fila[3],n)
}
console.log('OK',docs.length,'informes,',refs.size,'calcos enlazados,',sha.size,'PNG distintos y totales de clasificación')
