'use strict'
const {salida}=require('./base.js'),assert=require('node:assert/strict'),fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8').replace(/\r\n/g,'\n')
const hash=require('node:crypto').createHash('sha256').update(src).digest('hex')
assert.equal(hash,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M,O]=JSON.parse(require('node:zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {capa}=require('../baston/notasRecitado.js')


// B559. Se oculta todo el tramo entre el segundo 060 y el 001.
const {leer}=require('./base.js')
const T=Object.assign({},...Object.values(JSON.parse(leer('tablets.json'))))
const disponible=x=>Number.isInteger(x)&&x>0&&x!==999
function rastrear(m){
 const hallazgos=[]
 for(const [id,g] of m){
  const a=g.flatMap((s,i)=>(s.length?s:[0]).map((x,k)=>({x,G:i+1,K:k+1})))
  const posiciones=(i,j,signo)=>a.flatMap((v,k)=>k>=i&&k<=j&&v.x===signo?[k]:[])
  const par=(i,j,u,v)=>posiciones(i,j,u).filter(k=>a[k+1]?.x===v)
  for(const l of posiciones(0,a.length,60)){
   const anterior=par(l-4,l-2,22,600)
   const doble=anterior.flatMap(t=>par(t-4,t-2,60,755).map(r=>[r,t]))
   for(const r of posiciones(l+3,l+10,1)){
    const ultimo=posiciones(r+1,r+6,5).flatMap(q=>posiciones(q+1,q+3,1).map(w=>[q,w]))
    const sano=(i,j)=>a.slice(i,j+1).every(t=>disponible(t.x))
    if(!sano(l,r))continue
    const izquierda=doble.filter(([i])=>sano(i,l)),derecha=ultimo.filter(([,j])=>sano(r,j))
    const corto=anterior.filter(i=>sano(i,l))
    hallazgos.push({id,desde:a[l].G,hasta:a[r].G,corto:!!corto.length,izq:!!izquierda.length,
     der:!!derecha.length,centro:a.slice(l+1,r).map(t=>t.x),
     marcos:izquierda.flatMap(([i,j])=>derecha.map(([q,w])=>({G:[i,j,l,r,q,w].map(k=>a[k].G),
       entorno:g.slice(a[i].G-1,a[w].G)})))})
   }
  }
 }
 const total=f=>{
  const h=hallazgos.filter(f)
  return {ventanas:h.length,bordes060:new Set(h.map(p=>p.id+'-'+p.desde)).size,lineas:[...new Set(h.map(p=>p.id))]}
 }
 const recuentos={soloCentro:total(()=>true),soloIzquierda:total(p=>p.izq),soloDerecha:total(p=>p.der),
  sinPrimerPar:total(p=>p.corto&&p.der),completo:total(p=>p.izq&&p.der)}
 return {recuentos,casos:hallazgos.filter(p=>p.der||p.izq)}
}
const letras={Bv4:T.Bv4.split('-').slice(13,27),Sa5:T.Sa5.split('-').slice(27,39)}
salida('marcoBS',{hash,letras,datos:M.map(rastrear)})
