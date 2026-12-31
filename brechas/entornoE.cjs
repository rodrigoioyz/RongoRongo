'use strict'
// B743. Contraste léxico sin asignar lecturas a signos.
// node brechas/entornoE.cjs paginas58-74.txt [--verificar]
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const pages=fs.readFileSync(process.argv[2],'utf8').replace(/^\uFEFF/,'').replace(/\r/g,'').trim().split('\f')
assert.equal(pages.length,17)
const words=[]
for(const [i,p] of pages.entries()){
 const folio=i+58
 let a=p.split('\n').map(l=>l.trim().toLowerCase().replace(/\s+/g,' ')).filter(l=>l&&l!==String(folio))
 if(!i){const head=a.indexOf('evaru kainga');assert(head>=0);a=a.slice(head)}
 if(folio===74){const end=a.findIndex(l=>l.includes('text2thomson'));if(end>=0)a=a.slice(0,end)}
 assert.equal(a.length,i===0?3:i===16?64:102)
 a.forEach((l,k)=>l.split(' ').forEach((s,j)=>words.push({s,folio,row:k+1,pos:j+1})))
}
const address=t=>t.folio+'.'+t.row
function find(query){
 const a=query.split(' ')
 return words.flatMap((t,i)=>a.every((s,k)=>words[i+k]?.s===s)?[{i,start:t,end:words[i+a.length-1]}]:[])
}
const loc=(a,b=64)=>t=>t.start.folio===74&&t.start.row>=a&&t.end.folio===74&&t.end.row<=b
const probes=['hahata','haka hahata','i te rima','ki roto ki te pu','ki roto i te pu','kikita kikita',
 'kikita kikita ki raro','ki raro koe','taviri tavara','kioe','oroi','oti','ruku','hahao','hakauru','ki roto ki te taura','te rei']
const out=[['forma','total','p63_22_23','p63_30_32','p74_01_28','p74_29_30','p74_32_33','posiciones_inicio_pagina_fila_palabra']]
for(const q of probes){
 const v=find(q)
 const in63=(a,b)=>v.filter(t=>t.start.folio===63&&t.end.folio===63&&t.start.row>=a&&t.end.row<=b).length
 out.push([q,v.length,in63(22,23),in63(30,32),v.filter(loc(1,28)).length,v.filter(loc(29,30)).length,v.filter(loc(32,33)).length,
  v.map(({start})=>address(start)+'.'+start.pos).join(',')||'-'])
}
const pair=find('kikita kikita')
assert.equal(pair.length,1)
const i=pair[0].i
assert.deepEqual(words.slice(i+2,i+4).map(t=>t.s),['taviri','tavara'])
assert(find('ki raro koe').some(t=>t.i===i+4&&address(t.start)==='74.16'))
assert(find('hahata').some(t=>address(t.start)==='74.29'))
const p1=find('hahata'),p3=find('ki roto ki te pu')
assert.equal(find('ruku').length,0)
assert.deepEqual(p3.map(t=>address(t.start)),['63.23','63.32'])
for(const t of p3){
 const a=p1.filter(x=>x.i<t.i).at(-1)
 console.log('Antecedente',address(a.start),'hasta',address(t.start),'separación en palabras',t.i-a.i-1)
}
assert.equal(p3[0].i-p1[1].i-1,11)
const text=out.map(a=>a.join('\t')).join('\n')+'\n'
const f=path.join(__dirname,'entornoE.tsv')
if(process.argv.includes('--verificar'))assert.equal(fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n'),text)
else fs.writeFileSync(f,text)
console.log(words.length,'palabras separadas por espacios',out.length-1,'consultas')
console.log(text)
