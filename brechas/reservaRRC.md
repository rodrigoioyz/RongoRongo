# B771 · Qué pasa con las dos ausencias más largas al cambiar de catálogo

31 de diciembre de 2026 · [Guía](guia69.md) · [Programa](reservaRRC.cjs) · [Recuentos](reservaRRC.tsv) · [Detalle](casosRRC.tsv)

[B769](huecos69.md) comparó transcripciones de tradición Barthel. Esta extensión usa la identificación de componentes del [catálogo RRC](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/corpus_transliterations.json). Pregunta si una ausencia de mano resiste **tanto una coincidencia de ocho vecinos como una segunda clasificación de la figura**. Los objetos siguen siendo los mismos.

## Resultado

| Vecinos por lado | Marcos compartidos | 006 en todos | 006 frente a vacío | 009 en todos |
|---|---:|---:|---:|---:|
| 2 | 900 | 41/53 | 11 | 11/11 |
| 3 | 634 | 33/36 | 3 | 7/7 |
| 4 | 441 | 24/26 | 2 | 5/5 |
| 2, solo grupos con confianza 4 o 5 | 181 | 8/8 | 0 | 1/1 |

A dos vecinos queda un marco adicional con 006 en un testigo y solo 009 en el otro. Los once marcos con 009 son escasos y pueden solaparse. La serie de cinco con cuatro vecinos no tiene que ser un subconjunto de la de once porque al ampliar la ventana una repetición puede hacerse única. Al exigir confianza 4 o 5 en todos los grupos se pierde gran parte del material, incluidos los casos sin valor informado. La pérdida de contrastes con ese filtro no demuestra que las diferencias sean errores.

## Abrir los dos casos con cuatro vecinos

1. **Hr9, Pr9, Qr9.** En RRC la continuación es [Hr9-040](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr9-040.png) y [Hr9-041](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr9-041.png) (600 → 755.6), [Pr9-010](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr9-010.png) (6.600.755.6) y [Qr9-036](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr9-036.png) (600.755.6). Se conserva la mano final de 755. Lo que cambia es la del extremo contrario. P y Q reúnen el grupo, de modo que la unión de las figuras por sí sola tampoco explica la diferencia. En T se lee Hr9:39 `400y.755a.6`, Pr9:11 `405y.755.6` y Qr9:37 `600.755a.6?`. **La distinción de P frente a H está también en T, pero como cambio de figura 400/405**. Afirmar que se suprimió una palabra presupone que el componente inicial de 405 tiene autonomía lingüística.
2. **Hv8, Pv10.** En RRC, [Hv8-051](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv8-051.png) y [Hv8-052](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv8-052.png) son 290 → 256. El grupo [Pv10-019](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pv10-019.png) tiene la etiqueta 290.6.256, con confianza 2. T ofrece 290 → 254 frente a 397s?.341. No se puede certificar una palabra ausente a partir de esa descomposición. Es otro punto de la misma sección comparada en [B770](doble027.md).

## Una cautela sobre la supuesta permanencia de 009

En el pasaje de [B559](../cotejo/marcoBS.md) ya se conocían las tres manos de B frente a S. El nuevo dato es el efecto de la clasificación sobre el recuento. En RRC, entre 001 y 005 hay 6.9.6 frente a 9. La etiqueta de [Bb4-024](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb4-024.png) es 9.6 y la de [Sv6-046](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/S/Sv6-046.png) es 9 sin confianza numérica indicada. En T el segundo signo corresponde a **089a** de Sa5. Este caso contribuye al 11/11 de RRC y no puede presentarse como identidad literal de 009 en todas las ediciones.

## Cómo verificar

Con los [datos de B763](marcos009.md) ejecutar `node brechas/reservaRRC.cjs cotejo --verificar`. Se aplica [el mismo comparador](huecos69.cjs) fuera de Ar1 y de las líneas recto 4 y 5 de H, P y Q. Se corta ante un salto de grupo, fin de línea o grupo sin análisis numérico completo. Se aceptan sufijos alfabéticos pegados al número. Las unidades y los cortes de RRC difieren de T. No se le transfieren las barras de T. En la variante «anotado» se omiten únicamente h, u y dislocate como etiquetas sueltas. La posición interior entonces cuenta componentes retenidos. No se suman variantes.
