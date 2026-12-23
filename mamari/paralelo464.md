# R070 · Quince componentes coincidentes alrededor de 309 y 464

[Predicción y hallazgo inicial](figuras.md) · [Programa](paralelo464.js) · [Comparaciones completas](paralelo464.json) · [Bibliografía](../docs/BIBLIOGRAFIA.md)

**H y P tienen una diferencia en una serie de dieciséis componentes en cada matriz.** El tramo de dieciséis no empieza en el mismo lugar en ambas ediciones. Al exigir que las dos coincidan en la extensión, quedan ocho vecinos a la izquierda y cinco a la derecha, además del centro variable. La correspondencia liga directamente la investigación de 144 con la de las figuras de dos extremos superiores.

## Tramo común a D1 y D2

| Pieza | Ocho componentes anteriores | Centro | Cinco posteriores |
|---|---|---|---|
| H, verso 7, G26 | 003 144 020 003 200 006 003 180 | **309** | 006 003 360 050 360 |
| P, verso 8, G62 | 003 144 020 003 200 006 003 180 | **464** | 006 003 360 050 360 |

El primer 003 es la parte final de un grupo. Los números son componentes normalizados. La comparación no conserva los sufijos del catálogo, por ejemplo 360a frente a 360, ni demuestra que cada componente valga una palabra.

| Matriz | Vecinos idénticos a izquierda y derecha | Grupos enteros idénticos a izquierda y derecha | Motivo de parada |
|---|---|---|---|
| D1 | 8 + 7 | 5 + 3 | A la izquierda P da 0 frente a 504 en H. A la derecha P termina con 244 711 después del segundo 360. |
| D2 | 10 + 5 | 7 + 2 | A la izquierda aparecen 048 en H y 045 en P. A la derecha P termina con el segundo 360 y H continúa el grupo con 244 711. |

Se usaron todas las ocurrencias de 309 y 464, esta vez sin retirar la línea de 592. Hay seis de 309 y cuatro de 464 en D1, seis y tres en D2. De las 29 y 20 parejas en líneas distintas con al menos un 464, respectivamente, solo Hv7/Pv8 cumple el requisito de dos vecinos a cada lado. Son comparaciones del mismo inventario, no 49 ensayos independientes. La diferencia en el recuento de 464 corresponde a Hv6 G53 en D1, que figura como cero en Hb6 G53 de D2. No se atravesaron saltos de línea.

## Qué muestran las figuras en el archivo de Spaelti

Se observan las filas atribuidas a Barthel y Fischer en orden de inscripción. Se describe el lado desde el punto de vista del lector en el comparador.

- [H, verso 7](https://kohaumotu.org/Rongorongo_new/views/comp.php?item=H#Hv07). Buscar **309a** inmediatamente después de 180f. Arriba a la izquierda aparece un extremo digitado parecido a una mano, y a la derecha un perfil de cabeza. Bajo ellos se distinguen dos prolongaciones laterales descendentes y dos piernas.
- [P, verso 8](https://kohaumotu.org/Rongorongo_new/views/comp.php?item=P#Pv08). Buscar **464c** después de 180f, cerca del final de la línea. Se conservan el extremo digitado a la izquierda, el perfil a la derecha y las dos piernas. El cruce central es más sencillo y faltan las dos prolongaciones laterales.
- **Comparación interna.** Antes, en la misma línea de P, aparece **464b** tras 737a y 052x. Tiene el perfil a la izquierda y el extremo digitado a la derecha. El orden coincide con el de [H, verso 6](https://kohaumotu.org/Rongorongo_new/views/comp.php?item=H#Hv06), rótulo 464. Es una semejanza gráfica útil. Los vecinos posteriores difieren, por lo que el par no cumple el criterio de R068.
- [P, verso 7](https://kohaumotu.org/Rongorongo_new/views/comp.php?item=P#Pv07). El rótulo 464ay entre 077b y 078 acompaña a una figura flexionada. Se evita atribuirle mecánicamente las piernas de 464c.

**Corrección de la descripción de R025.** La categoría global de dos perfiles que se asignó al número 309 pierde información al eliminar la letra de 309a. En este lugar interpretar el extremo digitado como una segunda cabeza requiere una justificación que los dibujos no aportan. El paralelo respalda una posible simplificación de la figura en P, o elaboración en H. No establece la dirección histórica del cambio ni que ambas versiones se pronunciaran igual.

## Dos comprobaciones distintas para continuar

1. Revisar las demás posiciones de 309 para determinar si el extremo digitado también se ve bajo la etiqueta sin sufijo. Registrar daños e incertidumbres. Las dos filas del archivo no son dos originales.
2. Probar si la repetición de 006.003 encierra sistemáticamente dos grupos, el primero 180 y el segundo una figura, como sucede aquí. Retirar H, P y Q completas del contraste externo. Identificar todas las parejas consecutivas de ese grupo en una línea y también todos los casos de 180, con y sin el marco. Como control, buscar 006 seguido de 003 sin exigir unión gráfica. No extrapolar del ejemplo de partida si no hay otros casos.
