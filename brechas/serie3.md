# B825 · ¿Tienden las figuras distintas a llevar 003 juntas?

31 de diciembre de 2026 · [Criterio previo](planTercera.md) · [Programa](serie3.cjs) · [Resultados](serie3.tsv) · [Por línea](lineasSerie3.tsv) · [Cada par variable](paresSerie3.tsv)

**Sí, a escala del corpus examinado.** En RRC hay 43 pares vecinos que terminan ambos en 003 entre 60 pares cuyo resultado podía cambiar. Si la colocación dependiera únicamente de la línea y de la base gráfica, se esperarían 27,12. El exceso también aparece en las tres matrices. Parte importante se concentra en las series conocidas de A, C y H/P/Q.

| Edición | Líneas informativas | Pares variables | Ambos con 003 | Esperados | 95 % central al redistribuir |
|---|---:|---:|---:|---:|---:|
| T | 16 | 44 | 30 | 19,53 | 14–25 |
| D1 | 16 | 44 | 30 | 19,53 | 14–25 |
| D2 | 19 | 44 | 33 | 20,69 | 15–26 |
| RRC | 22 | 60 | 43 | 27,12 | 21–34 |
| RRC, solo .3 literal | 17 | 52 | 41 | 24,22 | 18–30 |

Las ediciones describen en gran parte los mismos textos. La última fila excluye grupos acabados en variantes de 003, como 3u. La banda central es la de la distribución bajo el supuesto de intercambio, no una estimación de la probabilidad de una traducción.

## Prueba condicional exacta

1. En cada línea se conserva el orden de todas las bases legibles. Una base es el grupo completo tras quitar solo el 003 final si lo hay. Se respetan las letras en RRC y se trabaja por números en T, D1 y D2. Se interrumpe la vecindad en los huecos, grupos incompletos, 003 sueltos y bases que ya contienen 003.
2. Se registra si cada base lleva 003. Se consideran grupos contiguos de **bases diferentes**. Una base que aparece n veces y lleva 003 en k lugares conserva esas dos cantidades dentro de su línea. Se enumeran todos los subconjuntos de k posiciones con el mismo peso.
3. Para cada par la probabilidad bajo este reparto es el producto de k/n de las dos bases. Si vale cero o uno, el resultado está fijado y no interviene en la comparación. Se verifica que la esperanza por enumeración concuerde con la suma de los productos.
4. El programa combina las frecuencias exactas de cada línea con enteros de precisión arbitraria. Conserva la dependencia entre pares solapados en la línea. En la tabla, ge es el número de repartos que igualan o superan la observación y p es su proporción. El modelo permite elegir independientemente en líneas distintas. Una copia de otro texto puede heredar su organización, por lo que se comprueba la sensibilidad a excluir familias.

## Cuánto depende de las listas

En Av5-020 a 022 de RRC aparecen 60.95.3 – **381.3** – 420.10.3. En Av5-025 a 028 siguen 8.3 – 600.10.3 – 40.3 – 50.3. Esa línea sola aporta cinco pares variables con doble 003 frente a 2,125 esperados. Véase también la comparación publicada por [Horley, figura 12](https://doczz.net/doc/2709033/the-large-rongorongo-tablet-from-the-collections-of-the-s...).

Al retirar H/P/Q, RRC aún da 28 frente a 17,62 en 43 pares. Al retirar también A y C quedan **11 frente a 8,31 en 24 pares**, dentro de la franja 5–12. En ese mismo recorte T y D1 dan 9 frente a 6,375, y D2 da 10 frente a 6,25. Excluir también las variantes de 003 modifica de nuevo el resultado. La fuerza de la concentración no es uniforme.

## El límite decisivo para B y R

El mismo 381.3 de Av5 está en Bb3-006 pero flanqueado por 050 y 600.10.spike. Rv5-020 tiene 226.3 entre 050 y 200.w. En ninguno acompaña otro 003 terminal inmediato. El único par variable de Bb3 en esta prueba está en los grupos 012 y 013, fuera del ejemplo. Rv5 no aporta pares variables. Por eso la función plausible de **señalar miembros sucesivos de una serie** no se adjudica automáticamente a los dos finales que motivaron la búsqueda. También serían compatibles palabras repetidas, paralelismo oral o una pauta de copia.

Reproducir con `node brechas/serie3.cjs cotejo --verificar`.
