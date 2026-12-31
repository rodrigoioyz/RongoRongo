'use strict'
// B828. Dos aves con el mismo acompañante. Cada margen se cuenta desde su propia ave.
const {tabla,assert}=require('./base.cjs')
const {corpus}=require('./anclaKokore.cjs')
const candidatas=[],detalle=[],desfase=[],vocabulario=[]
for(const {id,c,x,y} of corpus()){
 const g=x.map((v,j)=>v.map((t,k)=>({t,g:j+1,k:k+1})))
 if(id.startsWith('Ev'))g.reverse()
 const a=g.flat(),f=a.map(t=>t.t)
 const b=f.flatMap((t,i)=>[400,600].includes(t)&&f[i+3]===t&&f[i+1]&&f[i+1]===f[i+4]?[i]:[])
 const v=y.flatMap((t,i)=>t.includes(40)&&y[i+3]?.includes(40)&&y[i+1]?.join('.')===y[i+4]?.join('.')?[i]:[])
 if(!b.length&&!v.length)continue
 candidatas.push({c,id,aves:b.map(i=>i+1).join(',')||'-',grupos:b.map(i=>a[i].g).join(',')||'-',
  motivo:b.map(i=>f.slice(i,i+5).join('.')).join(',')||'-',voz:v.map(i=>i+1).join(',')||'-',
  repetido:v.map(i=>y[i+1].join('.')).join(',')||'-'})
 for(const i of b)for(const j of v){
  const filas=[]
  for(const lado of [-1,1])for(let d=1;d<=8;d++){
   const p=(lado===-1?i:i+4)+lado*d,q=(lado===-1?j:j+4)+lado*d
   if(!f[p]||!y[q])break
   const t={c,id,ave:i+1,manu:j+1,lado,d,componente:p+1,g:a[p].g,k:a[p].k,x:f[p],w:q+1,voz:y[q].join('.'),maro:+y[q].includes(76)}
   filas.push(t);detalle.push(t)
  }
  for(const radio of [3,4,5,6,7,8]){
   const a=filas.filter(r=>r.d<=radio),u=a.filter(r=>r.x===3)
   for(let salto=-3;salto<=3;salto++){
    const z=r=>y[r.w-1+salto]
    const n=t=>t.filter(r=>z(r)?.includes(76)).length
    desfase.push({c,id,radio,salto,n:a.filter(z).length,signos3:u.filter(z).length,maro:n(a),aciertos:n(u)})
   }
   if(!u.length)continue
   for(const codigo of new Set(u.flatMap(r=>y[r.w-1]))){
    const n=t=>t.filter(r=>y[r.w-1].includes(codigo)).length
    const toda=y.filter(w=>w.includes(codigo)).length
    vocabulario.push({c,id,radio,codigo,con3:n(u),total3:u.length,sin3:n(a)-n(u),totalSin3:a.length-u.length,enLinea:toda})
   }
  }
 }
}
assert(detalle.some(z=>z.id==='Bv12'))
tabla('avesMaro',candidatas)
tabla('ladosMaro',detalle)
tabla('desfaseMaro',desfase)
tabla('vocabularioMaro',vocabulario)
