# B494 · Tres menciones de *ika* al terminar una línea de Keiti

29 de diciembre de 2026 · [Programa](bordesIka.js) · [Los dos extremos de las 83 líneas y el control de Keiti](bordesIka.json) · [Antecedente de *reva*](revaIka.md)

En Er6 hay una oportunidad de separar *ika* de *reva* sin proyectar posiciones proporcionales. **Las dos figuras de pez que el catálogo identifica con seguridad quedan frente a dos menciones de *ika*. La única frase con *reva* entre las tres cae frente al signo dudoso.** Esto supone una correspondencia uno a uno después de un estribillo. Se puede evaluar dónde falla esa suposición.

## Todos los extremos

Se contaron los grupos contiguos que contienen 700, 710 o 711 y los segmentos que contienen *ika*, partiendo de cada inicio y final en la [capa del recitado](../baston/notasRecitado.md). El punto de partida es el extremo de la línea en esta edición. No se asegura que aquí termine una oración. Se corta en la primera falta, incluso si es una laguna. Ambos inventarios dan la misma tabla. Los otros 161 extremos tienen cero en ambas columnas.

| Extremo | Grupos con pez del conjunto | Segmentos con *ika* | Qué ocupa el borde |
|---|---:|---:|---|
| Bv1, inicio | 1 | 1 | 700 junto a una mención de *reva* e *ika* |
| Bv2, final | 1 | 2 | 700.003 en D1, 700 en D2 |
| Bv9, final | 0 | 1 | Grupo desconocido |
| Cb8, final | 1 | 0 | 700 |
| Er6, final | 2 | 3 | 711 seguido de 700 |

## Una alineación condicional

[Barthel, p. 55](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=65) y [la transcripción de Er6](https://kohaumotu.org/Rongorongo/E_722/Er06.html) dan 711 con interrogante antes del 711 seguro. Se mantiene el cero en D1 y D2. Para comprobar el límite izquierdo, se tomó la última aparición de 004.430 o 004.431 seguida por 022.380 en cada línea de Er. En la voz se tomó el último par de segmentos con *hokohuki* y *kiore*. La elección de estas dos series es exploratoria. Se conocen los dos finales.

| D1 / D2 | Impreso, en orden | [Recitado, p. 196, VI](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=28) | W |
|---|---|---|---:|
| G33–34 / G34–35 | 004.430 – 022.380y | *hokohuki – kiore* | 44–45 |
| G35 / G36 | 204.077 | *tagata hakareva* | 46 |
| G36 / G37 | **711?** | *ka reva te ika* | 47 |
| G37 / G38 | **711** | *e atu te ika* | 48 |
| G38 / G39 | **700** | *ko te ika* | 49 |

Después del par quedan cuatro grupos y cuatro segmentos. La igualdad se repite en Er3 con seis y seis. En Er4, Er7 y Er8 los tamaños difieren en ambas matrices. En Er7, por ejemplo, quedan cinco grupos en D1 y cuatro en D2 frente a seis segmentos. No se debe convertir la igualdad local de Er6 en regla de lectura. El JSON incluye también los casos sin pareja en una de las capas.

**Lo que cambia.** Aun si la alineación propuesta es exacta, la forma segura 711 estaría frente a *ika* sin *reva*. El primer grupo de pez podría haber sugerido la suspensión, pero el recitado ya incluye *hakareva* justo antes. La voz puede describir una escena completa. La coincidencia no autoriza a restaurar el signo perdido con el recitado y luego usarlo como confirmación de la misma lectura. En este pasaje tampoco aparece 710.

Ejecutar `node cotejo/bordesIka.js --verificar`.
