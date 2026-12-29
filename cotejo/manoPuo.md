# B570 · ¿Sigue *puo* a la mano o a la figura de cabeza especial?

29 de diciembre de 2026 · [Prueba por parejas](paresPuo.md) · [Programa](manoPuo.js) · [Doce segmentos, sin seleccionar acompañante](manoPuo.json)

**La asociación de *puo* con figuras de la serie 500 se mantiene al retirar las manos estudiadas. La relación con esas manos prácticamente desaparece al retirar la serie 500.** Es una propiedad del recitado de Metoro en estas cuatro tablillas. La prueba no indica que todas esas cabezas tengan un significado único.

Tomar los doce W con 196, *puo*, sin exigir ninguna segunda palabra. Se busca en el grupo estimado y en uno a cada lado, sin salir del renglón. Se cotejan las listas de [Barthel, pp. 269–270](https://kohaumotu.org/Rongorongo/Barthel/Barthel_259-291.pdf#page=12) entre 200 y 599. Se dejan fuera de las listas 436 dudoso, 506a y 582b, que requieren letras, y 379 con componente adicional. El campo *otras500* contiene números que no están en las dos listas positivas, sin afirmar que esas figuras carezcan de mano. Los renglones de la tabla pueden compartir segmentos.

| Categoría buscada | Grupos disponibles D1 / D2 | De los 12 W con *puo*, cuántos quedan cerca D1 / D2 |
|---|---:|---:|
| A.5, una mano hacia fuera | 90 / 89 | 2 / 2 |
| A.6, una mano bifurcada | 39 / 39 | 2 / 2 |
| A.5 fuera de 500 | 85 / 84 | 0 / 0 |
| A.6 fuera de 500 | 37 / 37 | 1 / 1 |
| 006 o 064 como componente explícito | 149 / 144 | 0 / 0 |
| 500–599 | 130 / 128 | 9 / 10 |
| 500–599 sin los números de las listas A.5 y A.6 | 123 / 121 | 5 / 6 |
| 069 en cualquier grupo | 20 / 19 | 2 / 2 |

La única cercanía que se conserva para A.6 fuera de 500 es **el 204s posterior a 574s.003 en Bv4**. No es otro pasaje. Los dos 069 son los de [Ca9 y Cb9](inversion069.md). La anchura de las categorías influye. En D1, la ventana alrededor de la serie 500 cubre 406 de los 4221 segmentos posibles y la de 006 o 064 cubre 462. En D2 son 410 y 451. La diferencia de resultados no se explica solo por que haya más posiciones posibles en 500.

## El caso que impide afirmar doce de doce

En Aa6 W26, *e haki puo*, la proyección de D2 deja 568 a un grupo. La de D1 lo deja a dos. Hay una forma de comprobar si la proximidad en D2 es convincente.

Se buscaron por separado 007–X–001–016–209 y cinco fragmentos con *Rei*, un hueco, *henua*, *koti* y *erua*, en ese orden. Sin usar 045 ni *haki puo*, cada búsqueda solo devuelve Aa6 en las dos matrices.

| Lugar | D1 | D2 | Segmento oral |
|---|---|---|---|
| Referencia izquierda | G22, 007 | G21, 007 | W25, *ki to Rei* |
| Posición intermedia | G23, 045 | G22, 045 | W26, *e haki puo* |
| Referencia derecha | G24, 001 | G23, 001 | W27, *te henua* |
| Continuación | G25, 016 | G24, 016 | W28, *koti* |
| Continuación | G26, 209 | G25, 209 | W29, mención de *erua* |

Solo después viene 568a. Si se conserva este orden local, se debe retirar la coincidencia de D2. La condición del entorno se definió al examinar el problema. No se ha comprobado una lectura autónoma de 045. El valor de este contraejemplo es evitar que un desplazamiento de un grupo produzca una confirmación adicional.

**Balance conservador.** De los doce segmentos, nueve tienen una figura de 500–599 en la ventana en ambas ediciones, dos coinciden con 069 en la inversión de Mamari y uno tiene una alternativa mejor ordenada ante 045. La relación entre algunos 500 y 069 tiene antecedentes en [Barthel, pp. 290–291](https://kohaumotu.org/Rongorongo/Barthel/Barthel_259-291.pdf#page=32). No se presupone que toda la centena incorpore 069. [Transcripción de Aa6, p. 189](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=21).

Ejecutar `node cotejo/manoPuo.js --verificar`. En *totales*, G es la cantidad de grupos, W la de segmentos cubiertos por las ventanas, *centro* y *uno* cuentan ubicaciones de *puo* por distancia y *GconW* repite la proyección desde la dirección contraria.
