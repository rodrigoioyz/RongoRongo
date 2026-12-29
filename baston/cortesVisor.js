// B322–B325 · node baston/cortesVisor.js I.csv tablets.json [--verificar]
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
const bar=s=>/^999[ht]?$/.test(s)
const ini=s=>ok(s)&&nums(s).length>=2&&nums(s).at(-1)===76
const possible=s=>/\d{3}.*076/.test(s)
const clean=s=>nums(s).join('.')
const iu=()=>Object.entries(I).flatMap(([k,g])=>g.map((s,i)=>({l:+k,k:i+1,s,g,i})))

const B=require('./conciliarBarras.json')
const orden=[11,10,9,8,7,6,5,4,3,2,1,14,13,12]
const mline=(e,l)=>'Ia'+(e?String(orden.indexOf(+l)+1):String(l).padStart(2,'0'))
const triple=s=>clean(s)==='21.90.76'&&ok(s)
const barras=(l,modo='comun')=>{
 const f=B.coincidencias.filter(r=>r.id==='I'+l).map(r=>r.pos)
 const extra=modo==='csv'&&l===10?[114]:modo==='impreso'&&l===7?[112]:modo==='impreso'&&l===8?[80]:[]
 return [...f,...extra].sort((a,b)=>a-b)
}
const tok=(l,modo='comun')=>{
 const b=barras(l,modo)
 return I[l].flatMap((s,j)=>{
  const k=j+1
  if(!b.includes(k))return [{s:bar(s)?'000!':s,k}]
  const a=[{s:'/',k}]
  if(s.startsWith('999.'))a.push({s:s.slice(4),k})
  return a
 })
}

