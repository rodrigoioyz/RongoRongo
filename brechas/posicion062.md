# B836 · En Tahua se añade 062 y se conserva maro

31 de diciembre de 2026 · [Programa](posicion062.cjs) · [Todos los inicios](inicios062.tsv) · [Posiciones proyectadas](posicion062.tsv) · [Contrastes internos](insercion062.tsv)

Dos recortes de Aa7 permiten comparar **[Ar7-082](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar7-082.png) con 062 y [Ar7-088](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar7-088.png) sin 062**. En los dos se ven los elementos de los extremos. El primero añade una forma curva alzada. La terminación derecha se mantiene. T separa 003a en los grupos 85 y 91. D2 y RRC lo unen a lo anterior.

## Cómo se asignaron las posiciones

Dentro de las 83 líneas con voz se buscan dos apariciones de 001–002 y dos pares de segmentos sucesivos que contengan *henua* y *maitaki*, asociaciones de trabajo de [B829](fueraB3.md). Se exige igual distancia entre los dos inicios en componentes gráficos y en segmentos orales. Se usa el orden de catálogo, dentro de línea. Se permite la variante 2b de RRC. No se consulta la voz buscada para puntuar los inicios. El procedimiento se eligió tras observar Aa7, de modo que esto es una comprobación interna.

Solo Aa7 cumple el criterio en T, D1, D2 y RRC. Hay tres inicios orales, W93, W99 y W108. Los dos últimos distan nueve lugares, como los gráficos. RRC tiene un tercer inicio gráfico anterior, que no cumple la distancia. Al proyectar localmente un segmento por componente resulta este reparto del [recitado de Tahua, manuscrito p. 220](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf).

| Componente | Primera versión | Segunda versión |
|---|---|---|
| 004 | W98, *ihe* | W107, *ihe* |
| 001 | W99, *henua* | W108, *henua* |
| 002 | W100, *maitaki* | W109, *maitaki* |
| 062 | W101, *kua hua te hue* | ausente |
| 003 | W102, *i to maro* | W110, *o to maro* |
| siguiente | 005, W103 *te hau tea* | 144f en T y 59 en RRC, W111 *kua haú* |

Como control gráfico, buscar en una misma línea tres componentes iguales inmediatamente antes de 062–003 y antes de 003 sin 062 recupera solo Aa7 entre las líneas con voz. La igualdad es por número en T, D1 y D2 y literal en RRC. Los extremos no son idénticos y el determinante anterior a *maro* es el mismo, con cambio de *i* a *o*.

**Consecuencia.** La presencia de la mano coincide aquí con un segmento entero que contiene *hua* y *hue*. No aparece *hahaú* ni *mau* en W101. La palabra *maro* persiste al faltar 062. Esto favorece separar 003 de la mano en este recitado. No permite adjudicar una sola palabra del segmento a 062, ni atribuir a una mano todas las diferencias entre las frases.

Reproducir con `node brechas/posicion062.cjs cotejo --verificar`.
