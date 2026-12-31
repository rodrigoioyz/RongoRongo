# B774 · Dos repeticiones en P y una corrección sobre la misma madera en D

31 de diciembre de 2026 · [Guía](guia69.md) · [Programa](serieTres.cjs) · [Todos los candidatos](serieTres.tsv) · [Equivalencias con T](serieTresT.tsv) · [Db6](testigoDb6.tsv)

## Seis figuras, una sola mano

[B771](reservaRRC.md) identificó una diferencia entre 600 y 003 en la línea recto 3 de H, P y Q. Para comprobar si el mismo testigo trata siempre igual esa combinación se buscaron en [RRC](marcos009.md) **las dos vueltas del pasaje**, sin exigir que 003 se una al mismo vecino. El entorno anterior es 450.52u seguido de 381.8.3 o de 8.381.3. Las dos vueltas difieren en lo que sigue. En la primera viene 430 y en la segunda empieza 381.

| Testigo | Primera vuelta RRC | Segunda vuelta RRC | Primera y segunda en T |
|---|---|---|---|
| H | [Hr3-042](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr3-042.png) 600.3 | [Hr3-048](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr3-048.png) 600.3 | Hr3:42 y 48, ambas 600.3a |
| P | [Pr3-034](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr3-034.png) 600 → [Pr3-035](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr3-035.png) 3.430 | [Pr3-039](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr3-039.png) **600.6.3** | Pr3:35–36, 600a → 3a.420ay. En Pr3:41, **606a.3a** |
| Q | Qr3-030 600.3 | [Qr3-036](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr3-036.png) 600.3 | Qr3:30 y 36, ambas 600.3a |

En el segundo dibujo de P se ve el brazo desde el cuerpo del ave hacia la derecha y los dedos junto a la serie de trazos. En los otros dibujos de esa vuelta las alas están bajas. RRC descompone el gesto en un 6 y T usa un número para el conjunto. Los tres campos de la segunda vuelta tienen confianza 4 en RRC. En la primera, Pr3-034 carece de valor publicado. También hay discrepancias en la transcripción de los elementos anteriores y siguientes.

La segunda vuelta **no exige** la mano en H ni Q. Tampoco la exige el contacto de 600 con 003 dentro de una ligadura, que ocurre cuatro veces en H y Q sin ella. En P se modifican tanto la postura como la agrupación en relación con la primera vuelta. Esto es compatible con una variante gráfica o con una distinción local. No decide entre las dos.

## Control de la hipótesis de una acción manual

[Valério (2024), fig. 10.5 y pp. 206–207](https://doi.org/10.1093/oso/9780198908746.003.0011) plantea una mano facultativa como indicio semántico de una acción manual en 40(:6).3. Al comienzo de otra serie, RRC escribe 40.3 en [Av3-005](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Av3-005.png) y 40.6.3 en [Hr3-029](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr3-029.png), [Pr3-022](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr3-022.png) y Qr3-017, antes de 50.3. La forma precisa de la mano no es uniforme. T da 040.003a en Ab3, 6:42.3a en H y Q y **61y:42.3a** en P. Comparar las etiquetas generales sin ver la figura borraría esta última diferencia.

En Pv3-013 y Qv3-046, P y Q también escriben 40.3 sin la mano entre 60 y un grupo que empieza por 25. Por tanto, la presencia en recto 3 no es una convención obligatoria de esas tablillas para 040 y 003. El ave aporta un segundo cuerpo gráfico para contrastar la hipótesis. No tenemos una glosa independiente que asigne una tarea manual a la segunda ave de P.

## Control del soporte

En Db6:2–3 la transcripción T ofrece 006 → 009. [Lastilla y colaboradores, fig. 17, pp. 509–510 y §4.2.8](https://cris.unibo.it/retrieve/693a1397-b798-41be-916a-67c2c791f435/Ferrara_Modelling_%20the_Rongorongo.pdf#page=14) revisaron la Échancrée con un modelo 3D. Proponen **055 separado de 009** por el zigzag y las vueltas del trazo. En Db6:6 dejan 006/055. [Visor del proyecto INSCRIBE](https://www.inscribercproject.com/%C3%89chancr%C3%A9e_-_Tablet_D.php).

En este caso no hay dos versiones antiguas. Es el mismo objeto y cambia la lectura moderna. Sería un error contar el paso de 006 a 055 como una palabra que el escriba omitió. Tampoco autoriza a fusionar todas las manos del corpus.

## Reproducción

Ejecutar `node brechas/serieTres.cjs cotejo --verificar`. El inventario retiene los grupos completos 40 o 600 con o sin 6 y terminados en 3. También enumera la base con o sin 6 cuando el grupo siguiente empieza por 3. Estos últimos son candidatos de secuencia, no necesariamente ligaduras. En el cotejo se localizan a mano los campos T y se conserva la puntuación de cada registro. El guion indica falta de vecino y NA falta de confianza publicada. La revisión de Db6 se transcribió del artículo, no se hizo un escaneo nuevo.
