# ¿Es excepcional poder clasificar 209 de 218 entradas?

**B150 · 27 de diciembre de 2026** · [Control fijado antes del cálculo](dosRelatos.md) · [Mínimo observado](clasesYZ.md) · [Programa](calibrarClases.js) · [Los 999 resultados](calibrarClases.json)

Con 208 tipos gráficos en 218 parejas es posible acomodar muchas asociaciones incluso si los emparejamientos concretos se pierden. Se conservó la lista de Y y se reorganizó Z dentro de cada renglón de la inscripción, con sus frecuencias reales. Se rechazó en cada línea cualquier reparto que produjera un Y igual a su Z, como en la muestra literal de partida, donde no hay igualdades. Se volvió a resolver el mínimo exacto para cada réplica con los dos órdenes permitidos.

| Medida | Número de entradas en conflicto |
|---|---:|
| Bastón | 9 |
| Media de las 999 reorganizaciones | 11,12 |
| Mediana | 11 |
| Cuantiles empíricos de 2,5 % y 97,5 % | 8 y 14 |
| Menor y mayor coste simulados | 6 y 16 |

En 171 de las 999 muestras fue posible igualar o mejorar el ajuste observado. Con la corrección de una unidad, **p unilateral = 0,172**. La semilla es 27122026. El programa usa permutaciones uniformes con rechazo en cada línea y conserva los mínimos en orden de cálculo.

**Dos conclusiones que conviene separar.** Es imposible sostener una única división perfecta entre nombres y designaciones en los 218 tríos. Cuando se permiten excepciones, la cantidad de aciertos que llega a obtener esa división tampoco destaca frente al control propuesto. La cifra 209/218 no estima la frecuencia de personas únicas ni la probabilidad de que las dos figuras designen al mismo individuo.

Esta prueba no exige que la escritura sea aleatoria, no compara con todas las gramáticas concebibles y no transforma la ausencia de señal en evidencia de dos personas. Presupone que los Z de cada línea son intercambiables para el control, no que lo sean en la inscripción real.

`node baston/calibrarClases.js I.csv --verificar`
