'use strict'
// R183–R191. Solo se leen las matrices ya almacenadas. Sin red ni ejecución del visor.
const fs = require('node:fs'), path = require('node:path'), {inflateSync} = require('node:zlib')
const assert = require('node:assert/strict')
const raw = fs.readFileSync(path.join(__dirname, '../experimentos/Viento_lluvia.js'), 'utf8')
const [M,O] = JSON.parse(inflateSync(Buffer.from(raw.match(/[a-zA-Z0-9+/=]{500,}/)[0], 'base64')))
const sitio = g => g.l + '.G' + g.n
const pos = x => sitio(x) + '.C' + x.c
const serie = a => a.map(x => x.v).join(' ')
const es = (a, i, patron) => i >= 0 && patron.every((x,k) => a[i+k]?.v === x)
const izq = [84,1,84], limites = [[381,30],[62,1,34,335]]
function tramos(m, salto) {
  const todo = []
  let ant = '', numero = -1
  for (const [l, gs] of m) {
    const [,cara,num] = l.match(/^(.+?)(\d+)$/)
    // Respetar orden de fuente y cortar si el número no crece en uno.
    if (!salto || ant !== cara || +num !== numero+1 || !gs.length) todo.push([])
    ant = gs.length ? cara : ''
    numero = +num
    let c = 0
    gs.forEach((g,j) => g.forEach((v,k) => todo.at(-1).push({l,n:j+1,c:++c,v,k,g})))
  }
  return todo
}
function buscar(series,der) {
  const candidatos = []
  for (const a of series) for (let i=0;i<a.length;i++) if (es(a,i,izq)) {
    const ini = i+izq.length
    for (let j=ini+1;j<=ini+40;j++) if (es(a,j,der)) {
      candidatos.push({inicio:pos(a[i]), fin:pos(a[j+der.length-1]), interior:a.slice(ini,j)})
    }
  }
  return candidatos
}
function unidades(a, modo) {
  // No cortar una ligadura en la escala de grupos. Si toca el ancla queda fuera.
  return a.filter((x,i) => modo==='C' || (x.k===0 && i+x.g.length<=a.length)).map(x => {
    const valores = modo==='C' ? [x.v] : x.g
    return {id:modo==='C' ? pos(x) : sitio(x), codigo:valores.join('.'),
      valido:valores.every(v=>v>0 && v!==683 && v!==599)}
  })
}
function matriz(a,b,s,forzados=[]) {
  const d = Array.from({length:a.length+1},()=>Array(b.length+1))
  for (let i=0;i<=a.length;i++) for (let j=0;j<=b.length;j++) {
    if (!i&&!j) { d[i][j]={c:0,n:1n}; continue }
    let c=Infinity, n=0n
    function via(prev,extra) {
      const valor = prev.c+extra
      if (valor<c) {c=valor; n=0n}
      if (valor===c) n+=prev.n
    }
    const fijar=forzados.includes(i-1)
    if(i && !fijar) via(d[i-1][j],1)
    if(j) via(d[i][j-1],1)
    if(i&&j) {
      const x=a[i-1], y=b[j-1], igual=x.valido&&y.valido&&x.codigo===y.codigo
      if(!fijar||igual) via(d[i-1][j-1],igual?0:s)
    }
    d[i][j]={c,n}
  }
  return d
}
function alinear(A,B,modo,s) {
  const a=unidades(A,modo), b=unidades(B,modo)
  const i=a.findIndex(x=>x.codigo==='683')
  assert(i>0 && a[i-1].codigo==='6' && a[i+1].codigo==='6')
  assert.equal(b.filter(x=>x.codigo==='599').length,1)
  const f=matriz(a,b,s), r=matriz([...a].reverse(),[...b].reverse(),s)
  const mejor=f.at(-1).at(-1), destinos=[], ambos=matriz(a,b,s,[i-1,i+1]).at(-1).at(-1)
  let total=0n, delta599
  for(let j=0;j<=b.length;j++) for(const diagonal of [0,1]) {
    if(j+diagonal>b.length) continue
    const u=f[i][j],v=r[a.length-i-1][b.length-j-diagonal]
    const delta=u.c+(diagonal?s:1)+v.c-mejor.c
    if(diagonal && b[j].codigo==='599') delta599=delta
    if(delta===0) {
      const n=u.n*v.n
      total+=n
      destinos.push({destino:diagonal?b[j].id:'hueco tras '+(b[j-1]?.id||'inicio'),
        codigo:diagonal?b[j].codigo:null,caminos:String(n)})
    }
  }
  assert.equal(total,mejor.n)
  return {modo,s,unidades:[a.length,b.length],coste:mejor.c,caminos:String(mejor.n),destinos,delta599,
    caminosConAmbos006:String(ambos.c===mejor.c?ambos.n:0n),deltaAmbos006:Number.isFinite(ambos.c)?ambos.c-mejor.c:null}
}
function exterior(series,omitidos) {
  const obs=[], grupos=new Map()
  for (const a of series) for(const [i,x] of a.entries()) {
    if(![683,599,93].includes(x.v) || omitidos.has(pos(x))) continue
    const ventana=[a[i-1],x,a[i+1]]
    const valido=ventana.every(v=>v && v.v>0 && !omitidos.has(pos(v)))
    const vecinos=valido?[a[i-1].v,a[i+1].v].join('_'):null
    obs.push([pos(x),x.v,vecinos])
    if(valido) {
      if(!grupos.has(vecinos)) grupos.set(vecinos,new Set())
      grupos.get(vecinos).add(x.v)
    }
  }
  return {totales:[683,599,93].map(v=>[v,obs.filter(x=>x[1]===v).length,obs.filter(x=>x[1]===v&&x[2]).length]),
    compartidos:[...grupos].filter(([,s])=>s.size>1).map(([par,s])=>[par,[...s]]),obs}
}
// Exploración posterior al protocolo. Buscar cualquier centro X entre ambos flancos.
// Verificar además cuántas veces se repite la cadena derecha sin exigir la izquierda.
function patron(series,iz,de) {
  const casos=[],derecha=[]
  for(const a of series) for(let i=0;i<a.length;i++) {
    if(es(a,i,de)) derecha.push(pos(a[i]))
    if(es(a,i-iz.length,iz) && es(a,i+1,de)) casos.push([pos(a[i]),a[i].v,a[i].g.join('.')])
  }
  return {iz,de,casos,derecha}
}
// R186. Se modifica por separado la longitud de Pv9 y la pareja de Pv10.
// Los identificadores sintéticos son los de D1. No se corrige ninguna fuente.
function sensibilidad(m) {
  const v=buscar(tramos(m,true),limites[0])
  const a=v.find(x=>x.inicio.startsWith('H')).interior
  const b=v.find(x=>x.inicio.startsWith('P')).interior
  const pruebas=[]
  for(const final of [64,61,null]) for(const par of [330,300]) {
    const p=b.filter(x=>x.v!==64 || final!==null)
      .map(x=>({...x,v:x.v===330?par:x.v===64?final:x.v}))
    const ajuste=alinear(a,p,'C',1)
    pruebas.push({final,par,coste:ajuste.coste,caminos:ajuste.caminos,delta599:ajuste.delta599,
      destinos:ajuste.destinos.map(x=>[x.codigo,x.caminos])})
  }
  return pruebas
}
// R187. La ampliación a 009 y 591 se motivó por Pv8 y por R035.
// Se conservan los testigos y los grupos de los vecinos, incluso si hay ligaduras.
function alternancias(series) {
  const centros=[9,93,591,599,683], pares=new Map(), inventarioP=[]
  for (const a of series) for(const [i,x] of a.entries()) {
    if (!centros.includes(x.v)) continue
    const ant=a[i-1], sig=a[i+1]
    if(/^P[vb]/.test(x.l)&&x.v===599) inventarioP.push([pos(x),serie(a.slice(i-3,i+4))])
    if(!(ant?.v>0 && sig?.v>0)) continue
    const par=ant.v+'_'+sig.v
    if(!pares.has(par)) pares.set(par,[])
    pares.get(par).push({sitio:pos(x),valor:x.v,grupos:[ant,x,sig].map(sitio),tramo:serie(a.slice(Math.max(0,i-3),i+4))})
  }
  const compartidos=Object.fromEntries([...pares].filter(([,v])=>new Set(v.map(x=>x.valor)).size>1))
  const tras482=[]
  for (const a of series) for(const [i,x] of a.entries()) if(es(a,i,[81,482]))
    tras482.push([pos(x),serie(a.slice(i,i+10))])
  return {inventarioP,compartidos,tras482}
}
// R188. Búsqueda en los 83 recitados y en los grupos alineados con ellos.
// En ningún filtro se usa el signo X ni el segmento inmediatamente anterior a rei.
const dic=JSON.parse(fs.readFileSync(path.join(__dirname,'../experimentos/Diccionario_HPQ.js'),'utf8')
  .match(/const dic=(\{[^\n]+\})/)[1])
