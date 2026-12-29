// B39. node baston/desfase076.js [--verificar]
'use strict'
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8').replace(/\r\n/g,'\n')
const src=read('../experimentos/Viento_lluvia.js')
assert.equal(require('node:crypto').createHash('sha256').update(src).digest('hex'),
 '2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {resumen}=JSON.parse(read('barras076.json'))
// Continuaciones mínimas tras el primer grupo de B31, cotejo de Barthel,
// capítulo 4, pp. 72–74. El / en I7 corta la observación.
const after={
 'I6#2':'6.22f.76 202.76','I6#3':'10.79f 634 148.76','I6#4':'150',
 'I6#7':'129.76 V530','I7#2':'V71.183','I7#11':'2 10.700 /',
 'I7#12':'68','I9#3':'92f','I9#9':'53','I13#4':'V71 V498 V430.76'
}
const numbers=x=>x.match(/\d+/g).join('.')
const ok=g=>!!g?.length&&g.every(x=>Number.isInteger(x)&&x>0&&x!==999)
const exceptions=resumen.noDerechaExclusiva.flatMap(([line,k,p])=>{
 const [a,b]=p.split('/')
 if(b.endsWith('.76'))return []
 const id=line+'#'+k
 const tail=after[id].split(' ')
 const type=b==='76'?'aislado':b==='76.76t'?'dobleVariante':
  numbers(b).split('.').includes('76')?'interno':'ausente'
 return [{id,line,a,b,tail,type,second:tail[0].endsWith('.76')}]
})
assert.deepEqual(exceptions.map(t=>t.id),Object.keys(after))
const bare=exceptions.filter(t=>t.type==='ausente')
const ratio=v=>[v.filter(t=>t.second).length,v.length]
const print={
 tipos:Object.fromEntries(['aislado','dobleVariante','interno','ausente'].map(type=>[
  type,exceptions.filter(t=>t.type===type).length])),
 segundoSiAusente:ratio(bare),
 sinEjemplo129:ratio(bare.filter(t=>t.id!=='I6#7')),
 sinI6:ratio(bare.filter(t=>t.line!=='I6')),
 excepciones:exceptions
}
function study(ed,d){
 const lines=ed.filter(([l])=>l.startsWith('I')).map(([l,g])=>{
  const n=Number(l.slice(2))
  return {l,line:'I'+(d===0?n:n<=11?12-n:26-n),g,s:g.map(a=>a.join('.'))}
 })
 // En los cinco casos sin 076 buscamos la base anterior y [0], sin exigir
 // identidad de lo que sigue, para admitir una lectura digital divergente.
 const anchored=bare.map(t=>{
  const {l,s}=lines.find(z=>z.line===t.line)
  const hits=s.flatMap((x,j)=>x==='0'&&s[j-1]===numbers(t.a)?[j]:[])
  assert.equal(hits.length,1)
  const j=hits[0]
  return [t.id,l,j+1,s.slice(j+1,j+5)]
 })
 function controls(t){
  const v=[]
  for(const {l,line,g,s} of lines)for(let j=1;j<s.length-1;j++){
   if(s[j]!==t.b||![g[j-1],g[j],g[j+1]].every(ok))continue
   v.push({l,line,group:j+1,next:s[j+1],second:s[j+1].endsWith('.76')})
  }
  return {mismaLinea:ratio(v.filter(z=>z.line===t.line)),
   otrasLineas:ratio(v.filter(z=>z.line!==t.line)),
   otrasSinI6:ratio(v.filter(z=>z.line!==t.line&&z.line!=='I6')),
   casos:v.map(z=>[z.l,z.group,z.next])}
 }
 // Exploratorio. Cualquier contexto inicial X–Y o X.076–Y, o Y–Z, con un
 // grupo legible al otro extremo para completar la ventana. El caso de
 // origen también se lista cuando la matriz lo permite.
 function windows(t){
  const [x,y,z]=[t.b,...t.tail.slice(0,2)].map(numbers)
  return ed.flatMap(([l,g])=>g.flatMap((a,i)=>{
   const tri=[a,g[i+1],g[i+2]]
   if(!tri.every(ok))return []
   const [A,B,C]=tri.map(h=>h.join('.'))
   if(B===y&&([x,x+'.76'].includes(A)||C===z))return [[l,i+1,A,B,C]]
   return []
  }))
 }
 return {anclas:anchored,interior:Object.fromEntries(bare.map(t=>[t.id,controls(t)])),
  ventanas:Object.fromEntries(bare.map(t=>[t.id,windows(t)]))}
}
const data={impreso:print,D1:study(M[0],0),D2:study(M[1],1)}
if(process.argv.includes('--verificar')){
 assert.deepEqual(data,JSON.parse(read('desfase076.json')))
 console.log('OK desfase076.json')
}else console.log(JSON.stringify(data))
