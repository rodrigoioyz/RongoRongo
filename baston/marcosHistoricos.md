# ¿El hueco entre dos expresiones coincide con una unidad gramatical?

**B357 · 28 de diciembre de 2026** · [Preguntas de B356](rangoVoz.md) · [Programa](marcosHistoricos.js) · [Recuentos y coordenadas](marcosHistoricos.json)

Se usó la copia de investigación de [R198](../serie022/plan.md), procedente del [Rapa Nui Corpus](https://rapanui.polycorpora.org/). Se apartó la copia duplicada de 72 filas antes de buscar casos. Quedan 94 tablas, 2960 filas numeradas con texto y cinco tablas escolares entre las 94. Las cifras se refieren a esta edición de los testimonios del siglo XX. La selección de textos, la separación de las palabras, las tildes y las diferencias de época importan.

## Copiar el tamaño de Ev6 sin exigir sus palabras

En Ev6 se pueden contar cuatro palabras repetidas a cada lado de un centro de seis. Se aplicó la segmentación de [R198](../serie022/listas.js) a cada fila histórica por separado. Se usan minúsculas sin diacríticos ni oclusivas glotales, ŋ como ng y se divide por guiones. Se busca la siguiente aparición idéntica de cada flanco de dos, tres o cuatro palabras. Se excluye si se solapa con la primera, es contigua o la separan más de ocho palabras. No se salta una aparición para escoger otra posterior.

| Fuera de las lecciones escolares | Centros de 1 a 8 palabras | Centros de 6 | Filas con centro de 6 |
|---|---:|---:|---:|
| Flancos de 2 palabras | 1107 | 119 | 77 |
| Flancos de 3 palabras | 290 | 27 | 18 |
| Flancos de 4 palabras | 97 | **2** | **2** |

Solo dos ejemplos no escolares tienen la misma longitud 4–6–4 que Ev6. Los recuentos de flancos distintos se solapan. El número de palabras resulta sensible a la separación de los guiones, especialmente en los textos de Englert.

- En [Costumbres 17, §6](https://rapanui.polycorpora.org/costumbres17), se repite el pasaje sobre el efecto del *mukomuko* en un niño. La parte intermedia incluye la reacción de sus padres y termina en *kai*, que introduce la negación del segundo enunciado. Al cortar por la repetición se deja fuera un elemento del segundo predicado.
- En [Costumbres 58, §34](https://rapanui.polycorpora.org/costumbres58), la misma expresión para la persona reaparece después de una acción relacionada con el *umu*. La sexta palabra del intervalo es *ki*, que enlaza con la segunda mención de la persona. El intervalo corta el grupo introducido por esa preposición.
- El único caso escolar 4–6–4 se encuentra en [Vives Solar, lección 2, §10](https://rapanui.polycorpora.org/solar02). El grupo repetido termina en *te kai*. Se conservó por separado.

**Consecuencia para Ev6.** Las palabras situadas entre dos copias pueden incluir material que depende de la copia siguiente. El recorte de seis palabras no obliga a que todas le pertenezcan al mismo glifo. En Ev6 la razón para proponer un grupo nominal es la construcción *te mea ke* con una especificación posterior. La longitud por sí sola no lo demuestra.

## Control del verbo y el registro

En las 94 tablas no se recupera ninguna de las tres expresiones centrales completas de [B355–B356](rangoVoz.md), ni *te manu kua huki*, *kua huki*, *mea ke*, *meake* o *no te henua*. Las búsquedas se hacen dentro de cada fila. El contraste con Metoro es de registro además de contenido. Se localizan solo tres secuencias normalizadas *kua*, todas dentro de nombres o expresiones asociados a nombres en [Tradiciones 4, §§2 y 4](https://rapanui.polycorpora.org/tradiciones04). No son tres ejemplos seguros de la partícula verbal.

Los dos casos de *huki* se refieren a colgar una red en la popa. En [Costumbres 32, §10](https://rapanui.polycorpora.org/costumbres32) la red se menciona antes del verbo. En [Costumbres 33, §7](https://rapanui.polycorpora.org/costumbres33) después de *he-huki* se explicita la red con *i* y viene el lugar. Son descripciones de una misma práctica. En Ev6 no aparece *i* ante *te mea ke*. [Kieviet, 2017, p. 395](https://refubium.fu-berlin.de/bitstream/handle/fub188/21959/124-3-581-1-10-20170124.pdf?isAllowed=y&save=y&sequence=1#page=417) muestra que la marca de objeto se puede omitir en ciertos contextos. La falta de *i* no resuelve por sí sola la sintaxis. No se atribuye el papel de objeto directo ni la escena de la red al signo V13.

Los dos relatos de pesca permiten un contraste que los glifos todavía no ofrecen. La mención de la red antes o después del verbo se puede seguir por el contenido de toda la oración. En el recitado de Ev6 no sabemos si el centro completa lo anterior, comenta la figura o inicia otra unidad.

## Reproducción

Desde la raíz, ejecutar `node baston/marcosHistoricos.js ruta/al/corpus_rapanui.csv --verificar`. Se comprueba la huella del archivo privado de R198. El JSON solo contiene coordenadas, indicadores de inicio, formas consultadas y totales. Las filas se localizan por página, número impreso, número dentro de la tabla y posición de la primera palabra desde uno. El programa no publica las filas ni las traducciones.
