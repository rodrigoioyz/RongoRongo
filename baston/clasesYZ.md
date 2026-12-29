# ¿Podría cada figura ser siempre una designación o siempre un nombre?

**B147 · 27 de diciembre de 2026** · [Criterio anterior al cálculo](planIdentidad.md) · [Programa](clasesYZ.js) · [Asignación y excepciones](clasesYZ.json)

Supongamos que en cada entrada Y y Z designan a la misma persona y que una de las dos figuras escribe un título o una clase y la otra un nombre. Se concede que vayan en **cualquier orden**. Se pide, de momento, que cada grupo escrito íntegro tenga una clase estable. No se usa X para clasificarlo. No se consulta a Metoro.

## Un conflicto que se puede comprobar a mano

| Referencia de I.csv | Dos grupos sin imponerles orden |
|---|---|
| I12#13 | 071 y 090 |
| I10#13 | 090 y 600 |
| I14#74 | 071 y 600 |

Si 071 y 090 son de clases opuestas y 090 y 600 también, 071 y 600 deben ser de la misma clase. La tercera entrada obliga a que sean distintas. Intercambiar nombre y título en las tres líneas no lo arregla. Los números tras # cuentan los campos desde uno, incluidas las barras.

## Cuántas excepciones son necesarias

| Muestra | Entradas | Grupos distintos con letras | Mínimo de entradas en conflicto | Mínimo por números |
|---|---:|---:|---:|---:|
| Todas | 218 | 208 | **9** | 14 |
| I11 hasta I6 | 91 | 116 | 0 | 2 |
| I5 hasta I1 y luego I14 hasta I12 | 127 | 132 | 2 | 5 |
| Solo barra final compartida por el impreso y el CSV | 40 | 58 | 0 | 0 |

El corte de secciones sigue el [informe de partida](Informe_Baston_Y.md). Permitir que cambie el diccionario entre secciones reduce el mínimo conjunto de nueve a dos. Es una flexibilización del modelo. Las muestras parciales tienen menos oportunidades de cerrar ciclos y no se deben comparar sus porcentajes sin control. En la primera sección literal y el subconjunto de barras el grafo es un bosque, de modo que siempre admite una partición en dos clases.

Hay cuatro triángulos literales y en cada uno se pueden elegir tres líneas distintas. Tres de esos triángulos pueden elegirse sin reutilizar una misma pareja. Dan un límite inferior inmediato de tres excepciones. El mínimo global se obtiene incluyendo todos los ciclos, las superposiciones y el peso de cada aparición.

## Cálculo exacto y alcance

Se asigna a cada vértice un valor binario. Una entrada cuesta una unidad si sus dos valores son iguales. Para eliminar un vértice se agrupan todos los costes que lo contienen y para cada combinación de los vecinos se conserva el menor coste entre sus dos valores posibles. Se suman las tablas constantes y se recupera una asignación óptima en orden inverso. La tabla mayor tiene cinco vecinos en el caso literal y ocho por números. La rutina se compara con enumeración exhaustiva para todos los grafos simples de cuatro vértices y un caso de lazo. Se verifica también que la asignación entregada produce el coste calculado.

Nueve es el mínimo de **entradas** que incumplen las clases bajo el supuesto literal. No es una lista única de errores de lectura ni un número de personas diferentes. Los valores 0 y 1 son intercambiables. La posibilidad de clasificar 209 entradas después de observarlas no prueba una lengua de títulos y nombres. Debe controlarse cuánto se conseguiría con emparejamientos fortuitos igualmente escasos. Un mismo grupo usado de dos modos, una agrupación errada o una fórmula distinta bastan para violar la regla sin separar al referente en dos.

`node baston/clasesYZ.js I.csv --verificar`
