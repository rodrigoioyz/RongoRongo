# R194 · Las seis vueltas de Ca10 a Ca12

El pasaje más fácil de seguir fuera de la sección lunar es una serie que cambia al hablar del ave. Se repite tres veces en Ca10, dos en Ca11 y una en Ca12. **La voz de Metoro permite distinguir dos maneras de continuar la serie.** Queda por decidir si la talla marcaba esa diferencia con palabras, con imágenes o de otra forma.

## Dónde se repite

Se buscaron tres grupos sucesivos que contuvieran respectivamente 760, 040 y 006. Por separado se buscaron tres segmentos consecutivos con *moko*, *marama* y *kava*. Se admitieron otros elementos en cada posición. En ninguna búsqueda se exigió un ave ni una montaña. En cada línea se emparejaron las apariciones por orden. El inicio de cada intervalo es el número G o W de la tabla. Contando desde allí se ocupan cinco lugares de cada serie.

| Línea | G en D1 y D2 | W | Cuarto grupo | Palabras del cuarto segmento | Quinto grupo | Núcleo del quinto segmento |
|---|---:|---:|---|---|---|---|
| Ca10 | 8 | 9 | 400 | manu rere | 047 | mauga |
| Ca10 | 16 | 19 | 400 | manu rere | 002 | inoino erua |
| Ca10 | 23 | 25 | 430 | manu kara etahi | 047 | mauga |
| Ca11 | 5 | 5 | 400 | manu rere | 047 | mauga |
| Ca11 | 16 | 14 | 430 | ihe manu kara etahi | 047 | mauga |
| Ca12 | 1 | 1 | 430 | manu | 047 | mauga |

Una glosa para seguir la **voz** es «lagarto · luna · kava · ave · monte». La segunda vuelta dice *inoino erua* en el último lugar. Dos vueltas añaden *kara etahi* al ave y el comienzo de Ca12 abrevia esa parte. En Ca10 W19 se añade *oho mai* a *moko*. En Ca12 W3 se registra *rima o kava* donde otras veces figura *te kava*. No sabemos cómo se relacionan los referentes de esos nombres. Convertir la lista en una historia obligaría a inventar quién hace qué.

## Qué queda al salir de esas tres líneas

En las 244 y 338 líneas gráficas de las dos matrices, respectivamente, no aparece otro inicio con ese criterio. Tampoco hay otro inicio oral en las 83 líneas con testimonio. Las seis apariciones son de una misma tablilla y las ediciones comparten la voz. La elección de los tres primeros términos se hizo al ver la serie. Es un cotejo retrospectivo.

Para explorar la generalización se apartaron Ca10, Ca11 y Ca12. Entre las otras 80 líneas con recitado se buscaron 400 y 430 simples. Se tomó una ventana de cuatro puntos porcentuales entre centros de grupo y segmento. Si había más de un segmento con *manu* o el mismo segmento quedaba al alcance de dos grupos candidatos, se dejó el caso como ambiguo. «Otra» designa un segmento con *manu* sin *rere*. Ausencia expresa falta de una pareja cercana y no niega que en esa línea haya aves.

| Edición | Grupo | Casos | Con rere | Otra | Ambiguos | Sin pareja cercana |
|---|---|---:|---:|---:|---:|---:|
| D1 | 400 | 13 | 1 | 4 | 6 | 2 |
| D1 | 430 | 28 | 1 | 3 | 2 | 22 |
| D2 | 400 | 14 | 2 | 4 | 6 | 2 |
| D2 | 430 | 27 | 0 | 4 | 2 | 21 |

En Bv1 G28, por ejemplo, 400 tiene una sola pareja según este criterio, W31, sin *rere* en las dos versiones. En Br2 G15 el 430 queda cerca de W19 con *rere* en D1. En D2 cambia la decisión. Incluso una pareja única bajo esta regla puede competir con otro tipo de ave, como 600 en Br2. La prueba externa no permite convertir 400 en un verbo de vuelo ni 430 en una prohibición de vuelo.

El cambio de 047 por 002 acompaña un cambio de palabra en un único lugar de las seis series. Tampoco prueba una equivalencia fija. La comprobación decisiva sería encontrar en otra pieza el marco de tres grupos y predecir a ciegas sus últimas dos posiciones con un testimonio distinto.

## R206 · Alcance del contraste de vuelo

La asociación entre 400 y *rere* es **local y sin confirmar fuera de la serie**. Manteniendo tres 400, tres 430 y tres menciones de *rere*, hay veinte maneras de distribuir las tres menciones entre las seis posiciones. Las que asignan cero, una, dos o tres menciones a 400 son respectivamente 1, 9, 9 y 1. Una sola reproduce la separación observada. La separación inversa sería igual de llamativa.

Si los seis lugares fueran intercambiables, la probabilidad sería 1/20 en la dirección observada y 2/20 al admitir las dos direcciones. La dirección se observó después de examinar las seis vueltas y las fórmulas están emparentadas. Las cifras describen la tabla y no validan una hipótesis elegida de antemano.

Fuera de la serie, 1 de 13 y 2 de 14 son proporciones sobre **todos** los 400 simples examinados. Entre los que admiten un único emparejamiento no compartido con *manu*, corresponden a *rere* 1 de 5 y 2 de 6, respectivamente. Una ausencia de pareja no es evidencia de que Metoro negara el vuelo.

Desde la raíz se puede ejecutar `node -p "require('./mamari/serieMoko').contrasteLocal()"`. Véanse también [la cuenta de Ca11](numerales.md) y [las 28 líneas con voz y signos separados](vozYSignos.md).

## Comprobación

Ejecutar `node mamari/serieMoko.js` en la raíz del proyecto. La salida incluye todos los candidatos, los índices de las alternativas y los segmentos completos de las seis series. [Código](serieMoko.js) · [Clave oral](vozMamari.md) · [Transliteración](https://kohaumotu.org/rongorongo_org/translit/mamari.html) · [Ca10 en Barthel, p. 194](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=26) · [Ca11 y Ca12, p. 193](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=25) · [Otros contextos del vuelo](vuelo600.md).
