# Dos grafías entre repeticiones de distinta extensión

**B345–B346 · 28 de diciembre de 2026** · [Criterio previo](planRepeticiones13.md) · [Programa](repeticiones13.js) · [Resultados por grupo](repeticiones13.json)

## B345 · Qué queda si se conservan todas las letras

Se partió de todos los grupos simples legibles con los dos vecinos legibles en la misma línea. Se buscó una secuencia de uno a tres grupos que se copie inmediatamente a izquierda y derecha, en el mismo orden. En las copias más largas se exigió que todos los campos fueran legibles. Se conserva el centro una sola vez aunque admita más de una longitud. Los números identifican familias de signos, las letras distinguen grafías dentro de los flancos. Se recorren de nuevo los mismos objetos con cada codificación. Las marcas V de los centros se comprueban en [B335](variantes13.md).

| Caso exterior a I | A la izquierda | Centro | A la derecha | Qué se repite |
|---|---|---|---|---|
| Br5 #4 | 303 | V13 | 303s | Un grupo al omitir s |
| Ev6 #35 | 400.65 | V13 | 400.65 | Un grupo exacto |
| Er4 #10 | 386.3 | V13 | 8 | Ninguna copia |
| Pr5 #44 | 15 – 22cf – 81.61 | 13 | 15 – 22cf – 8.61 | No coincide 81 con 8 |
| Qr5 #47 | 15a – 22cf – 551d | 13 | 15b – 22cf – 551d | Tres grupos al omitir a y b |

[Calco de Q, fila 5](https://commons.wikimedia.org/wiki/File:Barthel_Qr.png) · [Sinóptico de H, P y Q, p. 62](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=72) · [Inventario con letras](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) · [Fotografía de Ev6 y discusión material de Br5](margenHenua.md)

En la fila Pr5 del sinóptico impreso se ve el 13 sin V. La asignación del 13 de Qr5 procede aquí de los inventarios digitales. La extracción del sinóptico no da una segunda etiqueta inequívoca en la fila de Q. Se conservan separados el testimonio del impreso y la identificación en Q. En la misma lista de Q, **110 también puede quedar entre las mismas dos ternas** al quitar letras. [El análisis anterior de esa lista](otrosMarcos.md) permite localizar ese caso y la fila adicional de P.

En la comparación numérica, Br5 y Ev6 tienen respectivamente otros 30 y 17 centros simples evaluables. Ninguno de ellos cumple el criterio de repetición en esas dos líneas. Si se aparta Br5 por la posible corrección de escritura, aún quedan Ev6 y Qr5 para comparar largos distintos. Si se aparta Qr5, se pierde el único largo mayor que uno para 13.

## B346 · Qué otros signos comparten las dos posiciones

Se distingue entre ocupar un hueco de cualquier largo y ocupar **ambos tipos** en piezas diferentes. Para lo segundo se exige al menos un caso con un solo grupo a cada lado y otro con dos o tres. H, P y Q se agrupan como una tradición. Se dan los resultados por fuera del Bastón. Los controles 1 y 87 reúnen todo el número, sin atribuirles la identidad más estrecha de V1 o de una versión particular de 87.

| Fuente | Con copias / evaluables | 13 | 1 | 87 | Números con ambos tipos / observados |
|---|---:|---:|---:|---:|---:|
| Flancos con letras | 370/4919 | 1/5 | 33/253 | 0/6 | 18/486 |
| Mismos datos sin letras | 430/4919 | 3/5 | 37/253 | 0/6 | 22/486 |
| D1 | 430/4874 | 3/5 | 37/253 | 0/6 | 22/483 |
| D2 | 432/5169 | 3/5 | 34/259 | 0/6 | 20/483 |

El 13 se encuentra entre los números que cumplen las dos condiciones solo al perderse las letras de los flancos. La comparación de frecuencia siguiente se decidió **después** del primer recuento. Hay 20 números con exactamente cinco oportunidades fuera del Bastón en D1 y 24 en D2. Si se requieren al menos dos tradiciones quedan 17 y 20, incluido el 13. En cada matriz **solo 13** combina los dos largos en tradiciones distintas dentro de ese subconjunto. También es el único que llega a tres aciertos de cinco. Al exigir las letras originales, ninguno de los 20 con cinco oportunidades cumple esos criterios. No se obtiene una probabilidad de azar de esas fracciones. Las secuencias se eligieron con conocimiento de los ejemplos.

**Control en el Bastón.** Ninguno de los cinco 13 sueltos marca un hueco de este tipo. El procedimiento encuentra muy pocos en general en esa pieza, seis entre 684 centros con letras, seis entre 685 en D1 y cuatro entre 676 en D2. La ausencia en I no demuestra que los cinco sean de otra clase.

**Balance.** Las dos series admiten una comparación posicional cuando se dejan de lado las diferencias entre 303 y 303s, y entre 15a y 15b. Con grafía estricta solo Ev6 la conserva. Además, en una serie hay un grupo repetido y en la otra tres. Nada exige leer 13 como una palabra que separe repeticiones. También puede ser el último miembro de una entrada cuya parte inicial se repite. El único caso largo carece de recitado y los [cinco renglones con voz](palabras13.md) siguen sin dar una oposición léxica controlada.
