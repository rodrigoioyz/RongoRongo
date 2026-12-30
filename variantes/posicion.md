# B647 · 001 y 001t entre vecinos idénticos en una misma línea de P

29 de diciembre de 2026 · [Serie de segmentación](../segmentacion/README.md) · [Protocolo](plan.md)

La señal secundaria de [B643](entorno.md) es compatible con una decisión de espacio. El contraejemplo más informativo aparece en Pr3. En siete grupos consecutivos se lee la siguiente secuencia, conservando las letras de la transcripción.

| Campo | 12 | 13 | 14 | 15 | 16 | 17 | 18 |
|---|---|---|---|---|---|---|---|
| Pr3 | 062y.006 | **001** | 062y.006 | **001t** | 062y.006 | 001t | 020.064 |

La posición 13 y la 15 comparten **ambos grupos exteriores completos** dentro de la misma línea. La diferencia de t no necesita un cambio de objeto ni de fórmula local. Los dos entornos se solapan. No deben contarse como dos ensayos independientes. Qr3 presenta tres 001 sin letra entre las repeticiones de 062.006 y el grupo siguiente. En Hr3 los dos primeros son 001 sin letra y el tercero no se admite en el núcleo.

## Un caso en el que sí se conserva t

| Testigo | Antes de 243 | 243 | Sigue | Continuación |
|---|---|---|---|---|
| Ca3, campos 6–9 | 022f | 243 separado | 001t | 004.052x |
| Hr8, campos 8–10 | 022bf | unido a 022bf | 001t | 004.052x |
| Pr7, campos 27–29 | 022 | unido a 022 | 001t | 004.010x |
| Qr7, campos 43–44 | 022bfy | unido a 022bfy | 001t | Sin vecino derecho apto |
| Ab2, campos 49–51 | 022bfy | unido a 022bfy | **001** | 006b |

El sufijo de 022 puede variar mientras persiste 001t en C y en la familia H/P/Q. Ab2 comparte incluso 022bfy.243 con Qr7 pero introduce 001 sin t. Este caso impide derivar la posición baja solo de lo que precede. La inspección posterior de los vecinos 243, 460, 470 y 490, escogidos tras ver los datos, da diez 001t y un 001. Es un recuento exploratorio sin valor de prueba prospectiva.

## Qué pasa al contar las copias una sola vez

De los 317 sitios externos con 001 o 001t, colapsar por familia y por los dos números predictores deja 262 combinaciones. Dos tienen etiquetas opuestas y se documentan como contradicciones. Se conservan 260 combinaciones unívocas con solo **cinco positivas**. Su AUC por familia es 0,8346 y en H/P/Q es 0,5328. Este filtro quita los conflictos y por eso no puede sustituir la prueba principal ni tomarse como una mejora. No se deduce una regla general de cinco contextos.

En los seis dibujos dobles de 001t de A–E, la caja de 001t comparte alguna coordenada horizontal con la del signo anterior en ambas vistas. Entre los 255 casos sin sufijo comparables esto sucede en 64. En Bv09-045 la intersección de Barthel es de apenas 0,045 unidades de dibujo. Se midieron cajas, no contacto de incisiones. La altura y la posición vertical medidas en [B645](rasgos.md) son la evidencia más clara a favor del sentido gráfico de la etiqueta. La función lingüística sigue sin determinarse.

[Programa](posicion.cjs) · [Casos, contradicciones y tamaños de solapamiento](posicion.json) · [Fuente literal](literal.md)
