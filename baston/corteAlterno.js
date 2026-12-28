// B130. node baston/corteAlterno.js I.csv [--verificar]
'use strict'
const assert=require('node:assert/strict')
const base=require('./fronteras513.js').calcular()
assert.deepEqual(base,require('./fronteras513.json'))
const num=s=>s.match(/\d{3}/g)??[]
const cierto=s=>!/[?!()]/.test(s)&&!num(s).includes('000')
const ini=s=>cierto(s)&&num(s).length>1&&num(s).at(-1)==='076'
const estricta=t=>ini(t.s[0])&&ini(t.x)&&!t.otras.length&&t.s.slice(1).every(s=>cierto(s)&&!num(s).includes('076'))
const clave=t=>t.id+'#'+t.k
const limpias=base.limites.filter(estricta)
const trios=limpias.filter(t=>t.n===3)
const pares=limpias.filter(t=>t.n===4&&t.s[1]!==t.s[2]&&t.s[2]===t.s[3])
assert.equal(pares.length,6)
const censo=ns=>{const c={};for(const n of ns)c[n]=(c[n]||0)+1;return Object.fromEntries(Object.entries(c).sort(([a,x],[b,y])=>y-x||a.localeCompare(b)))}
function salida(nombre,datos){
 if(process.argv.includes('--verificar')){
  assert.deepEqual(JSON.parse(JSON.stringify(datos)),require('./'+nombre+'.json'))
  console.log('OK',nombre)
 }else console.log(JSON.stringify(datos))
}


const trio=new Map(trios.map(t=>[clave(t),t]))
const anterior=require('./sucesion.json')
function control(a){
 const pasos=[]
 for(let i=0;i<a.length-2;i++){
  const [[h],[j,p],[k,q]]=a.slice(i,i+3)
  if(h===p&&j===q&&new Set([h,j,k]).size===3)pasos.push(i+1)
 }
 return pasos
}
function medir(numera,intercambio){
 const campo=s=>numera?num(s).join('.'):s
 const x=s=>campo(s.split(/(?=[.:])/).slice(0,-1).join(''))
 const f=intercambio?1:2,tit=intercambio?2:1
 const filas=[]
 for(const t of trios){
  const u=trio.get(t.id+'#'+t.d)
  if(!u)continue
  const w=trio.get(u.id+'#'+u.d)
  const Zi=campo(t.s[f]),Zj=campo(u.s[f]),Xj=x(u.s[0]),Xk=x(u.x)
  filas.push({id:t.id,i:t.k,j:u.k,k:u.d,conTercero:!!w,cruza:!!(t.m||u.m),marcas:[t.m,u.m],
   Zi,Zj,Xj,Xk,t1:campo(t.s[tit]),t2:campo(u.s[tit]),tituloIgual:campo(t.s[tit])===campo(u.s[tit]),
   asciende:Xj===Zj,desciende:Zi===Xk})
 }
 function contar(a,dir){
  const matches=a.filter(r=>r[dir]),casos=matches.map(t=>t.id+'#'+t.i)
  const cadenas=[]
  for(const p of matches){
   const q=matches.find(v=>v.id===p.id&&v.i===p.j)
   if(q&&new Set([p.Zi,p.Zj,q.Zj]).size===3)cadenas.push({id:p.id,inicios:[p.i,p.j,p.k],
    nombres:[p.Zi,p.Zj,q.Zj],titulos:[p.t1,p.t2,q.t2]})
  }
  return {n:matches.length,casos,base:censo(matches.map(t=>dir==='asciende'?t.Zj:t.Zi)),
   lineas:censo(matches.map(t=>t.id)),tituloIgual:matches.filter(t=>t.tituloIgual).length,cadenas}
 }
 function resumen(a){return {n:a.length,tituloIgual:a.filter(t=>t.tituloIgual).length,asciende:contar(a,'asciende'),desciende:contar(a,'desciende')}}
 const sin=filas.filter(t=>!t.cruza)
 assert.equal(filas.length,anterior.literal.total.n)
 return {sinBarra:resumen(sin),tresSinBarra:resumen(sin.filter(t=>t.conTercero)),todo:resumen(filas),tres:resumen(filas.filter(t=>t.conTercero)),filas}
}
salida('corteAlterno',{sha256:base.sha256,series:{E:control(anterior.textos.E.datos),H:control(anterior.textos.H.datos)},
 Z:medir(false,false),Y:medir(false,true),Zn:medir(true,false),Yn:medir(true,true)})
