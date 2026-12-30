# B526 · ¿Basta conocer la tablilla para anticipar la mano?

29 de diciembre de 2026 · [Plan](planGesto.md) · [Programa](piezaGesto.js) · [Posiciones y controles](piezaGesto.json)

**Hay una preferencia relativa de H frente a P, pero una regla por tablilla predice mal el caso más exigente, Aruku Kurenga.** En B hay siete 384 y ningún 386, pese a que en las otras ocho familias de control predomina la forma 6. En el Bastón las dos formas coexisten incluso en un mismo renglón.

## Predicción sin usar la familia 380

En las ocho familias de [B521](alternar386.md) se cuentan por pieza las formas 4 y 6 y se aplica la más frecuente a todas las apariciones de 384 o 386 de esa pieza. Un empate deja la pieza sin predicción. Las cifras a izquierda y derecha de la barra son **recuentos de 4 y de 6**, respectivamente. T aporta un 386 solo en D2, sin observaciones para entrenar la regla. Se incluye Q para comparar copias.

| Pieza | Otras familias D1 | 384 / 386 D1 | Otras familias D2 | 384 / 386 D2 |
|---|---:|---:|---:|---:|
| A | 4/27 | 2/7 | 5/28 | 2/7 |
| B | 7/17 | 7/0 | 7/16 | 7/0 |
| C | 0/4 | 1/0 | 0/4 | 1/0 |
| E | 8/13 | 0/3 | 8/12 | 0/3 |
| H | 18/17 | 2/3 | 16/18 | 2/3 |
| I | 9/26 | 6/15 | 9/25 | 6/14 |
| N | 3/1 | 3/0 | 3/2 | 3/0 |
| P | 10/30 | 2/6 | 13/32 | 2/5 |
| Q | 4/10 | 0/0 | 6/14 | 0/1 |
| S | 2/14 | 0/1 | 2/14 | 0/1 |

La regla acierta **37/58 en D1 y 37/57 en D2**. Predecir siempre 386 acierta 35/58 y 34/57. Toda la ganancia a favor de clasificar según la pieza procede de las tres apariciones de 384 en N. En H la regla pierde un acierto en D1. Son posiciones, algunas repetidas dentro de la misma fórmula. No se interpreta la ventaja de dos o tres casos como validación.

## Qué queda al retirar los pasajes conocidos

Se retiran completas Hv5, Pv6, Hr4, Qr4, Hr6, Pr6, Qr6, Hv6 y Pv7. La fracción de manos 4 en las otras familias queda en 13 de 28 para H frente a 9 de 29 para P y 4 de 11 para Q en D1. En D2 queda en 12 de 27, 12 de 34 y 6 de 17. Al omitir además una familia por vez, H conserva mayor proporción que P en las ocho pruebas de cada matriz. Frente a Q la dirección se conserva en siete de ocho. Se pierde al omitir la familia 200.

En las tres piezas pueden cambiar las frecuencias de los distintos cuerpos además de las de las manos. Estos recuentos no identifican un escriba. Muestran por qué una preferencia relativa merece considerarse aunque la regla «cada pieza usa una sola forma» fracase.

## Dónde se mezclan en el mismo renglón

Solo el Bastón ofrece ambas formas 384 y 386 en una misma línea. Son tres lugares, no seis. D1 Ia04, Ia02 e Ia14 corresponden respectivamente a D2 Ia8, Ia10 e Ia12 por el inicio y el orden de las líneas. Las tablas del JSON conservan los nombres de cada matriz para I. En H, P y Q se unifica a/b con r/v solo para aplicar las exclusiones.

Ejecutar `node cotejo/piezaGesto.js --verificar`.
