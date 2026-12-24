// R237-R239. Sin voz como variable, sin dependencias de terceros.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const leer=p=>fs.readFileSync(path.join(__dirname,p),'utf8').replace(/\r\n/g,'\n')
const huella=s=>require('node:crypto').createHash('sha256').update(s).digest('hex')
const csv=leer('journal.pone.0353287.s002.csv')
assert.equal(huella(csv),'14088bf2458d180a4bda1b8f8e0a6dd671745c5627bfeee7feac1cf98a9a8b3b')
const fuente=leer('../experimentos/Viento_lluvia.js')
assert.equal(huella(fuente),'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(fuente.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const [cab,...filas]=csv.trimEnd().split('\n').map(x=>x.split(','))
assert.equal(cab.length,49)
assert(filas.length===31&&filas.every((f,i)=>+f[0]===i+1&&f.length===49))
const raiz=(x,r)=>(x||'').split(/[#_/]/).includes(r)
const R='roŋo',T='taane'
function sitio(v,z,circular=false){
  if(z===null)return null
  let j=circular?(z%v.length+v.length)%v.length:z
  if(!v[j])return null
  return {n:j+1,nombre:v[j],exacto:v[j]===R,raiz:raiz(v[j],R)}
}
function lista(id,k){
 const zona=id.match(/^[A-Z]+/)[0],v=filas.map(f=>f[k+1])
 while(v.length&&!v.at(-1))v.pop()
 const series=[],mutus=[],doble=[]
 for(let i=0;i<v.length;i++){
  if(raiz(v[i],'kore')){
   if(!raiz(v[i-1],'kore'))series.push({inicio:i+1,n:0})
   series.at(-1).n++
  }
  if(v[i]==='mutu')mutus.push(i)
  if(raiz(v[i],R)&&raiz(v[i+1],R)&&raiz(v[i+1],T))doble.push({n:i+1,par:v.slice(i,i+2),exacto:v[i]===R&&v[i+1]===R+'#'+T})
 }
 const b=series.filter(s=>s.n>=2)
 const fin=b.length>=2?b[1].inicio+b[1].n-2:null
 const m=mutus.length===1?mutus[0]:null
 function ventana(centro,signo,circular=false){
  return Array.from({length:7},(_,j)=>sitio(v,centro===null?null:centro+signo*(1+j),circular))
 }
 const izq=ventana(fin,1),der=ventana(m,-1),ciclo=ventana(m,-1,true)
 return {id,zona,longitud:v.length,series:b,seisCinco:b.length>=2&&b[0].n===6&&b[1].n===5,
  mutu:mutus.map(i=>i+1),izq,der,ciclo,doble,tieneR:v.includes(R),tieneRaiz:v.some(x=>raiz(x,R)),
  igual:izq[2]&&der[3]?izq[2].n===der[3].n:null}
}
const contar=a=>Object.fromEntries([...new Set(a)].map(x=>[x,a.filter(z=>z===x).length]).sort((x,y)=>y[1]-x[1]||(x[0]<y[0]?-1:1)))
function grupo(f){
 function resultados(clave,d){
  const a=f.map(x=>x[clave][d-1]).filter(Boolean)
  return {d,n:a.length,exactos:a.filter(x=>x.exacto).length,raiz:a.filter(x=>x.raiz).length,nombres:contar(a.map(x=>x.nombre))}
 }
 const ambos=f.filter(x=>x.igual!==null)
 return {listas:f.length,conR:f.filter(x=>x.tieneR).length,conRaiz:f.filter(x=>x.tieneRaiz).length,
  dosSeries:f.filter(x=>x.series.length>=2).length,seisCinco:f.filter(x=>x.seisCinco).map(x=>x.id),
  mutuUnico:f.filter(x=>x.mutu.length===1).length,ambos:ambos.length,igual:ambos.filter(x=>x.igual).length,
  parLiteral:f.filter(x=>x.doble.some(q=>q.exacto)).map(x=>x.id),parRaiz:f.filter(x=>x.doble.length).map(x=>x.id),
  ...Object.fromEntries(['izq','der','ciclo'].map(k=>[k,[1,2,3,4,5,6,7].map(d=>resultados(k,d))]))}
}
function tramo(m){
 const [a,b]=['Ca7','Ca8'].map(l=>m.find(([x])=>x===l)[1])
 const xx=b.flatMap((g,i)=>g.includes(711)?[i]:[])
 assert.equal(xx.length,3)
 const [vi,vii,viii]=xx
 const grupos=(g,ini,fin)=>g.slice(ini,fin).map((u,i)=>({g:ini+i+1,codigos:u}))
 const v=a.findLastIndex(g=>g.includes(711))
 const serie=grupos(a,v+1,a.length).concat(grupos(b,0,vi)).filter(z=>z.codigos.includes(40))
 const parteVI=grupos(b,vi+1,vii).filter(z=>z.codigos.includes(40))
 const parteVII=grupos(b,vii+1,viii).filter(z=>z.codigos.includes(40)||z.codigos.includes(600))
 assert.deepEqual(parteVI.map(x=>x.codigos),[[40],[40],[3,40]])
 assert.deepEqual(parteVII.map(x=>x.codigos),[[600],[40],[40],[40],[40],[40]])
 return {crecientesEntreVyVI:serie.length,parteVI,parteVII}
}
// R239, exploración posterior. Comparar solo componentes completos.
// El deduplicado es por ventana literal de siete celdas, no por parentesco.
function explorar(ext){
 const coinciden=ext.filter(x=>x.igual===true)
 const idVentana=x=>JSON.stringify(x.izq.map(t=>t?.nombre))
 const distintas=[...new Map(coinciden.map(x=>[idVentana(x),x])).values()]
 function perfil(f,clave){
  return Array.from({length:7},(_,i)=>{
   const presentes=f.filter(x=>x[clave][i]!==null)
   return {d:i+1,n:presentes.length,...Object.fromEntries(['taŋaroa',T,R,'mauri'].map(r=>[r,presentes.filter(x=>raiz(x[clave][i].nombre,r)).length]))}
  })
 }
 const regiones=[...new Set(coinciden.map(x=>x.zona))]
 return {izq:perfil(ext,'izq'),der:perfil(ext,'der'),mismoIndice:perfil(coinciden,'izq'),
  ids:coinciden.map(x=>x.id),distintas:perfil(distintas,'izq'),
  zonas:Object.fromEntries(regiones.map(z=>[z,perfil(coinciden.filter(x=>x.zona===z),'izq')]))}
}
const listas=cab.slice(1).map(lista)
const zonas=[...new Set(listas.map(x=>x.zona))],ext=listas.filter(x=>x.zona!=='RPN')
const salida={csv:huella(csv),fuente:huella(fuente),D1:tramo(M[0]),D2:tramo(M[1]),externas:grupo(ext),
 exploratorio:explorar(ext),
 filtradas:grupo(ext.filter(x=>x.seisCinco)),regiones:Object.fromEntries(zonas.map(z=>[z,grupo(listas.filter(x=>x.zona===z))])),listas}
assert.deepEqual([salida.externas.listas,salida.externas.ambos,salida.externas.igual],[44,10,9])
assert.deepEqual([salida.externas.izq[2].raiz,salida.externas.der[3].raiz,salida.externas.parRaiz.length],[0,0,0])
assert.equal(salida.regiones.RPN.igual,3)
if(process.argv.includes('--verificar')){
 assert.deepEqual(salida,JSON.parse(leer('rongoCa8.json')))
 console.log('R237-R239 OK')
}else process.stdout.write(JSON.stringify(salida,null,1)+'\n')
