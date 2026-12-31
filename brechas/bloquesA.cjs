'use strict'
// B748 · Intersección de A20 con dos enunciados atribuidos a la fig. 131.
// Códigos locales para comparar identidades de palabras, no códigos de glifos.
// X indica una palabra fuera del vocabulario de la glosa, nunca un comodín.
// 1-9 = he, rua, maika, mo, te, koro, i, kuni, kahui. M = kumi.
const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path')
const note='123456787859'
const lines=['1X5XX53787859','1X5XX53456']
const source=lines.join('')
function offsets(needle) {
 const pos=[]
 for(let i=0;i<=source.length-needle.length;i++)if(source.startsWith(needle,i))pos.push(i)
 return pos
}
function compare(q){
 const dp=Array(source.length+1).fill(0)
 let max=0
 for(const ch of q){
   let prev=0
   for(let j=1;j<=source.length;j++){
     const old=dp[j]
     dp[j]=ch===source[j-1]?prev+1:Math.max(dp[j],dp[j-1])
     prev=old
   }
 }
 for(let a=0;a<q.length;a++)for(let b=a+1;b<=q.length;b++){
   if(offsets(q.slice(a,b)).length)max=Math.max(max,b-a)
 }
 const direct=[], reverse=[]
 for(let k=1;k<q.length;k++){
   for(let u of offsets(q.slice(0,k)))for(let v of offsets(q.slice(k))){
     const record=[k,u+1,v+1].join('/')
     if(u+k<=v)direct.push(record)
     if(v+q.length-k<=u)reverse.push(record)
   }
 }
 return [q.length,max,dp.at(-1),direct.join(',')||'-',reverse.join(',')||'-']
}
const rows=[['objetivo','palabras','max_contiguas','max_en_orden_con_saltos','dos_bloques_directos','dos_bloques_invertidos']]
for(const [name,s] of [['A20',note],['A20_sin_1_2',note.slice(2)],['cambio_ambas_n_por_m',note.slice(2).replaceAll('8','M')]]){
 rows.push([name,...compare(s)])
}
assert.equal(lines[0].length,13)
assert.equal(lines[1].length,10)
assert.deepEqual(compare(note.slice(2)),[10,6,7,'-','4/20/8'])
assert.deepEqual(compare('3456'),[4,4,4,'1/7/21,1/20/21,2/20/22,3/20/23','-'])
const out=rows.map(r=>r.join('\t')).join('\n')+'\n'
const target=path.join(__dirname,'bloquesA.tsv')
if(process.argv.includes('--verificar'))assert.equal(fs.readFileSync(target,'utf8').replace(/\r/g,''),out)
else fs.writeFileSync(target,out)
console.log(out)
