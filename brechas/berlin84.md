# B1012 · Berlín conserva dibujos que faltan en la transcripción numérica

1 de enero de 2027 · [Fuentes](wieczorek84.md) · [Programa](berlin84.cjs) · [28 líneas](berlin84.tsv) · [Correspondencias propuestas](paneles84.tsv)

**Hay material de los cuatro paneles de la figura 6 en la colección de recortes de Berlín.** Hay que catalogarlo antes de agregarlo al corpus para evitar contarlo de nuevo. La comparación se hace con las figuras y los contornos visibles. No utiliza recitados.

## Qué se está contando

| Fuente | Unidad | Resultado |
|---|---|---:|
| [Wieczorek, Frankiewicz, Oskolski y Horley, 2023, figs. 6–7, pp. 321–322](https://repozytorium.uw.edu.pl/server/api/core/bitstreams/cb589b93-900e-4db3-865d-4b6c6a5efed3/content#page=15) | Suma de las 18 cantidades impresas en la figura 7A para glifos discernibles | 387 |
| [Directorio de Berlín en RRC](https://github.com/gpblaney/rongorongo/tree/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/O) | Archivos PNG, incluidos residuos y contornos parciales | 499 |
| [Transcripción de la misma revisión](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/corpus_transliterations.json) | Identificadores de O con entrada, aun si la codificación es dudosa | 321 |
| Diferencia de conjuntos por nombre exacto | Archivos PNG sin entrada en esa transcripción | 178 |

El modelo del artículo reconstruye 28 líneas. RRC tiene imágenes en 18 y entradas en 17. Por ejemplo, Oa2 tiene seis recortes y ninguna entrada. Las 18 cantidades de la figura 7A no se han forzado a coincidir una a una con las 18 líneas que tienen imágenes. Las unidades y los límites difieren. La otra matriz D2 del proyecto solo conserva componentes numéricos utilizables de Oa4 a Oa10. Los 178 recortes sin entrada incluyen trazos incompletos y no equivalen a 178 signos nuevos.

## Correspondencias que pueden revisarse

Se inspeccionaron los 78 recortes de Oa1–3, 11, 15, 18–21, 23 y 28. Se proponen 16 correspondencias de detalle, ocho de ellas sin entrada, elegidas tras ver la figura y sin pretensión de muestreo aleatorio. La comparación es manual. Las formas aisladas más simples, en especial Oa1-017, son poco diagnósticas y se ubican por los recortes vecinos. La figura publicada contiene calcos tentativos.

| Figura 6 | Recortes de control | Qué se observa |
|---|---|---|
| A, cara erosionada | [Oa19-001](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/O/Oa19-001.png), [Oa19-002](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/O/Oa19-002.png), [Oa19-003](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/O/Oa19-003.png) | Una pareja unida por curvas, un contorno redondeado bajo dos líneas y una figura curva. Faltan las dos primeras entradas. |
| B, borde cóncavo | [Oa15-002](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/O/Oa15-002.png), [Oa15-005](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/O/Oa15-005.png), [Oa15-008](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/O/Oa15-008.png) | La figura angular central y los trazos a ambos lados fijan la posición. |
| C, borde convexo | [Oa28-002](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/O/Oa28-002.png), [Oa1-014](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/O/Oa1-014.png) | La forma con dos rombos aparece invertida en el recorte. La atribución del trazo adyacente es tentativa. |
| D, borde convexo | [Oa1-015](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/O/Oa1-015.png), [Oa1-016](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/O/Oa1-016.png), [Oa1-017](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/O/Oa1-017.png) | El extremo bifurcado y el arco junto a una forma estrecha coinciden en orden. Los tres archivos carecen de entrada. |

El caso más útil es Oa19-001. El dibujo permite comparar las cabezas sin imponer un número. Hace falta verificar los trazos en la madera para convertir el parecido en identificación. Un [estudio posterior de Wieczorek y Horley](https://www.academia.edu/172339642/New_Analysis_of_the_Berlin_Tablet_VI_4878_and_Experimental_Study_of_Ro%C5%8Boro%C5%8Bo_Carving_Techniques) explica el registro con iluminación variable. Esos datos serían especialmente útiles donde el calco se interrumpe.

## Verificación

Usar las [entradas del estudio anterior](externos063.md) y guardar la [lista de archivos de O de GitHub](https://api.github.com/repos/gpblaney/rongorongo/git/trees/6e21e71ee5c20b27ba66050edbd22e5ab1f7c308) como `directorioO.json`. El programa comprueba los 499 nombres cuando se incluye la opción de árbol. Sin ella, utiliza los intervalos consecutivos comprobados para reproducir las tablas. Las asociaciones de la figura 6 son anotaciones humanas que se contrastan visualmente en los enlaces.

```sh
node brechas/berlin84.cjs cotejo --verificar --arbol=directorioO.json
```

[Protocolo de comparación externa](plan84.md)