// Por línea, una cifra por grupo del visor. SHA-256 de componentes decimales
// separados por comas tras enmascarar como 0 las posiciones no resueltas en D2.
// Consultas del 28-12-2026, https://rongorongo.top/line/ seguido de src.
const visor={
 "Ia1": {
  "src": "I/r/1",
  "lens": "121112111221211211211211211221221321112211311221211212211211222112121112221412113131111121121211312112311232112112112112",
  "sha": "7ab7c3eebec70fbb14ae8e9eab4bbffcd086cbd46d131b8f55a6ad71916723cb"
 },
 "Ia2": {
  "src": "I/r/2",
  "lens": "13212112212112112122121121121121121211211211211211211111211211211412112111211212231211211121221231412111311121112111211121122112112111",
  "sha": "c5a2da3ac2e814abe45c9f9ef45cc579ff4e78a05736ba402136d635cfe81919"
 },
 "Ia3": {
  "src": "I/r/3",
  "lens": "113122211121111111211121122121121121121121312112111212211211111112221121121131212131112112121213211212223111211131111121121111231311",
  "sha": "d4e79c17c10ff49956a782d17998b5ca1a7fbc9ac598eba5ea731b290e3df960"
 },
 "Ia4": {
  "src": "I/r/4",
  "lens": "1211212122211211111122112111221211112111311211421212311211211211121121121113131121321111211121121131221121112112111211222112",
  "sha": "4d98945b7ace180206c87bad1b520ee51125dbf64ca776470826ba5a8a54daba"
 },
 "Ia5": {
  "src": "I/r/5",
  "lens": "111211121121221121111121111112213131222121212212121121213121321112111111111211211211121122111211121212121121121111121211211121121",
  "sha": "af84e26e87a0099ea037f93e49175dde1b8c154fa10b5bbb7fcd4c98ab0b55a8"
 },
 "Ia6": {
  "src": "I/r/6",
  "lens": "13122312222212113211121121115212111121221211211131311211211112111211222131121221121213223112112111211211211111121",
  "sha": "f51c179bc1dc2a54b2f942ec03e70ce14e87f431415b480a2dfd38c499844a3a"
 },
 "Ia7": {
  "src": "I/r/7",
  "lens": "212112111112111211131312211311111211121112212132111131112212121311121222111112212122112221231113212222121122211211",
  "sha": "2cb31b3858bdd5e884816e9cdcbb7f22d7c8cab4a281718f17eaa86e0ef87c97"
 },
 "Ia8": {
  "src": "I/r/8",
  "lens": "122111221212211211122112121223121212111112225131221112222111112111111212111121131121122221211122211112212122122",
  "sha": "4d59e77ea25bddedb352f35bf942bef936c53e76b96c8a0aff3986489ce93a59"
 },
 "Ia9": {
  "src": "I/r/9",
  "lens": "131211211211211121121121111112121121221211232122111211211121121211121221121112111112212112121211211212211122122",
  "sha": "5c12d309594debae154a50f83d61461935d386243d44c85c7c4b564c20d98306"
 },
 "Ia10": {
  "src": "I/r/10",
  "lens": "121131112112212112112113212221112112212221221121112221121121221121112112112112111122212112111211211211111121131112111121111122",
  "sha": "35536c446511c4661e84f995477db9ad848ba999de56d30e185c496d9597092d"
 },
 "Ia11": {
  "src": "I/r/11",
  "lens": "1112213121121111221121121111211121211111111212221121112112112111111111211212111311211121131121221121111121121122121121121112111112111211",
  "sha": "0dd666a7ef51fb7e8a9a174949b312c73aaadbf447fb3d1faa80d244c953ffb9"
 },
 "Ia12": {
  "src": "I/r/12",
  "lens": "13112131121121121121211211121221211121121121112122122212112212111221111311211221211112221221212111211122121121121121221221221",
  "sha": "d61a88569090d33c545559eb0e10db14c23fa1abb7ba15365e54085f991d1687"
 },
 "Ia13": {
  "src": "I/r/13",
  "lens": "1224111211131212211221121121112112312112112211211223111121122211111122112111211212121121121121121121121131121121112121111211212212131121",
  "sha": "8001c2b4b962afeae2bf908fb8907245ca422a6f7082e5a487370f2c975bb990"
 },
 "Ia14": {
  "src": "I/r/14",
  "lens": "12212112112122112112221221211111112112111112211113121231211221222312122321121211211112131122123221221121",
  "sha": "02b2440d0ca3be5e26e30dfcb7caab79d595a87ad82b6895bf0a9ea003a1bb14"
 },
 "Aa1": {
  "src": "A/a/1",
  "lens": "111221111112111211211111212121211211122212111122211111111111221111111111122111112121212211",
  "sha": "501a7a7b3d39caf747ee96c6eb24fe391026f1a6acc3770f504c9b5a1f96d8ef"
 },
 "Ba1": {
  "src": "B/a/1",
  "lens": "111211211111111221121111211111111111111111111211",
  "sha": "13dfe209069e133a6c434a7e5a8a04ac9ff41a0dc565a64cfb118397ac109664"
 },
 "Ca1": {
  "src": "C/a/1",
  "lens": "121321311111111112222221112",
  "sha": "6589c162b9731d105ab2d965bfb1f4e294709aa1b162f2903d16b77b6704dd96"
 },
 "Ga1": {
  "src": "G/a/1",
  "lens": "111111322221111112111112112112",
  "sha": "fdb7098ac5d52ad9bbd43281ffa7da0f620356a9df9b3c9988039a7c419df0ba"
 },
 "Ha1": {
  "src": "H/a/1",
  "lens": "11112212111121111222111212221221211211111211112111",
  "sha": "fc3c0c060b32d34934ce3da4116b7d6c947e09b90d5ff0754201ad2afc0b8e20"
 },
 "Pa1": {
  "src": "P/a/1",
  "lens": "131221111112111121121112122232111121111211112121",
  "sha": "dbac9ebbabf6c0c3dcb67856728f3321884c7ee2c128dc3d5ab64bdd5b4fce08"
 },
 "Qa1": {
  "src": "Q/r/1",
  "lens": "122211132221",
  "sha": "fedb08a73071931997ce88b1e6c151ac9b0021f56c9fcb537129389feff932bd"
 },
 "Ba5": {
  "src": "B/a/5",
  "lens": "11111111111122211211221111211111111122211111",
  "sha": "6a5a9e877ab4d61ba25d1db35a4202d5681b49eb1902954a78075891eed04eb3"
 },
 "Ea4": {
  "src": "E/a/4",
  "lens": "111222121111111232111112232111221211111",
  "sha": "3b2d87869be669eb3ea7b3e623099bc1fcddebe28cd683264771222f31f5e88b"
 },
 "Eb6": {
  "src": "E/b/6",
  "lens": "11111112122112112112222112111222221212",
  "sha": "f37d383fee81eda82f9142d6deec323129226da88ba34580b920eb47e68e1789"
 },
 "Ea1": {
  "src": "E/r/1",
  "lens": "11122123221122222212122223221122",
  "sha": "463aa9a1b7daa9b7da38bafc915813131461084c67aea371d57c23aabf59c120"
 }
}
const marcar=lens=>lens.flatMap((n,k)=>Array.from({length:n},(_,j)=>!j?k+1:0))
const detalle=Object.entries(visor).map(([id,{lens,sha,src}])=>{
 const g=M[1].find(t=>t[0]===id)[1],u=g.flat(),a=marcar(g.map(t=>t.length)),b=marcar([...lens].map(Number))
 assert.equal(a.length,b.length)
 assert.equal(hash(u.map(x=>x||0).join(',')),sha)
 const contraste=(delta,desde,hasta)=>{
  let ambos=0,soloM=0,soloV=0,ninguno=0
  for(let i=desde;i<=hasta;i++){
   if(a[i]){if(b[i+delta])ambos++;else soloM++}
   else if(b[i+delta])soloV++;else ninguno++
  }
  return {delta,n:hasta-desde+1,ambos,soloM,soloV,ninguno,errores:soloM+soloV}
 }
 // Se ignora la posición inicial de ambas secuencias. Las siete comparaciones
 // usan exactamente los mismos índices de D2, con margen común a los dos lados.
 const rango=Array.from({length:7},(_,i)=>contraste(i-3,4,a.length-4))
 const maximo=contraste(1,1,a.length-2)
 const casos=u.flatMap((n,i)=>{
  if(n!==13&&!(n===21&&u[i-1]===90))return []
  function grupo(v){
   let k=i
   while(k&&!v[k])k--
   let j=i+1
   while(j<v.length&&!v[j])j++
   return {k:v[k],numerosD2:u.slice(k,j)}
  }
  return [{n,pos:i+1,d2:grupo(a),visor:grupo(b)}]
 })
 return {id,src,n:u.length,positivos:u.filter(x=>x>0).length,grupos:[g.length,lens.length],rango,maximo,casos}
})
function suma(f){
 const anadir=(t,z)=>Object.fromEntries(Object.keys(z).map(k=>[k,k==='delta'?z[k]:(t[k]||0)+z[k]]))
 return {lineas:f.length,n:f.reduce((a,t)=>a+t.n,0),positivos:f.reduce((a,t)=>a+t.positivos,0),
  rango:f[0].rango.map((_,i)=>f.map(t=>t.rango[i]).reduce(anadir,{})),
  maximo:f.map(t=>t.maximo).reduce(anadir,{}),casos:f.flatMap(t=>t.casos.map(u=>({id:t.id,...u})))}
}
const partes=[suma(detalle.filter(t=>t.id[0]==='I')),suma(detalle.filter(t=>t.id[0]!=='I'))]
salida('cortesVisor',{hashM,firmas,partes,detalle})
