# Devolver la pregunta a los signos y cambiar una sola palabra

**B386–B388 · 28 de diciembre de 2026** · [Clasificación del vocabulario](vocabularioFinal.js) · [Resultados](vocabularioFinal.json) · [Pares de segmentos](paresHaga.js) · [Concordancias](paresHaga.json)

## B386 · ¿Qué palabra recupera cada signo si no se escoge primero *haga*?

[B382](buscarFinal.md) buscaba el signo que mejor localizaba dos fórmulas de Metoro. Aquí cada grupo legible apunta a un segmento y se ordenan todas las palabras disponibles por la misma medida F1. A cada palabra se le acreditan todos los grupos cuyo segmento la contiene. Para el modelo de signos aislados el universo es el de grupos de un componente. Para el conjunto amplio se admiten compuestos sin 0 ni 999. Cada palabra se cuenta una sola vez por ventana. Por este último filtro, hay 60 grupos con 200 en el modelo amplio frente a 62 en B376. Hay 696 códigos orales en la capa completa, de los que 539 y 534 se observan al proyectar solo grupos aislados sobre el segmento central.

| Forma | Segmento central | Qué ocurre al mover el criterio |
|---|---|---|
| 27 aislado | *tere* gana en D1 y D2 con tres aciertos de 13 y doce avisos. *Haga* tiene más aciertos, cinco y cuatro, con 48 y 45 avisos. | *Tere* sigue primero con un vecino. Al apartar Aruku Kurenga pierde el primer lugar. |
| 27 en cualquier grupo legible | Gana *rave* en D1 y *tere* en D2. | Con un vecino gana *rave* en ambas. |
| V13 aislado | *Tere* gana con una sola coincidencia, en [Br5 W3](https://www.kohaumotu.org/rongorongo_org/metoro/br05.html), donde la interpretación previa del centro apuntaba a W4. | No hay garantía de que el segmento proporcional describa el signo que se está midiendo. |
| 110 | Solo existe 10.110 en Ev6. | Omitir Keiti deja la clase sin ejemplo. |
| 200 | Para las formas aisladas *tagata* queda en los lugares 34 y 28. En el conjunto amplio, 20 y 1. | Con un vecino *tagata* queda en los lugares 25 y 13 del conjunto amplio. No hay estabilidad para asignarla a 200. |

Estas posiciones sirven para detectar dependencia de una fórmula. Un término poco frecuente puede ganar con pocos aciertos. De las tres coincidencias directas de *tere* con 27 suelto, dos son los pasajes parecidos Bv5 y Bv6.

## B387 · Tres pares en que toda la frase se conserva salvo *tere* y *rave*

Se enmascaró una palabra de cada segmento, sin seleccionar por la presencia de *haga*, y se exigió que las demás coincidieran en número y orden. Solo hay tres pares con 17 y 226 en el hueco. Son códigos del vocabulario oral. Los dos últimos comparten el mismo primer ejemplo.

| Marco oral | *tere* | *rave* | Números gráficos comunes a un grupo o menos en D1 y D2 |
|---|---|---|---|
| *e haga o … hia* | [Cb6 W1](https://www.kohaumotu.org/rongorongo_org/metoro/cb06.html) | [Cb7 W18](https://helulf.se/Rongorongo/MsE/Htm/MsE31-2.htm) | **Solo 27** |
| *ki haga o … hia* | [Er2 W30](https://www.kohaumotu.org/rongorongo_org/metoro/er02.html) | [Bv12 W15](https://kohaumotu.org/rongorongo_org/metoro/bv12.html) | Ninguno |
| *ki haga o … hia* | Er2 W30 | [Er4 W25](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=28) | Ninguno |

La [edición de Mamari](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=23) y la matriz de voz son la base de la comparación. El cuadro enlazado para Cb7 se usa para localizar las palabras, sin adoptar su interpretación. En D1, 27 ocupa los dos centros de Mamari. En D2 queda en el centro y a un grupo del centro. En este par **cambia la palabra y se mantiene el 27**. Esto va contra una identificación exclusiva de 27 con *tere* o exclusivamente con *rave*, siempre que los entornos representen el pasaje recitado. No demuestra que coincida con una sola de las otras cuatro palabras.

## B388 · Qué queda al excluir *haga*

| Segmentos | Total | Con 27 a un grupo o menos D1 / D2 |
|---|---:|---:|
| *tere* con *haga* en cualquier posición | 5 | 3 / 3 |
| *tere* sin *haga* | 13 | 1 / 1 |
| *rave* con *haga* en cualquier posición | 7 | 6 / 5 |
| *rave* sin *haga* | 12 | 2 / 2 |
| *haga* sin *tere* ni *rave* | 86 | 4 / 5 |
| *hia* sin *haga* | 114 | 1 / 1 |
| *o* sin *haga* | 221 | 4 / 4 |

Se permiten las palabras en cualquier orden dentro del segmento. Por eso este control tiene dos casos más con *haga* y alguna de las otras dos palabras que el de [B379](formulasFinales.md). La proximidad se concentra en el conjunto de palabras. En la lectura más cauta, 27 es una pista sobre cómo Metoro construía ciertas descripciones, cuya parte más plausible es *haga*. Su voz en una tablilla no conservada en esas recitaciones sigue sin identificarse.

Para comprobar los archivos, ejecutar `node baston/vocabularioFinal.js I.csv tablets.json --verificar` y `node baston/paresHaga.js I.csv tablets.json --verificar`. En las filas de vocabulario se guardan código oral, aciertos, avisos, F1 y puesto con empates.
