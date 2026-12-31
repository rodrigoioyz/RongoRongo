# B793 · El resto del compuesto restringe la elección entre 006 y 064

31 de diciembre de 2026 · [Registro](guia69.md) · [Diseño](plan64.md) · [Programa](cuerpos64.cjs) · [Casos](cuerpos64.tsv) · [Tipos](tipos64.tsv) · [Controles](mezcla64.tsv)

En la capa T hay **324 grupos completos con una sola mano explícita y al menos otro componente**. Al ocultar esa mano quedan 106 esquemas numéricos distintos. Solo 35 se repiten. Nueve de esos 35 admiten las dos manos, seis en una misma pieza y dos en un mismo renglón. Los 71 esquemas con un solo ejemplo no informan sobre alternancia.

El guion bajo identifica el hueco. Se conserva el resto del grupo entero, con sus componentes en orden. La columna «misma pieza» pide que en esa pieza se documenten las dos formas. La columna siguiente aplica la misma exigencia a cada línea.

| Esquema en T | 006 | 064 | Misma pieza | Mismo renglón |
|---|---:|---:|---|---|
| `004._` | 2 | 59 | ninguna | ninguno |
| `001._` | 21 | 1 | P | ninguno |
| `073._` | 36 | 7 | A, D, S, I | Aa2, Da4 |
| `_.074` | 20 | 4 | G, H | ninguno |
| `020._` | 6 | 3 | Q, P, H | ninguno |
| `062._` | 10 | 3 | ninguna | ninguno |
| `005._` | 2 | 1 | ninguna | ninguno |
| `010._` | 1 | 1 | P | ninguno |
| `073._.076` | 2 | 2 | I | Ia02 |

Son nueve **tipos**, con 181 apariciones entre todos. Que un esquema acepte dos formas no significa que se repartan por igual. El contraste entre 004 y 001 resulta especialmente claro. Ambos llevan la mano al final, pero predomina una forma diferente en cada uno. Las dos excepciones en 004 son Gr2#24 y Db3#7. No se atribuye una función lingüística a esas excepciones.

## Cuánto resiste el resultado

- Al conservar también las letras y los separadores originales de los demás componentes quedan 38 tipos repetidos y once mixtos. Un tipo numérico puede dividirse en varios. Por ejemplo, 074, 074f y 074af admiten cada uno ambas formas en el conjunto. De los once tipos, cinco tienen las dos formas en la misma pieza. En particular, la mezcla de 020 dentro de H, P y Q desaparece con esta condición. El resto de la figura también varía.
- Si se eliminan las manos cuyo sufijo incluye x quedan 311 ejemplos y los mismos nueve tipos numéricos mixtos. Al retirar además todos los compuestos que incluyen 073 quedan siete entre 30 repetidos, cuatro con las dos formas en la misma pieza y **ninguno en el mismo renglón**. En T los contrastes de una línea se concentran en el tema ya estudiado de 073. No se vuelven a contar como descubrimientos.
- D1 ofrece nueve tipos numéricos mixtos de 35 repetidos y D2 nueve de 36. En D2 entra 379 y sale 001. La tercera mezcla dentro de un renglón es precisamente [el caso de Pa4](pasajes64.md). Una coincidencia en los totales puede ocultar desacuerdo en los ejemplos. En el Bastón las numeraciones de las líneas difieren entre capas.

## Las tres figuras de partida

| Número literal en T | Grupos con una sola mano explícita | Qué se puede contrastar |
|---|---|---|
| 027 | Cinco 027.006 en Bv5, Bv6, Pv10, Ev6 y Sa2 | No hay 027.064 equivalente en la muestra. |
| 600 | 600.064 en Cb2, 600.004.064a en Aa3 y 600.591.006 en Ev2 | Cada mano se une a un entorno diferente. Únicamente Cb2 tiene la pareja simple. |
| 230 | Ninguno | Los dos casos de [RRC](cuerpo230.md) no se recuperan por el número literal en T. |

La pregunta sobre **añadir o quitar** un brazo y la pregunta sobre **cuál de dos manos** se dibuja exigen controles diferentes. Aquí se condiciona a que ya exista una mano explícita. Tampoco puede suponerse que los números correspondan uno a uno entre inventarios. Se conserva la transcripción de cada capa, sin completar una con otra.

Ejecutar `node brechas/cuerpos64.cjs cotejo --verificar`. La clave «base» usa los números sin sufijos y unifica los separadores. «literal» normaliza el ancho de las cifras y conserva los separadores y sufijos salvo en el hueco. «sinX» es un filtro sobre la etiqueta de la mano. No clasifica automáticamente la postura.
