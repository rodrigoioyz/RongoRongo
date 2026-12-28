# Qué se puede medir en las recitaciones

**B124 · 27 de diciembre de 2026** · [Plan](planPapeles.md) · [Programa](marcosVoz.js) · [Proyecciones individuales](marcosVoz.json)

Las 83 líneas de las cuatro piezas suman 4224 segmentos orales. En 517 aparece *kua* al comienzo con material posterior y en 493 hay *i te*, *ki te* u *o te* seguidos de material. Ambas matrices contienen los mismos segmentos. Varía el modo de dividir la secuencia gráfica.

| Selección principal | D1 | D2 |
|---|---:|---:|
| Inicio con *kua* asignable | 356 | 364 |
| Inicio preposicional con artículo asignable | 351 | 355 |
| Empates geométricos | 24 | 22 |
| Proyecciones que comparten un grupo | 241 | 236 |
| Grupo ilegible | 38 | 33 |
| Líneas con ambas clases antes del filtro por entrenamiento | 60 | 56 |

Se parte del centro de cada segmento, entre cero y uno, y se multiplica por la longitud gráfica de su línea. La única celda que lo contiene recibe la proyección. Un centro sobre la frontera entre dos grupos queda fuera. Se descarta también la colisión con cualquier otro segmento, incluso con uno que no arranque con la partícula buscada. Las cifras son oportunidades, no aciertos comprobados de alineación.

La ampliación de B123 añade *ka*, *te* y *ko te*. Quedan 486 y 986 proyecciones respectivamente a los dos lados del contraste en D1 y 497 y 977 en D2. En Keiti, E, el contraste principal tiene solo 13 candidatos nominales en D1 y 11 en D2 antes de exigir que se conozca el signo en otras piezas.

## Precaución lingüística

[Kieviet, *A grammar of Rapa Nui*, §§5.2 y 7.2](https://langsci-press.org/catalog/view/124/303/581-1.pdf) documenta tanto un marcador colectivo *kuā* como una construcción perfectiva de la familia *ku/ko* con material pospuesto. La grafía sin longitud vocálica de una transcripción decimonónica no elimina por sí sola esa ambigüedad. Además, una palabra que sigue a un artículo puede ser un verbo nominalizado. Se probará la diferencia operacional entre **dos comienzos del recitado**. Cualquier lectura del Bastón exigiría un paso adicional.

Las claves P y N en los totales identifican los dos comienzos sin filtrar. Las minúsculas dan las posiciones retenidas. En cada segmento, p y a codifican el corte principal y el ampliado con 1, −1 o cero. El verificador no exige datos de I. Ejecutar `node baston/marcosVoz.js --verificar`.

Para la siguiente prueba se fijan 1999 desplazamientos aleatorios por análisis, uno independiente por línea incluyendo cero, usando las mismas rotaciones para cada versión de la misma voz. Las letras de un código de I se retirarán únicamente para el cruce con las matrices numéricas, conservando todos sus componentes y su orden.