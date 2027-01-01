'use strict'
// B963. Reutiliza paneles de B952. Dos clasificaciones independientes de la cabeza.
const {tabla,assert}=require('./base.cjs'),{leer,imagen,git}=require('./calcosMoko.cjs')
const {datos}=require('./cierresIhe.cjs'),{D,voz}=require('./marcos226.cjs')
const notas=['XFPFFP FPPPFP PFPFPF PPPFPF PPPPPP FPFPFP PFPPPP XPPPUF PPPPPP XPPFPU PPPFXP PXPPFP PPFPFP UPFFFP PFFPXU','XFPFFP FPPPFP PFPFPF PPPFPF PPPPPP FPFPFP PFPPPP XPPPUF PPPPPP XPPFPU PPPFXP PUPPFP PPFPFP UPFFFP PFFPXU'].map(t=>t.replace(/ /g,''))
const A=leer('gesto226').map(([panel,pos,id,ref,raw,centro,pierna,pie,mano,aleta,,,,,hash],j)=>{
 const a=notas[0][j],b=notas[1][j],cabeza=a===b?a:'U',W=+centro
 assert.equal((+panel-1)*30+(+pos-1),j);assert.equal(git(imagen(ref)),hash)
 const {y}=D.find(t=>t.id===id)
 const z={panel,pos,id,ref,raw,W,a,b,cabeza,pierna}
 for(const [nombre,re]of Object.entries({oho:/\boho\b/,rere:/\brere\b/,reposo:/\b(noho|moe)\b/,tagata:/\btagata\b/,familia:/\b(atariki|tahina|matua|nuahine)\b/})){
  const p=y.flatMap((w,k)=>re.test(voz(w))?[Math.abs(k+1-W)]:[])
  z[nombre]=p.length?Math.min(...p):999
 }
 return z
})
const S=[],T=[]
for(const radio of [2,1,0])for(const zona of ['todas','sinCa2','sinB','aislado'])for(const h of ['P','F','X','U','*'])for(const l of ['E','B','U','*']){
 const rows=A.filter(t=>(h==='*'||t.cabeza===h)&&(l==='*'||t.pierna===l)&&(zona==='todas'||zona==='sinCa2'&&t.id!=='Ca2'||zona==='sinB'&&t.id[0]!=='B'||zona==='aislado'&&t.raw==='226'))
 if(rows.length)S.push({radio,zona,h,l,n:rows.length,...Object.fromEntries(['oho','rere','reposo','tagata','familia'].map(k=>[k,rows.filter(t=>t[k]<=radio).length]))})
}
// Estimar el desfase sin usar el grupo central. Contar coincidencias de vecinos numéricos completos.
for(const {id,g} of datos('D2')){
 const G=D.find(t=>t.id===id).g
 for(const [j,t]of g.entries())for(const x of [226,326])if(t.xs.includes(x))for(const radio of [3,2,4]){
  const K=G.flatMap((u,i)=>{
   if(Math.abs(t.g-u.g)>4)return []
   const vecinos=[]
   for(let k=-radio;k<=radio;k++)if(k&&g[j+k]&&G[i+k]){
    const a=g[j+k],b=G[i+k]
    if(a.corte!==t.corte||b.corte!==u.corte)continue
    if(a.xs.every(v=>v>0&&v!==128&&v<999)&&a.xs.join('.')===b.xs.join('.'))vecinos.push(k)
   }
   return [{u,vecinos,n:vecinos.length}]
  })
  const n=Math.max(...K.map(t=>t.n)),p=K.filter(q=>q.n===n),a=K.find(q=>q.u.g===t.g)
  const elegido=n>=2&&p.length===1&&p[0].vecinos.some(k=>k<0)&&p[0].vecinos.some(k=>k>0)?p[0].u:null
  T.push({id,x,radio,d2:t.ref,antes:a?.u.ref||'-',vecinosAntes:a?.n??'-',n,mejores:p.map(t=>t.u.ref+':'+t.vecinos.join(',')).join('|'),elegido:elegido?.ref||'-',literal:elegido?.raw||'-',cabeza:A.find(z=>z.ref===elegido?.ref)?.cabeza||'-',con226:elegido?+elegido.xs.includes(226):'-'})
 }
}
module.exports={A,T}
if(require.main===module){
 tabla('cabezas226',A);tabla('perfil226',S);tabla('desfase226',T)
}
