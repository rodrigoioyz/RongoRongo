# El 076 dentro de 150 y el pasaje más próximo a I6

**B254–B255 · 28 de diciembre de 2026** · [Origen de la alternativa](formas021.md) · [Código](inicio150.js) · [Posiciones y escenarios](inicio150.json)

## B254 · 150 no es automáticamente 070.076

[Barthel, p. 162, nota 6](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=172) describe 150 como una inserción de 076 dentro de 070. La descripción de cómo se construye una figura no establece si la inserción desempeña la misma función que una terminación. En efecto, la [línea I9](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=83) tiene 150.076 con otra terminación. Las dos matrices dan además 150 autónomo en I4, I6, I12 e I13 y 070.076 en I8, I13 e I14. Son lugares distintos. Se conserva la notación original.

Se añade una sola alternativa al inicio de [B238](puesto087.md), tratar el **150 autónomo** como comienzo. No se altera el de 150.076 que ya se reconocía. Se usa la última barra compartida anterior, con los grupos legibles que preceden al centro.

| Criterio | I4 | I5 | I6 | I8 | I13 | ¿Permanece el cruce de I6 e I8? |
|---|---:|---:|---:|---:|---:|---|
| 076 después de otra base, incluso interno | 2 | 2 | 2 | 1 | 1 | Sí |
| El mismo y 150 autónomo | 2 | 2 | 3 | 1 | 1 | No |
| Solo 076 final | 2 | 2 | 1 | 1 | 1 | No |
| Solo 076 final o 150 autónomo | 2 | 2 | 2 | 1 | 1 | No |

El 1 de I6 en la tercera fila significa primer **inicio admisible por esa regla**, dos grupos después de la barra. No significa que la preceda la barra. La [inversión de dos comienzos](cruce755.md) exige que 755.076.075 sea un inicio y 150 no lo sea. Que I4, I5 e I6 sean **interiores**, con varios campos legibles antes del compuesto, no depende de esta decisión.

Al volver a medir solo el efecto de esta alternativa sobre [el control sin los cinco triples](barrasPares.md), con 076 final o 150 quedan 24/26 entradas de tres grupos tras barra y 28/44 en interior. Con la regla amplia y 150 son 24/26 y 29/44. La diferencia general de longitud resiste mejor que la identidad del segundo comienzo de I6.

## B255 · Dos signos de diferencia en el contraste más cercano

Ocultando todo el grupo intermedio y buscando 150 seguido a dos posiciones de 087 o 087.078 se recuperan solo dos lugares en cada matriz.

| Lugar | Izquierda | Centro revelado | Derecha | A continuación en el CSV |
|---|---|---|---|---|
| [I4 #115](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=81) | 150 | 090.076 | 087.078 | 090.076 |
| [I6 #53](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=82) | 150 | 021:090.076 | 087 | 755 |

En el sentido opuesto de búsqueda, 150 y uno de los dos centros también recuperan exactamente esos dos lugares. Son los mismos testimonios. Al exigir 087 simple solo queda I6. En el impreso digitalizado aparece una duda entre 021 y 090 de I6. El grupo que sigue a 087.078 en D2 ya no conserva 076. El programa reúne los cinco centros de ambas formas ante 087 o 087.078 para localizar los demás casos.

La regularidad compartida es 150, un grupo basado en 090 con 076 y una figura basada en 087. En una versión hay un elemento adicional en 087 y en la otra lo hay en 090. El único 087.078 impide demostrar que 021 sustituya a 078. La base de 087 puede mantenerse aunque 021 falte. Es uno de los mejores motivos para conservar los componentes y abstenerse de traducir el círculo por la palabra asociada a su vecino.

## Control de sección que todavía falta

El [estudio de partida, apartado del corte](Informe_Baston_Y.md) fijó un corte después de seis líneas en el orden I11 a I1 y luego I14 a I12. I6 e I8 quedan en la primera sección e I4, I5 e I13 en la segunda. Hay casos interiores y tras barra en **cada sección**, aunque los interiores coinciden con un tramo local de tres renglones. Para comprobar si ese control depende de la selección de los propios signos, recalcular los costes de corte tras retirar los grupos con 021, 087, 090 o 076 por separado y en conjunto. Examinar también el corte tras cuatro líneas, segunda opción del estudio de partida, y excluir I6 para ver qué se pierde si su lectura es dudosa.

Ejecutar `node baston/inicio150.js I.csv tablets.json --verificar`. El programa no modifica las entradas fuente.
