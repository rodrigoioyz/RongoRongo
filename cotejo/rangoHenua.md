# B431 · ¿Qué palabra distingue mejor el lado de 001?

29 de diciembre de 2026 · Análisis exploratorio de [B430](referencias.md) · [Código](rangoHenua.js) · [Orden y sensibilidad](rangoHenua.json)

*Te* es más frecuente que *henua* en las posiciones que el programa adjudica a 001. También es frecuente al otro lado de la referencia. Al descontar esa presencia de fondo, **la palabra que más distingue el lado de 001 es *henua*** en ambas versiones.

Se conservó el ajuste principal de B430, sin mover una sola posición para mejorar la correspondencia. Para cada código oral presente a uno u otro lado se cuenta en cuántos segmentos previstos aparece y se resta el número correspondiente del otro lado. Cuando hay dos referencias que apuntan al mismo lugar se usa la media de los lados contrarios disponibles. La unidad es el segmento que contiene la palabra al menos una vez.

| Código oral | D1, lado de 001 y opuesto | Diferencia | D2, lado de 001 y opuesto | Diferencia |
|---|---|---:|---|---:|
| 6, *henua* | 23 y 4,5 | +18,5 | 25 y 3,5 | +21,5 |
| 3, *te* | 33 y 24,5 | +8,5 | 35 y 26,5 | +8,5 |
| 2, tercer lugar | 4 y 1,5 | +2,5 | 5 y 2,5 | +2,5 |

Se compararon 90 códigos distintos en D1 y 98 en D2. *Henua* conserva el primer lugar al apartar por turno todos los casos evaluados de una tablilla, sin reajustar los modelos ya aprendidos. También sigue primero al retirar por completo cada comparación que incluya el segmento exacto *te henua* en cualquiera de sus lados. La diferencia pasa a +13 y +14 respectivamente. Esto no reproduce [B300](../baston/henuaTresCentros.md), que ordenaba las palabras según su exceso respecto a rotaciones de líneas completas con una proyección proporcional.

**Limitación importante.** Los códigos 3 y 6 no competían por convertirse en palabras de referencia. El resto sí podía hacerlo. La ordenación de todo el vocabulario es descriptiva y el contraste más limpio es entre 3 y 6, excluidos por igual. Las diferencias no son probabilidades de traducción. En el control de 200 los resultados principales tienen como máximo tres apariciones favorables de un mismo código y ninguna de *henua*. Con esos recuentos no se asigna una palabra a 200.

Ejecutar `node cotejo/referencias.js --verificar` y después `node cotejo/rangoHenua.js --verificar`. El segundo programa comprueba la matriz y las sumas de *henua* contra el resultado del primero.
