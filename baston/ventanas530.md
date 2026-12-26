# Los tres últimos signos reaparecen al comienzo

**B02 · 25 de diciembre de 2026** · [Criterios anteriores a la prueba](limites530.md) · [Programa](ventanas530.js) · [Ventanas con índices](ventanas530.json)

El resultado común más concreto es reversible en la **notación numérica**. Al quitar los tres lugares de partida del recuento, cada tercer signo de la serie se encuentra también al inicio de otra secuencia del Bastón unido a 076. Las ubicaciones coinciden entre las dos matrices. Al conservar sufijos, una de las tres identidades deja de ser literal.

| Después de 430.076 – 530 | Otro inicio en el Bastón, D1 / D2 | Dos grupos siguientes | Estrofas sin normalizar de [Gregorio de Souza](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I_stanzas.txt) |
|---|---|---|---|
| 381 en I | Ia10 g4 / Ia2 g4 y g7 en ambas líneas | 734 – 503 y 006.074 – 070 | 381.076 dos veces, registros 42 y 43 |
| 298 en I | Ia01 g42 / Ia11 g43 | 023 – 380.380 | 298.076, registro 374 |
| 020 en T | Ia10 g66 / Ia2 g67 | 700 – 071 | **020f**.076, registro 63. [T, registro 26](https://github.com/jgregoriods/santiago-staff/blob/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/T_stanzas.txt#L26) tiene 020 sin letra. |

### ¿Son signos reservados a una terminación?

Con la regla de tres grupos de la investigación anterior, pero sin los casos de partida, se obtiene lo siguiente. Las X se cuentan solo cuando el grupo es exactamente el código y 076. Las Y y Z deben ser el signo suelto. «Fuera» incluye tramos cortos, largos y grupos sin inicio identificable. En D1 la matriz no contiene filas de T.

| Código | X | Y | Z | Fuera de trío |
|---|---:|---:|---:|---:|
| 381 | 2 | 2 | 0 en D1, 1 en D2 | 3 |
| 298 | 1 | 1 | 0 | 2 |
| 020 | 1 | 0 | 0 | 0 |

En D2 el otro cierre es **073.076 – 002 – 381** en Tb3 g9–11, correspondiente a Ta09. Sigue un grupo ilegible. El cierre es inseguro. En el archivo de estrofas de I, el registro 11 también termina en 381. La matriz prolonga ese tramo hasta seis grupos, pues después de 381 no detecta el inicio restituido como 755(.076). La clasificación de un signo como final puede cambiar aunque el signo permanezca idéntico. Los datos no identifican un sufijo común ni una palabra determinada.

### ¿Un solo componente después de 530?

Se tomaron todos los grupos 530 sin exigir una unidad de longitud tres. Se excluyeron los tres lugares objetivo y se exigió un grupo previo legible unido a 076. Se informa también el control sin ese requisito. No se suman las matrices.

| Otros casos | D1, simples / legibles | D2, simples / legibles |
|---|---:|---:|
| Bastón con inicio exigido | 8/11 | 6/9 |
| T con inicio exigido | sin filas | 2/2 |
| Otras piezas con inicio exigido | 0 casos | 0 casos |
| Todos los 530 sueltos restantes, cualquier grupo previo | 11/23 | 12/22 |

Los dos controles de T, 079 y 069, se conocían al inspeccionar las líneas. Fuera de I y T no apareció una prueba externa elegible. Con el requisito de inicio, **320.076, 099.071 y 600.071** refutan la predicción universal en las dos matrices. El primero ya inicia otro tramo según el criterio. Los dos últimos siguen siendo contraejemplos aunque se descarte ese reinicio. En D1 se cuenta un 076 aislado como grupo simple, sin atribuirle el valor de Z.

En los otros casos de I con continuación simple, la posición posterior abre otro inicio en 5 de 8 en D1 y 3 de 6 en D2. En cada edición quedan dos límites inciertos y una continuación legible distinta, **027.076 – 530 – 600 – 060**. En T hay un reinicio y una lectura incierta en D2. Por tanto, el componente único no garantiza el cierre.

### Cómo verificar

Desde la raíz, ejecutar `node baston/ventanas530.js --verificar`. El JSON indexa el grupo 530 en las ventanas de control y el signo examinado en las posiciones. La extracción no cruza líneas. Se toma como límite mecánico un grupo ilegible o con 999, el fin de línea o un grupo legible de dos o más componentes acabado en 076. La columna de límites conserva estas diferencias. El programa calcula los conteos sobre las matrices. El cotejo con los archivos de estrofas es documental.

### Siguiente control

Antes de interpretar el retorno a X, medirlo entre **todos** los terceros grupos simples distintos de I y T cuya primera pareja sea legible y empiece por X.076. Excluir los tres sitios de partida y exigir que el mismo número unido a 076 esté en otra línea de I, primero con cualquier longitud y después exigiendo trío. Comparar además con los grupos simples de la posición intermedia. No usar un resultado seleccionado a posteriori como prueba de desciframiento.
