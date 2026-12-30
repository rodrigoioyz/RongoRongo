# B660 · 073 es la única base que supera el ajuste de 33 comparaciones por objeto

29 de diciembre de 2026 · [Inventario anterior](../variantes/README.md) · [Diseño](plan.md)

Para cada número conservé en cada objeto el total de casos, el total marcado y el total de componentes unidos. La probabilidad de obtener x marcados en compuesto bajo intercambio aleatorio de las letras es hipergeométrica. La convolución de las distribuciones por objeto da la distribución de la suma. Usé enteros grandes para los pesos, dos veces la cola menor limitada en 1 y ajuste de Holm con 33 pruebas. Las piezas con una sola clase no informan del contraste y no entran en las fracciones.

|Base|Unidos con f|Unidos sin letra|Esperados unidos con f|p de Holm|
|---|---:|---:|---:|---:|
|073|4/15|22/22|9,85|0,000518|
|074|44/46|23/37|38,65|0,0918|
|700|3/23|54/108|8,31|0,301|

Las 30 restantes tienen p ajustada igual a 1. En **073** el resultado persiste sin las familias de copias (4/11 frente a 20/20, p ajustada 0,00777). La prueba dentro de línea para 073 se reduce a 1/4 frente a 5/5. Solo tres líneas son informativas y la p sin ajustar es 0,148. Ninguna base supera el ajuste por línea. No es posible excluir que se trate de construcciones particulares que se concentran por pasaje.

### Qué está ocurriendo en los grupos

- En las 14 piezas hay 52 casos lisos de 073 y todos van unidos. En 50 el 073 abre el grupo. Entre los 17 marcados, 13 están solos. Los compuestos son dos veces 208.073f en Br2, 052x.073f en Ca10 y 073f:490 en Ia07. Esto sugiere estudiar qué acompaña a 073 cuando es el primer componente.
- En 074f, 41 de 46 cierran el grupo, con frecuentes 006.074f. Hay dos aislados. Las piezas con alternancia no respaldan igualar la conducta de 073 y 074.
- De los 23 casos de 700f hay 20 aislados. Los otros tres son 300.700f, 610.700f y 700f.010.

Es una exploración de una asociación observada en B656. El ajuste corrige la búsqueda entre las 33 bases, no la selección de esta pregunta después de ver las tres propiedades. En particular, **073f con otros componentes sí existe**. Hay que distinguir exclusión de un vecino concreto de exclusión de cualquier compuesto.

[Las 33 pruebas](individual.tsv) · [Cálculo exacto](individual.cjs) · [Desglose, controles y márgenes](individual.json).
