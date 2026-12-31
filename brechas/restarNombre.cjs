'use strict'
// B857. Ventanas de contraste elegidas por contenido y orden, no alineación aprendida.
const {tabla,assert}=require('./base.cjs')
const {ed}=require('./tercera003.cjs')
const {filas,grupos,glosa}=require('./tupu.cjs')
const tramos=[]
function tramo(id,w,z,g,h=g,nota='',dt=0,dd=0){
 const r=filas.find(t=>t.id===id),y=r.y.slice(w-1,z)
 assert(y.length===z-w+1,id)
 const fila={id,W:w+'-'+z,oral:y.map(glosa).join(' | '),tupu:y.flat().filter(x=>x===125).length,nota}
 for(const c of ed){
  const a=grupos(id,c),d=c==='D2'?dd:c==='RRC'?0:dt,b=[]
  for(let j=g;;j+=Math.sign(h-g)){
   const t=a.find(t=>t.g===j+d)
   assert(t,id+' '+c+' '+j)
   b.push(t.g+'='+t.raw)
   if(j===h)break
  }
  fila[c]=b.join(' ')
 }
 tramos.push(fila)
}
module.exports={tramo,tramos}
if(require.main===module){
for(let j=1;j<=14;j++)tramo('Ev7',46-j,46-j,j,j,j<=9?'desde el final':'extension tentativa')
for(const [w,g] of [[4,4],[13,15],[29,33]]){
 tramo('Ca11',w,w,g,g,'madera y agua')
 if(w!==29)tramo('Ca11',w+1,w+5,g+1,g+5,'anclas posteriores')
}
tramo('Ca11',19,21,21,23,'primer hokohuki')
tramo('Ca11',22,24,24,27,'segundo hokohuki')
tramo('Ca11',25,27,28,31,'tercer hokohuki')
tramo('Ca4',1,1,1)
tramo('Ca4',2,3,2,2,'dos W en un grupo')
tramo('Ca4',4,4,3)
tramo('Ca4',20,22,17,18,'omite un limite interno')
tramo('Ca4',23,24,19,20)
tramo('Ca4',27,29,23,25)
tramo('Ev4',33,37,17,13,'control de rakau')
tramo('Bv4',37,37,29,29,'hua',1)
tramo('Bv4',38,39,30,30,'ika y haga',1)
tramo('Bv4',40,40,31,31,'tupu',1)
tramo('Bv4',41,44,32,33,'mau',1)
tramo('Bv5',15,16,12,13)
tramo('Bv5',39,40,32,33)
tramo('Bv6',28,29,24,25)
tramo('Cb6',20,20,19,19,'moko y hokohuki',1)
tramo('Cb6',21,21,20,22,'deterioro o lectura incierta',1)
tramo('Cb6',26,26,27,28,'moko y hokohuki',1)
tramo('Cb6',27,27,29,29,'kihikihi',1)
tramo('Cb1',1,5,1,5,'arranque')
tramo('Cb1',9,9,9,9,'solo posicion ordinal',1)
tramo('Br7',39,41,34,36,'raa a ambos lados',-1)
tramo('Bv6',13,18,12,16,'dos nuku y erua toga en la ventana')
const control=[]
for(const c of ed)for(const filtro of ['todas','sin_kihikihi'])for(const x of [4,30,35,76])for(const z of [125,176]){
 const L=filas.filter(t=>filtro==='todas'||!t.kihikihi)
 const a=L.filter(t=>t.freq[c][x]),b=L.filter(t=>!t.freq[c][x])
 const n=L=>L.filter(t=>t.y.flat().includes(z)).length
 control.push({c,filtro,x,voz:glosa([z]),con:n(a),total_con:a.length,sin:n(b),total_sin:b.length})
}
tabla('tupuContrastes',tramos)
tabla('tupuHokohuki',control)
}
