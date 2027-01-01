'use strict'
// B925. Galería de comprobación con la misma numeración de las láminas originales.
const {a}=require('./calcosMoko.cjs')
const {guardar}=require('./base.cjs')
const raiz='https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/'
let gal=['# B925 · Prueba visual de los 89 calcos','',
 'Se puede repetir la inspección antes de abrir la clave. Conviene tapar mentalmente la cabeza y seguir cada pierna desde la unión con el tronco. Anota J si las puntas regresan hacia el centro como dos ganchos enfrentados, X si se extienden hacia los lados y U si no se puede decidir. Cuando hay más de un cuerpo sin uno principal claro, usa U. Después revisa los brazos por separado.', '',
 'El orden corresponde a las tres láminas de la prueba. Para que quepan en pantalla se muestran cuatro ejemplos por fila. Los tamaños originales varían. Los enlaces de imagen identifican las referencias, así que se recomienda abrirlos después de anotar las decisiones. Fuente de los calcos, [repositorio de George Blaney](https://github.com/gpblaney/rongorongo/tree/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data).','']
for(let j=0;j<3;j++){
 gal.push('## Lámina '+(j+1),'','| | | | |','|:---:|:---:|:---:|:---:|')
 const bloque=a.slice(j*30,j*30+30)
 for(let k=0;k<bloque.length;k+=4){
  const partes=bloque.slice(k,k+4).map(t=>'**'+t.n+'** <br> ![Figura '+t.n+']('+raiz+t.ref[0]+'/'+t.ref+'.png)')
  while(partes.length<4)partes.push(' ')
  gal.push('| '+partes.join(' | ')+' |')
 }
 gal.push('')
}
gal.push('## Clave de lectura','','[Ficha inicial](fichaMoko.tsv) · [Segundas lecturas](segundaMoko.tsv) · [Apertura de los códigos](calcosMoko.tsv) · [Interpretación y límites](guia76.md)','',
 'Los rótulos de catálogo proceden de RRC. El código 6.200.6 identifica la familia elegida como control visual. Solo [el cotejo con la otra edición](vecinosMoko.tsv) permite decir si una posición está rotulada 214 en D2.','')
guardar('galeriaMoko.md',gal.join('\n'))
