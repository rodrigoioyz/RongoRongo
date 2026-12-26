// B20. node baston/oportunidadesT.js [--verificar]
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const inicio = g => leg(g) && g.length>1 && g.at(-1)===76
const texto = g => g?.map(x=>String(x).padStart(3,'0')).join('.') || '_'
// Recibe el inventario publicado en B19 y verifica cada ventana contra el original.
const b19=JSON.parse(fs.readFileSync(path.join(__dirname,'intercambio002.json'),'utf8'))
assert.equal(b19.sha256,sha256)
const tSeguras=['Tb2:5','Tb3:3','Tb4:2','Tb4:5','Tb6:11','Tb6:14','Tb9:5','Tb9:11']
const tSinMarcas=['Tb4:2','Tb6:11','Tb6:14','Tb9:5']
const clave=o=>o.l+':'+o.g
const fam=n=>n>=530&&n<=539?530:n
function medir(rows){
  function conjunto(mismo){
    const detalle=[]
    let n=0,una=0,ambas=0,amplias=0
    for(const [i,x] of rows.entries())for(const y of rows.slice(i+1)){
      if((x.p===y.p)!==mismo)continue
      n++
      const a=x.a===y.b,b=x.b===y.a
      const amplia=fam(x.a)===fam(y.b)&&fam(x.b)===fam(y.a)&&fam(x.a)!==fam(x.b)
      if(a||b)una++
      if(a&&b)ambas++
      if(amplia)amplias++
      if(amplia||a&&b||mismo&&(a||b))
        detalle.push({x:clave(x),y:clave(y),a,b,amplia})
    }
    return {n,una,ambas,amplias,detalle}
  }
  return {ventanas:rows.length,Pigual:conjunto(true),Pdistinta:conjunto(false)}
}
function analizar(ed,filas){
  const porPieza={}
  for(const o of filas){
    const G=ed.find(([l])=>l===o.l)[1]
    assert.deepEqual(G.slice(o.g-1,o.g+2),[[o.p],[o.a,76],[o.b]])
  }
  for(const sigla of [...new Set(ed.map(([l])=>l[0]))].sort())
    porPieza[sigla]=medir(filas.filter(o=>o.l[0]===sigla))
  const seleccion=lista=>{
    const rows=filas.filter(o=>lista.includes(clave(o)))
    assert.equal(rows.length,lista.length)
    return medir(rows)
  }
  const controles=porPieza.T?{tSeguras,tSinMarcas,seguras:seleccion(tSeguras),sinMarcas:seleccion(tSinMarcas)}:null
  return {porPieza,controles}
}
const salida={sha256,D1:analizar(M[0],b19.D1.filas),D2:analizar(M[1],b19.D2.filas)}
if(process.argv.includes('--verificar')){
  assert.deepEqual(salida,JSON.parse(fs.readFileSync(path.join(__dirname,'oportunidadesT.json'),'utf8')))
  console.log('B20 · oportunidadesT verificado')
}else console.log(JSON.stringify(salida,null,2))
