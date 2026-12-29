'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')
const patrones=[
 {id:'Ev3',grafia:['2 50 760 2 50 760 2','2 50 255 2 50 255 2'],anclas:[[0,47],[2,220],[3,47],[5,220],[6,47]]},
 {id:'Ev8',grafia:['22 50 522 73.6 46 1 755 99 755'],anclas:[[0,400],[2,48],[3,70],[6,108],[8,108]]},
 {id:'Ev8',grafia:['700 73.6 11 1.6 73.6 200.7'],anclas:[[0,136],[1,70],[4,70],[5,28],[5,194]]}
]
function colocar(m,p,d){
 const serie=(p.grafia[d]||p.grafia[0]).split(' '),n=serie.length
 const centros=[],ventanas=[]
 for(const {id,g,filas:f} of m){
  for(let i=0;i<=g.length-n;i++)if(serie.every((x,j)=>g[i+j].join('.')===x))centros.push({id,G:i+1})
  for(let i=0;i<=f.length-n;i++){
   const puntos=p.anclas.map(([j,x])=>+f[i+j].voz.includes(x))
   ventanas.push({id,W:f[i].W,i,puntos})
  }
 }
 assert.equal(centros.length,1)
 assert.equal(centros[0].id,p.id)
 const pruebas=[-1,...p.anclas.map((_,i)=>i)].map(omitir=>{
  const r=ventanas.map(t=>({...t,s:t.puntos.reduce((a,x,j)=>a+(j===omitir?0:x),0)})).sort((a,b)=>b.s-a.s)
  return {omitir,id:r[0].id,W:r[0].W,i:r[0].i,primero:r[0].s,segundo:r[1].s}
 })
 const mejor=pruebas[0],f=m.find(t=>t.id===mejor.id).filas
 const mapa=serie.map((a,j)=>({G:centros[0].G+j,a,W:f[mejor.i+j].W,voz:f[mejor.i+j].voz.join('.')}))
 return {lugar:centros[0],n:ventanas.length,pruebas,mapa}
}
const datos=O.map((o,d)=>patrones.map(p=>colocar(capa(o),p,d)))
salida('anclasHenua',{hash,patrones,datos})
