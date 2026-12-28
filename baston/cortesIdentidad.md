# ¿Se unen los dos nombres? ¿De qué lado queda 076?

**B157 · 27 de diciembre de 2026** · [Programa](cortesIdentidad.js) · [Todos los emparejamientos](cortesIdentidad.json) · [Calco de origen y atribución](calcosIdentidad.md) · [Coordenadas de los doce detalles](calcosIdentidad.js)

[B149](cotejoClases.md) exigía conservar los grupos. Esa selección por construcción omitía cambios de división. Esta vez se buscaron las **cifras en el mismo orden** desde el inicio de X hasta el final del inicio siguiente. Se respetaron el borde inicial, el final de Z y el final del inicio siguiente. Se permitió [0] entre Z y el inicio siguiente solo para barra común, como en B149. Se exigió una ubicación única por línea homóloga en cada matriz, con independencia de cómo se cortaran los grupos interiores. Quedaron 174 de 218 tríos. Los otros 44 no entran en el denominador. Los campos X, Y y Z siguen la división de I.csv.

| Contacto entre componentes | Un mismo grupo en D1 | Un mismo grupo en D2 | Distinto criterio entre ediciones |
|---|---:|---:|---|
| Última parte de X y 076 | 174 | 171 | I3#15, I7#96, I12#29 |
| 076 e inicio de Y | 0 | 2 | I3#15, I7#96 |
| Final de Y e inicio de Z | 0 | 1 | I4#106 |

La selección original pide X.076 unido e Y y Z separados en I.csv. La concordancia con una matriz emparentada es esperable. Estas proporciones miden la estabilidad de la división elegida frente a otra transcripción. No estiman la frecuencia de uniones en todo el Bastón. D1, D2 y los detalles del [dibujo de Barthel](https://commons.wikimedia.org/wiki/File:Barthel_I.png) representan el mismo objeto.

## I4#106 · 009.076 – 002 – 254

![Hilera de tres círculos y figura simétrica inmediatamente antes de la barra de I4](marcas/I4-002-254.png)

D1 Ia04#106 separa 002 y 254. D2 Ia8#101 los agrupa. En el calco hay un espacio blanco estrecho entre la columna de tres círculos y la figura simétrica anterior a la barra. Hay rayado de deterioro hacia el inicio de la entrada. La posición anterior a la barra y el 090.076 siguiente permiten reconocer el pasaje. Una sola discrepancia editorial sin nombre identificado no aporta una equivalencia entre dos nombres.

## I3#15 · 700.076 – 430y – 002

![Dos perfiles de pez, el segundo con una prolongación, y figura siguiente antes de la barra](marcas/I3-076-430.png)

En D2 Ia9#15 se lee la partición `700 | 076.430 | 002`. En el dibujo el trazo ascendente está unido por abajo al segundo perfil de pez y se separa de la figura siguiente. El dibujo respalda el corte de D1 en este punto.

## I7#96 · 084.076 – 670 – 700

![La terminación ascendente en I7 seguida de la figura contigua al pez](marcas/I7-076-670.png)

D2 Ia5#96 agrupa `084 | 076.670 | 700`. En el dibujo puede seguirse la curva de la izquierda hasta la parte inferior de la terminación, con espacio antes de la figura siguiente. Como en I3, un cambio de codificación no es por sí solo una segunda construcción escrita.

## I12#29 · 090.076 – 530 – 090f

![Detalle de I12, con dos formas estrechas a la izquierda del signo central y una barra a su derecha](marcas/I12-076-530.png)

D2 Ia14#29 separa 076 de ambos lados. Aquí es particularmente difícil decidir el límite por contacto. En el calco, la zona inferior entre la terminación y el signo central contiene varios trazos muy próximos. Se conserva la discrepancia sin zanjarla por interpretación.

**Consecuencia.** La posición de 076 con X es estable en la mayoría de los casos comparables. La estabilidad material no distingue una acción de un marcador de relación. La separación de Y y Z tampoco distingue dos personas de dos expresiones sobre una sola. Habría que identificar un referente o una acción por otro medio.

`node baston/cortesIdentidad.js I.csv --verificar`
