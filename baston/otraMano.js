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

const I=Object.fromEntries(csv.split('\n').map(l=>{let [k,s]=l.split(',');return [+k.slice(2),s.split('-')]}))
const T=JSON.parse(raw)
const nums=s=>(s?.match(/\d+/g)||[]).map(Number)
const ok=s=>!!s&&/^\d+[A-Za-z]*(?:[.:]\d+[A-Za-z]*)*$/.test(s)&&nums(s).every(n=>n&&n!==999)
const reg=s=>s?.replace(/\d+/g,n=>String(+n))
const literal=Object.entries(I).map(([l,G])=>['I'+l,G.map(reg)]).concat(Object.values(T).flatMap(t=>Object.entries(t).map(([id,s])=>[id,s.replace(/\*$/,'').split('-').map(reg)])))
const numericas=M.map(m=>m.map(([id,G])=>[id,G.map(a=>a.join('.'))]))

const todos=m=>m.flatMap(([id,G])=>G.map((s,i)=>({id,k:i+1,s,iz:G[i-1]??null,de:G[i+1]??null,z:G[i+2]??null})))
const piezas=[literal,...numericas]
const n=x=>+x.match(/^\d+/)[0]
const partes=x=>x.split(/[.:]/)
const situar=r=>r.id+'#'+r.k

const {capa}=require('./notasRecitado.js')

// B404. Cualquier acompañante X, sin elegir 8 ni 82 y sin cruzar líneas.
// Se mantiene el orden de cada transcripción, que es una convención editorial.
function evaluar(m,impreso){
 const unidos=[],abiertos=[],otros=[]
 for(const [id,g] of m){
  const gg=g.slice()
  if(impreso&&id==='Aa1'){
   assert.equal(gg.filter(v=>v==='301.82').length,1)
   gg[gg.indexOf('301.82')]='301.8'
  }
  for(let i=0;i<gg.length;i++)for(let l=1;l<=3&&i+l<=gg.length;l++){
   const bloque=gg.slice(i,i+l)
   if(!bloque.every(ok))continue
   const a=bloque.flatMap(nums)
   if(a.length>3)break
   const loc=id+'#'+(i+1),info={loc,bloque}
   if(l===1&&a.length===2){
    for(const [k,v] of a.entries())if([301,201].includes(v)){
     unidos.push({...info,cuerpo:v-1,x:a[1-k],inicial:k===0})
    }
   }
   if(a.length===3&&a.includes(61)){
    for(const [k,v] of a.entries())if([200,300].includes(v)){
     for(const [j,t] of a.entries())if(t===61){
      const r={...info,cuerpo:v,x:a[3-j-k],orden:a}
      if(j===1&&k===2)abiertos.push(r)
      else otros.push(r)
     }
    }
   }
  }
 }
 const pares=[]
 for(const u of unidos)for(const v of [...abiertos,...otros])if(u.x===v.x){
  pares.push({x:u.x,desde:u.loc,hasta:v.loc,invierte:u.inicial&&abiertos.includes(v),
   cambiaCabeza:u.cuerpo!==v.cuerpo,mismaPieza:u.loc[0]===v.loc[0]})
 }
 return {impreso,unidos,abiertos,otros,pares}
}
const variantes=numericas.map(m=>[false,true].map(p=>evaluar(m,p)))
salida('otraMano',{hashM,firmas,variantes})
