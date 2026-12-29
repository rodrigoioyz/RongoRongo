# B451 · ¿A cuál de las dos barras pertenece *i te henua* en Aa5?

29 de diciembre de 2026 · [Plan](planDoble.md) · [Fuente de las palabras](vozDoble.md) · [Código](ordenDoble.js) · [Repartos](ordenDoble.json)

El mejor lugar para poner a prueba la hipótesis territorial es **W38**, inmediatamente antes de *te maitaki*. También es el lugar en que más fácil resulta atribuir al compuesto una palabra que podría acompañar al 001 simple de la izquierda. Un control sin la referencia inmediata confirma que las dos adjudicaciones son posibles.

## Cómo se llega a W38

En las dos matrices hay dos 007 en G22 y G24 y dos menciones de *Rei*, W21 y W23. En toda la línea hay cinco grupos con 002 y cuatro *maitaki*. No se fuerza un emparejamiento de los cinco. **Después del segundo 007** quedan dos 002 y después del segundo *Rei* quedan dos *maitaki*. En orden, el primero queda en W39 y el segundo en W47. Se reservan esos lugares antes de repartir los demás segmentos.

| Grupos | D1 | D2 | En la voz |
|---|---:|---:|---|
| Segundo 007 | G24 | G24 | W23 bajo la regla |
| 001 simple | G38 | G35 | Compite con el siguiente por W38 |
| 200.200.011 | G39 | G36 | Último grupo libre antes de W39 |
| 002 | G40 | G37 | W39, *te maitaki* |
| 011.010 | G46 | G43 | Otro compuesto antes de W47 |
| 002 | G47 | G44 | W47, *maitaki* |

Se cubren W24–38 sin alterar el orden, con uno a tres segmentos por grupo salvo las omisiones indicadas. En D1 son quince grupos y quince segmentos. D2 une los tres pares de 001 y 058 y deja doce grupos. En el caso sin omisiones el último grupo **debe** recibir W38 por construcción. La condición no permite identificar si lo motiva una figura humana, la barra o el conjunto.

| Edición y omisiones exactas | Repartos | W38 en 200.200.011 | W38 en el 001 anterior |
|---|---:|---:|---:|
| D1, ninguna | 1 | 1 | 0 |
| D2, ninguna | 352 | 352 | 0 |
| D1, una | 210 | 196 | 14 |
| D2, una | 10.560 | 9.680 | 880 |
| D1, dos | 9.555 | 8.281 | 1.183 |
| D2, dos | 95.832 | 79.860 | 14.520 |

Con dos omisiones es posible que W38 quede aún más a la izquierda. En D2 sin omisiones, 275 repartos dan solo W38 al compuesto, 66 dan W37–38 y 11 dan W36–38. *Ka piripiri* de W37 nunca se aísla como glosa exclusiva del grupo bajo esta condición.

## Retirar la referencia inmediata

Si se conserva únicamente la correspondencia del último 002 con W47 como límite derecho, el primer 002 deja de imponer la respuesta. Con todos los grupos verbalizados, **en D1 hay 22 repartos. En 14 W38 corresponde a 001 y en 8 al compuesto**. En D2 hay 6.954, con 880 y 2.805 respectivamente. El resto coloca W38 en otro lugar. Son asignaciones posibles, no probabilidades. Si se permite verbalizar 001 y el compuesto como una sola unidad final, W38 siempre queda en ella y la división interna es irresoluble.

## Qué nombres permite el pasaje

Con ambos *maitaki* fijados, ninguna asignación probada de uno a tres segmentos por grupo alcanza W34, donde está *rua* en una expresión con *vae*. Sin la primera referencia y permitiendo una omisión hay 5.544 de 441.864 repartos en D2 que sí llegan a W34. Tampoco aparece allí *papa*. W52 y W53 quedan al otro lado de W47. La [enumeración de plantas](vozDoble.md) empieza en W40. Este resultado limita lo que pudo decir Metoro frente al grupo y deja abierta la lectura que le daba el escriba.

Reproducción con `node cotejo/ordenDoble.js --verificar`. En el JSON, una clave de par recoge los segmentos del grupo anterior y los del objetivo, separados por una barra. El guion indica omisión. La fusión local es una prueba de sensibilidad, no una corrección de la transcripción.
