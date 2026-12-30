'use strict'
const {sitios,assert,fmt,seq}=require('./base.cjs')
const fs=require('node:fs'),path=require('node:path')
const lista=[...sitios('T')]
const toma=(id,pred)=>{const a=lista.filter(z=>z.id===id&&pred(z));assert.equal(a.length,1);return a[0]}
const tinta='#142c42',gris='#435c69',azul='#185488',verde='#006457',oro='#8d4a17'
const s=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 816" width="1100" height="816" role="img" aria-labelledby="tt dd">',
 '<title id="tt">Tahua, Q y la posición de 001</title>',
 '<desc id="dd">Cuatro componentes después de 095. Comparación del tramo entre 007 y 034 en las líneas octavas de P y Q y de la laguna en H.</desc>']
const rect=(x,y,w,h,color)=>s.push('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+color+'"/>')
const txt=(x,y,z,n=20,col=tinta,b=400,centrar=false)=>s.push('<text font-family="Arial, sans-serif" x="'+x+'" y="'+y+'" font-size="'+n+'" font-weight="'+b+'" fill="'+col+'" text-anchor="'+(centrar?'middle':'start')+'">'+z+'</text>')
rect(0,0,1100,816,'#fafbf9')
rect(0,0,1100,8,verde)
txt(42,48,'RONGORONGO     /     TAHUA Y SAN PETERSBURGO',15,verde,700)
txt(42,92,'Qué cambia después de 028–095',36,tinta,700)
txt(42,125,'Cada columna representa un componente de la transcripción T. Los puntos indican unión en un grupo.',19,gris)
const xs=[46,143,345,485,625,765,880]
;['Línea','Grupo anterior','+1','+2','+3','+4','Después'].forEach((t,k)=>txt(xs[k],172,t,17,gris,700,k>=2&&k<=5))
;['Ab2','Qr8','Qv3','Qv4'].forEach((id,j)=>{
 const {a,i,tramo}=toma(id,z=>z.v(0)===95&&z.v(-1)===28)
 const y=185+j*53
 rect(40,y,1020,51,j%2?'#f0f4f5':'#e8eef1')
 txt(46,y+33,id,21,tinta,700)
 txt(143,y+33,tramo(-1,0),21,azul,700)
 for(let d=1;d<=4;d++){
  const t=a[i+d],x=xs[d+1]
  if(t.x===1)rect(x-68,y,136,51,'#c6e9dc')
  txt(x,y+33,(t.k>1?'.':'')+t.f,22,t.x===1?verde:tinta,t.x===1?700:400,true)
 }
 txt(880,y+33,['.010','607.074f','Duda','Laguna'][j],20,j>1?oro:gris)
})
txt(44,430,'R  ·  Rb1',19,oro,700)
txt(145,430,'028.095f   →   642   →   043:001?   →   065V   →   001',20,oro)
txt(44,460,'La primera lectura de 001 en R es dudosa. En Ab2 el recuento depende de separar 300, 074fy y 021.',18,gris)
rect(40,490,1020,2,'#c2d0d4')
txt(42,537,'Entre 007 y 034',29,tinta,700)
txt(42,570,'En Pr8 los dos números son contiguos. Qr8 contiene once componentes entre ellos.',19,gris)
const q=toma('Qr8',z=>seq(z.a,z.i,[7,93,306])),p=toma('Pr8',z=>seq(z.a,z.i,[7,34])),h=toma('Hr9',z=>seq(z.a,z.i,[7,93]))
assert.equal(q.v(12),34)
;[[p,'sin componentes intermedios','034'],[q,q.tramo(1,11),'034d'],[h,'093j y zona ilegible','?']].forEach(([t,m,f],j)=>{
 const y=593+j*49
 rect(40,y,1020,47,j===1?'#dcebe8':'#eaf0f2')
 txt(48,y+31,t.id,21,tinta,700)
 txt(160,y+31,t.t.f,20,azul,700,true)
 txt(575,y+31,m,20,j===1?verde:gris,j===1?700:400,true)
 txt(1008,y+31,f,20,j===2?oro:azul,700,true)
})
txt(42,780,'La posición compartida permite comparar los pasajes. La pronunciación y el significado siguen abiertos.',18,gris)
s.push('</svg>')
const out=s.join('\n')+'\n',pout=path.join(__dirname,'lamina.svg')
if(process.argv.includes('--verificar')){
 assert.equal(fs.readFileSync(pout,'utf8').replace(/\r\n/g,'\n'),out)
 console.log('OK lamina.svg')
}else fs.writeFileSync(pout,out)
