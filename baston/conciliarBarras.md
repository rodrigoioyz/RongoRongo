# 96 posiciones comunes y tres discrepancias en el Bastón

**B70 · 27 de diciembre de 2026** · [Criterios](planBarrasI.md) · [Programa](conciliarBarras.js) · [Conciliación completa](conciliarBarras.json)

La diferencia de uno es el saldo de **tres** desacuerdos. De las 98 barras del impreso de Barthel y las 97 marcas de [I.csv de Gregorio de Souza](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv), 96 coinciden por posición y flancos. No se trata de 96 lecturas independientes de la madera.

| Línea | Impreso | I.csv | Lugar de la diferencia |
|---|---|---|---|
| I7 | 13 | 12 | B31 #11, V372 / 090. En Ia07 posición 112 figura 000! entre 372 y 090. |
| I8 | 12 | 11 | B31 #9, 607 / 090.076. En Ia08 posición 80 figura 000! entre 607 y 090.076. |
| I10 | 6 | 7 | En el impreso 059f – 001 – 280.076. En Ia10 posición 114 figura 999 entre 059f y 280.076, quinta marca de la línea. |
| Otras once líneas | 67 | 67 | Coinciden todos los pares de flancos tras la normalización. |

Las posiciones de I.csv se cuentan **desde uno, por campos delimitados por guiones, incluidas las barras**. No son grupos de D1 o D2. En el [libro de Barthel, pp. 72–73](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=82) buscar V372, la serie 607 – 755.76.75 – 607 y la secuencia D379.76 – 200f – 59f. El signo 1 de I10 está impreso, no se dedujo del espacio. Una laguna 000! tampoco es una observación de ausencia.

## Qué conclusión cambia

- **Posición del compuesto terminado en 076.** De los 96 lugares comunes, 82 tienen los dos lados legibles según el filtro de [B31](funcion076.md). Conservando exactamente sus lecturas del impreso, 73 tienen el compuesto después y uno antes. Estos dos recuentos incluyen un caso a ambos lados. Antes de la restricción eran 74 y uno de 84. La asimetría sobrevive al cotejo. No se han contado los 076 suplidos entre paréntesis como evidencia adicional.
- **Tramo de I7 sin 076.** [B39](desfase076.md) sigue describiendo fielmente el impreso. El primer extremo, #11, es precisamente una de las diferencias y el segundo, #12, sí se comparte. Sin una decisión sobre 000!, el CSV no delimita por sí mismo el trío 090 – 002 – 010.700. Si se consideran solo las marcas 999 y sus variantes, la marca anterior queda antes de 240.076. El tramo mayor contiene 076. La excepción de B39 es por tanto sensible a la edición.
- **Recuentos de entradas.** Las 97 marcas del CSV se reparten en 87 campos 999, seis 999h, tres 999t y un 999.440.076 en I5. El [programa de tratamiento de la fuente](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/src/processing.py) contiene transformaciones. Para contar marcas se usó el CSV intacto. No se ha supuesto que cada marca equivalga a una frontera interna analizable ni que cada 000 de otra matriz sea una barra.

## Cómo se verificó

Se emparejaron las dos listas de cada línea por la subsecuencia común más larga de pares de vecinos orientados. El algoritmo enumera los emparejamientos máximos y exige uno solo por línea. Para comparar vecinos se conservan los números en orden, se ignoran letras y diferencias de puntuación, se retiran los suplementos entre paréntesis y se equipara una laguna de B31 al código cero. Las cadenas originales se conservan para auditar los resultados. En I5 la continuación unida a 999 se toma como vecino derecho.

Descargar [el CSV de la versión utilizada](https://raw.githubusercontent.com/jgregoriods/santiago-staff/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv). Desde la raíz ejecutar `node baston/conciliarBarras.js ruta/I.csv --verificar`. El programa comprueba la huella del CSV tras normalizar los finales de línea y usa los pares ya guardados de B31. La comprobación material se documenta por separado.