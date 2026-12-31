# B781 · Qué se conserva al retirar solo la mano de una figura compuesta

31 de diciembre de 2026 · [Plan](planAccion.md) · [Programa](quitarBrazo.cjs) · [Balance](quitarBrazo.tsv) · [Grupos mayores](gruposSinBrazo.tsv) · [Candidatos con contexto](coincidenBrazo.tsv) · [Guía](guia69.md)

**Solo un contraste mantiene idénticos los dos grupos vecinos y el resto de la figura. Ya estaba identificado en Pr9 y Qr9.** La búsqueda no aporta un segundo par mínimo de ese tipo. Sí permite distinguir otras dos coincidencias parciales en el Bastón.

## Qué se comparó

En [RRC](marcos009.md) se retira exactamente un 6 junto a la base, conservando todas las otras partes del grupo en su orden, incluidas las letras. Se buscan grupos existentes que coincidan con el resultado. A diferencia de [B771](reservaRRC.md) aquí no se ocultan manos de los vecinos, no se eliminan 009 y no se equiparan grupos divididos y reunidos. La búsqueda incluye los casos de partida para reconocerlos, no para presentarlos como pruebas nuevas.

| Restricción | Grupos de 600 que pasan |
|---|---:|
| Combinación mayor con 6 contiguo | 56 |
| Existe una forma idéntica al quitar 6 | 44 |
| Existe en otra pieza | 43 |
| Comparte al menos un grupo vecino exacto, incluida la propia pieza | 6 |
| Comparte los dos vecinos exactos | 1 |

En 230 y 027 no hay grupos mayores con un 6 contiguo bajo este criterio. En cada fila se cuentan posiciones de partida. Hay siete parejas con al menos un lado coincidente porque una posición tiene dos parejas. Los totales no se suman. Los casos del Bastón con 076 tienen un peso desproporcionado.

## El contraste que sobrevive

- P, [Pr9-010](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr9-010.png) entre 1 y 770, **6.600.755.6**.
- Q, [Qr9-036](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr9-036.png) entre 1 y 770, **600.755.6**.

La mano tras 755 queda en las dos versiones. Cambia la que precede al ave. Con la transcripción T cambia 405y frente a una lectura dudosa que comienza por 600. Esta diferencia de clasificación impide equiparar mecánicamente esa mano con la de 606. [Análisis de las posturas](basesAccion.md).

## Dos controles internos del Bastón

| Coordenadas RRC | Con mano | Sin 6 en el grupo | Qué coincide |
|---|---|---|---|
| [Ia12-016](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia12-016.png) y [Ia12-031](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia12-031.png) | 440 → 600.6.76 → 1.h | 700.461 → 600.76 → 1.h | La misma línea y el vecino a la derecha |
| [Ia9-013](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia9-013.png) y [Ia2-044](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/I/Ia2-044.png) | 381 → 600.6.76 → 451.532 | 381 → 600.76 → 200.hug | El vecino de la izquierda |

En las cuatro figuras permanece el componente 076. No se puede decir que el brazo sea necesario para que el ave se combine con él. El cambio de vecino en el otro lado impide saber si se expresa el mismo contenido. Las coordenadas de línea en RRC no son las de T.

Las otras coincidencias parciales incluyen dos posiciones ante 005 donde el candidato sin 6 abre una línea. Su lado izquierdo está fuera del campo de observación. Además, los dos centros con mano tienen confianza 1. Los calcos no son fotografías de incisiones.

Ejecutar `node brechas/quitarBrazo.cjs cotejo --verificar`. «pos» numera el 6 retirado a partir de uno. Solo se compara el lado si el grupo contiguo existe y no es incierto. Los candidatos conservan su posición y no se los cuenta como nuevos objetos por tener otra etiqueta.
