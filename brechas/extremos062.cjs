'use strict'
// B838. Desde cada segmento oral, probar TODOS los centros gráficos de su línea.
// Los signos en evaluación no pueden aportar puntos en los extremos.
const {tabla,assert}=require('./base.cjs')
const {M}=require('./voz062.cjs')
const ref={1:6,2:47,6:70,7:194,8:174,9:4,22:[77,176],53:227,60:209,63:87,70:111,80:184,280:200,600:40,670:109,700:169,739:168,755:108,770:180}
function acierto(x,w,extra){
 if(!w)return false
 if(x===5)return w.some((v,i)=>v===66&&w[i+1]===189)
 if(extra&&({2:228,95:78,40:77,522:48})[x]!==undefined&&w.includes(({2:228,95:78,40:77,522:48})[x]))return true
 return [ref[x]].flat().some(v=>v!==undefined&&w.includes(v))
}
const pruebas={81:w=>w.includes(81),384:w=>w.includes(384),66:w=>w.some((v,i)=>v===66&&w[i+1]===72),
 64:w=>w.includes(64),50:w=>w.includes(50),76:w=>w.includes(76),110:w=>w.includes(110)}
const detalle=[],res=[],marcos=[]
for(const c of ['D1','D2'])for(const extra of [0,1]){
 const r=[]
 for(const {id,x,y} of M.filter(t=>t.c===c)){
  const q=x.map((v,j)=>v.map((t,k)=>({t,g:j+1,k:k+1})))
  if(id.startsWith('Ev'))q.reverse()
  const f=q.flat()
  for(const [j,w] of y.entries()){
   const voces=Object.keys(pruebas).filter(v=>pruebas[v](w))
   if(!voces.length)continue
   const candidatos=[]
   for(const [i,u] of f.entries()){
    if(!u.t)continue
    const lados=[-1,1].map(d=>{
     const a=[]
     for(let b=1;b<=4&&f[i+b*d]?.t;b++){
      const t=f[i+b*d].t
      if(acierto(t,y[j+b*d],extra))a.push([b*d,t])
     }
     return a
    })
    if(lados.every(z=>z.length)){
     const extremos=lados.flat().map(([d,t])=>t+'@W'+(j+d+1)).join(',')
     candidatos.push({G:u.g,k:u.k,x:u.t,extremos})
    }
   }
   for(const voz of voces){
    const datos={c,extra,id,W:j+1,voz,segmento:w.join('.'),n:candidatos.length}
    if([81,384,66].includes(+voz)){
     for(const o of candidatos.length?candidatos:[{G:'-',k:'-',x:'-',extremos:'-'}])detalle.push({...datos,...o})
    }
    r.push({...datos,t:candidatos.length===1?candidatos[0].x:null})
   }
  }
 }
 for(const voz in pruebas){
  const a=r.filter(z=>z.voz===voz),b=a.filter(z=>z.t)
  res.push({c,extra,voz,total:a.length,sin:a.filter(z=>!z.n).length,multiple:a.filter(z=>z.n>1).length,unico:b.length,
   g59:b.filter(z=>z.t===59).length,g62:b.filter(z=>z.t===62).length,g10:b.filter(z=>z.t===10).length,g3:b.filter(z=>z.t===3).length,
   casos:b.filter(z=>[59,62,10].includes(z.t)).map(z=>z.id+'W'+z.W+'='+z.t).join(',')||'-'})
 }
}
tabla('extremos062',detalle)
tabla('controlesVoz062',res)
