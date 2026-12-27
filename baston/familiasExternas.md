# La predicción entre aves depende de 001 a la izquierda

**B57 · 27 de diciembre de 2026** · [Plan B56](planFamilias.md) · [Programa](familiasExternas.js) · [Detalle de todos los casos y exclusiones](familiasExternas.json)

Se usa únicamente la transcripción gráfica de las piezas distintas de A, B, C y E. Las cifras D1 y D2 describen dos tratamientos de las mismas inscripciones. Para leer las coordenadas, g1 es el primer grupo de la línea de la matriz, no el primer signo aislado del calco.

| Edición | Aprendizaje → prueba | Aciertos | Errores | Empates | Equilibrada | Permutaciones que igualan o superan |
|---|---|---:|---:|---:|---:|---:|
| D1 | 400/430 → 600/630 | 8 | 9 | 91 | 60,69 % | 2/128 |
| D2 | 400/430 → 600/630 | 9 | 10 | 92 | 60,94 % | 76/1024 |
| D1 | 600/630 → 400/430 | 6 | 5 | 34 | 54,38 % | 12/128 |
| D2 | 600/630 → 400/430 | 9 | 12 | 30 | 54,18 % | 90/1024 |
| D1 | 070/280 → 070/280 | 27 | 13 | 72 | 61,70 % | 4/32 |
| D2 | 070/280 → 070/280 | 33 | 10 | 71 | 59,92 % | 18/128 |
| D1 | 048/047 → 048/047 | 6 | 7 | 20 | 41,88 % | 46/64 |
| D2 | 048/047 → 048/047 | 8 | 4 | 28 | 57,83 % | 28/128 |

La columna equilibrada pondera por igual las clases y, dentro de cada clase, las familias. Puede superar el 50 % con más errores que aciertos brutos. Los empates reciben medio punto. Todos corresponden a dos vecinos desconocidos salvo uno en D2 para 048/047. Cada permutación intercambia clases en familias enteras. Las fracciones son referencias exploratorias sin corrección por comparaciones múltiples.

## Qué produjo los aciertos de la clase minoritaria

La transferencia supera el umbral descriptivo del plan. **Todos los aciertos de 630 y todos los de 430 tienen 001 inmediatamente antes**, en ambas ediciones. Esta observación surge de inspeccionar los aciertos después de calcularlos. No era una predicción previa.

| Centro acertado | D1 | D2 | Contexto en D1 |
|---|---|---|---|
| 630 | Hr2 g33 | Ha2 g31 | 001 – 630 – 720.244 |
| 630 | Ra2 g7 | Rb3 g7 | 001 – 630 – 004 |
| 430 | Gr3 g4 | Ga3 g4 | 001 – 430 – 580 |
| 430 | Kr3 g20 | Ka3 g20 | 001 – 430 – 580 |

G y K transmiten el mismo entorno y cuentan como una sola familia. Solo cinco ejemplos simples de 630 entran en cada edición y se empata en tres. Para la clase 430 el acierto medio por familias queda **por debajo de la mitad** en ambas ediciones, 40,0 % y 36,7 %. La media de 400 levanta la cifra conjunta. Describir este ensayo como identificación de *moa* a partir de 430 sería engañoso.

**070** se diferencia algo de 280 en el entorno inmediato. No aparece en la prueba un dato lingüístico que escoja *vai*. En **048** cambia hasta el sentido de la ventaja frente a 047 entre ediciones. Las etiquetas *ma’uŋa* y *heke* siguen sin asignar.

## Reproducción

Desde la raíz del repositorio ejecutar `node baston/familiasExternas.js --verificar`. El programa comprueba el archivo de entrada con SHA-256 y compara los resultados completos con los guardados. Los excluidos de las dos direcciones de aves son los mismos y no se deben sumar. Las apariciones en ligadura quedan fuera por diseño.