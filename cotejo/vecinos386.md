# B513 · Qué se cuenta al cambiar la figura anterior a dos tiburones

29 de diciembre de 2026 · [Plan B510, punto 4](planCantidad386.md) · [Programa](vecinos386.js) · [Todos los casos](vecinos386.json)

En Mamari, Metoro conserva **dos tiburones** en dos renglones consecutivos. Solo en uno de ellos antepone también *erua* a *tamaiti*. La diferencia ayuda a ubicar el alcance de cada numeral. La cantidad de figuras de niño en Ca5 queda abierta.

## Búsqueda y resultado

En las 83 líneas con voz por edición, agrupar repeticiones contiguas idénticas. Tomar dos series consecutivas X e Y de grupos simples legibles, con dos o más Y. Buscar en líneas contiguas de una misma cara la misma X y la misma Y, con la misma longitud de Y y distinta longitud de X. El programa conserva los pares en orden de numeración. En el recitado de esta cara se pasa de Ca5 a Ca4. El contraste se anunció conociendo el ejemplo de origen.

| Orden de Metoro | D1 | D2 | Recitado |
|---|---|---|---|
| [Ca5](../mamari/lecturaCa.md#ca5), XXIV | G7–9 · 091 730 730 | 0 730 730 | W8–9 · *ihe tamaiti / erua mago* |
| [Ca4](../mamari/lecturaCa.md#ca4), XXV | G26–29 · 091 091 730 730 | igual | W30–31 · *erua tamaiti / kua vaha te mago erua* |

D1 tiene 56 sitios elegibles y da un solo par. D2 tiene 52 sitios y ninguno. En ambas, las únicas series de dos o más grupos simples 730 son las dos de la tabla. En toda la voz, los únicos pasos de un segmento con *tamaiti* (23) al siguiente con *mago* (148) están en esas dos líneas. *Erua* (345) aparece a ambos lados posibles del nombre del tiburón. En Ca4 además se describe la boca o su apertura. Tener un numeral es compatible con describir lo que ocurre.

## El límite material

En [Barthel, transcripción de Ca5](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=60) se imprime 91 tras dos componentes 73 inciertos. La [versión con variantes](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) también conserva 91. No son tres testimonios independientes. El inicio del renglón está dañado. El cero de D2 significa indeterminación. Tampoco se oye un «uno» positivo. Sería circular restaurar un niño único con esa ausencia.

Fuera de la pareja hay dos series de exactamente dos 091 simples. En Ca2 G16–17 (D2 G17–18) aparece de nuevo *erua tamaiti* en W15. Ab4 G4–5 no tiene *tamaiti* en la línea. Así se conserva el contraejemplo incluso si se acepta el 091 de Ca5.

[Recitado editado por Barthel, pp. 194–195](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=26). La prueba concierne al alcance local de la cantidad. 730 se utilizó de control y queda separado de 700, 710 y 711.

Reproducir con `node cotejo/vecinos386.js --verificar`.
