# B1014 · ¿Las sustituciones propuestas se repiten en otras tablillas?

1 de enero de 2027 · [Protocolo depositado antes del cálculo](https://github.com/rodrigoioyz/RongoRongo/commit/8e33a4a4baf4343de65b9d08496c75ac7e0d5417) · [Programa](sustituciones84.cjs) · [Resultados](sustituciones84.tsv) · [Pares](pares84.tsv) · [Control de 052](control052.tsv)

Se contrastaron nueve pares derivados de [dos trabajos de 2011](wieczorek84.md). Este número proviene de las comparaciones definidas en el proyecto y no informa sobre las calificaciones de 2025.

## Resultados según la edición

La columna de oportunidades indica ocurrencias con ambos vecinos legibles en D2. No son pares de textos paralelos. Cada número en las columnas siguientes cuenta contextos distintos entre familias de soportes con ambos vecinos y las mismas uniones externas. Al probar dos vecinos por lado el resultado es cero en las tres ediciones para todos los contrastes.

| Sustitución | Ocurrencias X / Y, D2 | T | D1 | D2 |
|---|---:|---:|---:|---:|
| 005 / 052 | 59 / 22 | 0 | 0 | 0 |
| 208 / 200 200 | 7 / 5 | 0 | 0 | 0 |
| 308 / 300 300 | 2 / 1 | 0 | 0 | 0 |
| 208 / 209 | 7 / 4 | 0 | 0 | 0 |
| 208 / 308 | 7 / 2 | 0 | 0 | 0 |
| 577 / 561 | 0 / 0 | — | — | — |
| 430 / 670 | 51 / 23 | 0 | 0 | 1 |
| 430 / 600 | 51 / 102 | 0 | 0 | 1 |
| 670 / 600 | 23 / 102 | 0 | 0 | 0 |

**Solo dos contextos superan el primer filtro.** En ambos interviene el soporte T, Honolulu, ausente de las transcripciones T y D1. La letra T designa tanto una edición de trabajo como un soporte. Los ceros de esas ediciones no constituyen una refutación del paralelo de Honolulu.

Al ignorar las uniones hay seis pares de posiciones, todos en D2. Cuatro mantienen ambos bordes y se reducen a dos contextos. La repetición de 430 en el Bastón no cuenta como un contexto nuevo. Los dos casos restantes cambian de unión, uno entre 076 y 670 y el otro entre 090 y 600. [Control en los calcos](aves84.md).

Para 005 y 052 el control es decisivo. No se recupera ningún entorno común entre familias externas ni siquiera manteniendo 005 fijo o 052 fijo. Lo mismo ocurre con los dobles. Esa escasez limita la prueba. En D2 se recuperan cuatro entornos de 430 fijo y dos de 600 fijo. [Control con las copias relacionadas](copias84.md).

## Cómo repetir la medición

Se usan las [entradas de cotejo](../cotejo/README.md) y las [matrices de la investigación](../segmentacion/matrices.cjs). Se excluyen A, B, C y E, además de H, P y Q. Para 577 y 561 se retiran también R y N. G y K se tratan como una familia. Se interrumpe cada línea ante componentes ilegibles y en T se respetan las barras marcadas. El separador externo indica si los vecinos están unidos al centro en esa transcripción. Los nombres de familia no implican independencia estadística total.

```sh
node brechas/sustituciones84.cjs cotejo --verificar
```
