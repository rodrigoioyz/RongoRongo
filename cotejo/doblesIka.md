# B495 · ¿Puede Metoro decir *tui ika* ante dos peces de tipo 700?

29 de diciembre de 2026 · [Programa](doblesIka.js) · [Intervalos y pares](doblesIka.json) · [La pareja 711 de Mamari](pecesSerieHP.md)

**En Er5, *tui ika* está entre dos repeticiones de *te hau tea*. En el intervalo gráfico correspondiente hay una figura incierta y dos 700 separados.** Este ejemplo importa porque en Mamari la descripción de ensartar pescado coincide con dos 711 unidos a otra figura. La expresión de Metoro es compatible con más de una disposición gráfica.

## El quinto intervalo de Er5

En las 83 líneas se buscaron todos los grupos que solo contienen 005 y todos los segmentos cuya expresión completa es *te hau tea*. Cuando hay al menos dos de cada y la misma cantidad en los dos canales, se emparejan en orden. Er5 es la única línea con seis de cada. En las dos matrices los grupos son 3, 6, 8, 10, 14 y 18, y los segmentos 3, 6, 8, 10, 14 y 17. Los cinco primeros coinciden incluso en posición absoluta.

| Entre dos 005 | Grupos interiores | Entre dos *te hau tea* | Número de segmentos interiores |
|---|---|---|---:|
| G3 y G6 | 204 – 009 | W3 y W6 | 2 |
| G6 y G8 | 204 | W6 y W8 | 1 |
| G8 y G10 | 205 | W8 y W10 | 1 |
| G10 y G14 | 205 – 001 – 049 | W10 y W14 | 3 |
| G14 y G18 | **desconocido – 700 – 700** | W14 y W17 | **2**, *te manu* y *tui ika* |

El [impreso de Er5, p. 55](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=65) propone 205s con duda en G15. Se conserva el cero. [Recitación de Keiti, V, p. 196](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=28). En las 83 líneas hay diez intervalos bajo estas condiciones por matriz. El otro intervalo con *ika*, Er4, abarca treinta grupos sin 700, 710 ni 711. La correspondencia no se generaliza a cualquier *ika*.

## Qué queda obligado y qué queda abierto

Si cada uno de los dos segmentos describe uno o más grupos contiguos, hay dos repartos. En ambos, el último 700 queda bajo *tui ika*. Solo en uno quedan los dos 700 juntos bajo esa expresión. Las dos posibilidades son dividir después de G15 o después de G16. Admitir silencios debilita la asignación. Lo más firme es la coincidencia de los intervalos, sin 711 identificado en ellos. G15 queda dudoso.

En toda la capa con voz solo tres líneas tienen secuencias máximas de al menos dos grupos 700 simples, contiguos. Ca5 tiene tres y ninguna mención oral de *ika*. Er5 y Er9 tienen dos cada una. En Er9 aparece *ika erua*. Se necesita verificar su posición con referencias diferentes antes de asociarlo a esa pareja.

Ejecutar `node cotejo/doblesIka.js --verificar`.
