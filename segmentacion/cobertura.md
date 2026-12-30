# B630 · La ventaja externa desaparece al igualar las líneas

29 de diciembre de 2026 · [Auditoría](../auditoria/README.md) · [Protocolo](plan.md)

[B627](externo.md) comparó D1 y D2 con su cobertura propia. Este control posterior conserva las predicciones y pregunta cuánto cambia el resultado en líneas comparables. Las 23 líneas de D1 con contraste tienen correspondencia única en D2 y las 23 también permiten comparación allí. En ellas, **D2 da 0,5027 por familia**, prácticamente el nivel de referencia de 0,5.

| Selección | Líneas | Positivos | AUC por línea | Por objeto | Por familia |
|---|---:|---:|---:|---:|---:|
| D2 completa | 34 | 69 | 0,5773 | 0,5639 | 0,5767 |
| D2 sin T | 26 | 53 | 0,5288 | 0,5425 | 0,5504 |
| D2 en las líneas comunes | 23 | 49 | 0,4924 | 0,4933 | 0,5027 |
| D1 en las líneas comunes | 23 | 51 | 0,4633 | 0,4652 | 0,4731 |

Las once líneas adicionales de D2 contienen 20 de sus 69 positivos. Son ocho de T, Aa6, Ab4 y Qa9. La diferencia entre ediciones se reduce al cambiar la cobertura. Esto no implica que las once líneas sean erróneas. La muestra que sostiene el valor más alto es distinta. No se puede extrapolar de ella a todos los textos.

## Identidad de las líneas

Para cada una de las 23 líneas se comparó la secuencia plana con **todas** las líneas de la misma pieza en D2, sin exigir que sirvieran para la prueba. Se tomaron valores absolutos y se retiraron 0, 076, 128 y 999 antes de buscar la subsecuencia común más larga. El coeficiente es dos veces la longitud común dividida por la suma de longitudes. El peor máximo es 0,8939, el mejor segundo lugar 0,3469. Ningún renglón de D2 se reutiliza. Así se detecta incluso la correspondencia de Sb8 de D1 con Sa8 de D2, que se perdería al confiar solo en los nombres.

La selección de las 23 líneas exige contraste en ambas matrices. **No se han igualado los grupos uno a uno**. Permanecen diferencias de lectura, delimitación y número de positivos. Este diagnóstico no sustituye la prueba registrada en B625. Los cálculos usan las AUC por línea publicadas, ya redondeadas a diez decimales.

[Correspondencias y alternativas](cobertura.json) · [Programa](cobertura.cjs)
