# 001 no predice la clase de 430 en los compuestos

**B59 · 27 de diciembre de 2026** · [Plan B58](plan001.md) · [Programa](prueba001.js) · [Resultados y coordenadas](prueba001.json)

**B57 detectó una asociación muy localizada.** En los grupos simples ningún acierto de la clase 430 o 630 sobrevive al retirar la contribución del 001 izquierdo. En la prueba nueva con grupos compuestos, el único caso de la serie 4 tras 001 empieza por **400**, en contra de la predicción. La propuesta falla aunque la serie 6 sí muestre la dirección prevista en muy pocos ejemplos.

## Sensibilidad de la clasificación anterior

La medida es el acierto equilibrado por familia y clase de [B56](planFamilias.md). Se usan las filas guardadas de B57, sin volver a buscar entornos en la matriz para esta parte. Quitar 001 conserva la posición en el denominador y conserva el voto del lado derecho.

| Destino | Edición | B57 | Sin voto izquierdo de 001 | Sin R | Sin ambos |
|---|---|---:|---:|---:|---:|
| 600/630 | D1 | 60,69 % | 50,89 % | 54,26 % | 51,02 % |
| 600/630 | D2 | 60,94 % | 50,91 % | 55,02 % | 51,55 % |
| 400/430 | D1 | 54,38 % | 51,04 % | 53,13 % | 48,96 % |
| 400/430 | D2 | 54,18 % | 51,79 % | 53,07 % | 50,29 % |

## Predicción nueva fuera de los centros simples

| Edición y antecedente | 400… | 430… | 600… | 630… |
|---|---:|---:|---:|---:|
| D1 después de 001 | 1 | 0 | 0 | 1 |
| D1 después de otro grupo | 10 | 31 | 38 | 3 |
| D2 después de 001 | 1 | 0 | 2 | 1 |
| D2 después de otro grupo | 13 | 34 | 42 | 3 |

En H se observa **001 – 400.755.006** en Hr9 g39 de D1 y Ha9 g40 de D2. En R se lee **001 – 630.069** en Ra6 g17 y Rb7 g16. D2 suma **001 – 600.381.002.010** en Pb9 g34 y **001 – 600.755.006** en Qa9 g36. Las piezas H/P/Q son una familia. Las líneas de esta tabla provienen de la matriz y no constituyen una comprobación fotográfica.

## Qué pasa si se borra el límite entre grupos

Dentro de grupos legibles se cuentan ocho contactos internos en D1 y nueve en D2 entre 001 y una de las cuatro formas. **Todos son 001 seguido de 600**, incluidos casos en grupos de más de dos componentes. Se concentran en las familias H/P/Q y S. Aplanar las secuencias habría mezclado dos situaciones diferentes.

No se puede escoger *moa* o *manu* por la sola presencia de 001. La regularidad de B57 permanece como observación sobre tres familias de pasajes simples, con un paralelo ya conocido entre R y A. Ejecutar `node baston/prueba001.js --verificar` desde la raíz.