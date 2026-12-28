# El papel de 070 y 090 frente a parejas de referencia

**B159 · 27 de diciembre de 2026** · [Criterio y seis soluciones](clasesFlexibles.md) · [Programa](controlFlexibles.js) · [Resultados completos](controlFlexibles.json)

La unidad de B158 es un tipo gráfico que puede cambiar de clase. Se conservaron las frecuencias y las 999 reorganizaciones dentro de líneas de [B150](calibrarClases.md) para comparar dos preguntas sobre exactamente el mismo material. B150 contaba entradas en conflicto. Aquí se exige conservar todas las entradas y se busca el menor número de **tipos flexibles**. El programa reconstruye las parejas con la semilla registrada sin repetir la estimación anterior.

| Resultado | Bastón | Reorganizaciones que cumplen el mismo criterio |
|---|---:|---:|
| Cuatro tipos flexibles o menos | 4 | 148 de 999 |
| 070 requerido en todo mínimo | Sí | 487 de 999 |
| 090 requerido en todo mínimo | Sí | 171 de 999 |
| Ambos requeridos en todo mínimo | Sí | 83 de 999 |

El promedio de los mínimos es 5,31. La cola unilateral para cuatro o menos con corrección de una unidad es 0,149. El resultado observado queda por debajo de la media, pero no permite distinguir de forma convincente el modelo del reordenamiento. Las tres filas de signos son descriptivas. Esos candidatos se eligieron después de conocer los diccionarios del Bastón. 83 de 999 no es la probabilidad de que la lectura sea falsa.

## Comprobación por una segunda vía

Se eliminaron variables de tres estados. Las dos clases fijas deben ser opuestas en una pareja. El estado libre admite ambas y cuesta una sola unidad por tipo. Una máscara indica si 070 (bit 1) o 090 (bit 2) debe quedar libre. Se reúnen las marcas al sumar factores con costes separados y se conservan solo las comunes al empatar soluciones. Así se sabe si un signo es obligatorio entre todas las soluciones óptimas sin enumerarlas. Los mínimos y la obligatoriedad de ambos signos concuerdan con el algoritmo de ciclos impares de B158 en el total, los 168 casos cotejados y las catorce exclusiones de una línea.

**Alcance.** Permitir títulos variables rescata una posibilidad gramatical a costa de perder capacidad de predicción. No autoriza a declarar que 090 es un título, que 070 nombra a una persona o que el inicio sea un verbo de nacimiento. Para separar esas opciones importa una referencia identificada por una fuente ajena al ajuste.

`node baston/controlFlexibles.js I.csv --verificar`
