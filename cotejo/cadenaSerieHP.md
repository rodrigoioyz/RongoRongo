# B473 · ¿Cada entrada recoge un nombre de la anterior?

29 de diciembre de 2026 · [Plan](planSerieHP.md) · [Código](cadenaSerieHP.js) · [Todos los pares](cadenaSerieHP.json)

**Ningún par de entradas contiguas comparte siquiera un componente numérico legible** una vez retiradas las introducciones de [B61](../baston/listaHP.md). Es difícil mantener una cadena en que el nombre del hijo se vuelva a escribir como padre de la entrada siguiente o el extremo de un territorio abra el próximo tramo, si se presupone una grafía estable para ese nombre.

## Dos criterios

El estricto busca cualquier final de una entrada idéntico al principio de la siguiente. El permisivo acepta un componente común en cualquier posición, aunque no forme por sí solo un nombre. Los grupos se descomponen. Ni 000 ni 999 coinciden con nada. Se guarda el estado de lectura de cada par, incluso cuando no se observa un enlace.

| Texto | Transiciones íntegramente codificadas en D1 | En D2 | Pares con algún componente compartido en D2, de los 21 posibles |
|---|---:|---:|---|
| H | 4 de 6 | 6 de 6 | 1 con 5 por 600, y 2, 4 y 6 entre sí por 048 |
| P | 3 de 6 | 6 de 6 | 4 con 6 por 017 |

Las coincidencias se concentran a distancia. Incluso entre 4 y 6 cambia el componente común de una copia a la otra. «Íntegramente codificada» solo afirma que la matriz da números. Las dudas sobre los trazos, en particular en la sexta y en Pv11, siguen vigentes.

## ¿Es raro el cero?

En D2, al reordenar los mismos contenidos, quedan sin enlaces 1.152 de 5.040 órdenes en H y 3.600 de 5.040 en P. Usando solo los seis intervalos entre marcas, sin atribuirles la marca anterior ni la posterior, tampoco hay enlace en las cinco transiciones. Dan cero 120 de 720 órdenes en H y 480 de 720 en P. No se permutan los conjuntos incompletos de D1. Los dos testigos se refieren al mismo pasaje y sus probabilidades no se multiplican.

**Alcance.** El cero afecta una predicción necesaria de la copia literal de un elemento entre vecinos. Por sí solo es corriente en listas tan cortas y con tan pocas repeticiones. Siguen abiertas las listas de nombres sueltos, parentescos expresados solo una vez, cambios de escritura y lugares sin deslinde consecutivo. Ninguna de estas pruebas decide el significado de 010.

Ejecutar `node cotejo/cadenaSerieHP.js --verificar` desde la raíz.