// R228–R229. Desde la raíz, node inventario/prueba430.js
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const fuente = fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(fuente).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(fuente.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const legible = x => Number.isInteger(x) && x !== 0 && x !== 999
const candidatos = [430,431,432,630,631,632]
const opuesto = x => x < 500 ? x+200 : x-200
const comparar = (v,i,w,j,d) => legible(v[i+d]?.x) && v[i+d].x === w[j+d]?.x
const sitio = (v,i) => v[i].id
const ventana = (v,i,r=3) => Array.from({length:2*r+1},(_,k)=>v[i-r+k]?.x ?? null)
const puntos = (v,i,w,j,r) => {
  let izq=0, der=0
  for (let d=1;d<=r;d++) {
    if(comparar(v,i,w,j,-d)) izq++
    if(comparar(v,i,w,j,d)) der++
  }
  return [izq,der]
}
function ensayo(ed, cara) {
  const lineas = new Map(ed.map(([l,G])=>[l,G.flatMap((g,j)=>(g.length?g:[0]).map((n,k)=>({
    x:Math.abs(n), id:l+'g'+(j+1)+'.'+(k+1)
  })))]))
  const reservados=[]
  for (const [pieza,num,previsto,a,b] of [['P',3,430,[551,3,600,3],[381,72,450,52]],['Q',2,631,[65,1],[65,1]]]) {
    const l=pieza+cara+num, v=lineas.get(l)
    const filas=v.map(({id,x},i)=>{
      const z=ventana(v,i,a.length)
      const fallan=[...a,null,...b].flatMap((n,k)=>n!==null && z[k]!==n ? [k-a.length]:[])
      return {id,x,z,fallan}
    })
    const min=Math.min(...filas.map(r=>r.fallan.length))
    const mejores=filas.filter(r=>r.fallan.length===min)
    const exactos=min===0 ? mejores : []
    const estado=(!exactos.length?'sin ventana':exactos.length>1?'empate':!legible(exactos[0].x)?'hueco':
      exactos[0].x===previsto?'acierto':'fallo')
    reservados.push({l,previsto,a,b,estado,exactos,vecinosSinVentana:min?mejores:[]})
  }
  // Se muestran los dos tramos enteros, incluso las repeticiones y el borde de Q.
  const tramos={}
  for (const [t,n,ini,fin] of [['H',2,22,42],['P',2,16,34],['Q',2,1,12],['H',3,38,51],['P',3,30,45],['Q',3,26,40]]) {
    const l=t+cara+n
    tramos[l]={inicio:ini,grupos:ed.find(([s])=>s===l)[1].slice(ini-1,fin)}
  }
  const ubicaciones=Object.fromEntries([432,632].map(x=>[x,[...lineas.values()].flatMap(v=>v.filter(p=>p.x===x).map(p=>p.id))]))
  const salidas=[], pares=new Map()
  for(const familia of ['HPQ','GK']) {
    const piezas=[...lineas].filter(([l])=>familia.includes(l[0]) && !/^[HPQ][ra][23]$/.test(l))
    for(const [l,v] of piezas) for(const [i,{x,id}] of v.entries()) {
      if(!candidatos.includes(x)) continue
      for(const t of familia) {
        if(t===l[0]) continue
        // La elección no consulta el valor central del destino. Solo el máximo
        // entre posiciones con apoyo bilateral, sobre todas sus líneas elegibles.
        let max=0, mejores=[]
        for (const [m,w] of piezas) if(m[0]===t) for(let j=0;j<w.length;j++) {
          const [a,b]=puntos(v,i,w,j,3)
          if(!a || !b || a+b<max) continue
          if(a+b>max) {max=a+b; mejores=[]}
          mejores.push({w,j,a,b})
        }
        const estado=max<4?'insuficiente':mejores.length>1?'empate':'único'
        salidas.push({id,x,t,max,estado,blancos:max<4?[]:mejores.map(({w,j})=>sitio(w,j))})
        if(estado!=='único') continue
        const [{w,j,a,b}]=mejores, y=w[j].x
        const k=[id,sitio(w,j)].sort().join(' / ')
        if(pares.has(k)) { pares.get(k).reciproco=true; continue }
        pares.set(k,{origen:id,destino:sitio(w,j),x,pronostico:opuesto(x),y,izq:a,der:b,
          clase:!legible(y)?'hueco':x===y?'igual':opuesto(x)===y?'cambio':'otro',
          reciproco:false,original:ventana(v,i),otra:ventana(w,j)})
      }
    }
  }
  const lista=[...pares.values()]
  const contar=(arr,campo,valores)=>Object.fromEntries(valores.map(c=>[c,arr.filter(r=>r[campo]===c).length]))
  const resumen={origenes:new Set(salidas.map(s=>s.id)).size,intentos:salidas.length,
    ...contar(salidas,'estado',['insuficiente','empate','único']),pares:lista.length,
    ...contar(lista,'clase',['igual','cambio','otro','hueco'])}
  return {reservados,tramos,ubicaciones,resumen,lista,salidas}
}
const resultado={sha256,D1:ensayo(M[0],'r'),D2:ensayo(M[1],'a')}
if(process.argv.includes('--verificar')) {
  assert.deepEqual(resultado,JSON.parse(fs.readFileSync(path.join(__dirname,'prueba430.json'),'utf8')))
  console.log('R228–R229 · coinciden todos los blancos, intentos y pares')
} else process.stdout.write(JSON.stringify(resultado,null,2)+'\n')
