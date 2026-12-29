# Cuántos grupos necesitan más de una función

**B158 · 27 de diciembre de 2026** · [Programa](clasesFlexibles.js) · [Todas las soluciones mínimas](clasesFlexibles.json) · [Supuesto de partida](clasesYZ.md)

En B147 se contaban entradas que chocaban con un diccionario fijo. Aquí se exige explicar **todas** las entradas y se pregunta a cuántos **tipos gráficos** habría que permitirles cambiar de clase, aun dentro de un mismo puesto. Una pareja puede leerse en cualquiera de los dos órdenes. Solo se pide que tenga un miembro de cada clase. Al dejar libre un tipo, su clase en una entrada no limita la de otra.

| Conjunto | Tipos que hay que dejar libres como mínimo | Soluciones de ese tamaño | Comunes a todas | Entradas con algún tipo libre |
|---|---:|---:|---|---:|
| 218 tríos literales | 4 | 6 | 070 y 090 | 44 a 55 |
| 168 con grupos e inicio siguiente cotejados en las dos matrices | 2 | 2 | 090 | 14 a 21 |

En la muestra completa cinco soluciones incluyen 070, 071 y 090 más uno entre 002, 020.010, 050, 090f y 530. La sexta usa 002, 070, 090 y 670. En la selección de 168 bastan 090 y uno entre 002 y 070. Las cifras se refieren a los grupos íntegros, no a esos componentes dentro de ligaduras.

**090 es el primer candidato para revisar por contexto.** Si retiramos una línea cada vez, 090 es indispensable en las soluciones mínimas en 12 de 14 selecciones. Deja de serlo al retirar I1 o I10. Las 14 selecciones comparten material. La condición de indispensable se limita a los diccionarios de tamaño mínimo y no identifica la clase de la palabra. También podría reflejar la frecuencia del grupo, una distinción gráfica perdida o una regla de dos clases mal planteada.

## Cómo comprobarlo

En cualquier ciclo impar de parejas hay que flexibilizar por lo menos un vértice. El programa ensaya cada vértice de un ciclo encontrado, busca el siguiente conflicto y aumenta el tamaño permitido solo si falla toda la búsqueda. Al alcanzar una solución termina de explorar todas las ramas de ese tamaño. En los 64 grafos simples de cuatro vértices se comprueba por enumeración de las 81 asignaciones de tres estados que se recuperan exactamente todos los conjuntos óptimos. El JSON incluye un ejemplo de las dos clases restantes.

## Control de frecuencia

Antes de interpretar 090 se aplicará un cálculo independiente de tres estados a los emparejamientos de referencia de [B150](calibrarClases.md), conservando las frecuencias por línea. Se contará cuántos admiten cuatro o menos grupos flexibles y en cuántos 090, 070 o ambos son indispensables en el mínimo. Esta última selección de signos surge de los datos. Es descriptiva.

`node baston/clasesFlexibles.js I.csv --verificar`
