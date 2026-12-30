# B561 · ¿Pueden variar por separado los dedos y el adorno del codo?

29 de diciembre de 2026 · [Programa](grupoCuerpos.js) · [Listado por edición y por letras](grupoCuerpos.json) · [El paralelo de B y S](marcoBS.md)

**Sí en el registro gráfico.** En 204/206 y 304/306 están documentadas las cuatro combinaciones de mano y presencia o ausencia de *s*. La *s* señala un adorno que cuelga del codo según [Barthel, 1958, pp. 40–42](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=50). En el [registro con letras](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) su ausencia significa que el editor no marcó el adorno. No asegura su ausencia física.

| Par | 4 con s | 4 sin s | 6 con s | 6 sin s |
|---|---:|---:|---:|---:|
| 204/206 | 13 | 16 | 15 | 27 |
| 304/306 | 2 | 6 | 18 | 49 |
| 384/386 | 0 | 18 | 0 | 21 |
| 404/406 | 0 | 0 | 1 | 1 |
| 524/526 | 1 | 1 | 0 | 1 |
| 574/576 | 1 | 0 | 1 | 0 |
| 214/216, dos manos | 2 | 11 | 5 | 3 |

Estos recuentos pertenecen solo a las trece piezas del fichero con letras. Se conservaron las marcas adicionales y las dudas. Un número puede no tener la misma cobertura que en las matrices de B558. La serie 570 mantiene el adorno con ambas manos. Por sí sola no muestra las cuatro combinaciones.

## Control de las uniones al buscar sustituciones

Se indexaron los grupos **completos** a izquierda y derecha, dejando oculto el grupo central. Se recuperaron los candidatos y se exigió que solo cambiara una posición entre las dieciocho parejas de B558. Deben coincidir el tamaño, el orden y todos los demás componentes de los tres grupos. En la misma línea se impidieron solapamientos. A diferencia de [B521](alternar386.md) y [B527](reservaGesto.md), una unión diferente basta para perder la comparación.

| Flanco izquierdo | Alternancia central | Flanco derecho | D1 | D2 |
|---|---|---|---|---|
| 200.048 | 254 / 256 | 755.003 | H/P y Q/P | H/P |
| 300.027.003 | 324.076 / 326.076 | 700 | H/Q | H/Q |
| 200.736 | 204 / 206 | 385 | H/P | H/P |
| 290 | 254 / 256 | 046 | H/P | H/P |
| 050 | 214 / 216 | 001 | — | P/Q |

Cada matriz da cinco pares, con cuatro cruces comunes. En la pareja 324.076/326.076 cambia la mano y se conserva el 076 unido, además de los cuatro componentes externos. Todas las coincidencias provienen de H, P y Q. **Ni la serie 400 ni la 500 aporta un caso con esta exigencia.** El paralelo Bv4/Sa5 pasa la búsqueda por el entorno exterior y falla aquí por la presencia de 204s y V054.

Son dos preguntas diferentes. Un rasgo puede combinarse con varios cuerpos y adornos sin que eso demuestre una lectura lingüística separada. Tampoco la ausencia de una pareja exacta equivale a una diferencia de significado.

Ejecutar `node cotejo/grupoCuerpos.js --verificar`.
