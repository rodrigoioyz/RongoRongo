# R057 · Qué exige la posición de 078

[Protocolo R056](protocolo078.md) · [Programa](vecinos078.js) · [Todas las posiciones](vecinos078.json)

**El orden 008 → 078 → 711 caracteriza los siete cierres completos de Ca6–8 que conservan las matrices.** Fuera de esas tres líneas hay otros 32 componentes 078 por edición. Ninguno tiene inmediatamente antes un 008 ni inmediatamente después un 711. La regularidad pertenece a esta fórmula lunar. De ella no se desprende que 078 sea una conjunción entre «fuego» y «pez».

| Observación | D1 | D2 |
|---|---:|---:|
| Líneas del inventario completo | 244 | 338 |
| Componentes 078 en Ca6–8 | 7 | 7 |
| Con 008 a la izquierda y 711 a la derecha | 7 | 7 |
| Los tres dentro del mismo grupo | 6 | 4 |
| Componentes 078 en el resto | 32 | 32 |
| En grupos de un solo componente fuera de Ca6–8 | 10 | 11 |
| Con dos vecinos legibles distintos de los previstos fuera de Ca6–8 | 30 | 30 |
| 008 seguido de 711 directamente o con otro componente intermedio, en todo el inventario | 0 | 0 |

El control inverso no distingue un signo indispensable de una secuencia fija. No hay una versión contrastante del mismo entorno que permita observar qué cambiaría al retirar 078. La falta de una variante en los datos tampoco establece una regla del idioma.

## Tres contraejemplos en Tahua y uno en la propia Mamari

| Línea | Grupo D1 / D2 | Grupo con 078 | Vecinos inmediatos del componente |
|---|---|---|---|
| Aa8 | 49 / 48 | 078 | 010 y 002 |
| Ab1 | 29 / 31 | 001.078 | 001 y 019 |
| Ab7 | 40 / 41 | 004.078 | 004 y 305 |
| Cb11 | 9 / 9 | 006.010.078 | 010 y 211 |

Cada ejemplo contradice las tres hipótesis universales de R056 en la transcripción. Cb11 importa porque el cambio de entorno se observa incluso dentro del mismo objeto. La forma física requiere examen aparte.

## Cautelas y reproducción

En ambas matrices los 32 casos externos corresponden a 31 grupos de 19 líneas, con un grupo que contiene dos 078. Los totales idénticos ocultan diferencias de localización. Por ejemplo, en Pv7 de D1 hay seis componentes y en Pb7 de D2 hay cuatro. No se suman las dos ediciones. Se recorre el orden del inventario gráfico sin invertir líneas por la recitación.

Ejecutar `node mamari/vecinos078.js`. Cada vecino se indica como [código, número de grupo]. Las lagunas figuran como cero. Los grupos se cuentan desde uno. Se leen las matrices conservadas en [Viento_lluvia.js](../experimentos/Viento_lluvia.js). El recuento no restituye los signos del canto Ca6/Ca7 descritos por Horley (2009, fig. 3), ni asigna a 078 el signo 044 de G21 en Ca7. Los siete casos son los de las matrices, no un censo de las incisiones originales.
