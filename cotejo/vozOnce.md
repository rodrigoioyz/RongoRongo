# B434 · Cuando Metoro ve las dos formas en una misma línea

29 de diciembre de 2026 · [Plan](planOnce.md) · [Programa](vozOnce.js) · [Asignaciones W y distribución exacta](vozOnce.json)

De 83 líneas solo **siete en D1 y seis en D2** permiten comparar directamente los dos números simples. La proporción bruta de centros con *henua* es mayor para 011. Pero justo en las líneas con muchas menciones de esa palabra hay también muchos 011. En D1, al cambiar las etiquetas dentro de cada renglón se esperarían 10,2 aciertos para 011 y se ven 9. En D2 se esperarían 9,33 y se ven 9. La distribución por renglón basta para explicar el aparente exceso.

| Margen en la voz | 011 con *henua* | 001 con *henua* | Esperados para 011 | Probabilidad bilateral |
|---|---:|---:|---:|---:|
| D1 ±1 | 9/13 | 9/16 | 10,20 | 0,294 |
| D2 ±1 | 9/12 | 8/16 | 9,33 | 1,000 |
| D1 exacto | 5/13 | 3/16 | 4,37 | 0,633 |
| D2 exacto | 5/12 | 2/16 | 3,87 | 0,267 |

## Qué acompaña a la palabra

Solo Aa2, Aa3 y Aa8 permiten comparar grupos con *henua* para ambos centros en ambas ediciones. D1 suma Ev8, donde interviene una asignación dudosa. Los denominadores de esta tabla excluyen líneas sin contraste y centros sin la palabra.

| Con ±1 | D1 011 | D1 001 | D2 011 | D2 001 |
|---|---:|---:|---:|---:|
| Solo *te henua* | 1/9 | 1/6 | 0/8 | 0/5 |
| Acaba en *ki te henua* | 2/9 | 1/6 | 2/8 | 1/5 |
| Hay una palabra después de *henua* | 1/9 | 0/6 | 1/8 | 0/5 |

En **Aa8**, W45 acaba en *ki te henua* cerca de 011 y W107 hace lo mismo cerca de 001. La única continuación diferencial está en Aa2 W44. En el mismo margen de ese 011 hay otra mención en W45 sin continuación. Una palabra posterior en el segmento tampoco implica que modifique a *henua*.

**Advertencia sobre Ev8.** El único *te henua* exacto atribuido a 011 en D1 es W40. La [alineación local de B421](anclasHenua.md) coloca allí 001.006 y sitúa 011 frente a W39. D2 también asigna W40 a 011 por cercanía, pero no retiene la línea en la segunda tabla. No usamos W40 para justificar una lectura de 011. Al retirar Tahua no queda ningún renglón comparable de la segunda tabla en D2. Con centro exacto solo queda Aa8 en ambas ediciones.

## Cómo replicarlo

Usar [la capa principal](../baston/notasRecitado.js). Para el grupo de índice j desde cero, con m grupos y n segmentos, el centro es 1 + piso((j + 0,5) × n / m). Cada W se asigna al centro simple 001 u 011 más cercano si cae en el margen. Se retiran empates y centros sin W. No compiten otros números ni compuestos en esta prueba. Un centro cuenta una vez por propiedad si cualquiera de sus W la cumple. G y W son direcciones de matriz y recitado, no números de incisión.

Bajo intercambio de etiquetas simples por línea, el número de éxitos de 011 sigue una hipergeométrica. Se convolucionan las distribuciones de las líneas y se suma la probabilidad de desviaciones de la media iguales o mayores que la observada en valor absoluto. Una distribución constante se informa como nula. Este control depende del supuesto de intercambio local, que puede fallar si la posición importa. D1 y D2 comparten la voz. Ni su acuerdo ni la falta de potencia prueban que los signos sean sinónimos.

`node cotejo/vozOnce.js --verificar` desde la raíz.
