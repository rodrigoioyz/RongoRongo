# Un competidor de 088 en el recitado de Metoro

**B273–B275 · 28 de diciembre de 2026** · [Criterios](planVozParentesco.md) · [Programa](vozRelaciones.js) · [Ubicaciones y distribuciones de control](vozRelaciones.json)

## B273 · Palabras cercanas en todas las líneas recitadas

Se usan las 83 líneas de A, B, C y E con recitado. Las dos matrices gráficas comparten la misma voz. Se incluye toda aparición como componente, una vez por grupo. Para un grupo en posición k de m, el centro oral es la parte entera de (k − 0,5) × n / m, más uno, siendo n el número de segmentos. Se admite una posición a cada lado y se asigna de izquierda a derecha la primera mención libre dentro del intervalo. Se evita reutilizar una mención para dos grupos del mismo contraste. Los emparejamientos de palabras distintas se calculan por separado y pueden competir por una posición.

El [texto impreso en Barthel, pp. 169–225](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf) permite verificar el diccionario reducido y sus ampliaciones. Ev2 W29–30 y Br4 W25 fijan el código oral 98 para *a*. Aa2 W4–5 y Aa8 W34 permiten reconocer *no*, *to* y *vero*. En Ev5 W31 aparece *Ao*. No se distingue aquí la función de una palabra por su ortografía. La forma *a* puede tener otros usos, y los posesivos de la lengua exceden las formas evaluadas. En 4.224 segmentos hay *a* en 30, *o* en 233, *o te* en 149 y *a te* en uno. La escasez de *a* limita el contraste.

| Número en D1 y D2 | Grupos con voz | Cerca de *a* | De *o* | De *to* | De *tona* | De *no te* | De *vero* |
|---|---:|---:|---:|---:|---:|---:|---:|
| 086 | 12 | 0 | 1 | 1 | 0 | 0 | 8 / 6 |
| 087 | 3 | 0 | 0 | 1 | 0 | 1 | 2 |
| 088 | 5 | 0 | 1 | 1 / 0 | 0 | 0 | 2 |
| 078 | 11 | 0 | 1 / 2 | 0 | 2 / 1 | 0 | 0 |

Un único número indica que las dos versiones dan la misma cantidad. No siempre es el mismo lugar. El *o* cerca de 088 es el de Ev5 W30. En Aa2, *no te tagata* coincide con el centro y *vero tahi* con el puesto siguiente. En Aa8 W34 compiten *to* y *vero* dentro de una sola frase. Ninguna de estas palabras se asigna automáticamente al signo.

## B274 · Cuánto depende *vero* de Mamari

En cada línea con un signo de interés se desplazan cíclicamente las posiciones orales por todos los desfases, conservando el orden circular, la longitud y las frecuencias. Se recomputa el máximo de emparejamientos sin cruzar los extremos de la ventana. La convolución de los histogramas da la distribución del total bajo rotaciones independientes por línea. La cola es la fracción que iguala o supera la cuenta observada. **El vocabulario y los pasajes llamativos ya se conocían.** Las colas son descriptivas y no corrigen la selección entre hipótesis.

| Contraste con *vero* | D1 | D2 | Media al rotar en ambas |
|---|---:|---:|---:|
| 086 en toda la parte recitada | 8/12 | 6/12 | 1,67 |
| 086 sin Cb13 ni Ca14 | 3/7 | 3/7 | 0,51 |
| 086 fuera de Mamari | 0/3 | 0/3 | 0,11 |
| 087 y 088 reunidos solo como control de las dos numeraciones | 4/8 | 4/8 | 0,45 |
| Igual, sin Ev4 ni Ca13 | 2/6 | 2/6 | 0,31 |

En Cb13, G6, G9 y G11 coinciden exactamente con tres segmentos con *vero*. En Ca14, G8 y G14 coinciden en D1 y las dos proyecciones cambian en D2. En ambas versiones se mantienen Cb7, Cb8 y Cb12 al retirar ambas líneas de partida. Las colas para 086 son 0,000091 y 0,00795 en el conjunto, pero desaparece toda coincidencia al retirar Mamari. Este contraste no identifica una lectura estable de 086 en todas las piezas.

## B275 · Lectura o descripción

Las cuatro proximidades de 087 y 088 a *vero* son Aa2, Aa8, Ca13 y Ev4. El [índice de Barthel, números 86–88](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=124) clasifica **las cuatro** como 088. [B243](tahuaDosCodigos.md) ya había comprobado el desacuerdo en Tahua. La coincidencia numérica con el 087 de I sería engañosa. Las líneas recitadas no incluyen el Bastón.

[Scheuermann, cotejo de dibujos con la lista de Jaussen, pp. 40–41](https://forschungskontor.hier-im-netz.de/4-Metoros%20Beschreibung%20der%20Rongorongo-Zeichen%20V4-3.3.pdf) ya relacionaba 086 con *vero* y 088 con *ao* entre otras posibilidades. Ese cotejo comparte informante y no aporta una segunda lectura antigua. Aquí se comprueba cuantitativamente la ubicación y la falta de exclusividad. En [Ev5](anclasKeiti.md) la proximidad de *Ao* se sostiene tanto por distancia entre repeticiones como por proyección.

La explicación económica es que Metoro podía reconocer y nombrar rasgos de las figuras dentro de un recitado más amplio. También caben lecturas relacionadas, voces añadidas y una clasificación editorial imperfecta. Las observaciones no separan estos mecanismos, ni justifican traducir la serie por una partícula de filiación o por una palabra común.
