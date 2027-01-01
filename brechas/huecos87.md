# B1044–B1046 · ¿Dónde aparece y desaparece 001?

[Plan](plan87.md) · [Prueba principal](ranuras87.cjs) · [Totales](barrido87.tsv) · [Lugares](alternan87.tsv) · [Otro componente](inserciones87.tsv) · [Frecuencias de control](referencia87.tsv)

## B1044 · Tres contextos sobreviven con dos y con tres vecinos

Se prescinde de los límites de los grupos dentro de cada tramo legible. Para cada componente X distinto de 1 se comparan las secuencias `a b X [1] c d`. Las cuatro letras designan componentes, al menos tres diferentes. Los sufijos se conservan. El primer componente después del hueco debe diferir de 1 para que se pueda distinguir una inserción simple. Si el mismo marco ocurre más de una vez en un objeto, ese objeto se retira del marco. Deben quedar dos o más objetos. Un «mixto» es un marco que queda documentado con y sin 1. La ubicación dentro del grupo se consulta después del emparejamiento.

| Edición | Vecinos por lado | Compartidos | Algún 1 | Mixtos | Con 1 unido a X entre los mixtos |
|---|---:|---:|---:|---:|---:|
| RRC | 1 | 1094 | 67 | 23 | 9 |
| RRC | 2 | 826 | 40 | 3 | 2 |
| RRC | 3 | 644 | 29 | 3 | 2 |
| RRC sin letras | 2 | 840 | 42 | 3 | 2 |
| T numérica | 2 | 271 | 17 | 0 | 0 |
| D1 | 2 | 271 | 17 | 0 | 0 |
| D2 | 2 | 351 | 18 | 0 | 0 |

Con un vecino por lado se requieren dos flancos diferentes. Las cifras son marcos, no palabras ni pruebas independientes. Los 3 de 826 son también 3 de los 40 marcos con alguna ocurrencia de 001. Los 37 restantes siempre lo presentan entre los testigos retenidos.

| Marco RRC | Con 001 | Sin 001 | Ubicación |
|---|---|---|---|
| `2 200 63 [1] 27 90o` | Hr6-063 | Pr6-027, Qr6-028 | Unido a la base |
| `59 200 63 [1] 2b 9` | Pv7-047 | Hv6-009 | Unido a la base |
| `1 256 48 [1] 270 76` | Hv7-044/045 | Pv9-014 | Suelto |

Los tres pertenecen a H/P/Q. [Gr2 y Kr2](azuela87.md) entran con un vecino, pero Gr2 comienza justo con `200.63.1`. No hay segundo componente a la izquierda de 63. La comparación no permite contar tres familias, ni generalizar el resultado a otras palabras.

## B1045 · Un trazo suelto entre 048 y 270

| H, Hv7-044 a 046 | P, Pv9-014 a 015 |
|---|---|
| ![Hv7-044](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv7-044.png) ![Hv7-045](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv7-045.png) ![Hv7-046](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv7-046.png) | ![Pv9-014](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pv9-014.png) ![Pv9-015](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pv9-015.png) |
| `48 1 270.76` | `48 270.76` |

Al extender el marco coinciden siete componentes antes de 048 y cuatro después del hueco. Las fronteras de los grupos previos varían. [T](revisiones87.tsv) anota `10y.1.244 48a 1 370a.93h` frente a `10.1.254k 48 370 93h`. Tanto T como D1 y D2 conservan la diferencia local de 001. Cambian el signo precedente y la forma de registrar el vecino derecho, lo cual explica que falle el emparejamiento automático estricto en esas ediciones. La barra puede pertenecer a lo anterior, iniciar lo siguiente o haber sido omitida. En este contexto falta una lectura de 048 o 270 obtenida sin usar la barra.

## B1046 · Dirección, otras inserciones y sensibilidad

* Al buscar 001 inmediatamente **antes** de X, 6 de 833 marcos RRC de dos vecinos son mixtos. Cuatro unen 001 al vecino anterior, uno lo deja suelto y uno lo integra en el grupo de X. Ninguno tiene X = 063. El mismo hueco puede reaparecer desde el otro lado y no se suma como evidencia independiente.
* Se aplicó la comparación por separado a cada posible inserción Y distinta de X, manteniendo X distinto de 1 y excluyendo una repetición inmediata de Y en la ranura. Hay nueve marcos posteriores mixtos para 010 y cuatro para cada uno de 006, 381 y 600. Ningún otro Y alterna con vacío en **esos mismos tres** marcos posteriores de 001. Sí existe otro cambio después de 063 en otro entorno, `10 2b 63 [2b] 44 739`, Hv5-013/014 frente a Pv7-006. Añadir u omitir un componente entre copias no identifica por sí solo un valor fonético.
* [Extensión exploratoria](asimetria87.cjs) y [resultados por par](extension87.tsv). Tras ver los resultados se permitió un solo componente de un lado si entre ambos sumaban cinco o más, con tres formas distintas. Se incluyen emparejamientos múltiples para comprobar si el alineamiento engaña. Se miden las coincidencias contiguas máximas dentro de cada tramo.
* En `Hv2-020 95` frente a `Pv4-030 95.1` coincide un componente anterior y nueve posteriores. ![Hv2-020](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv2-020.png) ![Pv4-030](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pv4-030.png) T ofrece `93 87.62` frente a `95:549 88.62`. No conserva la misma base. En Qr4-042 se lee `60.1.69` frente a Hr5-005 `60.69`, pero justo antes H también tiene `60 1.69`. Es posible alinear una repetición distinta. Finalmente, Hv4 y Pv6 presentan ambos `200.600.69` y después `200.600.69.1`. El emparejamiento cruzado de dos posiciones diferentes da dos aparentes omisiones donde las dos copias coinciden. Es el motivo de exigir una posición por objeto.

Los dibujos se enlazan al [catálogo RRC](https://github.com/gpblaney/rongorongo/tree/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25). En las tablas una referencia tras dos puntos indica la posición del componente dentro del grupo, contada desde 1. El marco se imprime en el orden de la transcripción, con la base en el centro. Se conservan en detalle todos los mixtos de dos y tres flancos, el control RRC de uno y los marcos compartidos de 063. La tabla de otras inserciones detalla RRC de dos flancos y los casos que coinciden con un mixto de 001 o que afectan a 063.

```sh
node brechas/ranuras87.cjs cotejo --verificar
node brechas/asimetria87.cjs cotejo --verificar
```
