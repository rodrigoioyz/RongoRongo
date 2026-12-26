// B16. node baston/anterior076.js [--verificar]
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
const valido=g=>leg(g)&&texto(g)!=='076'
const base=g=>texto(g.slice(0,-1))
function analizar(ed,reserva){
  const casos=[]
  for(const [l,G] of ed){
    if(l===reserva)continue
    for(let i=1;i<G.length;i++){
      if(!inicio(G[i])||!valido(G[i-1])||inicio(G[i-1]))continue
      const siguientes=[]
      for(let j=i+1;j<G.length&&valido(G[j])&&siguientes.length<2;j++)
        if(inicio(G[j]))siguientes.push(j)
      const [j,k]=siguientes
      if(j===undefined||texto(G[i])===texto(G[j]))continue
      const anterior=texto(G[i-1]),A=base(G[i]),B=base(G[j])
      const C=k===undefined?null:base(G[k])
      casos.push({l,g:i+1,h:j+1,k:C===null?null:k+1,anterior,A,B,C,retorno:C===A,
        conPrimero:anterior===A,conSegundo:anterior===B})
    }
  }
  function resumen(f){
    const t=casos.filter(f)
    return {n:t.length,conPrimero:t.filter(o=>o.conPrimero).length,conSegundo:t.filter(o=>o.conSegundo).length,
      retornos:t.filter(o=>o.retorno).length,conSegundoYRetorno:t.filter(o=>o.conSegundo&&o.retorno).length}
  }
  return {reserva,total:resumen(()=>true),baston:resumen(o=>o.l.startsWith('I')),otras:resumen(o=>!o.l.startsWith('I')),
    con430:resumen(o=>o.A==='430'||o.B==='430'),casos}
}
const salida={sha256,D1:analizar(M[0],'Ia04'),D2:analizar(M[1],'Ia8')}
if(process.argv.includes('--verificar')){
  assert.deepEqual(salida,JSON.parse(fs.readFileSync(path.join(__dirname,'anterior076.json'),'utf8')))
  console.log('B16 · anterior076 verificado')
}else console.log(JSON.stringify(salida,null,2))
