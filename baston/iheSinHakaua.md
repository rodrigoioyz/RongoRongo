# ¿Puede ihe explicar 090 al retirar todos los hakaua?

**B222–B223 · 28 de diciembre de 2026** · [Criterio de B212](faunaEv7.md) · [Programa](iheSinHakaua.js) · [Puestos y recuentos](iheSinHakaua.json)

## B222 · Separar el nombre de pez del contexto recurrente

Se retiraron enteras Aa2, Ab5, Bv3 y Cb4. En las 79 líneas restantes hay **95 segmentos con ihe**, repartidos entre 41 líneas y 64 tipos de segmento. Ninguno contiene únicamente el código de *ihe*. Se cuentan segmentos, no el número de repeticiones dentro de ellos. La expresión más frecuente tiene códigos 83.36.95 (*ma to ihe*, 11 segmentos). *Ihe ihe tau* suma siete. No se presupone que las 95 menciones sean un único sustantivo. Los códigos orales 95 y 280 designan *ihe* y *hakaua*, respectivamente. No tienen el significado de los números gráficos.

| Líneas, se cuenta la presencia y no la frecuencia | D1 con *ihe* / disponibles | D2 con *ihe* / disponibles |
|---|---:|---:|
| Cualquier línea de Tahua A | 13/14 | 13/14 |
| Cualquier línea de B, C o E | 28/65 | 28/65 |
| 090 autónomo en A | 1/1 | 2/2 |
| 090 autónomo fuera de A | 0/2 | 0/2 |
| 090 dentro de un compuesto | 1/1 | 1/1 |
| 095 autónomo, todas las piezas | 8/21 | 8/21 |
| 095 en un compuesto, todas las piezas | 5/10 | 4/11 |

El compuesto de 090 está en Aa8, línea ya contada por el autónomo. En D2 se añade el dudoso Ab6. Las dos líneas de fuera de A son Er4, con 090, y Ev7, con 090f. En Er4 se dice *ika* pero no *ihe*. En Ev7 faltan ambos. En A la coincidencia con *ihe* es poco informativa porque aparece en casi todos los renglones. Además, en [Aa8](https://kohaumotu.org/rongorongo_org/metoro/aa08.html) las menciones de *ihe* son W28 y W78, lejos del lugar propuesto W92, *ma te akau ua*. En [Ab6](puenteNoventa.md) W7 contiene *nuku* y las dos apariciones de *ihe* llegan mucho después.

No se sostiene la necesidad de pronunciar *ihe* ante 090. El vocablo tiene respaldo como nombre de pez, pero esos datos no justifican identificar 090 con un pez.

## B223 · Dos falsos atajos en el mismo recuento

Se examinaron todas las bases autónomas. Para ilustrar el sesgo de coincidencia por línea se exigen después al menos cinco líneas, tres fuera de A. En ambas matrices **011 y 029** alcanzan presencia de *ihe* en todas sus líneas elegibles. En D1 son 8/8 y 6/6, en D2 7/7 y 6/6. Esos filtros y estas dos objeciones se eligieron tras mirar el inventario.

* **011.** En Cb6 es el grupo final G32 o G31. El único *ihe* es W6 de 29. Si se exige cobertura completa de uno a tres segmentos por grupo y el centro recibe un solo segmento, el último grupo no puede corresponder a W6.
* **029.** En Bv4 hay una coincidencia de índice G17 y W17, *to ihe*. Al ocultar ambos centros y buscar 755 – 600 – hueco – 022.600 – 060, además de *tara*, *manu*, hueco, *hokohuki*, *manu* y *vae*, las dos búsquedas devuelven solo Bv4. Si se da un segmento a cada componente del compuesto 022.600, G17 cae en W22 con los códigos 5.36.168.42, sin *ihe*. Es una alternativa local a la coincidencia numérica. [Recitado de Bv4](https://kohaumotu.org/rongorongo_org/metoro/bv04.html) · [Transcripción](https://kohaumotu.org/rongorongo_org/b/bv0304.html).

En los datos, para cada lugar y mención, *sinCubrir* suma lo que sobra por debajo de un segmento o por encima de tres por grupo a cada lado del centro. Mezcla excesos de segmentos y déficits de segmentos como diagnóstico de inviabilidad. No cuenta probabilidades ni el mínimo de operaciones de edición. El código conserva la lista íntegra de competidores y las posiciones de *ua* e *ika*.

Desde la raíz, `node baston/iheSinHakaua.js --verificar`.
