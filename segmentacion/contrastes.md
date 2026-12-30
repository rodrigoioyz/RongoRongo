# B622 · Qué queda al comparar lugares que comparten 076

29 de diciembre de 2026 · [Auditoría](../auditoria/README.md) · [Protocolo](plan.md)

El resultado principal se sostiene con varias codificaciones, pero cambia según **qué lugares compiten entre sí**. El [programa](contrastes.cjs) exige reproducir las 1.297 filas de [B621](sitios.tsv) antes de comparar subconjuntos. Véanse todos los [resultados](contrastes.json).

| Control secundario | Sitios | Barras | AUC media por línea |
|---|---:|---:|---:|
| Ambos vecinos, línea reservada | 1.297 | 73 | 0,6095 |
| Solo izquierda | 1.297 | 73 | 0,5655 |
| Solo derecha | 1.297 | 73 | 0,5675 |
| Rareza de la transición sin etiquetas | 1.297 | 73 | 0,5555 |
| Entrenar en la sección final, probar I11–I6 | 564 | 41 | 0,5869 |
| Entrenar en I11–I6, probar la sección final | 733 | 32 | 0,6318 |
| Pareja numérica ausente en las otras líneas | 1.029 | 65 | 0,5561 |
| Conservar letras de variantes | 1.297 | 73 | 0,6028 |
| Retirar vecinos 128, 021h y 022h | 1.267 | 73 | 0,6050 |
| Ignorar agrupación editorial | 1.530 | 77 | 0,6372 |

Al transferir entre secciones se recuperan 15 de 73 barras en 138 puestos. El último control cambia la tarea. Añade 202 intervalos interiores sin marcas y 31 que atraviesan grupos borrados por completo, cuatro de ellos con barra. La subida no demuestra una segmentación más fiel.

## Tras devolver la información ocultada

Donde el grupo derecho contiene 076 hay 70 barras en 410 lugares. Entre estos lugares la AUC cae a **0,5251**. Al reservar otra vez la décima parte dentro de cada línea y subconjunto se encuentran 9 en 46 puestos, con 8,02 esperadas. En los otros 887 lugares hay tres barras, todas en I6. Allí la AUC de 0,6444 depende de una sola línea. La presencia de 076 se comprueba en cualquier posición del grupo. Estos dos cupos nuevos no forman el cupo original.

## Sensibilidad posterior al protocolo

Dando el mismo peso a cada línea, B621 superó su criterio. La primera sección por sí sola con una línea reservada cada vez obtiene 0,5205, la final 0,6651. Con las mismas 4.999 rotaciones y reentrenamiento, ponderar por número de barras da 0,5680 (cola 0,0866) y por número de parejas da 0,5722 (0,0746). En 627 rotaciones se igualan o superan los 12 aciertos entre los 138 puestos de B621 (cola corregida 0,1256). El orden medio y los aciertos entre los primeros puestos miden cosas diferentes. Ningún control reemplaza la medida inicial.

El modelo parece reconocer un tipo de entorno que suele llevar 076. Para cuantificar cuánto explica del resultado se necesitan las comparaciones individuales de B621.
