# B519 · Persona y pez en los dos órdenes

29 de diciembre de 2026 · [Concordancia B518, campos contactos y vecinos](alcance386.json) · [Código](alcance386.js)

**Solo dos veces quedan las palabras *tagata* e *ika* una al lado de la otra en las 83 líneas. El orden se invierte y en los dos casos hay una división entre segmentos.** Es compatible con que Metoro avance por las figuras. Con dos lugares no se establece el orden de una oración antigua.

## Cruce en ambos sentidos

Contar los contactos literales de las etiquetas orales 28 y 169 dentro de cada línea, primero sin saltar palabras y luego comprobando si se cruzó un límite de segmento. Comparar con todos los pares de grupos simples donde 700 es vecino de una cifra entre 200 y 399. El rango es un filtro amplio. Incluye animales y figuras compuestas, de modo que no se identifican sus miembros en bloque como personas. No se aceptan grupos unidos con punto. Hay ocho pares por edición. Solo dos tienen en la línea un contacto oral en el orden correspondiente.

| Lugar | Grupos en las matrices | Voz de Metoro | Advertencia |
|---|---|---|---|
| [Er9, Keiti](numeroIka.md) | G15–17 · 386 – 700 – 700 | W14–15 · *tagata / ika erua* | Se cuenta solo el contacto con el primero de los dos 700. La repetición posterior ayuda a situarlo. |
| [Cb11, Mamari](../mamari/lecturaCb.md#cb11) | G22–23 · 700 – 215 | W23–24 · *e ika / tagata* | En [Barthel, transcripción de Cb11](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=62) se lee **205** en vez de 215. Solo hay un 700 en el renglón. El orden sobrevive a la discrepancia. |

En Er9 también existe 700 – 280, en el sentido contrario al contacto oral. La coincidencia se computa por línea y orden, no por asignación automática de los grupos. Las cifras y las palabras elegidas provienen de la pregunta original. La prueba es exploratoria. [Voz de Cb11 en Barthel, XI](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=23) · [Voz de Er9](https://www.kohaumotu.org/rongorongo_org/metoro/er09.html) · [Edición con 215](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json).

## Una interpretación histórica que conviene controlar

[Routledge, *The Mystery of Easter Island*, 1919, p. 229](https://www.gutenberg.org/cache/epub/69807/pg69807-images.html#Page_229) documentó *tangata ika* para un hombre muerto violentamente. La posibilidad léxica merece comprobarse. En Er9, *ika* queda junto a *erua*, en el segmento correspondiente a dos dibujos de pez. El único otro contacto está en el orden inverso. Falta una indicación independiente de una víctima. Ni el espacio editorial ni las imágenes bastan para excluir toda lectura figurada.

La evidencia de orden favorece separar en Er9 la mención de una persona y la cuenta de peces. Tampoco permite convertir 386 en «pescador». Para verificar las dos tablas de B518 y B519 basta una ejecución de `node cotejo/alcance386.js --verificar`.
