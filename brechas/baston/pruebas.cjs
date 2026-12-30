'use strict'
// Dos preguntas de factibilidad. Sin alineamientos de voz ni valores de lengua.
const fs=require('node:fs'),path=require('node:path')
const {capas,clases,assert,fmt,loc}=require('../../signo028/base.cjs')
const verificar=process.argv.includes('--verificar')
function tabla(nombre,filas){
 const h=Object.keys(filas[0])
 const s=[h.join('\t'),...filas.map(r=>h.map(k=>r[k]).join('\t'))].join('\n')+'\n'
 const ruta=path.join(__dirname,nombre+'.tsv')
 if(verificar)assert.equal(fs.readFileSync(ruta,'utf8').replace(/\r\n/g,'\n'),s,nombre)
 else fs.writeFileSync(ruta,s)
 console.log(verificar?'OK':'TSV',nombre,filas.length)
}
// B632, tal como se publicó. El argumento opcional permite una copia externa idéntica.
const src=process.argv.find(s=>s.startsWith('--ficha='))?.slice(8)??path.join(__dirname,'../../segmentacion/procedencia.tsv')
const ficha=fs.readFileSync(src,'utf8').replace(/\r\n/g,'\n')
assert.equal(require('node:crypto').createHash('sha256').update(ficha).digest('hex'),'b60a17443507a2e40f45e546d06ecda2d130f7753482cb5103ed71858d3f1abf')
const [h,...rs]=ficha.trimEnd().split('\n').map(s=>s.split('\t'))
const g=rs.map(r=>Object.fromEntries(h.map((k,i)=>[k,r[i]])))
const triples=[]
for(let i=0;i<g.length;i++){
 const t=g[i]
 if(!t.trioComienza)continue
 assert.equal(t.trioComienza,t.ref)
 assert.equal(g[i+3].trioAcabaAntes,t.ref)
 const bordes=+(t.acuerdo==='comun')+ +(g[i+3].acuerdo==='comun')
 const [x,y,z]=g.slice(i,i+3).map(a=>a.grupo)
 assert.match(x,/[.:]076[a-zA-Z]*$/)
 triples.push({ref:t.ref,linea:t.ref.split('#')[0],bordes,X:x.replace(/[.:]076[a-zA-Z]*$/,''),Y:y,Z:z})
}
assert.deepEqual([0,1,2].map(n=>triples.filter(t=>t.bordes===n).length),[139,70,9])
// Una fila es una arista. Cada aparición se usa exactamente una vez, incluso si se repite.
function minimo(pares){
 const nodos=new Map()
 function nodo(x){
  if(!nodos.has(x))nodos.set(x,{vecinos:new Set(),delta:0})
  return nodos.get(x)
 }
 for(const [a,b] of pares){
  nodo(a).vecinos.add(b);nodo(b).vecinos.add(a)
  nodo(a).delta++;nodo(b).delta--
 }
 const vistos=new Set()
 let fijas=0,libres=0,componentes=0
 for(const x of nodos.keys()){
  if(vistos.has(x))continue
  componentes++
  const cola=[x]
  let exceso=0,impares=0
  while(cola.length){
   const v=cola.pop()
   if(vistos.has(v))continue
   vistos.add(v)
   const n=nodos.get(v)
   exceso+=Math.max(0,n.delta)
   impares+=Math.abs(n.delta)%2
   for(const u of n.vecinos)cola.push(u)
  }
  fijas+=Math.max(1,exceso);libres+=Math.max(1,impares/2)
 }
 const n=pares.length
 assert(libres<=fijas&&fijas<=n)
 // Si se disuelven las filas y solo se conservan marginales, quedan estos límites inferiores.
 const porFrecuenciaFija=Math.max(1,[...nodos.values()].reduce((s,v)=>s+Math.max(0,v.delta),0))
 const porFrecuenciaLibre=Math.max(1,[...nodos.values()].reduce((s,v)=>s+Math.abs(v.delta)%2,0)/2)
 assert(porFrecuenciaFija<=fijas&&porFrecuenciaLibre<=libres)
 return {n,componentes,fijas,libres,maxEnlacesFijos:n-fijas,maxEnlacesLibres:n-libres,porFrecuenciaFija,porFrecuenciaLibre}
}
assert.equal(minimo([['a','b'],['c','b']]).fijas,2)
assert.equal(minimo([['a','b'],['c','b']]).libres,1)
assert.equal(minimo([['a','b'],['b','a'],['a','a'],['d','d']]).fijas,2)
// Identificadores locales del control histórico de B264, sin correspondencias con I.
const controles={E:[2,[1,2,3,3,5,6,7,8,9]],H:[20,[19,20,20,22,23,24,25,26,27,27,28]],Hereveri:[1,[0,1,2,3,4]],Atan:[1,[0,1,2,3,4]]}
const serie=[]
for(const [muestra,[ini,a]] of Object.entries(controles)){
 serie.push({muestra,etiqueta:'persona',puestos:'hijo-padre',...minimo(a.map((v,j)=>[ini+j,v]))})
}
const formas={literal:s=>s,numerica:s=>s.match(/\d{3}/g).join('.'),inicial:s=>s.match(/\d{3}/)[0]}
for(const [muestra,d] of [['I',0],['I_una_o_dos',1],['I_dos',2]]){
 const a=triples.filter(t=>t.bordes>=d)
 for(const [etiqueta,f] of Object.entries(formas))for(const puestos of ['XY','XZ','YZ']){
  serie.push({muestra,etiqueta,puestos,...minimo(a.map(t=>[f(t[puestos[0]]),f(t[puestos[1]])]))})
 }
}
tabla('cadenas',serie)

