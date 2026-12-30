# B489 · Qué predice 711 en otras líneas con voz

29 de diciembre de 2026 · [Plan y exclusiones](planIka.md) · [Programa](vozIka.js) · [Resultados por margen y pieza](vozIka.json)

**Fuera de Aa7, Cb14 y el calendario de Mamari, 711 predice la cercanía de *ika* mejor que la de *tui*.** Con margen de dos segmentos orales hay nueve coincidencias de *ika* entre 17 grupos con 711, frente a unas tres de referencia. Solo una línea de contraste tiene un 710 numérico, Aa8. Por tanto no se dispone de dos muestras equivalentes.

## Comparación sin reutilizar palabras

En las 83 líneas de la [capa principal del recitado](../baston/notasRecitado.md) se retiran Aa7, Cb14 y Ca6–8. Se emplean todos los grupos que contienen el número analizado, una vez por grupo. Se busca *ika* (169) y, por separado, *tui* (434). No se presupone que cada uso de *tui* signifique ensartar pescado. Para G entre m grupos y n segmentos, la posición oral estimada es `1 + floor((G − 0.5) n / m)`.

Se emparejan en orden tantos grupos y segmentos admisibles como sea posible sin repetir ninguno. En caso de empate se guarda la primera pareja disponible. Las parejas del JSON ilustran una solución, no una asignación única de palabras. Para obtener una referencia se gira el conjunto de menciones por cada desplazamiento posible dentro de cada línea y se vuelve a calcular el máximo. Se conserva la cantidad y el espaciamiento circular de las menciones. Los extremos no se conectan al emparejar.

| Margen | *ika* D1, observado / media | *ika* D2 | *tui* D1 | *tui* D2 |
|---|---:|---:|---:|---:|
| Centro | 3 / 0,75 | 3 / 0,75 | 0 / 0,15 | 1 / 0,15 |
| ±1 | 5 / 1,93 | 6 / 2,00 | 0 / 0,44 | 1 / 0,44 |
| ±2 | 9 / 2,96 | 9 / 3,03 | 1 / 0,63 | 1 / 0,63 |
| ±3 | 11 / 3,83 | 12 / 3,86 | 1 / 0,83 | 1 / 0,80 |

Se informa toda la escala. El margen de dos se usa a continuación para comparar sensibilidades. En D1 los nueve contactos se distribuyen entre siete líneas y en D2 entre seis. El total coincide pero algunas parejas cambian. Al combinar los giros independientes por línea, las fracciones con nueve o más aciertos a ±2 son 0,00097 y 0,00127. Son cálculos exploratorios sin corrección por múltiples comparaciones. Ni las líneas emparentadas ni las ediciones son independientes históricamente. No son probabilidades de desciframiento.

## Qué pasa al retirar los mejores candidatos

| Exclusión adicional, ±2 | D1 | D2 |
|---|---|---|
| Todo A | 7/10 frente a 1,16 | 6/10 frente a 1,23 |
| Todo B | 6/12 frente a 2,32 | 6/12 frente a 2,32 |
| Todo C | 8/16 frente a 2,80 | 8/16 frente a 2,88 |
| Todo E | 6/13 frente a 2,59 | 7/13 frente a 2,66 |
| Grupos con 700 o 710 a dos grupos o menos | 7/15 frente a 2,75 | 7/15 frente a 2,79 |

En el control que vuelve a incluir Ca6–8 se obtienen 14/24 y 15/24. No se usa como una validación nueva del calendario. La única posición 710 exterior a los casos iniciales da 0/1 a ±2. En ella el propio catálogo cambia de edición. Un caso sin contacto no permite establecer otra traducción.

**Alcance.** El resultado respalda una relación entre una figura y una palabra del recitado, incluso al retirar Tahua entera. Puede proceder de la descripción de la imagen. No certifica la pronunciación antigua de 711, y el escaso número de *tui* impide obligar a leer «ensartado» en cada lugar. La ausencia de *tui* tampoco es una mención de vida libre.

Ejecutar `node cotejo/vozIka.js --verificar`.