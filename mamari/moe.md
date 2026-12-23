# R052 · ¿Anticipa 670 una mención de moe?

[Predicción de R051](README.md) · [Programa](moe.js) · [Grupos, ventanas y resultados](moe.json)

**670 ofrece una pista fuera del calendario.** No hay ejemplos suficientes para decidir entre los cuatro candidatos. La comparación completa queda sin resolver de acuerdo con la regla fijada. Se retiraron Ca6–8 y se conservaron 80 líneas, incluidas otras de Mamari.

| Signo | Aciertos D1 | Esperados D1 | Diferencia en puntos porcentuales | Aciertos D2 | Esperados D2 | Diferencia en puntos porcentuales |
|---|---:|---:|---:|---:|---:|---:|
| 390 | 0/3 | 0,31 | −10,4 | 0/3 | 0,32 | −10,7 |
| 041 | 3/22 | 3,51 | −2,3 | 3/23 | 3,79 | −3,4 |
| 378 | Sin casos | — | — | Sin casos | — | — |
| 670 | 24/49 | 9,18 | +30,2 | 22/48 | 9,16 | +26,8 |

Los valores esperados son promedios de coincidencias al desplazar la voz de cada línea por todas sus posiciones circulares. La diferencia divide los aciertos por el número de grupos y resta la proporción esperada. 390 y 378 quedan por debajo del mínimo de cinco grupos en dos tablillas. Se usan los grupos alineados con la voz en la matriz del proyecto, que invierte el orden de grupos en Ev.

Por ejemplo, en Aa5 el grupo 14 de ambas ediciones cae cerca de W13, que incluye *moe*. En Er7 cinco grupos de D1 coinciden con solo tres posiciones orales distintas. El mismo segmento puede producir varios aciertos. Tampoco cabe interpretar el resto de los casos como errores de traducción. La ventana es aproximada y la voz pertenece al mismo informante.

**Corrección del inventario.** Al cotejar los códigos de línea detectamos dos convenciones para los nombres de las caras. Se corrigió el total suplementario de D2 en [R048](resultado.md). Se verificó que la única diferencia en los datos de salida es el recuento de líneas adicionales, de 294 a 255.

## Predicción para R053

¿Sobrevive el exceso de coincidencias sin reutilizar la misma mención y sin ningún pasaje de Mamari? Se excluye toda C. En las 55 líneas de A, B y E cada grupo con 670 y cada segmento con *moe* solo podrán usarse una vez. Se conserva el margen proporcional de 0,08 y se maximiza el número de pares ordenados dentro de cada línea. Se comparará el total con los desplazamientos circulares por línea, incluido cero. Se exigirá un exceso sobre el promedio del control en cada una de las tres tablillas en ambas ediciones. Se publicará además el resultado sin Er7, la concentración conocida más evidente. Se exige que E mantenga la ventaja también en ese caso.

Este contraste responde a una objeción surgida al examinar R052. Es una comprobación de robustez con datos ya vistos, sin muestra independiente. Ejecutar `node mamari/moe.js` para consultar los resultados de R052.
