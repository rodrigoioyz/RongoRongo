# B442 · La figura de Aa1 y la mención de *henua* en W76

29 de diciembre de 2026 · [Programa](branquiasOnce.js) · [Resultados](branquiasOnce.json) · [Paralelos de P, H y Q](copiasOnce.md) · [Rayado](impresoOnce.md)

**El mejor candidato para las posibles branquias de Davletshin es 015af.** En la [figura 1, p. 106](https://www.researchgate.net/profile/Albert-Davletshin/publication/380232893_Hatching_in_the_Hieroglyphic_Script_and_Iconography_of_Easter_Island_Rapa_Nui_Comparison_with_Maya_and_Nahuatl_Scripts/links/6864c1a939c358351205fdda/Hatching-in-the-Hieroglyphic-Script-and-Iconography-of-Easter-Island-Rapa-Nui-Comparison-with-Maya-and-Nahuatl-Scripts.pdf#page=11) se ven tres trazos largos y rayas cortas hacia ambos lados. En el [calco de Barthel](https://commons.wikimedia.org/wiki/File:Barthel_Aa.png), línea superior, a unos dos tercios del ancho, esta forma queda entre dos figuras 384. Es el grupo 64 en [tablets.json](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) y en la primera matriz del proyecto, y el 66 en la segunda. Leer literalmente el ordinal Aa1:68 del autor en la primera matriz llevaría a 025, cuatro grupos después. El cotejo identifica una forma probable. La interpretación anatómica sigue abierta.

## El orden de los signos exige una explicación

| Línea y grupos | Antes de las dos figuras | Primera figura | Entre ambas | Segunda figura | Después |
|---|---|---|---|---|---|
| Aa1 #62–66 | 063a | 384 | **015af** | 384 | 066ax |
| Hr6 #41–45 | **011** | 385 | 095j:059fx | 385 | 028x |
| Pr6 #8–12 | **001** | 382a | 090af | 382a | 024a |
| Qr6 #10–14 | **011** | 385 | 090f | 385 | 025 |

[Davletshin, p. 129](https://thepolynesiansociety.org/jps/index.php/JPS/article/download/522/385#page=34), propone una sustitución que respaldaría *mea*. Si se hacen corresponder de izquierda a derecha las dos figuras repetidas de cada fila, 015af queda en el puesto de 090 o del compuesto de H. Los bastones preceden la pareja. Para sostener aquella sustitución hace falta justificar otro emparejamiento o un cambio de orden. Tampoco se demuestra que 015af equivalga a 090.

## Qué permite el recitado de Metoro

W76 contiene los códigos orales 33.3.6, con *henua*. Se probó si su posición se determina sin buscar esa palabra. Se supusieron dos referencias únicas en la línea, 070 con W63 (111) y 739.052 con W84 (340). Fuera de Aa1, 111 acompaña en la misma línea a 070 en 23 de 24 líneas en la primera matriz y 22 de 23 en la segunda. Las ocho líneas con 340 tienen 052. La coincidencia por línea por sí sola deja abierta la posición.

Se asignan en orden 19 grupos a 22 segmentos distintos, fijando ambos extremos y dejando tres segmentos interiores libres. Las dos matrices dan las mismas cuentas.

| Supuestos | W73 | W74 | W75 | W76 | Total |
|---|---:|---:|---:|---:|---:|
| Solo los extremos | 120 | 360 | 440 | 220 | 1.140 |
| Ambos 384 con segmentos que contienen 28 | 29 | 29 | 1 | 166 | 225 |
| Lo anterior y 025 con 160 | 7 | 7 | 1 | 166 | 181 |
| Extremos y 445 con 548 en W73 | 0 | 0 | 0 | 84 | 84 |

W75 y W77 contienen 28, pero también W72. El código 28 aparece en 76 de las otras 82 líneas y discrimina poco. El último supuesto fuerza W76. Fuera de Aa1 ninguna de las cinco líneas con 445 tiene 548. Las cuentas describen asignaciones posibles bajo supuestos exploratorios, sin probabilidades asociadas.

**Decisión.** Mantener W76 como candidato para 015af y excluirlo del recuento de lecturas confirmadas. Esta línea no permite trasladar *henua* de Aa1 a los bastones de H, P o Q.

Verificación con `node cotejo/branquiasOnce.js DATOS --verificar`. DATOS contiene tablets.json. El programa usa la [capa principal del recitado](../baston/notasRecitado.js) y comprueba las sumas de ambas fuentes.
