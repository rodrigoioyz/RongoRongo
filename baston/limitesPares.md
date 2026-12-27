# Las barras que separan entradas y las letras que distinguen variantes

**B85 · 27 de diciembre de 2026** · [Criterios](planFuncionDoble.md) · [Precisiones](planVariantesDoble.md) · [Código](limitesPares.js) · [Registro](limitesPares.json)

**Hay dos finales dobles más que B82 no podía ver.** Conservando la distinción entre 999 y 000! en [I.csv](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv) y las letras de variante se observan seis intervalos de cuatro grupos con dos copias finales idénticas. En I6 e I8 una barra queda después del par. La diferencia respecto de B82 se explica por la regla que descartaba las ventanas con ceros en las matrices. No se añadieron nuevas tablillas.

## Qué indican las fronteras

Se conservó toda grafía y se diferenciaron tres posibilidades. Una copia puede ir seguida de otra simple, de una base idéntica con 076 o de una barra antes de la segunda base. Los tres pasajes buscados tienen dos copias simples literales, sin barra entre ellas. No se encontró en el CSV una secuencia 048 – 048.076 o 280 – 280.076 ni su versión con barra interpuesta. El 076 siguiente siempre está en un grupo con otra base.

| Campos del CSV, contando las barras | Arranque | Interior | Par | ¿Barra al terminar el par? | Arranque siguiente |
|---|---|---|---|---|---|
| I4, 94–98 | 090.076 | 001V | 048 – 048 | No | 430.076 |
| I8, 24–28 | 029y.076 | 022f | 280 – 280 | No | 326.076 |
| I14, 24–28 | 376.076 | 211s | 048 – 048 | No | 633.076 |
| I8, 31–36 | 499.076 | 532a | 631 – 631 | Sí | 499.076 |
| I6, 59–64 | 700.076 | 381 | 023 – 023 | Sí | 090.076 |
| I14, 3–7 | 386y.076 | 590 | 724 – 724 | No | 090.076 |

En I8 hay también una barra antes de 029y.076. Los tres arranques siguientes de los casos principales se documentan en el conjunto del Bastón. Entre apariciones sin signos de pregunta ni suplementos, hay barra previa en 3 de 27 para 430.076, 1 de 5 para 633.076 y 0 de 2 para 326.076. Esto no garantiza por sí solo que lo que siga a cada 076 sea una nueva frase.

## La observación que cambia con las letras

De 24 intervalos admisibles de cuatro grupos, seis acaban en dos campos literalmente iguales. Uno empieza la parte interior con dos códigos numéricos iguales, pero se trata de **050h – 050** en I2. Tampoco son idénticos los dos 376 de I10. La segunda forma lleva y. La divergencia de letras no excluye equivalencia lingüística. En cambio, las dos grafías de 211 en I10 e I14 sí conservan la misma letra, **211s**. Una va seguida de 049f y la otra de los dos 048. También cambia el arranque, de 600.076 a 376.076.

## Lo que aporta la barra al problema de las copias

En I8, el comienzo 499.076 – 532a, seguido por **631 – 631**, vuelve seguido por **501**. Ambos pasajes acaban en barra. En I6, 067.076 – 149 precede tanto a **593** como a **cuatro 090** y ambos pasajes también acaban en barra. Observaciones exploratorias posteriores al cálculo. La pieza ofrece así comparaciones de la extensión del final, todavía sin un contraste en el que se mantenga exactamente el signo final y cambie solo el número de copias.

En los casos finales claros es razonable representar las copias como un bloque tras el primer interior. No hay base para concluir que las dos últimas figuras representen necesariamente una palabra, un plural, el número dos o la repetición de una acción.

## Método

Entre dos inicios con 076 final se excluyen campos interiores con 076, lagunas, signos de duda y suplementos. Se admite solo una barra inmediatamente anterior al segundo inicio. Se separó 999.440.076 conservando su número de campo. La lista de coincidencias de dos en dos es solapada, por lo que una serie de cuatro aporta tres pares a esa lista, pero un solo intervalo. El CSV permite conservar variantes de transcripción. No implica identidad de las formas incisas. Se comprobó el archivo de B70. Ejecutar `node baston/limitesPares.js I.csv --verificar`.