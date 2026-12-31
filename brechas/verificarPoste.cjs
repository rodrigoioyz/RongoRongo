'use strict'
// B911. Reproducir el cierre documental sin red.
const {assert}=require('./base.cjs')
const {m}=require('./basesAccion.cjs')
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto')
const docs=["planPoste","crucePoste","eleccionPoste","huecoEv7","anclas094","marcoKahi","triadasPoste","accionMismaBase","patronToga","ciegoTo","togaLateral","fuentesPoste","guia75"]
const programas=["crucePoste","eleccionPoste","anclas094","huecoEv7","marcoKahi","triadasPoste","accionMismaBase","patronToga","ciegoTo","togaLateral"]
const raiz=process.argv.find(s=>s.startsWith('--png='))?.slice(6)||path.join(process.argv[2],'RRC-64%')
const leer=p=>fs.readFileSync(path.join(__dirname,p),'utf8').replace(/\r\n/g,'\n')
const origen='https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/'
const links=new Set(),refs=new Set()
for(const p of docs){
 const d=leer(p+'.md')
 for(const [,k,u] of d.matchAll(/!\[([^\]]+)\]\(([^)]+)\)/g)){
  assert.equal(u,origen+k[0]+'/'+k+'.png')
  const git=u.replace('raw.githubusercontent.com/gpblaney/rongorongo/','github.com/gpblaney/rongorongo/blob/')
  assert(d.includes(']('+git+')'),p+k)
  refs.add(k)
 }
 for(const [,s] of d.matchAll(/\]\(([^)]+)\)/g)){
  if(s.startsWith('https://'))continue
  assert(fs.existsSync(path.resolve(__dirname,s.split('#')[0])),p+' '+s)
  links.add(s)
 }
}
const rows=p=>leer(p+'.tsv').trimEnd().split('\n').slice(1).map(s=>s.split('\t'))
const imgs=rows('calcosPoste')
assert.equal(imgs.length,43)
assert.equal(refs.size,imgs.length)
for(const [k,h,forma] of imgs){
 assert(refs.delete(k),k)
 assert.equal(m[k].transliteration,forma)
 const b=fs.readFileSync(path.join(raiz,k[0],k+'.png'))
 assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),h,k)
}
const resultado=rows('resumenTo').find(t=>t[0]==='T'&&t[1]==='1'&&t[2]==='B')
assert.deepEqual(resultado.slice(3),['22','140','5','6','5','5'])
assert.equal(rows('competidoresTo').filter(t=>t[0]==='T').length,180)
assert.equal(rows('direccionRima').length,12)
assert.equal(rows('anclas094').length,32)
assert.equal(rows('togaLateral').length,8)
const tablas=new Set()
for(const p of programas)for(const [,n] of leer(p+'.cjs').matchAll(/tabla\('([^']+)'/g)){
 assert(rows(n).length>0,n);tablas.add(n)
}
assert.equal(tablas.size,36)
console.log('OK',docs.length,'documentos',links.size,'enlaces internos diferentes',imgs.length,'calcos',tablas.size,'tablas calculadas')
