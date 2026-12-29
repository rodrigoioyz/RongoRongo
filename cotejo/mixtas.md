# B417 · ¿Es 001 suelto el que atrae *te henua*?

29 de diciembre de 2026 · Seguimiento de [B416](posicion.md) · [Código](mixtas.js) · [Posiciones en líneas mixtas](mixtas.json)

El agrupamiento de *te henua* alrededor de 001 es compatible con las dos formas. Una comparación global favorece la forma simple. **Dentro de la misma línea casi todos los aciertos de la forma simple se explican por cuántas veces aparece allí cada forma.**

Contamos solo grupos legibles encabezados por 001, excluyendo 0 y 999 en cualquier posición. Se conserva la expresión completa *te henua* y la proyección de B416 con tolerancia de un segmento. Aquí cada grupo gráfico cuenta una vez y una expresión puede quedar cerca de dos grupos. B416 contaba expresiones. Una comparación anterior de [V1 y 13](../baston/henuaTresCentros.md) admitía *henua* dentro de expresiones más largas.

| Edición | Simple en todo el material | Compuesto en todo el material | Simple en líneas mixtas | Compuesto en líneas mixtas | Aciertos simples esperados en las mixtas |
|---|---:|---:|---:|---:|---:|
| D1 | 31/131 | 6/71 | 15/66 | 6/61 | 14,67 |
| D2 | 32/130 | 6/73 | 16/71 | 6/64 | 15,35 |

## Qué controla la prueba

En cada renglón con ambas grafías se fijan la cantidad de simples, la de compuestos y las posiciones próximas al recitado. Se redistribuyen las etiquetas simple y compuesto entre las posiciones de 001 de ese renglón. Para n lugares, s simples y h cercanos a la voz, se esperan h × s / n simples cercanos. Se combinan exactamente las distribuciones hipergeométricas de cada línea. La cola bilateral suma los casos al menos tan alejados de la media como el observado.

Solo 4 de 24 líneas mixtas en D1 y 6 de 25 en D2 tienen a la vez aciertos y fallos. Las fracciones bilaterales son 1,00 y 0,698. Con tolerancia cero o dos tampoco bajan de 0,13. La posición o la fórmula pueden condicionar la grafía, y son pocos los renglones informativos. No se ha demostrado equivalencia. No se puede decidir si Metoro respondía al componente, a la figura entera o a una expresión fija de la serie. Este resultado tampoco identifica una palabra para V13.

Verificación con `node cotejo/mixtas.js --verificar`.
