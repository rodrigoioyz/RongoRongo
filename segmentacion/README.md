# B633 · Qué se puede segmentar sin conocer 076

29 de diciembre de 2026 · [Auditoría](../auditoria/README.md) · [Protocolo](plan.md)

**La forma de los vecinos permite reconocer parte del entorno habitual de 076 en el Bastón. Por ahora no permite segmentar una inscripción nueva ni leer una palabra.** Este trabajo aborda la primera prioridad de la [auditoría](../auditoria/agenda.md), inicia una tabla de procedencia y ensaya la transferencia gráfica entre objetos. No usa recitados.

## Qué se aprendió

| Pregunta | Resultado | Consecuencia |
|---|---|---|
| ¿Cuántas marcas distintas respaldan los 218 tríos? | [63, aunque se usen 88 veces](procedencia.md). Las 25 restantes son reutilizaciones del mismo borde. | Conservar la identidad del lugar en cada comparación. |
| ¿Se localizan barras sin saber dónde aparece 076? | [AUC 0,6095](prueba.md), cola de rotación 0,0216 al dar el mismo peso a cada línea. Se recuperan 12 de 73 barras entre los 138 primeros puestos, frente a 7,8 esperadas. | Hay señal interna bajo ese control. La selección práctica pierde 61 barras y sus aciertos no superan el control de rotaciones al 5 %. |
| ¿Qué distingue el modelo? | [90,6 % de su ventaja](descomponer.md) surge de comparaciones donde solo uno de los sitios contiene 076 a la derecha. Dentro de los que lo contienen, AUC 0,5251. | Borrar un signo no elimina la información indirecta que conservan sus vecinos. |
| ¿Se recuperan unidades completas? | [Cero de siete](trios.md) tríos evaluables con marca en ambos extremos entran por ambos lados. Los otros dos de los nueve tienen un flanco incierto. | Mantener la segmentación como hipótesis. La falta de una barra no implica que falte una frontera de lengua. |
| ¿Se puede reponer 076 en otras inscripciones? | [AUC 0,5767](externo.md) por familia en D2, cola 0,1218. En las [23 líneas comunes](cobertura.md) baja a 0,5027. En D1 da 0,4731. | Esta segunda prueba es gráfica. No se confirma una regla general. |
| ¿Las rayas pueden contarse directamente en el dibujo? | [158 detecciones](calco.md) frente a 98 marcas impresas. Una raya en I5 se divide en dos y un 001 de I10 también se detecta. | La identificación requiere comparar contornos y revisar el soporte. |

La AUC es la frecuencia con la que un sitio positivo supera a uno negativo de la misma línea, con medio punto por empate y los promedios descritos en cada protocolo. **0,5 equivale al orden aleatorio.** No es la proporción de texto leído. Una cola de rotación mide cuántas reorganizaciones alcanzan el resultado bajo ese control.

Un contraejemplo se puede consultar sin estadística. En I8 aparecen dos secuencias **631 – 499.076 – 532a**. Solo una presenta barra entre 631 y 499.076. Se pueden buscar I8#31 e I8#36 en el [registro de los 1.649 grupos](procedencia.tsv). Esto descarta que esos tres grupos, por sí solos, determinen siempre la marca en estas ediciones.

## Decisiones para la investigación siguiente

1. Conservar por separado trazo, marca editorial, corte hipotético y valor de lengua. No asignar un valor a 076 ni dar por verificado el análisis X.076 – Y – Z con estos resultados.
2. Está preparado el [panel para dos observadores](observacion.md). Faltan sus registros reales, y una lectura del calco no sustituye una fotografía de suficiente resolución. T4 pierde el vecino izquierdo al retirar 076. [No hay una prueba externa de barras con ese caso](ediciones.md).
3. Para comprobar otra regla de segmentación hacen falta referencias independientes o una predicción genuinamente distinta. Las líneas aquí usadas dejaron de ser una reserva intacta. No volver a elegir un umbral en estos mismos sitios y presentarlo como confirmación. La tabla de procedencia aún debe extenderse a las otras piezas.

## Reproducción

Desde la raíz de la rama de investigación, con Node.js 22 o posterior, sin paquetes adicionales. Se comprobó con Node.js 24.14.0. Conservar el salto de línea final del CSV.

- [I.csv original con versión fijada](https://raw.githubusercontent.com/jgregoriods/santiago-staff/ac2f977e5a2216f9dcff2699b19578f9e9ac85fc/data/I.csv)
- [Barthel_I.png original](https://upload.wikimedia.org/wikipedia/commons/5/54/Barthel_I.png) · [Ficha de la imagen](https://commons.wikimedia.org/wiki/File:Barthel_I.png)
- [Matrices incluidas en el proyecto](../experimentos/Viento_lluvia.js) y [procedencia de los tríos](../auditoria/controlBarras.cjs)

```sh
node segmentacion/verificar.cjs ruta/I.csv ruta/Barthel_I.png
node segmentacion/externo.cjs ruta/I.csv --sitios > sitiosExternos.tsv
```

El [verificador](verificar.cjs) comprueba huellas de los insumos, reproduce diez resultados JSON y las tablas de sitios y procedencia, cuenta las filas de la exportación externa, contrasta los bordes compartidos y ensaya la lógica del panel con anotaciones sintéticas. No envía datos ni reemplaza las tablas publicadas.

## Registro cronológico

- [B619 · Cómo buscar las barras sin mirar 076](plan.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/8668f15695937fe946c1b2573f8950f525c6754f)
- [B620 · Las 96 marcas se pueden cotejar aun retirando 076](poblacion.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/f0eeb15f4a967da14beebc5a63c61219c3fabbcf)
- [B621 · Predicción fuera de línea de las barras del Bastón](prueba.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/9ea5715c8ffb518d228ef05c00aabeb7bc2079f3)
- [B622 · Qué queda al comparar lugares que comparten 076](contrastes.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/f337f806c9bbb92e3e23b7a59c69b2781b4d6604)
- [B623 · De dónde sale la ventaja al anticipar barras](descomponer.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/5f70b761a4fa925b2aa66aba00a0930dac3bcd27)
- [B624 · El modelo no recupera los dos bordes de los tríos marcados](trios.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/ab92d0b80ac61f14d9c320ada36fe1a313e01567)
- [B625 · Transferencia a otras inscripciones antes de calcularla](planExterno.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/2eff7fbaf8892bfc4e6597858e4c31e808224ba9)
- [B626 · I6 cambia de lectura editorial sin cambiar los predictores](ediciones.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/c4e895aecd9766d03bfa872fe0e0a6f6cf369f44)
- [B627 · La predicción de 076 no supera el control entre familias](externo.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/b4ba3ff26f93efdfee7147e50a603f3257453507)
- [B628 · Barrido gráfico completo y protocolo de observación](planCalco.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/761b945b95d8ea350ef25d3146c46aaf1f30b40f)
- [B629 · Un trazo del calco puede producir dos detecciones](calco.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/a8275d78929512fa98e32b83afe765eff6742105)
- [B630 · La ventaja externa desaparece al igualar las líneas](cobertura.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/8cc9d6dd4803e261310f3e7d2d6e63d2a33a1c99)
- [B631 · Panel para revisar el calco sin etiquetas de la edición](observacion.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/f995cda9c464315906e9b95510681746b4cac7c3)
- [B632 · Los 88 extremos con marca corresponden a 63 barras distintas](procedencia.md) · [Versión](https://github.com/rodrigoioyz/RongoRongo/commit/0bfa8128f92df998c3ea790ba7d96c90d9a82799)
