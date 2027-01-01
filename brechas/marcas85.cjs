'use strict'
// B1021–B1023 · node brechas/marcas85.cjs cotejo [--verificar]
const {keys,val,m,familia,tabla,assert}=require('./basesAccion.cjs')
const {capas}=require('../signo028/base.cjs')
const {campos,agrupar}=require('../variantes/literal.cjs')
const cortes=new Set(campos.filter(t=>t.marca).map(t=>t.loc))
const externo=l=>!'ABCE'.includes(l[0])
const semilla=l=>/^[HPQ][ra]3$/.test(l)
const num=f=>String(parseInt(f,10))
const claro=f=>/^[1-9]\d*[a-zA-Z]*$/.test(f)&&+num(f)<999&&+num(f)!==128
const datos={}
function lineas(c){
 const r=[]
 if(c.startsWith('RRC')){
  for(const k of keys.filter(externo)){
   const [id,g]=k.split('-'),raw=val(k)
   r.push({id,g:+g,ref:k,raw,a:raw.split('.'),conf:m[k].confidence??'-'})
  }
 }else for(const [id,v] of capas[c]){
  if(!externo(id))continue
  for(const [g,w] of agrupar(v,t=>t.g)){
   const raw=w[0].raw
   r.push({id,g,ref:id+'#'+g,raw,a:w.map(t=>String(t.x)),conf:'-',corte:c==='T'&&cortes.has(id+'#'+g)})
  }
 }
 if(c==='RRC')assert.deepEqual([r.length,new Set(r.map(t=>t.id[0])).size],[8117,22])
 const tramos=[]
 for(const [id,L] of agrupar(r,t=>t.id)){
  let bloque,prev=0
  for(const t of L){
   if(t.corte||t.g!==prev+1)bloque=null
   prev=t.g
   if(!t.a.every(claro)){bloque=null;continue}
   if(c==='RRCn')t.a=t.a.map(num)
   if(!bloque){bloque=[];tramos.push(bloque)}
   bloque.push(t)
  }
 }
 return tramos
}
const ed=['RRC','RRCn','T','D1','D2']
for(const c of ed)datos[c]=lineas(c)
const resumen=[],marcos=[],rachas=[],foco=[]
function* enmascarar(L,x){
 let a=[]
 for(const t of L){
  const b=t.a.slice(),marca=+(b.length>1&&b.at(-1)===x)
  if(marca)b.pop()
  if(b.some(f=>num(f)===num(x))){
   if(a.length)yield a
   a=[];continue
  }
  a.push({...t,b:b.join('.'),marca})
 }
 if(a.length)yield a
}
function unicos(w){
 return [...agrupar(w,t=>t.id[0]).values()].filter(L=>L.length===1).flat()
}
const familias=w=>new Set(w.map(z=>familia(z.id))).size
const unir=(w,f)=>w.map(f).join(' | ')
function grupos(c,x,d,fuera){
 const indice=new Map()
 for(const L of datos[c]){
  if(fuera&&semilla(L[0].id))continue
  for(const a of enmascarar(L,x)){
   let r=0
   for(const [i,t] of a.entries()){
    t.prev=r
    r=t.marca?r+1:0
    if(!fuera&&d===2&&x==='3'&&r>=2&&!a[i+1]?.marca){
     const w=a.slice(i-r+1,i+1)
     rachas.push({c,inicio:w[0].ref,fin:t.ref,n:r,formas:w.map(z=>z.raw).join(' '),despues:a[i+1]?.raw??'-'})
    }
    if(i<d||i+d>=a.length)continue
    const v=a.slice(i-d,i+d+1),bases=v.map(z=>z.b)
    if(new Set(bases).size<3)continue
    const k=bases.join(' ')
    if(!indice.has(k))indice.set(k,[])
    indice.get(k).push({...t,patron:v.map(z=>z.marca).join('')})
   }
  }
 }
 const out={c,x,d,fuera,compartidos:0,con:0,discrepan:0,tras2:0,cambios2:0,resto:0,cambiosResto:0,entreFamilias:0,cambioEntre:0}
 for(const [k,L] of indice){
  const w=unicos(L)
  if(w.length<2)continue
  out.compartidos++
  if(!w.some(z=>z.marca))continue
  const dif=+w.some(t=>!t.marca),tras=+w.every(t=>t.prev>=2),entre=+(familias(w)>1)
  out.con++;out.discrepan+=dif;out.tras2+=tras;out.cambios2+=tras*dif
  out.resto+=1-tras;out.cambiosResto+=(1-tras)*dif
  out.entreFamilias+=entre;out.cambioEntre+=dif*entre
  if(x==='3'||(c==='RRC'&&!fuera&&d===2)){
   marcos.push({c,x,d,fuera,bases:k,centros:unir(w,t=>t.ref),formas:unir(w,t=>t.raw),
    marcas:unir(w,t=>t.patron),anteriores:unir(w,t=>t.prev),tras,dif,entre})
  }
 }
 assert.equal(out.con,out.tras2+out.resto)
 assert.equal(out.discrepan,out.cambios2+out.cambiosResto)
 return out
}
if(require.main===module){
 // Comparadores de RRC definidos por presencia como final compuesto. Se muestran todos.
 const otros=new Set(datos.RRC.flat().filter(t=>t.a.length>1).map(t=>t.a.at(-1)).filter(f=>/^\d+$/.test(f)))
 otros.delete('3')
 for(const c of ed)for(const x of c==='RRC'?['3',...[...otros].sort((a,b)=>a-b)]:['3']){
  for(const d of [2,3])for(const fuera of [0,1]){
   const u=grupos(c,x,d,fuera)
   if(x==='3'||u.con)resumen.push(u)
  }
 }
 for(const c of ['RRC','T','D1','D2'])for(const L of datos[c])for(const t of L){
  if(!semilla(t.id))continue
  const ult={H:52,Q:40,P:['D1','T'].includes(c)?45:43}[t.id[0]]
  if(t.g<ult-5||t.g>ult)continue
  foco.push({c,id:t.id,puesto:t.g-ult+6,ref:t.ref,forma:t.raw,conf:t.conf,
   termina3:+(t.a.length>1&&num(t.a.at(-1))==='3'),calco:c==='RRC'?
   'https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/'+t.id[0]+'/'+t.ref+'.png':'-'})
 }
 assert.equal(foco.length,72)
 for(const id of ['Hr3','Pr3','Qr3']){
  const a=foco.filter(t=>t.c==='RRC'&&t.id===id)
  assert.equal(a.map(z=>z.termina3).join(''),{Hr3:'111000',Qr3:'111100',Pr3:'110100'}[id])
 }
 tabla('puestos85',foco)
 tabla('rachas85',rachas)
 tabla('resumen85',resumen)
 tabla('marcos85',marcos)
}
module.exports={datos,ed,unicos,familias,unir,agrupar,num,semilla,tabla,assert}
