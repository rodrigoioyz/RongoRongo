'use strict'
// B982. Repetición a distancia dos en voz y escritura, sin seleccionar una preposición fija.
const {tabla,assert}=require('./base.cjs'),{datos}=require('./cierresIhe.cjs'),{glosa}=require('./tupu.cjs'),{ed}=require('./tercera003.cjs')
const A=[],B=[],C=[],R=[]
const p=/\b(ki|ma|i|o) te (.+)$/
const limpia=s=>s.replace(/(^|[.:])0+(?=\d)/g,'$1')
for(const c of ed){
 for(const {id,y,g}of datos(c)){
  const G=[],W=y.map(glosa)
  for(let i=0;i+3<g.length;i++){
   const b=g.slice(i,i+4),s=b.map(t=>limpia(t.raw))
   if(s[0]===s[1]||s[0]!==s[2]||s[1]!==s[3]||b.some(t=>t.corte!==b[0].corte||!t.xs.every(x=>x>0&&x<999&&x!==128)))continue
   const r={c,id,ref:b[0].ref,fin:b[3].ref,uno:s[0],dos:s[1],pos1:b[1].W,pos2:b[3].W}
   G.push(r);A.push(r)
  }
  for(let j=0;j+2<W.length;j++){
   const a=W[j].match(p),b=W[j+2].match(p)
   if(!a||!b||a[1]===b[1]||a[2]!==b[2])continue
   const r={id,W1:j+1,W2:j+3,antes:W[j-1]||'-',a:W[j],entre:W[j+1],b:W[j+2],nombre:a[2]}
   if(c==='T')B.push(r)
   for(const z of G){
    const delta=Math.max(Math.abs(z.pos1-j-1),Math.abs(z.pos2-j-3))
    C.push({...z,...r,delta})
   }
  }
 }
 for(const radio of [0,1,2,3,5]){const v=C.filter(t=>t.c===c&&t.delta<=radio)
  R.push({c,radio,motivos:A.filter(t=>t.c===c).length,alternancias:B.length,pares:v.length,lineas:new Set(v.map(t=>t.id)).size,ejemplos:v.map(t=>t.ref+'~'+t.W1+'='+t.nombre).join('|')||'-'})
 }
}
assert(C.some(t=>t.id==='Ab6'&&t.dos==='74'))
tabla('motivosXY',A);tabla('alternanPrep',B);tabla('coincideXY',C);tabla('radioXY',R)
