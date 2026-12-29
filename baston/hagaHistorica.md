# Qué puede cambiar en rapanui manteniendo el mismo comienzo

**B384–B385 · 28 de diciembre de 2026** · [Programa de concordancias](hagaHistorica.js) · [Resultados](hagaHistorica.json) · [Pregunta epigráfica](planFinales.md)

## B384 · Una prueba histórica de la fórmula atribuida a 27

Se usó el archivo de [R198](../serie022/plan.md) sin la copia duplicada de 72 filas. En 94 tablas con 2960 filas numeradas, sin cruzar filas, se buscó *haga*, *hanga* y, por separado, *anga*, con o sin *o* y con *tere*, *rave*, *terehia* o *ravehia* después. Se divide por guiones, se suprimen diacríticos y se escribe ŋ como ng. Se admitió *anga* como control de sensibilidad, sin convertirlo en equivalente de *hanga*.

| Forma normalizada | Ocurrencias |
|---|---:|
| haga / hanga / anga | 0 / 92 / 79 |
| tere / rave / hia | 26 / 0 / 3 |
| terehia / ravehia | 0 / 0 |
| henua / tagata / tangata | 24 / 0 / 375 |

**Ninguna secuencia entera se recupera**. Falta incluso *rave* como palabra separada en esta versión del archivo. El resultado limita el contraste entre registros y épocas. No permite afirmar que la palabra no existiera. [Barthel, p. 199](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=31) advierte sobre posibles influencias tahitianas en el habla de Metoro. No se deduce de ello el origen de una expresión particular.

Once apariciones de la secuencia normalizada *hanga o* permiten verificar una ambigüedad. En [Métraux, §34](https://rapanui.polycorpora.org/ethnology01), aparecen dos destinos seguidos, Hanga-o-miti y Hanga-o-honu. En [Tradiciones 18, §14](https://rapanui.polycorpora.org/tradiciones18) el texto y la traducción asocian *te hanga o* al deseo de los Hanau Eepe. La segmentación también crea coincidencias cuando *hanga* es parte de otra palabra con guion, como en [Costumbres 25, §3](https://rapanui.polycorpora.org/costumbres25). En [Ariki 02, §6](https://rapanui.polycorpora.org/ariki02) se combinan en una sola fila el topónimo Hanga-nui y el sustantivo de la bahía. Que haya dos palabras idénticas en la transcripción normalizada no fija su función ni obliga a leer un topónimo en P.

Comprobar con `node baston/hagaHistorica.js ruta/al/corpus_rapanui.csv --verificar`. Se publican direcciones de las menciones, nunca la copia del corpus. La dirección contiene la tabla, el número impreso, la fila en la tabla y la posición desde uno.

## B385 · Tres controles con referentes conocidos

En la [transcripción de Scheuermann del Manuscrito E, p. 67](https://forschungskontor.hier-im-netz.de/8-Alt-Rapanui%20V8-1.4.pdf#page=67) se dan **en la misma página** dos maneras de cambiar el último elemento. Se revisaron las páginas y se mantuvieron las separaciones de esa edición. No se pretende que el manuscrito sea una transcripción de rongorongo.

| Caso | Qué permite distinguirlo | Qué se puede pedir a las tablillas |
|---|---|---|
| Hau Nui y Hau Iti | El texto los reúne con *raua ko* y después retoma solo a Hau Nui. Son personajes distinguibles en el relato. | Que dos entradas aparezcan juntas y que una reaparezca por separado con un referente reconocible. |
| Variedades de cultivos | Los finales *uri* y *tea* aparecen tras *pua rau hoho* y *papa* y también tras *ngeti* en [p. 68](https://forschungskontor.hier-im-netz.de/8-Alt-Rapanui%20V8-1.4.pdf#page=68). Dos bases de la lista de camotes reciben *teatea* y *uriuri* en orden inverso. | Que dos términos contrastivos reaparezcan juntos detrás de otras bases conocidas de manera independiente. |
| Demostrativos de perspectiva | En la pregunta de Ira y respuesta de Nonoma sobre canoas, [p. 70](https://forschungskontor.hier-im-netz.de/8-Alt-Rapanui%20V8-1.4.pdf#page=70), el final de *e noho mai* cambia de *ena* a *nei*. En el diálogo con el niño de [p. 73](https://forschungskontor.hier-im-netz.de/8-Alt-Rapanui%20V8-1.4.pdf#page=73) vuelve a cambiar después de *e tangi*. | Que el cambio sea predecible por el turno de habla o por otra condición gramatical, conservando al referente. |

Para los valores gramaticales, véanse [Kieviet, §7.6](https://langsci-press.org/catalog/view/124/303/581-1.pdf#page=384) y [§8.10.2](https://langsci-press.org/catalog/view/124/303/581-1.pdf#page=457). Para la variedad de los nombres agrícolas, [Barthel, 1978, cap. 5](https://doi.org/10.1515/9780824887186). Los pasajes de diálogo conservan el referente, no toda la cláusula.

Un atributo puede formar parte de un nombre propio. Una categoría gramatical puede expresarse junto a un nombre. Las tres explicaciones propuestas operan en niveles diferentes. En P, la repetición de 81.61 con 27 y 13 satisface el criterio más débil de enumeración conjunta. [B371](vecinosFinales.md) no recupera la misma pareja en un segundo marco con base independiente. Tampoco disponemos de una escena que establezca la identidad de un participante o un cambio de perspectiva. Estas limitaciones impiden convertir esa pareja en dos nombres de persona o en una oposición gramatical identificada.
