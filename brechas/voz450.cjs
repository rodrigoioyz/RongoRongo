'use strict'
// B813. Distinguir los códigos de palabras y los números de grupos gráficos.
const {tabla,assert}=require('./base.cjs')
const src=require('fs').readFileSync(__dirname+'/../experimentos/Viento_lluvia.js','utf8')
const [M,O]=JSON.parse(require('zlib').inflateSync(Buffer.from(src.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
const {correcciones}=require('../articulos/metoro/replica/definitivo.json')
const parches=new Map(correcciones.map(r=>[r.linea+'#'+r.segmento,r]))
const h=t=>t.some(w=>w===6||w===463)
const u=t=>t.includes(50)
const frase=(a,w,z)=>a.some((v,j)=>v===w&&a[j+1]===z&&[6,463].includes(a[j+2]))
const cual=a=>frase(a,13,15)?'o tona':frase(a,5,3)?'ki te':h(a)?'otro':'-'
const detalles=[],pares=[],comparar=[],proyeccion=[]
for(const [k,matriz] of M.entries()){
 const c='D'+(k+1),voz=Object.fromEntries(O[k])
 for(const [nombre,x] of matriz){
  if(!/^[AB]/.test(nombre))continue
  const id=k?nombre.replace(/^Ba/,'Br').replace(/^Bb/,'Bv'):nombre
  const y=voz[id].flatMap((s,n)=>{
   const r=parches.get(id+'#'+(n+1))
   if(!r)return [s]
   assert(JSON.stringify(s)===JSON.stringify(r.antes))
   return r.despues
  })
  const m=x.length,n=y.length
  const p=i=>Math.floor((i+.5)*n/m)
  const ref=i=>nombre+'#'+(i+1)
  for(let j=0;j+1<n;j++)if(u(y[j])&&h(y[j+1])){
   const a=x.map((_,i)=>i).filter(i=>p(i)===j)
   pares.push({c,id,desde:j+1,frase:cual(y[j+1]),grupo:a.map(ref).join(',')||'-',
    grafia:a.map(i=>x[i].join('.')).join(',')||'-',siguiente:a.map(i=>x[i+1]?.join('.')||'-').join(',')||'-',
    fin74:+a.some(i=>x[i].at(-1)===74),otroEnHenua:a.map(i=>i+1<m?p(i+1)+1:'-').join(',')||'-'})
  }
  for(const [i,t] of x.entries()){
   if(!t.length||t.includes(0))continue
   if(t.length===1&&[4,50].includes(t[0])){
    proyeccion.push({c,id,ref:ref(i),x:t[0],prev:x[i-1]?.join('.')??'-',segmento:p(i)+1,frase:cual(y[p(i)])})
   }
   if(t.at(-1)!==74||!x[i+1]||x[i+1].includes(0))continue
   const z=x[i+1],centro=z.length===1&&[4,50].includes(z[0])?z[0]:0
   for(const regla of ['proporcion','ordinal','masUno']){
    const f=a=>regla==='proporcion'?p(a):regla==='ordinal'?a:a+1
    const j=f(i),d=f(i+1),a=y[j],b=y[d]
    if(!a||!b)continue
    detalles.push({c,regla,id,ref:ref(i),m,n,primero:t.join('.'),segundo:z.join('.'),centro,
     desde:j+1,hasta:d+1,hua:+u(a),henua:+h(b),dos:+(u(a)&&h(b)),consecutivos:+(d===j+1),frase:cual(b)})
   }
  }
 }
 for(const x of [4,50])for(const corte of ['sinDosLineas','soloA','soloB']){
  const a=proyeccion.filter(r=>r.c===c&&r.x===x&&!['Ab7','Bv3'].includes(r.id)&&
   (corte==='sinDosLineas'||r.id[0]===corte.at(-1)))
  const num=f=>a.filter(t=>t.frase===f).length
  comparar.push({c,corte,x,n:a.length,henua:a.length-num('-'),oTona:num('o tona'),kiTe:num('ki te'),otro:num('otro')})
 }
}
tabla('voz450',detalles)
tabla('formulas450',pares)
tabla('regimen450',comparar)
tabla('proyectados450',proyeccion)
