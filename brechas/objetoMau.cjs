'use strict'
// B992. Distinguir un complemento continuo de la mera cercanía de una palabra.
const {L,voz}=require('./rastroHoi.cjs'),{tabla,assert}=require('./base.cjs')
const formas=['mau','maú','rave','avai','vaai','avaí','avahi','vaaiho','horoa','hoatu','too','toomai','harii','tari','tuku','amo','hakahoki','hakaepa','epa','hua','huaga','huaaga','poporo','kahui','hipu','hipuga','hue','ipu']
const f=v=>v.normalize('NFD').replace(/\p{M}|['ꞌ’ʻ]/gu,'').toLowerCase()
const tramos=[],cont=[],pares=[],amplio=[]
const nombres=['hua','huaga','huaaga','poporo','kahui','hipu','hipuga','hue','ipu','maro','ika','toki','rei','rima']
for(const {id,y,g} of L.RRC){
 const a=y.flatMap((w,i)=>w.map((x,k)=>({W:i+1,k:k+1,x,s:voz([x])})))
 for(const [j,t] of a.entries()){
  tramos.push(t)
  if(!['mau','maú','rave'].includes(t.s))continue
  let i=j+1
  if(['ia','koe'].includes(a[i]?.s))i++
  const ini=i
  if(['i','ki'].includes(a[i]?.s)){
   i++
   if(['te','to','tona','toona','tana','tau'].includes(a[i]?.s))i++
  }
  const z=a[i],u=z&&z.W<=t.W+1?z:null
  const nom=u&&nombres.includes(u.s)?u.s:'-'
  const precoz=a.slice(j+1,j+7).filter(k=>k.W-t.W<=1&&nombres.includes(k.s))
  const cand=g.filter(b=>Math.abs(b.W-t.W)<=2&&(b.xs.includes(6)||b.xs.includes(62)||b.xs.includes(74)||b.xs.includes(32)))
  pares.push({id,W:t.W,pos:t.k,x:t.x,verbo:t.s,construccion:j+1===ini&&i===ini?'contiguo':a.slice(j+1,i).map(k=>k.s).join(' '),
   siguiente:u?.s||'-',nom,Wnom:nom==='-'?'-':u.W,voz:voz(y[t.W-1]),despues:voz(y[t.W]||[])||'-',cercanos:precoz.map(k=>k.s).join(' ')||'-',proyeccion:cand.map(b=>b.ref+'='+b.raw).join(' ')||'-'})
 }
 const v=y.map(voz)
 for(const [j,s] of v.entries()){
  const p=f(s)
  if(/\b(a vai|va ai|to o|ho roa|ho atu|haka epa|avai|vaai|too|toomai|horoa|hoatu|hakaepa|tuku|hakahoki)\b/.test(p))
   amplio.push({id,W:j+1,voz:s,antes:v[j-1]||'-',despues:v[j+1]||'-'})
 }
}
for(const forma of formas){
 const a=tramos.filter(t=>t.s===forma),b=pares.filter(t=>t.verbo===forma)
 cont.push({forma,veces:a.length,sinAcentos:tramos.filter(t=>f(t.s)===f(forma)).length,...Object.fromEntries(nombres.map(k=>[k,b.length?b.filter(t=>t.nom===k).length:'-']))})
}
assert.equal(pares.length,127)
tabla('objetoMau',pares)
tabla('formasMau',cont)
tabla('ampliarMau',amplio)
