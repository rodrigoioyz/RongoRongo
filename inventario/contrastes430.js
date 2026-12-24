// R231–R233. Desde la raíz, node inventario/contrastes430.js
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const fuente = fs.readFileSync(path.join(__dirname,'../experimentos/Viento_lluvia.js'),'utf8').replace(/\r\n/g,'\n')
const sha256 = require('node:crypto').createHash('sha256').update(fuente).digest('hex')
assert.equal(sha256,'2ecb150d0956301379b3551f08a7c9ed97f2ff78532fff3071b501578e12839d')
const [M] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(fuente.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const legible = x => Number.isInteger(x) && x !== 0 && x !== 999
const mismos = (xs,ys) => xs.every((x,i)=>legible(x)&&ys[i]===x)
function evaluar(ed) {
  const lineas = ed.map(([l,G])=>({l,v:G.flatMap((g,i)=>(g.length?g:[0]).map((x,j)=>({
    l,id:l+'g'+(i+1)+'.'+(j+1),x:Math.abs(x),g:i+1
  })))}))
  const vec=(v,i,a,b)=>v.slice(i-a,i+1+b)
  const marco=(v,i,a,b)=>vec(v,i,a,b).filter((_,j)=>j!==a).map(p=>p.x)
  const uniones=(v,i,a,b)=>vec(v,i,a,b).slice(1).map((p,j)=>p.g===v[i-a+j].g?1:0).join('')
  const formula={larga:[],corta:[]}
  for (const [n,izq] of [['larga',[605,3,7,600]],['corta',[7,600]]]) {
    for (const {l,v} of lineas) for(let i=izq.length;i+1<v.length;i++){
      if(!mismos([...izq,752],marco(v,i,izq.length,1))) continue
      const {x,id}=v[i]
      formula[n].push({id,x,descubrimiento:['Ab3','Ab5'].includes(l),
        coincide:legible(x)?[630,445].includes(x):null,grupos:uniones(v,i,izq.length,1)})
    }
  }
  const otras=lineas.filter(({l})=>!/^[HPQ][ra]0?[23]$/.test(l))
  const omitir=(l,m)=>l===m||['HPQ','GK'].some(f=>f.includes(l[0])&&f.includes(m[0]))||
    [l,m].sort().join('/')==='Ab3/Ab5'
  const series=new Map([[430,630],[431,631],[432,632],[630,430],[631,431],[632,432]])
  const tahua=new Map([[630,445],[445,630]])
  const relaciones={serie:new Map(),tahua:new Map()}
  for (let a=1;a<=3;a++) {
    const b=4-a, indice=new Map()
    for (const {v} of otras) for(let i=a;i+b<v.length;i++){
      const f=marco(v,i,a,b)
      if(!f.every(legible)) continue
      const key=f.join(' ')
      if(!indice.has(key)) indice.set(key,[])
      indice.get(key).push({v,i})
    }
    for (const filas of indice.values()) {
      if(filas.length<2) continue
      for (const {v,i} of filas) for(const [tipo,pred] of [['serie',series],['tahua',tahua]]){
        const {x,id,l}=v[i]
        if(!pred.has(x)) continue
        for (const {v:w,i:j} of filas) {
          const {x:y,id:destino,l:m}=w[j]
          if(omitir(l,m))continue
          const k=[id,destino].sort().join('/')
          const pares=relaciones[tipo]
          if(!pares.has(k)) pares.set(k,{origen:id,x,destino,y,previsto:pred.get(x),
            clase:!legible(y)?'hueco':x===y?'igual':pred.get(x)===y?'cambio':'otro',ventanas:[]})
          const par=pares.get(k)
          if(par.origen!==id) continue
          par.ventanas.push({a,b,vecinos:marco(v,i,a,b),origen:uniones(v,i,a,b),destino:uniones(w,j,a,b)})
        }
      }
    }
  }
  const recuento=filas=>Object.fromEntries(['igual','cambio','otro','hueco'].map(c=>[c,filas.filter(f=>f.clase===c).length]))
  const pares={}
  for(const [tipo,t] of Object.entries(relaciones)){
    const lista=[...t.values()]
    pares[tipo]={resumen:recuento(lista),mismosLimites:recuento(lista.filter(p=>p.ventanas.some(w=>w.origen===w.destino))),lista}
  }
  const destinos=lineas.filter(({l})=>l[0]==='P'&&!/^P[ra]0?3$/.test(l))
  const intentos=[], unicos=new Map()
  const offsets=[-3,-2,-1,1,2,3]
  for(const {l,v} of lineas) if('HQ'.includes(l[0])&&!/^[HQ][ra]0?3$/.test(l)){
    for (const [i,p] of v.entries()) if(p.x===72){
      let max=0,mejores=[]
      for(const {v:w} of destinos) for(let j=0;j<w.length;j++){
        const ok=offsets.filter(d=>legible(v[i+d]?.x)&&v[i+d].x===w[j+d]?.x)
        if(ok.length<max||!ok.some(d=>d<0)||!ok.some(d=>d>0))continue
        if(ok.length>max){max=ok.length;mejores=[]}
        mejores.push({w,j,ok})
      }
      const estado=max<4?'insuficiente':mejores.length>1?'empate':'unico'
      intentos.push({id:p.id,max,estado,blancos:max>=4?mejores.map(({w,j})=>w[j].id):[]})
      if(estado!=='unico')continue
      const [{w,j,ok}]=mejores, {id,x:y}=w[j]
      if(!unicos.has(id))unicos.set(id,{id,y,clase:!legible(y)?'hueco':y===72?'igual':y===117?'cambio':'otro',origenes:[]})
      unicos.get(id).origenes.push({id:p.id,ok})
    }
  }
  const lista=[...unicos.values()]
  return {formula,pares,preferenciaP:{resumen:recuento(lista),lista,intentos}}
}
const resultado={sha256,D1:evaluar(M[0]),D2:evaluar(M[1])}
if(process.argv.includes('--verificar')) {
  assert.deepEqual(resultado,JSON.parse(fs.readFileSync(path.join(__dirname,'contrastes430.json'),'utf8')))
  console.log('R231-R233 OK')
} else process.stdout.write(JSON.stringify(resultado,null,2)+'\n')
