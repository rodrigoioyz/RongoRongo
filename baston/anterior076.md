# Dos bases que reaparecen en el Bastón

**B16 · 26 de diciembre de 2026** · [Criterio fijado en B15](tahua.md#dos-comprobaciones-fijadas-a-partir-de-los-pasajes-ya-vistos) · [Código](anterior076.js) · [Todos los casos](anterior076.json) · [Barthel, pp. 71, 74 y 80](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf)

**Resultado principal.** Fuera de I4 se encuentran dos lugares donde el grupo que precede a un inicio A.076 es la base del inicio siguiente B.076. Ninguno tiene también un tercer inicio A.076 según los criterios de B13. Al mirar el impreso, solo en I12 se conserva literalmente la primera base repetida. En ese lugar reaparece, además, el compuesto del primer inicio sin 076.

### Qué se contó

Deben ser dos inicios consecutivos distintos. El grupo anterior al primero debe ser legible, sin ser un inicio ni un 076 aislado. Se compara con cada base entera, quitando solo el 076 final del inicio. Se corta al encontrar 000, 999, 076 aislado o final de línea. Se retiró la línea I4 completa, Ia04 en D1 e Ia8 en D2. No se suman las ediciones.

| Selección | Pares D1 / D2 | Precede la base A | Precede la base B | A.076 vuelve como tercer inicio | Precede B y vuelve A.076 |
|---|---:|---:|---:|---:|---:|
| Todo menos I4 | 184 / 159 | 3 / 2 | 2 / 2 | 7 / 6 | 0 / 0 |
| Bastón menos I4 | 168 / 138 | 3 / 2 | 2 / 2 | 7 / 6 | 0 / 0 |
| Otras piezas | 16 / 21 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Con 430.076 en A o B | 27 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

### Lo que la reducción a números esconde

- **I14** · Ia14 g39–43 en D1 e Ia12 g38–42 en D2. La p. 74 da **600 – 090.076 – 011 – 400 – V600y.076**. Son códigos de la misma base. El segundo lleva V e y, por lo que el parecido no alcanza la identidad literal.
- **I12** · Ia12 g88–95 en D1 e Ia14 g86–93 en D2. En la p. 74 se lee **055a – 006:700.076 – 073f – 050 – 050:090 – 055a.076 – V536 – 006:700**. Se conserva la a de 055 y el orden impreso de 006:700. D1 serializa el compuesto como 006.700 y D2 como 700.006 en ambos lugares. La correspondencia interna se sostiene sin invertir manualmente ningún grupo. Los dos puntos de Barthel se mantienen aquí tal como están impresos.
- **T8** · En D2 Tb4 g9, después de 079, aparece 023.076. La p. 80 imprime **023 – 070** tras 079. Ese supuesto tercer inicio en D2 no tiene respaldo en esta transcripción de Barthel. El desacuerdo no altera las parejas centrales, que terminan antes. Ninguna conclusión sobre el contacto físico se deriva del dato digital.

### Por qué mirar un grupo más

| Pasaje | B | Primer inicio | Intermedios | Segundo inicio | Grupo siguiente | Grupo a predecir |
|---|---|---|---|---|---|---|
| I4 | 002 | V726.076 | 531a | 002.076 | 532a | **V726.076** |
| I12 | 055a | 006:700.076 | 073f – 050 – 050:090 | 055a.076 | V536 | **006:700** |
| I14 | 600 | 090.076 | 011 – 400 | V600y.076 | 384 | 076 aislado |

En I4 y en I12 se reconoce el orden B, A, B, A si se omiten los intermedios y se anota por separado el 076 final. En I12 este componente pasa de la segunda a la primera base en la segunda aparición de la pareja. En I4 permanece en las dos bases de la segunda aparición. Una regla que exija que 076 cambie de portador en todos los casos falla en I4. El tramo de I14 se interrumpe sin el retorno previsto.

**Prueba nueva fijada antes de contar.** Retirar I4 e I12 enteras. Para cada par de inicios sucesivos distintos A.076 y B.076 de cualquier pieza, sin exigir la presencia anterior de B, predecir que el segundo grupo después de B.076 será A o A.076. Exigir dos grupos posteriores legibles sin 076 aislado y que el primero no sea un inicio. Separar por comienzo en 530–539, en 530 estricto suelto y en cualquier otro código. Mostrar las bases exactas de los aciertos y los casos de I3 y T8. Este contraste prueba si basta el centro para anticipar el regreso, no si se reproducen los dos modelos completos con el mismo grupo anterior. Su resultado se informará incluso si es nulo.

Reproducción con `node baston/anterior076.js --verificar`. Las posiciones g, h y k son índices desde uno de los inicios. La k queda vacía si no existe tercer inicio antes del corte.
