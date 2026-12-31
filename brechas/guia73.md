# B873–B883 · El cambio de *maharoga* e *ihe* en Tahua Aa7

31 de diciembre de 2026 · [Etapa anterior](guia72.md) · [B873. Plan y trabajos previos](planAa7.md) · [B882. Léxico y fuentes](lexicoAa7.md) · [Índice de calcos](calcosAa7.tsv)

**La explicación mejor apoyada es que Metoro abrevia una pareja de expresiones de valoración y cambia la forma de otra frase.** Los dos cambios coinciden en las dos últimas fórmulas estelares de Aa7. En otros pasajes se separan. La evidencia alcanza al recitado y a la disposición local de los dibujos. No sabemos si los grabadores asignaban una pronunciación determinada a cada figura.

G designa un grupo gráfico según el catálogo indicado, W un segmento del recitado M22. La numeración de la tabla es RRC, que identifica Aa7 como Ar7. El punto une componentes dentro del mismo grupo. La raya separa grupos. Los números representan formas catalogadas.

## Cómo se distingue una explicación de otra

| Posiciones en Aa7 | Grupo anterior a 008.008 | Primer miembro oral | Cierre en la posición de 004 |
|---|---|---|---|
| W22–25, 32–35 | Dos grupos de 002b, el segundo con variante en un caso | *maitaki / maharoga* | *ka tau avaga* y *tau avaga* |
| W44–47, 57–60 | Dos grupos de 002b | *maitaki / maharoga* | *te ihe tau* y *ma to ihe* |
| W71–73, 83–85 | Un grupo 002b.002b | *maitaki* | *ihe ihe tau* en ambos |

La secuencia básica de seis posiciones ya se conocía por [B870](maharoga.md). Los resultados que permiten interpretarla son los siguientes.

1. [B874. La frase que desaparece](frasesAa7.md). En los nueve W con *maharoga* se conserva el marco completo del último *maitaki* y se sustituye únicamente esa palabra. Es la pareja que reaparece en más construcciones entre las 162 sustituciones dirigidas estudiadas. El sentido aproximado es «lo bueno o bello / lo admirable». Mientras el recitado se acorta, las dos últimas fórmulas tienen nueve y siete palabras frente a once o trece antes. No se compensa la longitud perdida.
2. [B878. Un control en el reverso de Tahua](ventanaVai.md). En Ab6 la cadencia de *vai* sitúa *ta ku maitaki* y *ta ku maharoga* junto a dos 002b separados por 070. Un mismo tipo de figura puede ocupar ambos puestos. [B877. Rasgos visibles](divisorAa7.md) muestra que el divisor vertical ayuda a distinguir los entornos de *maharoga* y *matariki*, pero no decide entre los dos nombres de valoración. En Aa7 el cambio de unión coincide con el avance del recitado y con cambios de clasificación editorial.
3. [B879. La tercera repetición invierte el orden](cierreHenua.md). En G75–77 hay 004 – 001 – 002b.002b, frente a *ihe ihe tau / ma te henua / maitaki*. La repetición ya ocurrió cuando se llega a *maitaki*. En G80–82 y G86–88 hay un solo 002b con añadidos y un *ihe* sencillo, pero *maharoga* sigue ausente. No hace falta suponer un traslado de la repetición desde el signo doble hacia 004.
4. [B875. Las ocho menciones](cierresIhe.md) y [B876. Competencia entre signos](azarIhe.md). Cinco *ihe ihe tau* están en Ab5 y Ab8, sin 002b.002b en ninguna de las dos líneas. En las tres líneas con la fórmula no hay ningún grupo que contenga dos 004. Con un margen de dos W, 004 es el primer candidato en cuatro ediciones, con siete de ocho. En RRC el resultado cambia de cero a ocho al pasar de coincidencia central a tres W. Fuera de esas tres líneas persiste una relación de 004 con *ihe* más clara que con *tau*. La posición aproximada no garantiza correspondencia palabra por palabra.
5. [B880. Intercambio junto a un ave](avesIhe.md). En RRC, cinco de cinco 004.600 de Tahua admiten *ihe* antes de *manu*, frente a dos de dos con *hokohuki* antes de *manu* en Mamari. Tres ediciones clasifican el último de Mamari como 004.400. En sentido inverso coincide uno de cuatro. Esto desaconseja atribuir una lectura única a 004.
6. [B881. Recuperar la repetición sin verla](copiaOculta.md). Tras reducir cada serie de *ihe* a una palabra, el comienzo de W predice 13/14 resultados ante *tau*, nueve de diez fuera de Aa7. Entre los nueve sin palabra inicial previa hay ocho dobles. Los cinco con *e*, *te* o *ma te* son sencillos. Ab8 W45 es la excepción. Se trata de un criterio retrospectivo que usa palabras y divisiones ya transcritas.

## Límite de la interpretación

[B882](lexicoAa7.md) distingue la palabra rapanui que designa un pez de pico largo, la comparación propuesta para *ma to ihe* y la frase *ihe ihe tau*, todavía sin traducción segura. Los tres casos de Aa7 conservan una asociación entre el doble gráfico y el oral a ambos lados de un grupo intermedio. La coincidencia respalda un patrón de esta línea. Los casos externos impiden convertirlo en una regla necesaria para el recitado.

Para discriminar causa gráfica y elección del recitador haría falta un contraste que rompa la coincidencia entre posición y forma. Por ejemplo, un testimonio independiente que alterne figura compacta y separada en orden inverso dentro de la misma fórmula, con correspondencia oral verificable. Otra transcripción de la misma madera solo aporta una decisión editorial distinta. Los paralelos gráficos de Washington carecen de las palabras necesarias para este contraste. No queda demostrada una lectura del rapanui de los talladores ni una regla de pluralización.

## Reproducción y verificación de B883

Node.js 24 desde la raíz del repositorio, con [data de la versión fijada](https://github.com/gpblaney/rongorongo/tree/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data) guardada como `cotejo`. Se emplean [el texto M22](anclaKokore.cjs), [el vocabulario cotejado](../articulos/metoro/analisis/vocabulario_cotejado.csv), [el orden por cara](numeroLocal.cjs) y [los datos del corpus](basesAccion.cjs). Las cuatro ediciones comparan el mismo material. Las búsquedas proceden de un examen retrospectivo de 83 líneas. Las comprobaciones de B880 y B881 surgieron durante la exploración.

```sh
node brechas/frasesAa7.cjs cotejo --verificar
node brechas/cierresIhe.cjs cotejo --verificar
node brechas/azarIhe.cjs cotejo --verificar
node brechas/divisorAa7.cjs cotejo --verificar --png=cotejo/RRC-64%
node brechas/puentesAa7.cjs cotejo --verificar
node brechas/cierreHenua.cjs cotejo --verificar
node brechas/avesIhe.cjs cotejo --verificar
node brechas/copiaOculta.cjs cotejo --verificar
node brechas/verificarAa7.cjs cotejo --png=cotejo/RRC-64%
```

Los ocho programas de análisis comparan 31 salidas. [Las 79 observaciones visuales](lecturaRasgosAa7.tsv) y [el índice de 54 calcos enlazados](calcosAa7.tsv) son datos de entrada. [El noveno programa](verificarAa7.cjs) coteja las referencias y los identificadores de los 105 PNG distintos en su unión. Omitir la opción de PNG permite comprobar las tablas sin verificar los archivos de imagen. Los calcos no sustituyen un examen de las superficies originales.
