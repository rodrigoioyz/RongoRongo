'use strict'
// B978. Quitar la mano conservando la base completa. Un renglón o soporte por estrato.
const {tabla,assert}=require('./base.cjs'),{datos}=require('./cierresIhe.cjs'),{glosa}=require('./tupu.cjs'),{ed}=require('./tercera003.cjs')
const Q=[],S=[],L=[],f=n=>+n.toFixed(4)
const objetivos={kiTe:/\bki te\b/,kiMarco:/\bki (?:te|to|tona|toona|toku|tau|taku|na|mua|ruga|raro|roto|uta|tai)\b/,iTe:/\bi te\b/,maTe:/\bma te\b/,rima:/\brima\b/,asir:/\b(mau|amo|rave)\b/}
for(const c of ed){
 const D=datos(c)
 for(const radio of [0,1])for(const quitarRima of [0,1]){
  let A=[]
  for(const {id,g,y}of D){
   const W=y.map(glosa)
   for(const t of g){
    const w=W.slice(Math.max(0,t.W-1-radio),t.W+radio)
    if(w.some(v=>/\b(hua+ga|hua)\b/.test(v)||quitarRima&&/\brima\b/.test(v)))continue
    const xs=t.raw.split('.').map(s=>s.replace(/^0+(?=\d)/,''))
    if(xs.some(s=>!/^[1-9]\d*[a-z]*$/i.test(s)||/^(?:74|128|999)(?!\d)/.test(s)))continue
    const con=xs.filter(s=>s==='6').length,base=xs.filter(s=>s!=='6').join('.')
    if(con>1||!base||xs.some(s=>/^6[a-z]/i.test(s)))continue
    let k={id,ref:t.ref,raw:t.raw,base,con,W:t.W,voz:w.join(' / ')}
    for(const [x,re]of Object.entries(objetivos))k[x]=+w.some(v=>re.test(v))
    A.push(k)
   }
  }
  for(const zona of ['linea','pieza','todas']){
   const d=new Map()
   for(const t of A){
    const llave=[t.base,zona==='linea'?t.id:zona==='pieza'?t.id[0]:'*'].join('/')
    if(!d.has(llave))d.set(llave,[])
    d.get(llave).push(t)
   }
   const gr=[...d].filter(([,a])=>a.some(t=>t.con)&&a.some(t=>!t.con))
   if(!radio&&!quitarRima&&zona==='pieza')for(const [,a]of gr)for(const t of a)if(t.con)Q.push({c,...t})
   for(const x of Object.keys(objetivos)){
    if(x==='rima'&&quitarRima)continue
    let con=0,sin=0,pos=0,neg=0,esp=0,mas=0,menos=0
    for(const [llave,a]of gr){
     let b=a.filter(t=>t.con),v=a.filter(t=>!t.con)
     const m=b.filter(t=>t[x]).length,n=v.filter(t=>t[x]).length
     con+=b.length;sin+=v.length;pos+=m;neg+=n;esp+=b.length*n/v.length
     const dif=m*v.length-n*b.length
     mas+=+(dif>0);menos+=+(dif<0)
     if(!radio&&!quitarRima&&['kiTe','rima','asir'].includes(x)&&zona!=='todas')L.push({c,zona,x,llave,con:b.length,sin:v.length,pos:m,neg:n,refs:b.map(t=>t.ref).join(' '),control:v.map(t=>t.ref).join(' ')})
    }
    assert(con>0&&sin>0)
    S.push({c,radio,quitarRima,zona,x,estratos:gr.length,con,sin,pos,neg,esperado:f(esp),tasa:f(pos/con),tasaBase:f(esp/con),delta:f((pos-esp)/con),mas,menos})
   }
  }
 }
}
tabla('controlBaseKi',S);tabla('basesKi',L);tabla('ejemplosKi',Q)
