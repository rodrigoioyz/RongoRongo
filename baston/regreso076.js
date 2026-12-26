// B18. node baston/regreso076.js [--verificar]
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
function analizar(ed,reserva){
  const ok=g=>leg(g)&&texto(g)!=='076', casos=[]
  for(const [l,G] of ed){
    if(reserva.includes(l))continue
    let i=null
    for(const [j,g] of G.entries()){
      if(!ok(g)){i=null;continue}
      if(!inicio(g))continue
      if(i!==null&&texto(g)!==texto(G[i])&&ok(G[j+1])&&!inicio(G[j+1])&&ok(G[j+2])){
        const a=texto(G[i].slice(0,-1)),x=texto(G[j+1]),y=texto(G[j+2])
        casos.push({l,g:i+1,h:j+1,A:origen(G[i]),B:origen(g),x,y,
          familia:G[j+1][0]>=530&&G[j+1][0]<=539,suelto:x==='530',
          sin076:y===a,con076:y===texto(G[i])})
      }
      i=j
    }
  }
  function origen(g){return texto(g.slice(0,-1))}
  function cuenta(pred){
    const t=casos.filter(pred)
    return {n:t.length,sin076:t.filter(o=>o.sin076).length,con076:t.filter(o=>o.con076).length}
  }
  return {reserva,total:cuenta(()=>true),familia:cuenta(o=>o.familia),estricto:cuenta(o=>o.suelto),
    restantes:cuenta(o=>!o.familia),casos}
}
const salida={sha256,D1:analizar(M[0],['Ia04','Ia12']),D2:analizar(M[1],['Ia8','Ia14'])}
if(process.argv.includes('--verificar')){
  assert.deepEqual(salida,JSON.parse(fs.readFileSync(path.join(__dirname,'regreso076.json'),'utf8')))
  console.log('B18 · regreso076 verificado')
}else console.log(JSON.stringify(salida,null,2))
