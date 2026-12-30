# B650 · Los detalles coinciden en más pasajes de los esperados por frecuencia

29 de diciembre de 2026 · [Serie de segmentación](../segmentacion/README.md) · [Protocolo](plan.md)

**Hay conservación de detalle en una parte de la familia H/P/Q, pero no se demuestra una regla común obligatoria para las tres manos.** Se compara la etiqueta completa únicamente donde la base coincide. La referencia mantiene la frecuencia de las variantes en cada pieza y base, y distingue signos solos y en compuesto. Un lugar puede estar en dos o tres piezas. No se triplican los centros.

| Conjunto | Centros | Con posibilidad de variar | Coincidencias | Esperadas | Cola de 9.999 permutaciones |
|---|---:|---:|---:|---:|---:|
| H/P/Q, dos o tres | 182 | 152 | 121 | 101,31 | 0,0003 |
| Una ventana por bloque de solapamiento | 54 | 44 | 36 | 27,91 | 0,0042 |
| H, P y Q simultáneas | 23 | 21 | 10 | 11,29 | 0,8337 |
| G y K | 36 | 14 | 34 | 32,23 | 0,1459 |

El conjunto principal pasa los dos criterios de [B649](planFrecuencia.md). El exceso no se debe solo a que falten letras en ambos lados. Si se cuentan únicamente coincidencias con un sufijo explícito, hay 43 frente a 29,79 esperadas, y al retirar el solapamiento 14 frente a 7,54. Sin distinguir grupos simples y compuestos hay 121 coincidencias completas frente a 97,88 esperadas. Estas variantes del análisis son diagnósticos sobre la misma muestra.

## Qué aportan las tres manos propuestas

En los 23 lugares en los que están las tres con base común no se supera la referencia. En los cuatro con 003a la probabilidad de una coincidencia con letra ya es de 0,723 en cada lugar según el modelo de frecuencias. Los cuatro pertenecen a Hr3 y dos de las ventanas se solapan. No se deben multiplicar esas probabilidades como si los ensayos fueran independientes. El 002a triple tiene un único caso.

Separando **después** las coincidencias por testigos disponibles se ve qué sostiene la diferencia. En los 80 lugares con H y P solamente hay 58 coincidencias frente a 45,41 esperadas. En 46 con H y Q hay 35 frente a 27,48. En 33 con P y Q hay 18 frente a 17,13. Los tres pares no cubren los mismos lugares y su selección depende de la conservación de cada inscripción. No se puede reconstruir dirección de copia a partir de esta asimetría.

## Control posterior por cara y renglón

Al restringir los intercambios a la misma cara quedan 121 frente a 101,33. En el control más local, intercambiando solo dentro de una misma línea, base y tipo de grupo, se esperan 111,99 en vez de 101,31 y la cola es 0,0034. Con una sola ventana por conjunto de solapamiento se esperan 31,68 de las 36 coincidencias y la cola es 0,0161. En este último control **solo 16 de las 54 ventanas pueden cambiar de resultado**. El efecto se reduce al controlar el entorno local.

La distribución global de formas por objeto no basta para explicar toda la coincidencia. Siguen abiertas la copia de detalles, una convención de disposición compartida, una diferencia lingüística y la normalización editorial común. Los rótulos con letras provienen de la misma tradición de catalogación. Las matrices cotejan los números y las separaciones, no ratifican cada letra.

[Programa](frecuencia.cjs) · [Resultados con las probabilidades por centro](frecuencia.json) · [Control local](local.cjs) · [Resultados por cara y línea](local.json)
