# Makere entre dos 092 en Keiti y junto a 092f en Aruku Kurenga

**B197–B199 · 28 de diciembre de 2026** · [Plan](planFlancos.md) · [Cálculo](vozFlancos.js) · [Posiciones, alternativas y costes](vozFlancos.json)

En Ev7 los ocho 092 y un **090f** ocupan nueve lugares con la misma separación que nueve menciones de nombres agrupados por Barthel, exactamente en D2 y con un solo cambio de separación en D1. La palabra en el lugar adicional es *makere*. En Br7 la otra mención se sitúa junto a **092f**, lejos del **095f** de la misma línea. Es una correspondencia local con el recitado, sensible a las omisiones y a la elección de referencias.

## Qué se conocía

* En su [tabla comparada, p. 203, entrada 92](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=35), Barthel reúne *koka, makere, pepe, takaure* y *veveke*. [Scheuermann, 2023, tabla del PDF p. 41](https://forschungskontor.hier-im-netz.de/4-Metoros%20Beschreibung%20der%20Rongorongo-Zeichen%20V4-3.3.pdf#page=41) ya lista *makere* bajo 90 y 92. Los números de esa tabla no se interpretan aquí como menciones independientes. La matriz oral tiene exactamente **dos segmentos** con el código 183. No es un descubrimiento del vínculo léxico.
* La fuente histórica da para *makere* una cucaracha negra. El [diccionario difundido por el Ministerio de Educación de Chile, reptiles e insectos](https://bibliotecadigital.mineduc.cl/bitstream/handle/20.500.12365/17168/Diccionario_Rapa_Nui.pdf?sequence=1#page=66) da ciempiés. El [comentario sobre Ahu Makere, nota 20](https://bibliotecadigital.ciren.cl/server/api/core/bitstreams/f9e2395f-a09d-411a-8857-3cb2a1c8450f/content#page=69) también lo aproxima al ciempiés. Ninguna de estas glosas demuestra qué figura pretendía nombrar el tallador. Se conservan los cinco términos de la tabla histórica sin imponerles una clasificación zoológica actual.
* Las dos líneas se escogieron porque contienen [centros entre flancos iguales](flancos.md). La comparación con *makere*, la selección de las referencias y los controles de distancia surgieron **después** de abrir el recitado. No hay segundo informante.

## B197 · Situar el centro sin puntuar su palabra

G cuenta grupos en dirección del recitado y W segmentos orales desde uno. En [Ev7 de Keiti](https://kohaumotu.org/rongorongo_org/metoro/ev07.html) se invierte el orden de los grupos del [impreso, p. 56](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=66). El campo 34 de Rongopy pasa a ser G10. Para [Br7](https://www.kohaumotu.org/rongorongo_org/metoro/br07.html) se conserva [el sentido del inventario](https://www.kohaumotu.org/rongorongo_org/b/br0708.html).

| Lugar | Extremo izquierdo propuesto | Extremo derecho propuesto | Interior si se mantiene la distancia |
|---|---|---|---|
| Ev7 | G7, 755 con *tara* en W8 | G14, grupo que acaba en 009 con *ragi* en W15 | G10, 090f con *te makere* en W11 |
| Br7 D1 | G8, 381 con *tagata* en W12 | G11, 080 con *hetu* en W15 | G10, 092f con *makere* en W14 |
| Br7 D2 | G9, 381 con *tagata* en W12 | G12, 080 con *hetu* en W15 | G11, 092f con *makere* en W14 |

Se ensayan todas las posiciones de las voces de los extremos. El primer 009 de Keiti está ligado a un componente incierto. Si se lo descarta, D2 conserva G24 con W25 y devuelve también W11, mientras que D1 pierde el ajuste exacto. El apoyo para 755 y 080 está en [Barthel, p. 203](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=35). El emparejamiento 381 con una mención de persona es una hipótesis amplia. En Br7 el extremo derecho solo ya sitúa la palabra inmediatamente antes de *hetu* **si** no hay salto. La distancia a 381 es compatible con W12. No se deduce una traducción de 381.

**Cuánto cuesta mover el centro.** Se dejan fijos ambos extremos y se omiten un grupo y un segmento interiores en todas las combinaciones, conservando el orden de lo demás. Entre G7 y G14 de Keiti hay 36 maneras. En 13, G10 conserva W11, en ocho recibe W10, en nueve W12 y en seis queda sin voz. En Br7, de cuatro opciones solo una conserva W14, una lleva a W13 y dos dejan el glifo sin pareja. No son probabilidades de lo que hizo Metoro.

## B198 · El lugar de más en Keiti

El control siguiente usa el espaciado de toda la serie y prescinde de 755, 009, 381 y 080. Las cinco voces se fijan con la lista de Barthel, en la que él ya empleó el testimonio de Metoro.

| Coordenada | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| W | 10 | **11** | 12 | 14 | 20 | 22 | 24 | 26 | 28 |
| G en D1 | 9 | **10** | 11 | 13 | 18 | 20 | 22 | 24 | 26 |
| G en D2 | 9 | **10** | 11 | 13 | 19 | 21 | 23 | 25 | 27 |
| Forma en el archivo con letras | 092 | **090f** | 092 | 092 | 092 | 092 | 092 | 092 | 092 |

Se ordenan los dos conjuntos y se suma, para cada paso, la diferencia absoluta entre la distancia gráfica y la oral. No se ajusta el coste según la palabra ni la figura. El desplazamiento inicial es libre.

* Con los ocho 092, se retira cada uno de los nueve segmentos por turno. Solo retirar **W11** da el coste mínimo, 1 en D1 y 0 en D2. La segunda opción retira W10, con 2 y 1.
* Se conservan las nueve menciones y se permite agregar a los ocho 092 cualquier otra posición de la línea, incluso una ilegible. De 35 opciones en D1 y 36 en D2, solo **G10** minimiza el coste. El segundo lugar es G8 en ambas. Las dos operaciones son controles recíprocos de una alineación, no réplicas independientes.

El primer 092 acompaña *takaure* y el siguiente, *veveke*. Se repite la forma de los flancos pero cambia la palabra. El 090f se integra aquí en una serie que no contiene *hakaua*. La distancia por sí sola no distingue una lectura de una descripción de las figuras.

## B199 · Qué queda entre los dos 008 de Aruku Kurenga

En Br7 se pueden colocar los últimos tres 008 sueltos en las tres menciones finales de *raa* sin mover ninguno por separado. G33, 35 y 41 de D1 o G34, 36 y 42 de D2 dan W39, 41 y 47. Es la única terna que mantiene la distancia. El 001 interior cae entonces en W45, que contiene *henua*. El control local de los dos primeros 008 recupera la misma posición central.

El **095f** queda en W40, **una expresión con kava**, no la mención de *makere* de W14. Tampoco hay *nuku* ni *hakaua* en Br7. La colocación no demuestra que *kava* corresponda al signo entero. Al variar la premisa de cobertura, omitir el único grupo interior y la única frase interior deja a ambos sin asignación.

### Límites y reproducción

El código separa los identificadores orales de los números de signo. Los demás segmentos que llevan el código de *pepe* se conservan incluso si la acepción cambia. En Ca6 hay dos menciones del código de *takaure* sin un 092. Dos 092f de Bv6 sin *makere* exigen un control adicional. No se atribuye una lectura universal a 090f, a 092f ni a la terminación f.

Desde la raíz, `node baston/vozFlancos.js --verificar`. La matriz de R045 contiene 83 líneas con voz en cada edición. Los conteos y repartos se verifican por programa. Las glosas y la lectura de letras se auditan en los enlaces.