assert.deepEqual([4,194,44,78].map(i=>dic[i]),['ragi','rei','moa','nuku'])
const indices=(a,p)=>a.flatMap((x,i)=>p(x,i)?[i+1]:[])
function marcos(o) {
  const grafia=[], repetidos=[], voz=[], reducidos=[]
  for(const [l,w,g] of o) {
    for(let i=0;i+2<g.length;i++) {
      if(g[i].includes(7)&&g[i+2].includes(7)) reducidos.push([l,i+1])
      if(g[i].join()==='7'&&g[i+1].join()==='208'&&g[i+2].join()==='7')
        grafia.push({l,G:i+1,antes:g[i-1],bloque:g.slice(i,i+4)})
    }
    for(let i=0;i+2<w.length;i++) if(w[i].includes(194)&&w[i+2].includes(194)) {
      repetidos.push([l,i+1])
      if(w[i+3]?.includes(44)) voz.push({l,W:i+1,antes:w[i-1],bloque:w.slice(i,i+4)})
    }
  }
  const comunes=voz.length ? voz[0].antes.filter(t=>voz.every(x=>x.antes.includes(t))) : []
  return {grafia,reducidos,repetidos,voz,comunes}
}
// R189. Emparejamiento máximo entre posiciones ordenadas dentro de la tolerancia.
// Cada grupo y cada segmento se usa a lo sumo una vez. Los giros de una misma
// línea son comunes a los modelos con y sin 599. Se guardan los casos nulos.
function maximo(g,w,G,W,m) {
  let i=0,j=0,n=0
  while(i<g.length&&j<w.length) {
    const d=(2*g[i]-1)*W-(2*w[j]-1)*G
    if(50*Math.abs(d)<=m*G*W) {n++; i++; j++}
    else if(d<0) i++
    else j++
  }
  return n
}
const red=x=>Number(x.toFixed(6))
function ragi(o,m) {
  const lineas=[]
  for (const [l,w,g] of o) {
    const G=g.length,W=w.length, nueve=indices(g,x=>x.includes(9)), extra=indices(g,x=>x.includes(599))
    if(!extra.length) continue
    const ambos=indices(g,x=>x.includes(9)||x.includes(599)), r=indices(w,x=>x.includes(4))
    const cuenta=(a,v)=>maximo(a,v,G,W,m)
    const giros=w.map((_,s)=>{
      const v=r.map(j=>1+(j-1+s)%W).sort((a,b)=>a-b)
      return [cuenta(extra,v),cuenta(ambos,v)-cuenta(nueve,v)]
    })
    const cercanos=extra.map(i=>[i,r.filter(j=>cuenta([i],[j]))])
    const hist=[...new Set(giros.map(x=>x[1]))].sort().map(n=>[n,giros.filter(x=>x[1]===n).length])
    lineas.push({l,G,W,nueve,extra,r,cercanos,hist,observado:giros[0],
      suma:giros.reduce(([a,b],[x,y])=>[a+x,b+y],[0,0])})
  }
  function agregar(ls) {
    const sum=f=>ls.reduce((s,x)=>s+f(x),0)
    let dist=[1]
    for(const x of ls) {
      const next=Array(dist.length+x.hist.at(-1)[0]).fill(0)
      for(const [n,k] of x.hist) for(const [i,p] of dist.entries()) next[i+n]+=p*k/x.W
      dist=next
    }
    const colaGanancia=red(dist.slice(sum(x=>x.observado[1])).reduce((a,b)=>a+b,0))
    return {colaGanancia,grupos:sum(x=>x.extra.length),solo:sum(x=>x.observado[0]),ganancia:sum(x=>x.observado[1]),
      mediaSolo:red(sum(x=>x.suma[0]/x.W)),mediaGanancia:red(sum(x=>x.suma[1]/x.W))}
  }
  return {m,lineas,todas:agregar(lineas),sinAb7:agregar(lineas.filter(x=>x.l!=='Ab7'))}
}
// R190. Ensayo retrospectivo. Solo el identificador de ragi entra en el ajuste.
// Se enumeran también los giros favorables a otros códigos repetidos.
function ab7(o) {
  const frase=v=>v.some((t,i)=>t===78&&v[i+1]===4)
  const todos=o.flatMap(([l,w])=>indices(w,frase).map(i=>[l,i]))
  const [,w,g]=o.find(x=>x[0]==='Ab7'),G=g.length,W=w.length
  const sitios=t=>indices(g,v=>v.includes(t))
  const centros=indices(g,v=>v.includes(9)||v.includes(599))
  const palabras=indices(w,v=>v.includes(4))
  assert.equal(centros.length+1,palabras.length)
  const orden=palabras.map(omitida=>{
    const destino=palabras.filter(x=>x!==omitida)
    const errores=centros.map((i,k)=>50*Math.abs((2*i-1)*W-(2*destino[k]-1)*G)/(G*W))
    return {omitida,destino,max:red(Math.max(...errores)),errores:errores.map(red),
      para599:destino.filter((x,i)=>g[centros[i]-1].includes(599))}
  }).sort((a,b)=>a.max-b.max)
  const par=indices(w,frase), codigos=[...new Set(g.flat())].filter(t=>t>0&&sitios(t).length>=2)
  assert.equal(par.length,2)
  const giros=[2,3,4,5,6,8].map(m=>{
    let fijos=0,cualquiera=0,actual
    for(let s=0;s<W;s++) {
      const v=par.map(x=>(x-1+s)%W+1).sort((a,b)=>a-b)
      const ok=codigos.filter(t=>maximo(sitios(t),v,G,W,m)===2)
      if(!s) actual=ok
      if(ok.includes(599)) fijos++
      if(ok.length) cualquiera++
    }
    return {m,actual,fijos,cualquiera}
  })
  return {G,W,todos,centros,palabras,orden,codigos,giros,
    signos:centros.map(i=>g[i-1]),tramos599:sitios(599).map(i=>g.slice(i-2,i+3))}
}
// R191. Invertir el denominador. Cobertura local de menciones, no asignación.
function menciones(o,m) {
  assert.equal(dic[40],'manu')
  const filas=[]
  for (const [l,w,g] of o) for (const [k,v] of w.entries()) if(v.includes(4)) {
    const W=k+1
    const cerca=indices(g,(_,i)=>maximo([i+1],[W],g.length,w.length,m)===1)
    const familia=cerca.flatMap(i=>g[i-1].filter(t=>[9,599,591].includes(t)))
    const clase=v.includes(40)?'manu':v.includes(78)?'nuku':'resto'
    filas.push({l,W,clase,familia,ventana:cerca.map(i=>[i,g[i-1]])})
  }
  const tipos=['manu','nuku','resto'].map(clase=>{
    const t=filas.filter(x=>x.clase===clase)
    const cubiertas=permitidos=>t.filter(x=>x.familia.some(v=>permitidos.includes(v))).length
    return {clase,n:t.length,con9:cubiertas([9]),con9y599:cubiertas([9,599]),conTres:cubiertas([9,599,591])}
  })
  return {m,tipos,detalle:filas.filter(x=>x.clase!=='resto')}
}
function calcular() {
  return {sensibilidad:sensibilidad(M[0]),ediciones:M.map((m,d)=>{
    assert(!O[d].some(([l])=>/^[HPQ]/.test(l)))
    const caras=tramos(m,true), lineas=tramos(m,false), omitidos=new Set()
    const ensayos=limites.map(der=>{
      const encontrados=buscar(caras,der)
      const par=['H','P'].map(letra=>{
        const tramo=encontrados.filter(x=>x.inicio.startsWith(letra))
        assert.equal(tramo.length,1)
        tramo[0].interior.forEach(x=>omitidos.add(pos(x)))
        return tramo[0].interior
      })
      return {der,caras:encontrados.map(x=>[x.inicio,x.fin,x.interior.length,serie(x.interior)]),
        lineas:buscar(lineas,der).map(x=>[x.inicio,x.fin]),
        ajustes:['C','G'].flatMap(modo=>[1,2].map(s=>alinear(...par,modo,s)))}
    })
    return {edicion:'D'+(d+1),lineas:m.length,ensayos,
      alternancias:alternancias(caras),marcos:marcos(O[d]),ab7:ab7(O[d]),
      menciones:[2,4,8].map(margen=>menciones(O[d],margen)),
      ragi:[2,4,8].map(margen=>ragi(O[d],margen)),
      exterior:exterior(caras,omitidos),exteriorPorLinea:exterior(lineas,omitidos).compartidos,
      exploracion:[[[2],[77,570,55,45,280]],[[370],[2,1]],[[6],[6]],[[290],[1]],[[27,6],[27]]]
        .map(([iz,de])=>patron(caras,iz,de)).map(x=>x.de.length<2?{...x,derecha:x.derecha.length}:x)}
  })}
}
if(require.main===module) console.log(JSON.stringify(calcular(),null,2))
module.exports={calcular,alinear,matriz,tramos,buscar,patron,maximo}
