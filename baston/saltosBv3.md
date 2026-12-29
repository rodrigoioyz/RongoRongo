# Qué habría que omitir para desplazar hakaua en Bv3

**B188 · 28 de diciembre de 2026** · [Condiciones](cuatroBv3.md) · [Código](saltosBv3.js) · [Todas las asignaciones](saltosBv3.json)

En Bv3 se fijan las dos lunas de W31 y W36 y quedan cuatro grupos interiores. En Cb4 se mantienen los dos límites externos con *kiore* y *henua* y, en la primera comparación, se liberan los dos controles interiores que B174 mantenía fijos. La comparación muestra cuánto depende del supuesto de que Metoro cubrió todos los grupos.

| En Bv3 entre las dos lunas | Posibilidades | W32 ante 095 | W32 ante 044 | W32 sin pareja |
|---|---:|---:|---:|---:|
| Un grupo sin recitado y un segmento oral sin grupo | 16 | 9 | 3 | 4 |
| Un grupo sin recitado y otro cubre dos segmentos | 12 | 9 | 3 | 0 |

El otro destino posible para W32 aparece **solo si se salta el 095**. Estos conteos describen elecciones de posición, no probabilidades históricas. En Cb4 con solo los límites externos, los mismos números corresponden a 090 y 001. Cuando se conserva el emparejamiento de los dos grupos interiores de Mamari se obtiene la restricción más fuerte de [B174](distinguirUa.md).

## Permitir cualquier número de omisiones

Al conservar el orden y no compartir una posición con las anclas, el conjunto máximo de destinos es simplemente el intervalo abierto entre dos anclas. Se admite que la voz no tenga correspondencia alguna. Esto evita tener que elegir cuántas palabras pueden omitirse.

| Expresión | Anclas | Posiciones gráficas posibles si se representa |
|---|---|---|
| [Bv3](https://www.kohaumotu.org/rongorongo_org/b/bv0304.html) W23, *ma te ua* | W20 y W31, *marama* | 066, 540.091, 053, 575, 056, 200, 069.056, 730.069 |
| Bv3 W32, *ma te hakaua* | W31 y W36, *marama* | 095, 044, 166, 068 |
| [Cb4](https://www.kohaumotu.org/rongorongo_org/mamari/cb0304.html) W4, *te hakaua* | Fin del primer *kiore henua* y W5, *henua* | 090 |
| Cb4 W7, *te ua* | W6, *rei*, y comienzo del siguiente *kiore henua* | 053 |

En ambas líneas las dos expresiones conservan la misma introducción dentro de la línea. Cambia la presencia de *haka*. En el intervalo de *ua* hay un 053 en cada tablilla. En los de *hakaua* **no hay ningún componente común**, ni siquiera si se permite que el 095 de Bv3 quede sin voz. No se puede obtener 090 en ese lugar moviendo el alineamiento dentro de los límites.

Es compatible con dos etiquetas orales distintas. Otra posibilidad es que el recitado reformule lo que ve. La comparación no prueba que exista un morfema escrito para *haka* ni decide si 090 y 095 eran dos grafías de la misma palabra.

`node baston/saltosBv3.js I.csv --verificar`
