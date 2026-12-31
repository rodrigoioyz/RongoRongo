'use strict'
// B860. Búsqueda exploratoria posterior a B855. No equiparar W y G.
const {tabla}=require('./base.cjs')
const {tramo,tramos}=require('./restarNombre.cjs')
const {filas,glosa,grupos}=require('./tupu.cjs')
const {ed}=require('./tercera003.cjs')
tramo('Er3',6,6,5,5,'otro tupu en la misma linea',1)
tramo('Er3',23,27,18,21,'toki y figura con toki',2)
tramo('Er5',23,27,24,27,'dos maitaki')
tramo('Ev5',14,19,25,21,'kiore en los dos extremos',1)
tramo('Er6',20,23,15,16,'sin tupu')
tramo('Er7',38,41,34,35,'sin tupu',1)
tramo('Ab2',92,92,87,87,'cierre de linea',1)
tramo('Ab4',3,3,3,3,'inicio')
tramo('Er6',9,10,8,8,'sin derivado')
tramo('Er6',13,16,11,12,'con derivado')
tramo('Er5',30,32,29,31,'henua y mauga')
tramo('Er8',44,47,32,34,'cierre',1)
tramo('Aa6',15,17,13,15,'ika')
tramo('Ab5',82,85,63,66,'tupu haki',1)
tramo('Br10',18,21,16,19,'sin tupu, T y D1 separan el 076 final en G20')
tramo('Bv2',49,52,41,43,'sin tupu',-2)
tramo('Ca8',23,25,27,30,'cierre',-4)
tramo('Cb2',1,4,1,3,'inicio')
tramo('Ca14',18,20,19,21,'primeros dos honu',-2)
tramo('Ca14',28,28,30,30,'ultimo honu',-3,-1)
const posesivos=[],control=[]
for(const {id,y,freq} of filas)y.forEach((a,i)=>{
 if(!a.some((x,j)=>[15,62].includes(x)&&a[j+1]===41))return
 const d={id,W:i+1,oral:glosa(a),tupu:+a.includes(125)}
 for(const c of ed)d[c]=freq[c][76]||0
 posesivos.push(d)
})
for(const c of ed)for(const clase of ['076','280','431_631','431_631_solos','430'])for(const muestra of ['Keiti','otras']){
 const a=filas.filter(t=>(t.id[0]==='E')===(muestra==='Keiti'))
 const tiene=t=>clase==='431_631_solos'?grupos(t.id,c).some(u=>u.n===1&&[431,631].includes(u.x)):clase.split('_').some(x=>t.freq[c][+x])
 const con=a.filter(tiene),sin=a.filter(t=>!tiene(t)),n=L=>L.filter(t=>t.tupu).length
 control.push({c,clase,muestra,con_tupu:n(con),con_total:con.length,sin_tupu:n(sin),sin_total:sin.length,positivas:con.filter(t=>t.tupu).map(t=>t.id).join(' ')||'-',negativas:con.filter(t=>!t.tupu).map(t=>t.id).join(' ')||'-'})
}
tabla('cuerpoVentanas',tramos)
tabla('cuerpoPosesivos',posesivos)
tabla('cuerpoControl',control)
