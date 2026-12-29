# ¿Identifica 200 a quien se repite en G?

**B392–B394 · 28 de diciembre de 2026** · [Plan y procedencia](planInformeG.md) · [Lecturas aportadas](correcciones_G_reverso.json) · [Programa](capaG.js) · [Datos de cada posición](capaG.json)

## B392 · La diferencia entre seis y cinco

Se aplicó la tabla de Rodrigo por edición y por grado de confianza sobre copias en memoria. Se validaron las nueve posiciones contra los valores anteriores. Seis cambios tienen confianza alta y tres son probables. Las tres observaciones adicionales y la nota sobre la segmentación de Gv8 #17–19 quedan sin aplicar. 9001 y 9002 son etiquetas locales. La identificación procede de la inspección del modelo del MNHN por el autor del informe, sin una segunda inspección 3D aquí. Gv y Gb designan el mismo reverso. Las columnas D1 y D2 son transcripciones de una sola pieza.

Para un primer grupo que termina en 76, llamamos X a todo lo que precede al 76 dentro de él. Exigimos un tercer grupo simple e identificado. Nunca cruzamos una línea. La condición para Y se indica en cada fila. Contamos los retornos observados y separamos el efecto de la definición, sin repetir la prueba de azar del informe.

| Qué debe volver en el tercer grupo | Antes D1 / D2 | Alta D1 / D2 | Alta + probable D1 / D2 |
|---|---:|---:|---:|
| Primer componente de X | 5 / 4 | 6 / 5 | 6 / 5 |
| X completo | 4 / 4 | 5 / 5 | 5 / 5 |
| X completo y centro Y sin incógnitas | 4 / 4 | 4 / 5 | 4 / 5 |

- En Gv1 #8, D1 escribe `33.10.76 – 43 – 33`. Solo vuelve 33. D2 agrupa de otra manera. Aquí nace el sexto caso de D1.
- Gv2 #9–11 añade `9001.76 – 722.0 – 9001` en D1 y `9001.76 – 722 – 9001` en D2. La flecha dentada reaparece en ambos extremos. El cero es un componente sin identificar. Ni 200 ni un nombre humano son requisitos observables de la repetición.
- Al admitir la lectura probable de Gv8 #34 se obtiene en D1 `4 – 9002 – 4 – 9002` desde #31. Es otra alternancia, sin 76. Ninguna corrección cambia los trece grupos que contienen alguno de los tres números investigados ni sus dos vecinos inmediatos, en cada versión. Son doce grupos con 200 y uno con 13 (`380.13` en Gv8 #2). No hay 110 en este reverso.

## B393 · Separar lo que se repite de lo que cambia

| Posiciones Gv6 | Primer grupo | Centro | Tercer grupo |
|---|---|---|---|
| 8–10 | 280.76 | 200 | 280 |
| 11–13 | 730.76 | 200 | 730 |
| 14–16 | 517.76 | 200 | 517 |
| 17–19 | 222.76 | 62.73 | 222 |

La tabla usa números normalizados. Véanse la [transcripción y calcos](https://www.kohaumotu.org/rongorongo_org/g/gv0406.html) y [Barthel 1958, pp. 58–59](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=69) para variantes y daños. Con esta división 200 **permanece mientras cambian las figuras de los extremos**. Es mejor candidato a un elemento compartido por tres entradas que a la parte que las individualiza. Eso admite una descripción o título común, una fórmula fija o un mismo referente recurrente. La cuarta entrada conserva el marco con otro centro. Al volver 222.76 en #25 sigue 290 y luego 200.1.8. No existe una sustitución controlada 200 ↔ 62.73 con el mismo X.

Hay otra división posible. Si se lee el centro junto con lo que sigue, la lista contiene grupos como `200 – 280`, seguidos de `280.76` al comenzar la relación siguiente. Mover el límite conserva todos los dibujos. El conteo solo no decide si 200 califica a la figura que sigue o enlaza ambas apariciones.

[Davletshin 2012, adenda 3, p. 107](https://journals.openedition.org/jso/pdf/6658) advirtió cuatro trazos en la cabeza de la figura de G a partir de fotografías y propuso distinguirla del 200 común. En [2022, fig. 5 y discusión](https://doi.org/10.15286/jps.131.2.185-220) considera una posible escritura alternativa y admite otro epíteto para el fundador. «Ancestro» y «deidad» dependen allí de una interpretación mitológica. La clasificación numérica usada aquí pierde esos trazos. No permite trasladar ese título a Pr5, Qr5 ni Hr6.

## B394 · Controles fuera de los cuatro casos

En Gv5 #28–30, `630.61.76 – 200 – 48` rompe la regla de que 200 siempre esté entre dos X iguales. En Gv6 #5–7, `2.76 – 200 – 0` queda indeterminado. El primero podría ser parte de una lista más larga con otros límites. No refuta una genealogía por sí solo.

En las demás caras de la matriz se buscaron todos los grupos conocidos terminados en 76 con base y seguidos por el grupo exacto 13, 110, 200 o 62.73. Las dos ediciones recuperan los mismos ocho ejemplos aprovechables, todos en el Bastón.

| Centro | Casos | X | Terceros grupos observados | X completo vuelve |
|---|---:|---|---|---:|
| 13 | 5 | 90 en los cinco | 70, 291, 76, 73.6, 755 | 0 |
| 200 | 3 | 1, 379, 69 | 726, 59, 23 | 0 |
| 110 o 62.73 | 0 | — | — | sin prueba |

En el Bastón los cinco centros 13 dependen de 90 en este marco. En las tres oportunidades de 200 las bases son otras. El cambio de base impide interpretar la diferencia como una sustitución aislada. Aquí se agrupan V13 y 13 por número, sin concluir que tengan la misma lectura. Tampoco se estimó un déficit estadístico a partir de estos ocho casos.

**Reproducción.** Desde la raíz, `node baston/capaG.js I.csv tablets.json --verificar`. Véanse [las instrucciones de los insumos](README.md). Los casos de `retornos` llevan el campo `estricto` y la marca `yEntero`. Las posiciones se cuentan desde uno y se refieren a la línea de cada edición, sin asumir que coincidan entre ellas.
