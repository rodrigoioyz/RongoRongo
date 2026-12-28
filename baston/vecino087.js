// B233–B234 · node baston/vecino087.js I.csv tablets.json [--verificar]
'use strict'
const assert=require('node:assert/strict')
function salida(nombre,datos){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(datos)),require('./'+nombre+'.json'))
  console.log('OK',nombre)
 }else console.log(JSON.stringify(datos))
}

const fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hashM=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hashM,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))

const hash=s=>require('node:crypto').createHash('sha256').update(s).digest('hex')
function read(path){return fs.readFileSync(path,'utf8').replace(/\r\n/g,'\n').trimEnd()}
const csv=read(process.argv[2]),raw=read(process.argv[3])
const firmas=[hash(csv),hash(raw)]
assert.deepEqual(firmas,['b8d0db836598ac6709f2c39ce4e5a7c59ad5f4da12ee099c5b6507b4b6550e0d','92d1a2946e7325ad61345dc49706e74a0181dac6991b4c2a62e878c6f2cd098c'])
const lineas=[...csv.split('\n').map(l=>l.split(',')),...Object.values(JSON.parse(raw)).flatMap(Object.entries)]

const validar=g=>!!g&&g.length>0&&g.every(n=>n!==0&&n!==999)
const clave=g=>g.join('.')
function clase(g){
 if(!validar(g)||g.at(-1)!==76)return null
 if(g.length===3&&g.includes(21)&&g.includes(90))return 'ambos'
 if(clave(g)==='90.76')return 'solo90'
 if(g.includes(21))return 'otros21'
 return null
}
function medir(m){
 const marco=[],grupos=[],tres={},ochenta=[],dobles=[]
 for(const [id,G] of m){
  G.forEach((g,i)=>{
   const s=G[i+1],t=G[i+2],p=G[i-1]
   const pieza=id[0],k=i+1
   if(clave(g)==='90'&&t&&clave(t)==='70')marco.push([id,k,clave(s)])
   if(pieza==='S'&&g.length===2&&g.includes(90))dobles.push([id,k,clave(g)])
   if(clave(g)==='87')ochenta.push([id,k,p??null,s??null,t??null])
   const c=clase(g)
   if(c)grupos.push({id,k,c,g,s:s??null,t:t??null,valido:validar(s),acierto:s?.join('.')==='87'})
   if(pieza==='I'&&validar(g)&&g.length===3&&g[2]===76){
    const key=g.slice(0,2).sort((a,b)=>a-b).join('.')
    ;(tres[key]??=[]).push([id,k,s??null])
   }
  })
 }
 const resumen={}
 for(const tipo of ['ambos','solo90','otros21']){
  const F=grupos.filter(x=>x.c===tipo&&x.id[0]==='I'),v=F.filter(x=>x.valido)
  resumen[tipo]=[F.length,v.length,v.filter(x=>x.acierto).length]
 }
 return {marco,dobles,tres,ochenta,grupos,resumen}
}
const literales=[],contextos=[]
const numeros=g=>(g?.match(/\d+/g)||[]).map(Number)
const limpio=g=>!!g&&/^\d+[A-Za-z]*(?:[.:]\d+[A-Za-z]*)*$/.test(g)&&validar(numeros(g))
for(const [id,seq] of lineas){
 const G=seq.replace(/\*$/,'').split('-')
 G.forEach((g,i)=>{
  const n=numeros(g)
  if(id[0]==='I'&&limpio(g)&&clase(n)){
   const p=G[i-1],s=G[i+1],c=clase(n)
   const antes=/^999[ht]?$/.test(p)?'barra':limpio(p)?'interior':'incierto'
   const apto=limpio(s)
   contextos.push({id,k:i+1,c,p,g,s,antes,apto,solo:apto&&s==='087',incluido:apto&&numeros(s).includes(87)})
  }
  if(id[0]==='I'&&(n.includes(87)||clase(n))||id[0]==='S'&&n.includes(90))
   literales.push([id,i+1,G[i-1]??null,g,G[i+1]??null,G[i+2]??null])
 })
}
const cortes=[]
for(const bloque of ['todas','Ia04-06','resto'])for(const c of ['ambos','solo90','otros21'])for(const antes of ['barra','interior','incierto']){
 const f=contextos.filter(t=>t.c===c&&t.antes===antes&&(bloque==='todas'||/^Ia0[456]$/.test(t.id)===(bloque==='Ia04-06')))
 const v=f.filter(x=>x.apto)
 if(f.length)cortes.push({bloque,c,antes,n:f.length,aptos:v.length,solo:v.filter(x=>x.solo).length,incluido:v.filter(x=>x.incluido).length})
}
salida('vecino087',{hashM,firmas,literales,contextos,cortes,matrices:M.map(medir)})