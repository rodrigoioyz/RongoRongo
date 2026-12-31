# B822 · La Gran Santiago comparte dos rasgos diferentes con B y R

31 de diciembre de 2026 · [Código](extremosH.cjs) · [Todos los finales](extremosH.tsv) · [Todos los inicios](iniciosH.tsv) · [Barrido continuo](tercera003.md)

**Hv11 es el mejor paralelo ampliado de los examinados.** En una comparación estricta fallan el cuerpo, la adyacencia y la estructura del final. El parecido entre H y R ya fue propuesto por [Diether Schürr, § G III, Hv 11 y Ra 4](https://www.academia.edu/41301304/Rekonstruktionen_fr%C3%BCher_Rapanui_Texte). Se comprueba aquí su distribución y el vínculo con B.

## Dos extremos, sin exigir el centro

Se buscaron en las 327 líneas de RRC los tres componentes contiguos 050, X, 003 donde X es un número legible y 003 termina grupo. Se toleran otros componentes antes del 050 dentro del mismo grupo. No se atravesaron huecos para formar esos tres componentes. Se registró aparte si en algún punto anterior de esa línea aparece la forma literal `4.line.90f` que corresponde al inicio propuesto para H y R. El tramo interior se transcribe íntegro, sin suponer identidad ni continuidad de lectura.

| Lugar RRC | Inicio anterior | Entre el último inicio y la cola | Grupos que incluyen la cola |
|---|---|---|---|
| Av5 | — | — | 3.50 – 95.3 |
| Bb3 | — | — | 50 – 381.3 |
| Cv12 | — | — | 3.50 – 670.3 |
| Hv11 | 4.line.90f | 430 – 260.36 – 200.6.74 – 670 – 50 | 50.381.3 |
| Rv5 | 4.line.90f, tres veces en total | 2b – 226.74 | 50 – 226.3 |

Los cuatro inicios literales del catálogo están en H y R. Las tres apariciones de R desembocan en **un mismo final**. Es una comprobación exploratoria de dos líneas ya seleccionadas, sin valor de prueba estadística independiente. La coincidencia de H con B en los números finales 381.3 depende del análisis de RRC.

## Qué conserva el dibujo

- Compárense [Hv11-049](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv11-049.png) y [Rv5-016](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/R/Rv5-016.png). En ambos se ve la forma alargada unida mediante un arco al motivo de la derecha.
- Siguen en H [Hv11-052](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv11-052.png), [Hv11-053](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv11-053.png), [Hv11-054](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv11-054.png) y [Hv11-055](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv11-055.png). Entre la figura con 074 y el 050 suelto hay otra figura. Al extremo derecho se ve una tira con salientes y el grupo contiene otra forma de 050.
- En [Bb3-006](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb3-006.png) y [Rv5-020](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/R/Rv5-020.png) se reconoce también la tira, pero difiere lo que tiene a la izquierda. Estos son recortes de dibujos del catálogo, sin rango de fotografías de la madera.

La transcripción publicada de [Barthel, p. 69, Hv11](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=79), consultada en la extracción de texto, da `204.74f – 470 – 50t – 50.61.3`. Schürr coincide en ese extremo, interpreta 61 como brazo y remite a Fischer (1997, p. 448) para el 3 añadido. En [Ra4](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=87) compara el brazo con la figura completa dudosa 301?. La lectura de Fischer es aquí una referencia de segunda mano. No se equiparan 061 y 381 en el conjunto del corpus.

**Consecuencia.** H respalda el interés de comparar los extremos de pasajes más largos. Convertirlo en el tercer ejemplo requeriría eliminar un signo intermedio, reducir dos 050 a uno y equiparar cuerpos diferentes. Se mantiene abierta la [predicción](derecha003.md).

Reproducir con `node brechas/extremosH.cjs cotejo --verificar`.
