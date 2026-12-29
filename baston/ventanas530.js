// B02. node baston/ventanas530.js [--verificar]
// Lee la matriz como datos, sin evaluar el programa fuente.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const src = fs.readFileSync(path.resolve(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const leg = g => Boolean(g?.length) && g.every(x=>Number.isInteger(x) && x>0 && x!==999)
const inicio = g => leg(g) && g.length>1 && g.at(-1)===76
const texto = g => g?.map(x=>String(x).padStart(3,'0')).join('.') || '_'
const borde = g => !g?'fin':!leg(g)?'incierto':inicio(g)?'inicio':texto(g)==='076'?'076':'otro'
const frecuencia = a => a.reduce((r,k)=>{r[k]=(r[k]||0)+1;return r},{})
const ventana = (l,G,i) => ({l,g:i+1,desde:Math.max(1,i-2),contexto:G.slice(Math.max(0,i-3),i+5).map(texto)})
const objetivos = ['381','298','020']
function analizar(ed){
  const focos=[],otros530=[],todos530=[],posiciones=[]
  for(const [l,G] of ed) {
    const omitidos=new Set(), ubicacion=new Map()
    for(const [i,g] of G.entries()){
      if(texto(g)!=='530') continue
      const x=G[i-1], z=G[i+1], t=G[i+2]
      const fila={...ventana(l,G,i),x:texto(x),z:texto(z),tipoZ:borde(z),simple:leg(z)?z.length===1:null,despues:borde(t)}
      todos530.push(fila)
      if(!inicio(x)) continue
      if(texto(x)==='430.076'){
        focos.push(fila)
        for(const j of [i-1,i,i+1])omitidos.add(j)
      }else otros530.push(fila)
    }
    if(!/^[IT]/.test(l)) continue
    for(const [i,x] of G.entries()){
      if(!inicio(x)) continue
      let j=i+1
      while(borde(G[j])==='otro'||borde(G[j])==='076')j++
      const tramo=G.slice(i,j)
      const trio=tramo.length===3&&!tramo.slice(1).some(u=>texto(u)==='076')
      for(let k=i;k<j;k++)ubicacion.set(k,{inicio:i+1,puesto:k-i+1,largo:j-i,limite:borde(G[j]),trio})
    }
    for(const [i,g] of G.entries()){
      const base=inicio(g)?texto(g.slice(0,-1)):texto(g)
      if(!objetivos.includes(base)||omitidos.has(i)) continue
      const u=ubicacion.get(i)
      const rol=u?.trio?['X','Y','Z'][u.puesto-1]:'fuera'
      posiciones.push({...ventana(l,G,i),base,grupo:texto(g),rol,...u})
    }
  }
  const control=a=>({
    n:a.length, simples:a.filter(r=>r.simple).length, noLegibles:a.filter(r=>r.simple===null).length,
    siguientes:frecuencia(a.map(r=>r.tipoZ)),
    trasSimple:frecuencia(a.filter(r=>r.simple).map(r=>r.despues)),
    trasSimpleSin076:frecuencia(a.filter(r=>r.simple&&r.tipoZ==='otro').map(r=>r.despues)),
    compuestos:a.filter(r=>r.simple===false).map(r=>r.l+' g'+r.g+' → '+r.z)
  })
  return {focos,porSigno:Object.fromEntries(objetivos.map(s=>[s,frecuencia(posiciones.filter(r=>r.base===s).map(r=>r.rol))])),
    posiciones,controles:{
      I:control(otros530.filter(r=>r.l[0]==='I')),
      T:control(otros530.filter(r=>r.l[0]==='T')),
      externas:control(otros530.filter(r=>!/^[IT]/.test(r.l))),
      todosSinFocos:control(todos530.filter(r=>!focos.includes(r))),
      sinInicio:control(todos530.filter(r=>!focos.includes(r)&&!otros530.includes(r)))
    },otros530,todos530}
}
const salida={sha256,D1:analizar(M[0]),D2:analizar(M[1])}
assert.deepEqual(salida.D1.focos.map(f=>f.z),['381','298'])
assert.deepEqual(salida.D2.focos.map(f=>f.z),['381','298','020'])
if(process.argv.includes('--verificar')){
  assert.deepEqual(salida,JSON.parse(fs.readFileSync(path.join(__dirname,'ventanas530.json'),'utf8')))
  console.log('B02 · ventanas y exclusiones verificadas')
}else console.log(JSON.stringify(salida,null,2))
