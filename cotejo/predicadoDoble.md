# B457 · ¿Qué función puede tener *piripiri* en la voz de Metoro?

29 de diciembre de 2026 · [Control visual](piriDoble.md) · [Programa](predicadoDoble.js) · [Todos los contextos](predicadoDoble.json)

**La explicación lingüística mejor apoyada es que *piripiri* puede predicarse de participantes**, es decir, puede decir qué hacen o cómo están. La pista viene de otra tablilla en la que aparece la palabra sin el compuesto. Su utilidad está en entender la expresión hablada. No proporciona una segunda lectura de Aa5.

## Tres observaciones en la voz

1. En [Aruku Kurenga, Bv10, sección XX, W14](https://kohaumotu.org/rongorongo_org/metoro/bv10.html) se encuentra *e ka piripiri raua*. Compárese con [Barthel, p. 179](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=12). Hay un pronombre después de la misma secuencia que en Aa5 W37 y Aa6 W45 aparece sin él. **En las tres ocurrencias de *piripiri* precede *ka*.**
2. En [Tahua, Ab4, sección IV, W5–6](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf) aparece la forma simple *piri* primero ante *ia* y luego ante *raua*. Cambian otros elementos de la frase. No se presupone que los dos pronombres tengan necesariamente la misma función sintáctica.
3. En [Keiti, Er7, sección VII, W3–4, p. 196](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=29) hay un control más estricto, *ka huki raua* seguido de *ka huki ia*. Cambia una sola palabra y se conserva el orden. No hace falta asignar una expresión a cada figura para observarlo.

Las versiones de las recitaciones dependen de la misma tradición manuscrita. El control de Keiti distingue una posición gramatical, sin contar cuántas figuras le corresponden.

## Búsqueda completa y límites

En las 83 líneas se extrajeron las secuencias contiguas **ka + una palabra + ia o raua** sin cruzar segmentos W. Además, en cada línea se buscaron todos los pares de segmentos consecutivos de la misma longitud que difirieran únicamente por intercambiar esas dos formas, en cualquier posición y sin exigir *ka*.

| Prueba | Resultado |
|---|---|
| Secuencias con *ia* | 13 |
| Secuencias con *raua* | 3, en Bv2 W26, Bv10 W14 y Er7 W3 |
| Palabras intermedias presentes con ambas terminaciones | Solo *huki* |
| Pares consecutivos con el único cambio *ia* / *raua* | Solo Er7 W3–4 |

Se cuentan cadenas. Algunas formas pueden cumplir más de una función. La clasificación no presupone que toda aparición de *ia* sea sujeto ni que el análisis de *ka ki raua* en Bv2 sea idéntico al de Keiti. El número 110 que aparece en ese par del JSON identifica una **palabra en la matriz oral**. No es el glifo 110 del catálogo.

[Kieviet, §4.2.1.1, cuadro 4.2](https://langsci-press.org/catalog/view/124/303/581-1.pdf#page=162) distingue *ia* y *rāua*. El antiguo dual de tercera persona se extendió al plural. La grafía *raua* del recitado no obliga por sí sola a contar dos individuos. [El §7.2.6](https://langsci-press.org/catalog/view/124/303/581-1.pdf#page=351) y la [discusión de usos ante adjetivos](https://langsci-press.org/catalog/view/124/303/581-1.pdf#page=354) muestran por qué *ka* tampoco basta para optar entre acción y estado. La gramática es posterior a Metoro.

**Resultado para Aa5.** Si se acepta [la correspondencia de la concordancia](piriDoble.md), una descripción provisional como «se juntan» o «están juntos» resulta investigable por la forma de las figuras, la familia léxica y la construcción de Bv10. Esas paráfrasis no traducen la inscripción. En Aa5 no se oye *raua* en W37–38. Tampoco se sabe si *i te henua* termina esa construcción o verbaliza aparte la barra. Habría que recuperar esa división antes de interpretar una relación con una tierra determinada. En Gr8 no tenemos esa voz.

Verificación con `node cotejo/predicadoDoble.js --verificar`. El programa usa la capa principal del recitado y no necesita ninguna hipótesis sobre el orden de los signos.
