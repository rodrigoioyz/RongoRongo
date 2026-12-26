// B28. node baston/contactoIT.js carpeta_creada_por_relieveIT
// Muestreo de PGM sin ampliar. Coordenadas del detalle orientado como en B26.
'use strict'
const fs = require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const dir = process.argv[2], W=4900,H=800
const pares=[
 ['interior','298 base',[60,55],[73,56]],
 ['interior','298 rama derecha',[79,33],[84,57]],
 ['interior','076',[102,13],[108,58]],
 ['interior','V071',[127,10],[145,20]],
 ['vecinos','D530 a 298',[38,42],[57,37]],
 ['vecinos','076 a V071',[108,58],[129,56]],
 ['objetivo','298 a 076',[84,57],[108,58]]
]
// Se busca el primer nivel de gris que permite un camino entre dos discos.
// La ventana deja un margen horizontal de 5 muestras y cubre el alto de la fila.
function barrera(d,p,q,modo,radio){
 const x0=Math.max(0,p[0]-5),x1=Math.min(167,q[0]+5)
 const dentro=(x,y,centro)=>(x-centro[0])**2+(y-centro[1])**2<=radio**2
 const valor=(x,y)=>d[(678+y)*W+1575-x]
 function conecta(u){
  const visto=new Uint8Array(168*68),fila=[]
  function agrega(x,y){
   if(x<x0||x>x1||y<5||y>62||visto[168*y+x]||valor(x,y)>u)return
   visto[168*y+x]=1
   fila.push(168*y+x)
  }
  for(let y=p[1]-radio;y<=p[1]+radio;y++)for(let x=p[0]-radio;x<=p[0]+radio;x++)
   if(dentro(x,y,p))agrega(x,y)
  for(let i=0;i<fila.length;i++){
   const x=fila[i]%168,y=Math.floor(fila[i]/168)
   if(dentro(x,y,q))return true
   agrega(x+1,y);agrega(x-1,y);agrega(x,y+1);agrega(x,y-1)
   if(modo===8)for(const dx of [-1,1])for(const dy of [-1,1])agrega(x+dx,y+dy)
  }
  return false
 }
 let a=-1,b=255
 assert(conecta(b))
 while(b-a>1){
  const m=Math.floor((a+b)/2)
  if(conecta(m))b=m
  else a=m
 }
 return b
}
const datos=[]
for(const relieve of [4,8]){
 const raw=fs.readFileSync(path.join(dir,'relieve'+relieve+'.pgm'))
 const cab='P5\n4900 800\n255\n'
 assert.equal(raw.subarray(0,cab.length).toString(),cab)
 const d=raw.subarray(cab.length)
 assert.equal(d.length,W*H)
 for(const modo of [4,8])for(const radio of [2,3,4]){
  let niveles=pares.map(([,nombre,p,q])=>[nombre,barrera(d,p,q,modo,radio)])
  let maxInterior=Math.max(...niveles.slice(0,4).map(r=>r[1]))
  let minVecinos=Math.min(...niveles.slice(4,6).map(r=>r[1]))
  let objetivo=niveles[6][1]
  const separa=maxInterior<minVecinos
  const decision=!separa?'sin calibracion':objetivo<=maxInterior?'compatible con continuidad':objetivo>=minVecinos?'compatible con intervalo':'indeterminado'
  datos.push({relieve,modo,radio,niveles:Object.fromEntries(niveles),maxInterior,minVecinos,objetivo,separa,decision})
 }
}
console.log(JSON.stringify({pares,datos},null,2))
