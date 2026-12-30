# B596 · El final de Aa4 repite dos veces la misma secuencia

29 de diciembre de 2026 · [Índice](../INDICE.md) · [Criterios](planEntre.md)

[Programa](dobleEntre.js) · [Resultados](dobleEntre.json) · Ejecutar `node cotejo/dobleEntre.js --verificar`

El [impreso de Aa4](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=2) acaba en 040, 004.600, 040, 004.600. Los [seis últimos segmentos de XII](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=19) contienen *marama, ihe, manu* dos veces en ese orden. Se puede localizar desde el final sin usar *Rei*. No hay otra cadena gráfica idéntica ni otra ventana de seis segmentos con esta pauta.

![Final de Aa4, recorte del calco](espacio/Aa4finDetalle.png)

![El mismo final en la fotografía histórica](espacio/Aa4foto.png)

**D2 termina en 004. El segundo 600 se ve completo en el calco.** Se mantienen las dos matrices originales. En la foto se aprecia la repetición pero se pierde parte del contorno junto al borde. [Barthel, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Barthel_Aa.png), dominio público, recorte (2247,149) de 106 × 40 ampliado ×9. [Fotografía del Trocadéro publicada por Chauvet en 1935](https://commons.wikimedia.org/wiki/File:Rongorongo_A-a_Tahua_left.jpg), recorte (14,579) de 390 × 130 girado 180°, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Origen cero.

| Aa4 | Grupos | W | Voces seleccionadas |
|---|---|---|---|
| G59 | 600.004 | 67–68 | *manu, ihe* |
| G62 | 004.600 | 71–72 | *ihe, manu* |
| G80–81 | 040a / 004.600 | 89–91 | *marama, ihe, manu* |
| G82–83 | 040a / 004.600 según el calco | 92–94 | *marama, ihe, manu* |

Las primeras filas sugieren una inversión interna. W67 coincide con el inicio proporcional y W71 cae un segmento después del previsto. La repetición final tiene límites más precisos.

## Alcance

Se proyectó el centro del primer grupo de cada par de componentes contiguos sobre su línea. Se buscaron las dos voces en el mismo segmento o en dos sucesivos. El margen se aplica al inicio del par. Se cuentan posiciones gráficas, incluso si comparten un segmento. Las columnas son excluyentes.

| Matriz y margen | Solo el orden previsto | Solo el inverso | Ambos | Ninguno |
|---|---:|---:|---:|---:|
| D1 exacto | 3 | 0 | 0 | 17 |
| D1 ±1 | 6 | 0 | 1 | 13 |
| D1 ±2 | 7 | 1 | 1 | 11 |
| D1 ±3 | 5 | 0 | 4 | 11 |
| D2 exacto | 3 | 0 | 0 | 15 |
| D2 ±1 | 6 | 0 | 1 | 11 |
| D2 ±2 | 6 | 1 | 1 | 10 |
| D2 ±3 | 4 | 0 | 4 | 10 |

Todos los aciertos hasta ±2 proceden de Tahua. Aa3 G5 admite ambos órdenes y G7 solo el contrario a ese margen. En Cb10 hay 004.600 sin *ihe* en toda la línea. La regularidad local de Aa4 no basta para predecir la dupla verbal en otra pieza. El contraste es retrospectivo y G62 ya intervino en [B595](giroEntre.md).
