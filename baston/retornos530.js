// B03. node baston/retornos530.js [--verificar]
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
const distintos = a=>[...new Set(a)].sort()
function analizar(ed){
  const casos=[],inicios=[],focos=[],dobles=[],opciones=[]
  for(const [l,G] of ed){
    if(!/^[IT]/.test(l))continue
    for(const [i,x] of G.entries()){
      if(!inicio(x))continue
      const [y,z,s]=G.slice(i+1,i+4)
      const trio=borde(y)==='otro'&&borde(z)==='otro'&&['fin','inicio','incierto'].includes(borde(s))
      if(l[0]==='I'&&x.length===2)inicios.push({l,g:i+1,x:texto(x.slice(0,1)),trio,limite:borde(s)})
      const foco=texto(x)==='430.076'&&texto(y)==='530'
      if(foco)focos.push({l,g:i+1,z:texto(z)})
      if(!foco && borde(y)==='otro' && borde(z)==='otro'){
        casos.push({l,g:i+1,x:texto(x),y:texto(y),z:texto(z),trio,limite:borde(s)})
      }
    }
    // Pares de grupos iguales simples a distancia 3. No se fuerza la segmentación en tríos.
    for(let j=0;j<G.length-3;j++){
      if(!leg(G[j])||G[j].length!==1||texto(G[j])!==texto(G[j+3]))continue
      const fila={...ventana(l,G,j),centro:texto(G[j]),anclas:[]}
      for(let a=1;a<=2;a++)for(let b=1;b<=2;b++){
        const p=j-a,q=j+3-b
        if(!inicio(G[p])||!inicio(G[q])||G[p].length!==2||G[q].length!==2)continue
        if(G.slice(p,j+5).length!==j+5-p||!G.slice(p,j+5).every(leg))continue
        if(G.slice(p+1,j).some(inicio)||G.slice(q+1,j+3).some(inicio))continue
        const ancla={l,g:j+1,centro:fila.centro,a,b,A:texto(G[p]),B:texto(G[q]),z1:texto(G[j+1]),z2:texto(G[j+4])}
        fila.anclas.push(ancla)
        opciones.push(ancla)
      }
      dobles.push(fila)
    }
  }
  const cruces=[]
  for(const i of opciones)for(const t of opciones){
    if(i.l[0]!=='I'||t.l[0]!=='T'||i.centro!==t.centro||i.A===i.B)continue
    if(i.A===t.B&&i.B===t.A)cruces.push({I:i,T:t})
  }
  const retorno=(o,s)=>inicios.filter(a=>a.x===s&&a.l!==o.l)
  const resumir=(A,k)=>{
    const filas=A.filter(o=>!o[k].includes('.')).map(o=>({l:o.l,g:o.g,s:o[k],repite:retorno(o,o[k])}))
    const codigos=distintos(filas.map(o=>o.s))
    return {posiciones:filas.length, distintos:codigos.length, conRetorno:distintos(filas.filter(o=>o.repite.length).map(o=>o.s)),
      conTrio:distintos(filas.filter(o=>o.repite.some(a=>a.trio)).map(o=>o.s)),
      porPosicion:[filas.filter(o=>o.repite.length).length,filas.filter(o=>o.repite.some(a=>a.trio)).length]}
  }
  const series={todas:casos,soloTrios:casos.filter(c=>c.trio),reinicio:casos.filter(c=>c.trio&&c.limite==='inicio'),otros530:casos.filter(c=>c.y==='530')}
  const retornos=Object.fromEntries(Object.entries(series).map(([k,A])=>[k,Object.fromEntries(['y','z'].map(s=>[s,resumir(A,s)]))]))
  const cuenta=A=>({n:A.length,conAnclas:A.filter(x=>x.anclas.length).length,con530:A.filter(x=>x.centro==='530').length})
  const bloque=[]
  for(const [l,G] of ed)for(let i=0;i<G.length;i++){
    if(!['430.076','023.076'].includes(texto(G[i])))continue
    for(const paso of [1,2]){
      if(texto(G[i+paso])!=='530')continue
      bloque.push({l,g:i+1,ancla:texto(G[i]),intermedio:paso===2?texto(G[i+1]):null,tercero:texto(G[i+paso+1])})
    }
  }
  return {focos:focos.map(o=>({...o,otras:retorno(o,o.z)})),retornos,
    pares:{I:cuenta(dobles.filter(o=>o.l[0]==='I')),T:cuenta(dobles.filter(o=>o.l[0]==='T'))},opciones,cruces,bloque,
    candidatos:casos,inicios,dobles}
}
const salida={sha256,D1:analizar(M[0]),D2:analizar(M[1])}
if(process.argv.includes('--verificar')){
  assert.deepEqual(salida,JSON.parse(fs.readFileSync(path.join(__dirname,'retornos530.json'),'utf8')))
  console.log('B03 · retornos y pares verificados')
}else console.log(JSON.stringify(salida,null,2))
