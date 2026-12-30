# B410 · Qué comparten las listas de 380.001

29 de diciembre de 2026 · [Plan](plan.md) · [Programa](listas.js) · [Pares, familias y longitudes](listas.json)

El [§4](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/README.md#L225) da 62 entradas únicas de 93. **Doce de esas 62 tienen una pareja igual en la otra copia**. Al exigir a la vez ausencia de familia y de duplicado normalizado quedan **50/93** (53,8 %). Esta cantidad describe el archivo con sus filtros. No permite contar personas.

## Cómo se produce la diferencia

Aplicamos dos reglas del [programa de origen](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/scripts/lists_380.py) por separado a [las 93 entradas](https://github.com/rochal/rongorongo/blob/e0e0385e6241e7f6438b21f0758e0a33e4e731e6/out/list_entries.csv). Una compara toda la serie de grupos tras quitar dudas y sufijos y normalizar uniones. La otra usa solo los primeros componentes, quita 000 y 001–005 y enlaza dos entradas si tienen dos signos distintos en común o una pareja consecutiva compartida, incluso una repetición. La pertenencia a una familia se propaga a través de otros enlaces.

- Los 22 enlaces directos unen 31 entradas en 12 familias. Quedan 62 fuera.
- Las seis igualdades G/K son los pares de identificadores 40/69, 43/71, 44/72, 46/74, 61/81 y 63/83. Todas quedan fuera de las familias. Una entrada de un único signo puede ser idéntica en ambas piezas y nunca satisfacer la segunda regla.
- Keiti tiene diez enlaces directos externos con esa misma regla. Cuatro llevan a Mamari, tres a G y tres a N. Incluso exigiendo dos signos distintos subsisten conexiones con las tres piezas. Por ejemplo, las entradas 28 y 88 comparten 057 y 200. Hay lagunas en la segunda. Ninguna entrada de Keiti se repite completa en otra pieza. No se infiere préstamo, dirección de copia ni identidad del referente.

## ¿Cambia la longitud al añadir 003 o 052?

Entre los delimitadores que abren las entradas publicadas, solo K permite comparar formas en la misma cara. Verificamos las 20 entradas de K contra la secuencia de [rongopy](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json), incluidos sus límites y la continuidad al cambiar de renglón. Para el primer corte de cada cara falta una entrada anterior comparable.

| Cara | Con 003 | Sin 003 | Longitudes antes → después sin 003 | Con 003, cambios entre entradas de la misma cara |
|---|---:|---:|---|---|
| Kr | 7 | 2 | 2 → 3 y 3 → 2 | 1 aumento, 2 descensos, 3 empates |
| Kv | 10 | 1 | 3 → 3 | 3 aumentos, 2 descensos, 4 empates |

Los cortes 67 y 68 son contiguos y comparten una entrada. Los tres casos sin 003 no indican una dirección constante. Las cinco entradas de N comienzan tras 052 y ninguna otra cara presenta esa forma en la tabla. No puede separarse su efecto del de la pieza. La selección original excluye tramos vacíos y mayores de 12, de modo que el resultado tampoco caracteriza todos los límites físicos.

Verificar desde la raíz con `node cotejo/listas.js DATOS --verificar`. Véase el [índice de fuentes](README.md).
