# B826 · Volver a situar 003 en Bv3 sin usar maro como límite

31 de diciembre de 2026 · [Código](reparto3.cjs) · [Líneas candidatas](limites3.tsv) · [Todas las asignaciones](reparto3.tsv) · [Punto de partida B817](entre755.md)

**Una sola de siete distribuciones coloca 003 por sí solo frente al segmento con *maro*.** Esa misma distribución reúne 405 y 071 frente a la mención de un ave en vuelo. Es compatible con la agrupación de D2. El resultado depende de esa unión y del supuesto de cómo se reparten los componentes entre segmentos orales.

## Elección de extremos

Se emplean las matrices D1 y D2 con el recitado depurado de [M22](../articulos/metoro/README.md). Se abre en 755 aislado y *tara huki* (108 seguido de 110 en el mismo segmento). Se cierra en 002.600 y los segmentos contiguos con *inoino* (228) y *manu* (40). No se usa ni 003 ni *maro* para elegir los límites. Sí se conocía de antemano la secuencia de B. Es un análisis de sensibilidad, sin pieza de validación nueva.

El extremo oral derecho ocurre en Ab7, Bv3 y Bv10. El grupo 002.600 solo ocurre en Bv3 dentro de A/B/C/E en estas matrices. En Bv3 los extremos son únicos. Se comparan los dibujos de [Bb3-007](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb3-007.png) y [Bb3-008](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb3-008.png). RRC da 600.10.spike y 2.600. La identificación de un ave en el primero es compatible con *manu*, sin fijar la lectura de cada trazo.

## En qué se decide

Entre ambos extremos quedan ocho componentes en el orden 116, 206, 074, 050, 381, 003, 405, 071 y siete segmentos W3–W9. Si cada componente pertenece a un solo segmento y todos reciben al menos uno, hay exactamente una pareja contigua que debe compartir segmento. Se enumeran las siete posibilidades antes de consultar el código oral 76. El signo + significa compartir segmento en el modelo.

| Pareja reunida | Lugar de 050 | Lugar de 003 | Lugar de 405 | ¿Unión interna en la edición? |
|---|---|---|---|---|
| 116+206, 206+074 o 074+050 | W5 | W7 | W8 | Solo 206+074 en ambas |
| 050+381 o 381+003 | W6 | W7 | W8 | Solo 381+003 en D2 |
| 003+405 | W6 | W8 compartido | W8 | Ninguna |
| **405+071** | **W6** | **W8** | **W9** | **D2** |

El [recitado publicado por Barthel, B XIII](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf) tiene *ki te henua* en W6, *koia* en W7, *kua hoki to maro* en W8 y *e manu rere ra* en W9. Si se exige que 405 corresponda a un segmento con *manu*, solo sobrevive la última fila y **se recupera W8 sin usar la palabra buscada**. El componente gráfico 003 coincide con un segmento de cuatro palabras, no necesariamente con la última palabra.

Si se prohíbe reunir grupos separados en D1, solo 206+074 queda disponible. Entonces 003 cae en W7. D2 admite tres opciones internas y solo una coloca 003 en W8. No se asignan probabilidades a las siete rutas. Silencios, expansiones orales u otras correspondencias romperían el supuesto de partición. Este análisis identifica en qué depende el resultado de B817 y permite buscar un contraste donde 405 vuelva a estar junto a 003.

Reproducir con `node brechas/reparto3.cjs cotejo --verificar`.
