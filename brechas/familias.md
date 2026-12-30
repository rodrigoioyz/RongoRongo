# B721 · ¿Qué otras series de cuatro componentes hacen lo mismo?

[Programa](familias.cjs) · [Comparación de ediciones](comparacion.tsv) · [Todos los casos](cuatro.tsv) · [Controles fuera de cada serie](fuera.tsv) · [Lugares restantes de la fórmula](restantes.tsv)

**306.003 – 028.095 es la única serie de cuatro números que aparece en tres o más familias y conserva siempre dos campos completos de dos componentes.** Se observa en cada una de las tres transcripciones examinadas. La fórmula y el tipo de agrupación se conocían de antemano. Este inventario exploratorio establece qué otras series satisfacen la misma condición, sin estimar su probabilidad por azar.

| Capa | Ventanas de cuatro | Secuencias distintas | Presentes en tres o más familias | De ellas, con agrupación interna constante | Siempre dos pares completos |
|---|---:|---:|---:|---:|---:|
| T | 11 002 | 10 073 | 5 | 2 | 1 |
| D1 | 11 167 | 10 224 | 5 | 2 | 1 |
| D2 | 11 769 | 10 707 | 7 | 5 | 1 |

Se agrupan H/P/Q y G/K. Los demás códigos de pieza cuentan por separado. Se toman todas las ventanas contiguas de cuatro números sin exigir que sean diferentes, incluso si empiezan o terminan dentro de un compuesto. Se aplican las exclusiones de [B714](red.md) cuando la capa las documenta. Para pasar la última columna, el primer número debe empezar un campo, el último cerrarlo y las tres uniones internas deben valer 1, 0 y 1 en todas las apariciones. Se omiten sufijos. La identidad de 306.003a como forma literal no se extiende a R.

## Las cinco series de T

| Números | Familias | Encuentros | Uniones internas |
|---|---|---:|---|
| 306–003–028–095 | A, HPQ, R | 4 | 101 |
| 001–009–755–050 | C, E, R, S | 4 | 000 y 100 |
| 009–755–050–010 | C, E, HPQ | 3 | 001 |
| 004–522–700–600 | B, E, GK, HPQ, R | 5 | 000 y 001 |
| 522–700–600–059 | B, E, GK, HPQ, R | 5 | 000 y 010 |

Hay solapamientos entre las filas. Una misma secuencia de cinco números genera dos ventanas. En D2 también alcanzan el umbral 200–200–011–002 y 034–004–522–700. La primera tiene tres componentes en el primer campo y uno en el segundo. La presencia de Va1 importa para ese contraste.

## ¿Se puede reconstruir la agrupación sin sus ejemplos?

1. Se quitan todas las posiciones de cada serie y los pares que las tocan. Para la fórmula, en T sobreviven 19 uniones de 306 con 003 en 20 encuentros. La excepción es Hr1#28. Se separa 003 de 028 en cinco de cinco. El único 028.095 restante procede de Qv3, donde T presenta 300.117h.003a por delante. D2 lo integra en la propia serie con 306.003 y pierde ese control.
2. Se excluyen además **todas las familias que contienen la serie**, incluidas las líneas donde no figura. En T y D1, 306 y 003 siguen unidos en ocho de ocho encuentros de B, C, E y S. En D2 se añade Lb1#6.1. Ninguna capa conserva un encuentro de 003 con 028 ni de 028 con 095. En [B715](union.md) quedaban nueve casos en T porque se excluía el pasaje Rb1 y todavía se conservaba Ra1.

La constancia interna de 028.095 es compatible tanto con una combinación productiva como con una expresión fija copiada entera. La falta de ejemplos externos impide escoger. Queda por encontrar 028–095 sin el 003 precedente en una familia ajena, con una unión legible, y averiguar qué sigue. Mientras tanto, 300.074fy, 073f y 642 se distinguen por su contexto y su soporte.

Ejecutar `node brechas/familias.cjs DATOS --verificar` con las [entradas de B710](../signo028/metodo.md). En las tablas, fuera=0 retira los pasajes y fuera=1 retira también sus familias. Cada fracción cuenta uniones sobre encuentros del par de números.
