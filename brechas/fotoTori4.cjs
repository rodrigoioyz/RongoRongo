'use strict'
// B739. Extracción local de la figura 7. No descarga ni publica imágenes.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const hash=b=>require('node:crypto').createHash('sha256').update(b).digest('hex')
const source='https://www.readkong.com/static/21/42/21424504af331f41658fdc8bb34fd3ba/i-5.jpg'
const digest='725c24b018cd90c9d0a2e340cfccadc7c0e286bc03f71a58e899648be2d835b3'
const box={left:318,top:0,width:292,height:378}
const bands=[[158,191],[187,218],[214,246],[241,274],[268,302]]
const rowBox=i=>({left:324,top:bands[i-1][0],width:278,height:bands[i-1][1]-bands[i-1][0]})
function read(file){
 const b=fs.readFileSync(file)
 assert.equal(hash(b),digest,'Se necesita la lámina de 610 × 823 de la ficha B739. Otra versión requiere calibrar coordenadas.')
 return b
}
async function extract(file,out){
 const sharp=require('sharp'), b=read(file), m=await sharp(b).metadata()
 assert.deepEqual([m.width,m.height],[610,823])
 fs.mkdirSync(out,{recursive:true})
 for(let i=0;i<=5;i++){
   const rect=i?rowBox(i):box
   const name=i?'F'+i:'Tori4_Solsvik_2016_fig7'
   const img=await sharp(b).extract(rect).png().toBuffer()
   const src=await sharp(b).extract(rect).removeAlpha().raw().toBuffer()
   const dst=await sharp(img).removeAlpha().raw().toBuffer()
   assert(src.equals(dst),'Diferencia en píxeles de '+name)
   fs.writeFileSync(path.join(out,name+'.png'),img)
   console.log(name,rect.width,rect.height,hash(dst))
 }
}
if(require.main===module){
 if(!process.argv[2]||!process.argv[3])throw Error('node brechas/fotoTori4.cjs i-5.jpg SALIDA')
 extract(process.argv[2],process.argv[3]).catch(e=>{console.error(e);process.exitCode=1})
}
module.exports={read,source,digest,box,bands,rowBox,hash,extract}
