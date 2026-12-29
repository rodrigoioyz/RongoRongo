// B138. node baston/despuesTuu.js [--verificar]
'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(fs.readFileSync(__dirname+'/../experimentos/Diccionario_HPQ.js','utf8').match(/const dic=(\{[^\n]+\})/)[1])

const {codigo}=require('./marcosVoz.js')
const prev=require('./transferirAa2.json')
const fuentes={Br1:[33,148],Br8:[34,207],Aa1:[15,369],Aa2:[41,381],Er7:[22,587],Ev2:[8,609]}
const impreso=[[5,3,44],[5,36],[null],[33,3,194],[3],[3]]
function medir(ed,key){
 const casos=[]
 for(const [id,W,G] of ed){
  for(let i=0;i<W.length;i++){
   if(W[i].join()!=='16,1')continue
   assert.equal(i+1,fuentes[id][0])
   const w=W[i+1],k=Math.floor((i+.5)*G.length/W.length)
   const u=impreso[Object.keys(fuentes).indexOf(id)]
   if(u[0]!==null)assert.deepEqual(w.slice(0,u.length),u)
   const perfil=G.slice(Math.max(0,k-2),k+3).map(codigo)
   const frame=w[0]===5?'ki':w[0]===3?'te':w[0]===33&&w[1]===3?'ko te':'otro'
   casos.push({id,i:i+1,k:k+1,c:codigo(G[k]),alrededor:perfil,n:W.length,m:G.length,despues:w,frame,
    con076:G.flatMap((g,h)=>g.includes(76)?[h+1]:[])})
  }
 }
 assert.equal(casos.length,6)
 assert.deepEqual(casos.filter(t=>t.id!=='Aa2').map(t=>[t.id,t.i]),prev[key].frases.map(t=>[t.id,t.i]))
 const otros=casos.filter(t=>t.id!=='Aa2')
 const comunes=otros.map(t=>new Set(t.alrededor.filter(Boolean))).reduce((a,b)=>new Set([...a].filter(x=>b.has(x))))
 return {casos,comunes:[...comunes]}
}
const out={hashM,D1:medir(O[0],'D1'),D2:medir(O[1],'D2')}
if(process.argv.includes('--verificar')){
 assert.deepEqual(out,require('./despuesTuu.json'));console.log('OK despuesTuu')
}else console.log(JSON.stringify(out))
