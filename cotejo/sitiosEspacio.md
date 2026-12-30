# B544 · Localizar las figuras sin leerles la mano

29 de diciembre de 2026 · [Plan](planEspacio.md) · [Programa](sitiosEspacio.js) · [Todas las ventanas](sitiosEspacio.json)

Se ocultó el grupo central completo en 18 búsquedas de vecinos tomadas de las transcripciones. Las condiciones se eligieron al conocer los lugares candidatos. Sirven para comprobar su unicidad dentro de una edición, sin convertir la búsqueda en una prueba estadística ni identificar surcos por sí sola. Cada X consume un grupo, incluso un grupo ilegible. Las cifras con punto pertenecen a un mismo grupo. Se recorrieron todas las líneas de cada matriz.

| Contexto | D1 | D2 |
|---|---|---|
| 146 – X – 090.092 | Solo Ia04 G55, 384 | Solo Ia8 G52, 384 |
| 178.076 – X – 020.010 | Solo Ia02 G61, 386 | Solo Ia10 G59, 386 |
| 445 – 063 – X – 015 – X – 066 – 498 | Solo Aa1 G63 y G65, dos 384 | Solo Aa1 G65 y G67, dos 384 |
| 420 – X – 246 | Solo Aa6 G53, 386 | Solo Aa6 G51, 386 |
| 067 – X – 029 | Solo Aa6 G66, 386 | Sin resultado por la unión de 670 con 067 |
| 025.009.005 – X – 011 | Aa8 G8 y G36 | Aa8 G8 y G35 |
| X – 004 – X – 061.022.061 – X – 015 – 745 | Solo Br3 G27, G29 y G31 | Solo Ba3, mismas posiciones |
| 078 – X – 010.001 | Solo Hv6 G18 | Solo Hb6 G19 |

El Bastón permite comparar dos personas sentadas en un mismo encuadre. La [ficha del detalle horizontal](https://commons.wikimedia.org/wiki/File:Rongorongo_I_Santiago_Staff_section.jpg) menciona I1 a I3 y parte de I14. La atribución de la banda oscura superior a I4 se propone aquí por su posición encima de I3 y por la serie visible, que incluye otras dos figuras pequeñas seguidas de la forma en U. [Mapa del Bastón](https://commons.wikimedia.org/wiki/File:Barthel_I.png) · [Barthel, transcripción desde p. 70](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf#page=28).

## Por qué no se suman los centros de P

Entre 464 – 078 – 078 y 010.001 la condición X – 078 – X – 078 encuentra solo Pv7 de D1. X – 078 encuentra solo Pb7 de D2. Se conserva el intervalo y cambia la cantidad de figuras inventariadas. En Pv11 tras 144 – X las dos ediciones permiten 384.074 ante 224, también documentado en H. El otro grupo 384.078 de Pv11 se divide en dos en D2. No se fuerza la identificación de ninguna de estas formas en la foto por mera posición relativa.

En Aa8, 011 por sí solo no separa los dos lugares. En Aa6 el segundo 386 queda como control secundario y en [Aa6 G88](mano386.md) persiste una duda sobre el propio signo. Las [letras y los sufijos de la transcripción](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) no intervienen en el filtro numérico.

Ejecutar `node cotejo/sitiosEspacio.js --verificar`.
