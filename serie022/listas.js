'use strict'
// El CSV es una entrada privada. La salida enumera ubicaciones y cantidades, no pasajes.
const fs=require('node:fs'),assert=require('node:assert/strict')
const huella='8a2965ccb925a40499c3bda2400b0d00095cc3b0a1bb9b5578bfa12342e9b0ac'
function cargar(archivo){
 const input=fs.readFileSync(archivo)
 assert.equal(require('node:crypto').createHash('sha256').update(input).digest('hex'),huella,'Se necesita la edición de R198')
 const r=input.toString('utf8').slice(1).trimEnd().split('\r\n').map(
  l=>[...l.matchAll(/"((?:[^"]|"")*)"(?=,|$)/g)].map(m=>m[1].replaceAll('""','"')))
 assert(r.every(f=>f.length===10))
 assert.deepEqual(r.shift().slice(0,6),['texto','titulo','fuente','linea','rapanui','traduccion'])
 assert.equal(r.length,3047)
 assert.equal(r.filter(v=>v[3]&&v[4]).length,3032)
 assert.equal(new Set(r.map(v=>v[0])).size,95)
 assert.equal(new Set(r.map(v=>v[0]+'.'+v[7])).size,3047)
 return r
}
function palabras(s){
 return s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('ŋ','ng')
  .replace(/[‘’'ʼʻ]/g,'').match(/\p{L}+/gu)||[]
}
function secciones(filas,porFila){
 const secs=[]
 let actual
 for(const [id,,,linea,rap,,,fila] of filas){
  if(!linea||!rap){actual=null;continue}
  if(!actual||actual.id!==id||porFila){actual={id,t:[]};secs.push(actual)}
  palabras(rap).forEach((w,j)=>actual.t.push({w,linea,fila:+fila,j:j+1}))
 }
 return secs
}
function cadenas(secs,k,dist){
 const total=[]
 for(const {id,t} of secs){
  const indices=new Map()
  for(let i=0;i+k<=t.length;i++){
   const a=t.slice(i,i+k).map(v=>v.w).join(' ')
   if(!indices.has(a))indices.set(a,[])
   indices.get(a).push(i)
  }
  for(const [a,pos] of indices){
   if(pos.length<4)continue
   let ini=0,ult=new Map(),prev=-1
   for(let j=0;j<pos.length;j++){
    const i=pos[j]
    if(i+k>=t.length)break
    const b=t[i+k].w
    if(i-prev<Math.max(2,k+1)||i-prev>dist)ini=j
    if(ult.has(b))ini=Math.max(ini,ult.get(b)+1)
    prev=i; ult.set(b,j)
    const n=j-ini+1
    if(n<4)continue
    const p=t[pos[ini]]
    const registro={id,a,n,inicio:p.linea,fin:t[i+k].linea,fila:p.fila,palabra:p.j,
      siguientes:pos.slice(ini,j+1).map(x=>t[x+k].w)}
    const anterior=total.at(-1)
    if(anterior?.id===id&&anterior.a===a&&anterior.fila===p.fila&&anterior.palabra===p.j)total.pop()
    total.push(registro)
   }
  }
 }
 return total.sort((a,b)=>b.n-a.n)
}
function compacto(c){
 // La ubicación y la longitud permiten reencontrar la ventana sin publicar las palabras.
 return [c.id,c.inicio,c.fin,c.fila,c.palabra,c.n]
}
function duplicados(filas){
 const paginas=new Map(),vistos=new Map(),repetidos=[]
 for(const r of filas){
  if(!paginas.has(r[0]))paginas.set(r[0],[])
  paginas.get(r[0]).push(r.slice(3,7))
 }
 for(const [id,contenido] of paginas){
  const clave=JSON.stringify(contenido)
  if(vistos.has(clave))repetidos.push({primero:vistos.get(clave),otro:id,filas:contenido.length})
  else vistos.set(clave,id)
 }
 return repetidos
}
function ejecutar(filas){
 const repetidos=duplicados(filas)
 const unicos=filas.filter(x=>!repetidos.some(y=>y.otro===x[0]))
 const pruebas=[]
 for(const porFila of [false,true]){
  const s=secciones(filas,porFila)
  for(const k of [1,2])for(const d of [6,12,20]){
   const todo=cadenas(s,k,d)
   for(const escolar of [false,true]){
    const bruto=todo.filter(h=>h.id.startsWith('solar')===escolar)
    const z=bruto.filter(h=>!repetidos.some(y=>y.otro===h.id))
    const contar=c=>[4,5,8].map(l=>new Set(c.filter(h=>h.n>=l).map(h=>h.id)).size)
    const ocho=z.filter(h=>h.n>=8)
    pruebas.push({porFila,k,d,escolar,maximo:z[0]?.n??null,
     conDuplicados:contar(bruto),sinDuplicados:contar(z),
     prefijosOcho:[...new Set(ocho.map(x=>x.a))].sort(),
     ubicaciones:(k===2?ocho:z.slice(0,3)).map(compacto)})
   }
  }
 }
 const s=secciones(unicos,false)
 const sitios=[2,4,5,6,7,8,9,10].map(n=>unicos.find(r=>r[0]==='costumbres07'&&+r[3]===n))
 const contiene=(a,t)=>(' '+a.join(' ')+' ').includes(' '+t+' ')
 const tribus=sitios.map(r=>{const a=palabras(r[4])
  return {linea:+r[3],inicioTe:a[0]==='te',inicioTerritorial:a.slice(0,4).join(' ')==='te kainga o te',
   contieneOte:contiene(a,'o te'),contieneTe:a.includes('te')}})
 const palabrasClave=['tapamea','tapa mea','hokohuki','hoko huki','hetu','hetuu','ahi','maika']
 const concordancia=Object.fromEntries(palabrasClave.map(w=>[w,unicos.filter(r=>r[3]&&contiene(palabras(r[4]),w)).length]))
 const localizar=(c,a,id)=>c.filter(x=>x.a===a&&x.id===id).slice(0,1).map(compacto)
 const talla=localizar(cadenas(s,4,6),'he tarai i te','tradiciones17')
 const maika=[6,12,20].map(d=>localizar(cadenas(s,1,d),'maika','ethnology01'))
 return {huella,repetidos,paginas:new Set(unicos.map(x=>x[0])).size,
  filasConTexto:unicos.filter(v=>v[3]&&v[4]).length,pruebas,tribus,talla,maika,concordancia}
}
function controles(){
 const ar=s=>[{id:'t',t:s.split(' ').map((w,i)=>({w,j:i+1,fila:1,linea:'1'}))}]
 const max=(s,d=6,k=1)=>cadenas(ar(s),k,d)[0]?.n||0
 assert.equal(max('a b a c a d a e a f'),5)
 assert.equal(max('a b a c a b a e a f'),4)
 assert.equal(max('a b a c a b a e'),0)
 assert.equal(max('a b a c a d x y j m o p a e'),0)
 assert.equal(max('a b a c a d x y j m o p a e',12),4)
 assert.equal(max('a b x a b y a b j a b m',6,2),4)
 assert.equal(max('a b a c a a d a e a f'),0)
 assert.equal(cadenas([...ar('a b a c'),...ar('a d a e')],1,6).length,0)
 const f=(id,l,t)=>[id,'','',l,t,'','',''+l]
 const dos=[f('a',1,'p a p b'),f('a',2,'p c p d')]
 assert.equal(cadenas(secciones(dos,false),1,6)[0].n,4)
 assert.equal(cadenas(secciones(dos,true),1,6).length,0)
 assert.equal(cadenas(secciones([dos[0],f('a','',''),dos[1]],false),1,6).length,0)
 assert.equal(cadenas(secciones([dos[0],f('b',2,'p c p d')],false),1,6).length,0)
 assert.deepEqual(duplicados([...dos,...dos.map(x=>['b',...x.slice(1)])]),[{primero:'a',otro:'b',filas:2}])
 assert.deepEqual(palabras('Taŋáta ma’i-ka'),['tangata','mai','ka'])
}
if(require.main===module){
 controles()
 if(process.argv[2])console.log(JSON.stringify(ejecutar(cargar(process.argv[2])),null,2))
 else console.log('Controles sintéticos correctos. Para analizar la copia privada, añadir la ruta de corpus_rapanui.csv.')
}
module.exports={cargar,palabras,secciones,cadenas,ejecutar,controles,huella}