// Repeticiones contiguas de la misma base, con límites de grupo observados.
const peces=new Set([700,710,711]),resumen=[],repeticiones=[],contrastes=[]
function separadas(u,v){return u.id!==v.id||u.fin<=v.ini||v.fin<=u.ini}
function celdas(a){
 const pares=[]
 for(let i=0;i<a.length;i++)for(const v of a.slice(i+1)){
  const u=a[i]
  if(!separadas(u,v))continue
  if(u.q!==v.q&&u.un===v.un)pares.push(['cantidad',u,v])
  if(u.q===v.q&&u.un!==v.un)pares.push(['union',u,v])
 }
 const porQ=pares.filter(([k])=>k==='cantidad')
 const completo=porQ.some(([,u,v])=>porQ.some(([,a,b])=>
  u.un!==a.un&&Math.min(u.q,v.q)===Math.min(a.q,b.q)&&Math.max(u.q,v.q)===Math.max(a.q,b.q)&&
  [u,v].every(f=>[a,b].every(g=>separadas(f,g)))))
 return {pares,completo}
}
const cuadrado=[1,2,1,2].map((q,i)=>({q,un:i<2?'00':'01',id:String(i)}))
assert(celdas(cuadrado).completo)
assert(!celdas(cuadrado.slice(0,3)).completo)
for(const c of clases)for(const k of [1,2]){
 const mapa=new Map(),stats=new Map()
 for(const categoria of ['700','710','711','otras'])stats.set(categoria,{c,k,categoria,total:0,repetidas:0,aptas:0,repetidasAptas:0,marcos:0,comparables:0,cambiaCantidad:0,cambiaUnion:0,ambos:0,cuadrado:0,cantidadExt:0,unionExt:0,ambosExt:0})
 for(const [id,a] of capas[c])for(let i=0,j;i<a.length;i=j){
  const x=a[i].x
  j=i+1
  if(!x)continue
  while(j<a.length&&a[j].x===x)j++
  const q=j-i,ini=i-k,fin=j+k
  const categoria=peces.has(x)?String(x):'otras',s=stats.get(categoria)
  const tramo=a.slice(Math.max(ini,0),fin)
  const un='u'+Number(a[i].k>1)+Number(a[j-1].k<a[j-1].n)
  const estado=ini<0||fin>a.length?'borde':tramo.some(t=>!t.x)?'incognita':a.slice(i+1,j).some(t=>t.k>1)?'union_interna':'apta'
  const ref=loc(a[i]),texto=fmt(tramo)
  s.total++;s.repetidas+=+(q>1)
  if(peces.has(x)&&q>1)repeticiones.push({c,k,ref,x,q,un,estado,texto})
  if(estado!=='apta')continue
  s.aptas++;s.repetidasAptas+=+(q>1)
  const lado=b=>b.map(t=>t.x).join('-')
  const marco=lado(a.slice(ini,i))+'_'+x+'_'+lado(a.slice(j,fin))
  if(!mapa.has(marco))mapa.set(marco,[])
  const ext='e'+Number(a[ini].k>1)+Number(a[fin-1].k<a[fin-1].n)
  const ancho=fmt(a.slice(Math.max(0,ini-1),fin+1))
  mapa.get(marco).push({id,ref,texto,q,un,ini,fin,categoria,ext,ancho})
 }
 for(const [marco,a] of mapa){
  const s=stats.get(a[0].categoria)
  s.marcos++
  if(a.length===1||!a.some(u=>a.some(v=>separadas(u,v))))continue
  s.comparables++
  const {pares,completo}=celdas(a)
  const cambiaQ=pares.find(([tipo])=>tipo==='cantidad')
  const cambiaU=pares.find(([tipo])=>tipo==='union')
  s.cambiaCantidad+=+!!cambiaQ;s.cambiaUnion+=+!!cambiaU
  s.ambos+=+(!!cambiaQ&&!!cambiaU);s.cuadrado+=+completo
  const ext=new Set(pares.filter(([,u,v])=>u.ext===v.ext).map(([tipo])=>tipo))
  s.cantidadExt+=+ext.has('cantidad');s.unionExt+=+ext.has('union')
  s.ambosExt+=+['e00','e01','e10','e11'].some(e=>new Set(pares.filter(([,u,v])=>u.ext===e&&v.ext===e).map(([tipo])=>tipo)).size===2)
  // Ejemplo por contraste en cada marco de peces y en controles que varían el número.
  if(!cambiaQ&&s.categoria==='otras')continue
  for(const p of [cambiaQ,cambiaU])if(p){
   const [tipo,u,v]=p
   contrastes.push({c,k,marco,tipo,ref1:u.ref,q1:u.q,un1:u.un,ext1:u.ext,ampliado1:u.ancho,ref2:v.ref,q2:v.q,un2:v.un,ext2:v.ext,ampliado2:v.ancho})
  }
 }
 resumen.push(...stats.values())
}
tabla('peces',resumen)
tabla('repeticiones',repeticiones)
tabla('contrastes',contrastes)
