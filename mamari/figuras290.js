// R174–R182. Node.js sin dependencias. Ver plan290.md.
'use strict'
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const {inflateSync}=require('node:zlib')
const read=name=>fs.readFileSync(path.join(__dirname,'../experimentos',name+'.js'),'utf8')
const [M,O]=JSON.parse(inflateSync(Buffer.from(read('Viento_lluvia').match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const dic=JSON.parse(read('Diccionario_HPQ').match(/const dic=(\{[^\n]+\})/)[1])
for (const [k,s] of [[28,'tagata'],[48,'ariki'],[200,'honu'],[6,'henua'],[103,'mata']]) assert.equal(dic[k],s)
const round=x=>+x.toFixed(6)
const puestos=(v,f)=>v.flatMap((x,i)=>f(x,i)?[i+1]:[])
const dif=(i,j,G,W)=>(2*i-1)*W-(2*j-1)*G
const dist=(i,j,G,W)=>round(Math.abs(dif(i,j,G,W))*50/(G*W))
const codigos=[280,290,390]
const terminos={honu:[200],persona:[28,48],ariki:[48],tagata:[28]}
const apartadas=['Ca14','Ca1','Ab6']
// Se recorren dos listas ordenadas sin reutilizar grupos ni segmentos.
// Si el par no es compatible, su elemento anterior tampoco alcanza al siguiente.
function parejas(a,b,G,W,m){
  let i=0,j=0
  const r=[]
  while(i<a.length&&j<b.length){
    const d=dif(a[i],b[j],G,W)
    if(Math.abs(d)*50<=m*G*W) r.push([a[i++],b[j++]])
    else if(d<0)i++
    else j++
  }
  return r
}
function fila([linea,w,g],codigo,ids,m,simple){
  const G=puestos(g,x=>x.includes(codigo)&&(!simple||x.length===1))
  const W=puestos(w,x=>x.some(t=>ids.includes(t)))
  const unir=b=>parejas(G,b,g.length,w.length,m)
  const pares=unir(W)
  const histograma={}
  let suma=0
  for(let s=0;s<w.length;s++){
    const n=unir(W.map(j=>(j-1+s)%w.length+1).sort((a,b)=>a-b)).length
    histograma[n]=(histograma[n]||0)+1
    suma+=n
  }
  return {linea,G,W,pares,fondo:suma/w.length,histograma}
}
function resumen(filas){
  const sum=f=>filas.reduce((n,r)=>n+f(r),0)
  const grupos=sum(x=>x.G.length), aciertos=sum(x=>x.pares.length), fondo=sum(x=>x.fondo)
  const piezas=[...new Set(filas.filter(x=>x.pares.length).map(x=>x.linea[0]))].sort()
  return {lineas:filas.length,ceros:sum(x=>Number(!x.G.length&&!x.W.length)),
    grupos,segmentos:sum(x=>x.W.length),aciertos,fondo:round(fondo),
    exceso:grupos?round((aciertos-fondo)/grupos):null,piezas}
}
// Distribución exacta condicional bajo rotaciones independientes por línea.
// Control descriptivo adicional, sin corregir por búsquedas históricas.
function cola(filas,obs){
  let p=[1]
  for(const {histograma:h} of filas){
    const n=Object.values(h).reduce((a,b)=>a+b,0)
    const q=Array(p.length+Math.max(...Object.keys(h).map(Number))).fill(0)
    p.forEach((x,i)=>{for(const [j,c] of Object.entries(h)) q[i+Number(j)]+=x*c/n})
    p=q
  }
  assert(Math.abs(p.reduce((a,b)=>a+b,0)-1)<1e-10)
  return +p.slice(obs).reduce((a,b)=>a+b,0).toPrecision(8)
}
function test(lines,codigo,palabra,modo,m){
  const xs=lines.filter(([,w,g])=>modo!=='exclusivo'||(
    g.some(x=>x.length===1&&x[0]===codigo)&&!g.some(x=>x.some(c=>c!==codigo&&codigos.includes(c)))))
  const f=xs.map(x=>fila(x,codigo,terminos[palabra],m,modo!=='componentes'))
  const res=resumen(f)
  const detalle=modo==='simple'&&m===4
  return {codigo,palabra,...res,cola:cola(f,res.aciertos),
    ...(detalle?{sin:Object.fromEntries([...'ABCE'].map(c=>[c,resumen(f.filter(x=>x.linea[0]!==c))]))}:{}),
    casos:f.filter(x=>x.G.length&&(detalle||x.pares.length||modo==='exclusivo')).map(({linea,G,W,pares,fondo})=>({linea,G,W,pares,fondo:round(fondo)}))}
}
function bloque(lines,modo,margen){
  const filas=codigos.flatMap(c=>Object.keys(terminos).map(t=>test(lines,c,t,modo,margen)))
  const gana=(palabra,c)=>{
    const [x,y]=[c,c===280?290:280].map(k=>filas.find(t=>t.codigo===k&&t.palabra===palabra))
    return x.exceso!==null&&y.exceso!==null&&x.exceso>0&&x.exceso>y.exceso&&x.piezas.length>=2
  }
  const honu=gana('honu',280),persona=gana('persona',290)
  return {modo,margen,honu,persona,doble:honu&&persona,filas}
}
function borde([linea,w,g]){
  const fin=g.slice(-11)
  assert.deepEqual(fin, [290,1,290,20,290,95,1,290,683,1,290].map(x=>[x]))
  const ensayos=[]
  for(const ocultar of [[10],[9,10]]){
    const ventanas=[]
    for(let i=0;i+11<=w.length;i++){
      let centros=0,figuras=0
      fin.forEach(([x],j)=>{
        if(ocultar.includes(j))return
        if(x===290&&w[i+j].includes(200))figuras++
        if((x===1&&w[i+j].includes(6))||(x===20&&w[i+j].includes(103)))centros++
      })
      ventanas.push({W:i+1,centros,figuras,total:centros+figuras})
    }
    const mejor=campo=>{
      const rank=ventanas.slice().sort((a,b)=>b[campo]-a[campo])
      return {inicios:rank.filter(x=>x[campo]===rank[0][campo]).map(x=>x.W),puntos:rank[0][campo],segundo:rank[1][campo]}
    }
    ensayos.push({sinG:ocultar.map(x=>g.length-10+x),centros:mejor('centros'),figuras:mejor('figuras'),total:mejor('total'),ventanas})
  }
  return {linea,ensayos}
}
function local([linea,w,g]){
  const W=puestos(w,x=>x.includes(200))
  const candidatos=puestos(g,x=>x.some(c=>[280,290].includes(c))).map(G=>({
    G,grupo:g[G-1],distancias:W.map(j=>[j,dist(G,j,g.length,w.length)]),
    vecinoIzq:g[G-2],vecinoDer:g[G],segmentos:W.map(j=>w.slice(j-2,j+1))
  }))
  return {linea,grupos:g.length,segmentos:w.length,W,candidatos}
}
// R179–R182. Pruebas exploratorias posteriores al protocolo.
const contiene=(v,pat)=>v.some((x,i)=>pat.every((n,j)=>v[i+j]===n))
function marcos(lines){
  const [,w,g]=lines.find(x=>x[0]==='Ca1')
  const marcos=[[700,290,600,169,40],[1,280,1,6,6]].map(([a,b,c,l,r])=>{
    const G=puestos(g,x=>x.length===1&&x[0]===b)
    assert.equal(G.length,1)
    assert.deepEqual([g[G[0]-2],g[G[0]]],[[a],[c]])
    const W=puestos(w,(_,i)=>i>0&&i+1<w.length&&w[i-1].includes(l)&&w[i+1].includes(r))
    const brutos=W.filter(j=>!(j-1===13&&l===6)&&!(j+1===13&&r===6))
    return {G:G[0],centro:b,flancos:[l,r],W,conHonu:W.filter(j=>w[j-1].includes(200)),sinNormalizarW13:brutos}
  })
  return marcos
}
function contrasteSerie(lines,grupo,voz,margen){
  const filas=[]
  for(const [linea,w,g] of lines){
    const G=puestos(g,grupo),W=puestos(w,voz)
    if(!G.length&&!W.length)continue
    const unir=b=>parejas(G,b,g.length,w.length,margen)
    const pares=unir(W)
    const giros=w.map((_,s)=>unir(W.map(j=>(j-1+s)%w.length+1).sort((a,b)=>a-b)).length)
    const histograma={}
    for(const n of giros)histograma[n]=(histograma[n]||0)+1
    filas.push({linea,G,W,pares,fondo:giros.reduce((s,x)=>s+x,0)/w.length,histograma,
      opciones:W.flatMap(j=>G.map(i=>[i,j,dist(i,j,g.length,w.length)])),
      grafias:G.map(i=>g[i-1]),voces:W.map(j=>w[j-1])})
  }
  const res=resumen(filas)
  return {...res,lineas:lines.length,ceros:lines.length-filas.length,margen,
    cola:cola(filas,res.aciertos),filas:filas.map(x=>({...x,fondo:round(x.fondo)}))}
}
function tahua(lines){
  const linea=lines.find(x=>x[0]==='Ab6')
  const [,w,g]=linea
  const posiciones=n=>puestos(g,x=>x.includes(n))
  const G96=posiciones(96)
  const nukuRua=v=>contiene(v,[78,8])
  const W96=puestos(w,nukuRua)
  const giros=[2,3,4,8].map(m=>contrasteSerie([linea],x=>x.includes(96),nukuRua,m))
  const porOrden=G96.map((i,k)=>[i,W96[k],dist(i,W96[k],g.length,w.length)])
  const sinAb6=contrasteSerie(lines.filter(x=>x!==linea),x=>x.includes(96),nukuRua,4)
  const [H]=puestos(w,x=>x.includes(200))
  const [R]=posiciones(9).slice(-1), [r]=puestos(w,x=>x.includes(4)).slice(-1)
  assert.deepEqual(g[R-1],[1,9])
  // Última pareja 009 / ragi y última pareja 096 / nuku rua. Retirar cada una por turno.
  const U=G96.at(-1),u=W96.at(-1)
  // La ficha de kohaumotu une W25–26 y en su 105 escribe naku, no nuku.
  // Transformación parcial para contrastar las dos secuencias de interés, no una nueva edición.
  const wf=[...w.slice(0,24),w[24].concat(w[25]),...w.slice(26)]
  assert.equal(wf.length,115)
  assert.deepEqual(wf[104],[33,3,78,8])
  const ficha=wf.map((v,i)=>i===104?v.map(x=>x===78?-1:x):v)
  const variante=[w,wf,ficha].map((ws,k)=>{
    const [voz]=puestos(ws,x=>x.includes(200))
    const [cielo]=puestos(ws,x=>x.includes(4)).slice(-1)
    const ajuste=contrasteSerie([[linea,ws,g]],x=>x.includes(96),nukuRua,4)
    return {lectura:['matriz','unir25y26','unir25y26+naku'][k],segmentos:ws.length,
      W:voz,distancias:[280,290].map(n=>dist(posiciones(n)[0],voz,g.length,ws.length)),
      cielo,distanciaRagi:dist(R,cielo,g.length,ws.length),ajuste}
  })
  const candidatos=[280,290].map(n=>{
    const [G]=posiciones(n)
    assert.equal(posiciones(n).length,1)
    return {G,grupo:g[G-1],W:H,respetaRagi:(G-R)*(H-r)>0,respetaNuku:(G-U)*(H-u)>0,
      mismoGrupo96:G===U}
  })
  const signos=[...new Set(g.flat())].filter(x=>x>0&&posiciones(x).length>=4)
  const controlRagi=contrasteSerie(lines.filter(x=>x!==linea),x=>x.includes(9),v=>v.includes(4),4)
  const contra=signos.map(n=>{
    const pares=parejas(posiciones(n),W96,g.length,w.length,4)
    return {n,grupos:posiciones(n).length,aciertos:pares.length}
  }).sort((x,y)=>y.aciertos-x.aciertos||x.grupos-y.grupos)
  return {porOrden,giros,variante,sinAb6,controlRagi,ragi:[R,r,dist(R,r,g.length,w.length)],candidatos,contra}
}
function dosCabezas(lines,corpus){
  const externas=lines.filter(x=>x[0]!=='Ca14')
  const ave=v=>contiene(v,[40,132,8])
  const familia=x=>x.some(c=>c>=680&&c<=684)
  const asas=x=>x.some(c=>c===400||c===600)
  const pruebas=[4,8].map(m=>({
    familia:contrasteSerie(externas,familia,ave,m),
    ordinarias:contrasteSerie(externas,asas,ave,m),
    sinFrase:contrasteSerie(externas,familia,v=>v.includes(40)&&!ave(v),m)
  }))
  const resto=corpus.flatMap(([linea,g])=>puestos(g,x=>x.includes(683)).map(i=>({
    linea,G:i,contexto:g.slice(Math.max(0,i-4),i+3)
  })))
  const nuku=contrasteSerie(externas,x=>x.includes(95),v=>v.includes(78),4)
  const otras95=contrasteSerie(externas.filter(x=>['Br7','Bv4'].includes(x[0])),x=>x.includes(95),v=>v.includes(78),4)
  return {pruebas,resto,nuku,otras95}
}

// Solo dar por emparejadas las líneas con ambos códigos simples en la misma edición.
function mixtas(otras) {
  const lines=otras.filter(([,w,g])=>[280,290].every(n=>g.some(x=>x.length===1&&x[0]===n)))
  return [280,290].map(n=>test(lines,n,'honu','simple',4))
}
const salida=O.map((lines,i)=>{
  const hallar=l=>lines.find(x=>x[0]===l)
  const otras=lines.filter(x=>!apartadas.includes(x[0]))
  assert.equal(otras.length,80)
  assert.deepEqual([...new Set(otras.map(x=>x[0][0]))].sort(),[...'ABCE'])
  return {edicion:'D'+(i+1),apartadas,borde:borde(hallar('Ca14')),locales:['Ca1','Ab6'].map(x=>local(hallar(x))),
    mixtas:mixtas(otras),ca1:marcos(lines),ab6:tahua(lines),aves:dosCabezas(lines,M[i]),
    pruebas:['simple','componentes','exclusivo'].flatMap(modo=>[4,8].map(m=>bloque(otras,modo,m)))}
})
module.exports=salida
// Árbol legible, con matrices cortas en una sola línea.
function formato(v,n=0){
  const t=JSON.stringify(v)
  if(t.length<175)return t
  const a=Array.isArray(v),esp=' '.repeat(2*n)
  return (a?'[':'{')+'\n'+Object.entries(v).map(([k,x])=>esp+'  '+(a?'':JSON.stringify(k)+': ')+formato(x,n+1)).join(',\n')+'\n'+esp+(a?']':'}')
}
if(require.main===module)console.log(formato(salida))
