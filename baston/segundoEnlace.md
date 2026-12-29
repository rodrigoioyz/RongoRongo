# Si 076 escribiera un enlace, ¿dónde se escribe el otro?

**B106 · 27 de diciembre de 2026** · [Criterio B105](planGramatica.md) · [Programa](segundoEnlace.js) · [Posiciones, frecuencias y excepciones](segundoEnlace.json)

En una lectura fuerte del modelo de procreación, el enunciado tendría tres referentes y dos relaciones expresas. La primera iría después de X, en el lugar de 076, y la segunda introduciría el resultado Z. Si se exige **un signo fijo y distinto para cada relación**, debe poder localizarse el segundo. Esta exigencia permite contrastar una versión explícita de la hipótesis. No se atribuye a Fischer la obligación de que se escribiera cada palabra.

## Resultado

De los 218 tríos que superan el filtro de [B100](longitudMarca.md), **165 tienen Y y Z de un solo componente cada uno**. En estos 165 no hay espacio para un segundo signo añadido entre dos referentes, si cada referente requiere al menos uno propio. En los seis finales dobles de [B85](limitesPares.md) son simples tanto Y como cada una de las dos copias. Entre los 40 tríos con barra compartida por el CSV y el impreso, 31 conservan los dos campos simples.

| Dónde podría estar el segundo enlace | Máxima cobertura en 218 tríos | Código o códigos empatados |
|---|---:|---|
| Último componente de Y | 17 | 071 |
| Primero de Z | 16 | 600 |
| Cualquiera de esos dos bordes | 21 | 071 y 600 |
| Borde de Y o Z, solo si le queda otro componente al campo | 8 | 010 |
| Cualquier posición de Y o Z | 24 | 071 |

En la última fila se permitiría incluso gastar el único código de un referente en marcar la relación. Tampoco así hay un segundo signo constante. En los 40 tríos con barra la mejor cobertura en cualquier posición es 5, con 070. Los empates de una fila se cuentan por código, sin sumar varios códigos distintos como si se hubiera demostrado su equivalencia.

El filtro estricto de B100 excluye un 076 interior. Para comprobar ese efecto se admitieron también los 18 tríos que incumplían solo esa condición. Sobre 236, el máximo pasa a 26 para 071. Hay 18 con al menos un 076 en el interior. La prueba exige el primer 076 para delimitar el tramo, por lo que no puede demostrar su interpretación por frecuencia.

## Interpretación

El resultado contradice que los dos enlaces estén escritos de forma uniforme con sendos componentes identificables en esta segmentación. Sigue siendo posible omitir la segunda relación, expresarla fusionada con otra unidad, emplear varios signos equivalentes, o interpretar los campos como una construcción distinta. Una hipótesis de abreviación necesitará una señal externa que indique qué se omite. La ausencia de un signo no revela la palabra que se debe insertar.

El máximo se calcula sobre tipos numéricos dentro de una entrada. Se cuentan entradas, no apariciones múltiples de un mismo código. En la salida, T y P enumeran los contextos. El campo `faltan` da las coordenadas sin cada candidato de máxima cobertura. Ejecutar `node baston/segundoEnlace.js I.csv --verificar` con el [CSV de B99](fronteras513.md).