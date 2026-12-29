# El recitado permite comprobar una repetición oral, pero no asignarla a las copias del Bastón

**B89 · 27 de diciembre de 2026** · [Criterios B80](planFuncionDoble.md) · [Control B86](planPuestoZ.md) · [Programa](vozPares.js) · [Todas las menciones](vozPares.json)

**Entre las 83 líneas con recitado de Metoro no hay ninguna con 048 – 048 ni con 280 – 280 como grupos simples adyacentes.** Tampoco hay recitado de Metoro del Bastón en estas matrices. Al admitir componentes consecutivos queda un solo caso, Ab6 de Tahua. Comparar el recitado con otros pasajes de la misma persona permite controlar qué hace al repetir una palabra. Es una sola tradición de lectura.

## Ab6, control de la proyección

En las dos matrices hay 600 – 048.062 – 048 – 048.144 – 004.064 – 056.009 – 056 – 400. Solo los dos 048 últimos son contiguos como componentes. En el [impreso de Barthel, p. 46](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=56), los tres 048 llevan interrogante y el último termina en **076 dudoso**, en desacuerdo con 144 en las matrices. [B37](relevo430.md) ya señaló esta diferencia. No se puede contar aquí una asociación segura de 048 repetido con 076.

| Edición | Pareja mixta | Grupos de la línea | Segmentos orales | Centro de R205 | Palabra candidata dentro de dos segmentos |
|---|---|---:|---:|---|---|
| D1 | G32–33 | 91 | 116 | W41, *te hito* | *mauga* en W40 |
| D2 | G33–34 | 93 | 116 | W42, *o te ragi* | *mauga* en W40 |

El [recitado de Ab6, sección VI, antes de la indicación manuscrita p. 182](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=194) contiene *mauga* en W35, W37, W38 y W40. Las dos menciones consecutivas quedan fuera del margen. No hay *heke* en esa línea. *Honu* está en W101. No hay numeral de los buscados. Dos mediciones sobre la misma transcripción oral no duplican la evidencia.

## Alineación exploratoria sin seleccionar por mauga

Se usó solo el orden *manu* – *ragi* – *manu*, sin otro *manu* entre extremos. No se presupone la lectura de 600, 009 ni 400. Ambas matrices tienen siete pasos entre los extremos gráficos y dos desde el grupo con 009 hasta 400. Hay dos soluciones orales de orden.

| Posiciones orales | Pasos totales | Pasos finales | Menciones interiores de mauga |
|---|---:|---:|---:|
| W34, W42, W44 | 10 | 2 | 4 |
| W55, W104, W110 | 55 | 6 | 0 |

Solo la primera satisface la distancia final. Ninguna satisface también la total. Aun aceptando la primera, hay **tres** componentes 048 y **cuatro** menciones de *mauga*. No se puede asignar cada mención a un signo distinto de esa clase. El resultado permite proximidad temática y deja abierta la posibilidad de que el recitador describiese las figuras.

## Control de las demás menciones

| Forma | Segmentos que la contienen | Fuera de Ab6 | Dos menciones en el mismo segmento | Pares de segmentos sucesivos | En un segmento con numeral buscado |
|---|---:|---:|---:|---:|---:|
| *honu* | 33 | 32 | 1 | 0 | 0 |
| *heke* | 14 | 14 | 0 | 0 | 0 |
| *mauga* | 36 | 32 | 0 | 3 | 0 |

Se revisaron *erua*, *etoru* y las grafías separadas *e rua*, *e toru*, con los códigos de [R205](../mamari/numerales.md). No se volvió a hacer el contraste general de proximidad de numerales. Los pares de *mauga* corresponden a Bv12, Ab4 y Ab6. En Aa8, W77, las dos menciones de *honu* están separadas por otras palabras. Tampoco W37–38 de Ab6 forma una única palabra repetida. La búsqueda literal de *honuhonu*, *maugamauga* y *hekeheke* en el texto digital consultado de Barthel no recuperó una marca utilizable. Ni la segmentación editorial ni una búsqueda sin resultados en un impreso digitalizado prueban que tales formas sean imposibles en rapanui.

Según [Kieviet, 2017, §§ 2.6.1–2.6.2](https://langsci-press.org/catalog/view/124/303/581-1.pdf#page=90), un tipo de reduplicación de ciertos verbos indica habitualmente pluralidad del sujeto y otro admite repetición, intensidad o distribución de un evento. Hay excepciones léxicas. La duplicación de dibujos no informa por sí sola de la forma fonológica, la clase de palabra o los participantes de un evento. La coincidencia de dos dibujos tampoco selecciona el numeral dos.

Para comprobar los recuentos ejecutar `node baston/vozPares.js --verificar`. Se usan identificadores orales de [Diccionario_HPQ.js](../experimentos/Diccionario_HPQ.js) y la misma matriz de B81. G y W empiezan en uno. El cotejo del impreso y la consulta de la gramática son manuales.