# B824 · ¿Qué queda de 003 al cambiar la figura?

31 de diciembre de 2026 · [Código](cambios3.cjs) · [Pares](cambios3.tsv) · [Todos los márgenes](margenesCambio3.tsv) · [Misma base](faltas3.tsv) · [Separación de 003](separacion3.md)

**Hay por lo menos tres situaciones diferentes.** Cambia la figura y queda el 003, cambia su agrupación y se conserva en la cadena, o falta incluso al considerar los grupos siguientes.

## Cambiar la figura en el mismo lugar

En RRC se enmascara un grupo entero y se comparan piezas distintas cuando coinciden los componentes inmediatamente anteriores y posteriores, conservando las letras. Solo se cuentan grupos centrales diferentes. A cuatro componentes por lado, de 39 pares, 34 carecen de la terminación literal .3 en ambos miembros. Los otros cinco la mantienen en ambos. Se reparten en cuatro contextos de la misma familia H/P/Q.

El caso que más importa para Rv5 es `700 9 260 8 — [X] — 69 74 30 60`. Los dibujos de [Hr4-054](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr4-054.png) y [Qr4-036](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr4-036.png) conservan la tira colgante mientras RRC registra 200.6.3 y **226.3**. La última forma también aparece en [Rv5-020](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/R/Rv5-020.png). En T, Hr4#54 y Qr4#32 siguen teniendo 304.3a y 306as.3a respectivamente. T difiere por la derecha tras 069, con 065x frente a 710. El marco exacto de ocho componentes es propio de RRC.

Como control, entre `739 40 7 7` y `226 4 6 4` cambian 6.226, 256 y 6.200.6 en Hv2, Pv4 y Qv5 sin que ninguna de las tres figuras lleve 003. T conserva esa ausencia en Hv2#26, Pv4#38 y Qv5#9. Estos centros no se declaran equivalentes lingüísticos.

| Margen por lado en RRC | Pares distintos con .3 en al menos uno | Con .3 en ambos |
|---|---:|---:|
| 2 | 28 | 9 |
| 3 | 15 | 6 |
| 4 | 5 | 5 |
| 5 | 4 | 4 |

Los márgenes están anidados y se eligieron de manera exploratoria. A cuatro componentes T y D1 no dan pares con .3 y D2 da un par discordante. No se infiere una ley del 5/5. En las tres matrices se comparan números. Los componentes de un grupo previo que queden dentro del margen se cotejan aunque su inicio esté fuera. En la tabla de pares se incluyen todos los casos del margen cuatro y, para los otros, los que tienen .3 al menos una vez.

## Mantener la figura

Se compara en todas las bases un grupo con su versión sin el 003 terminal, incluidas sus variantes como 3u. Se excluyen las bases con otro 003. Se fijan grupos completos, uno a cada lado, tres anteriores o tres posteriores. La tabla incluye el grupo siguiente para comprobar desplazamientos.

- En **los cuatro pares de RRC con tres grupos previos iguales**, el lado que parece perder el 003 lo conserva al comienzo del grupo siguiente. Dos son los de B823. En los otros dos se compara el mismo lugar de P con dos de Q. Véanse [Qr3-030](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr3-030.png) frente a [Pr3-034](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr3-034.png) y [Pr3-035](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr3-035.png). La tira pasa del extremo derecho del ave al izquierdo del grupo siguiente en la segmentación de RRC. Contar solo sufijos habría creado cuatro pérdidas aparentes.
- Con tres grupos posteriores iguales, [Gr5-016](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/G/Gr5-016.png) tiene 381.1.3u y [Ev4-001](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/E/Ev4-001.png) tiene 381.1. Siguen 087, 001, 047 en ambos. T, D1 y D2 conservan el contraste como 380.1.3 frente a 380.1 y la continuación 088, 001, 047. E empieza línea, por lo que se controla únicamente la derecha. La forma 3u merece tratarse aparte del 3 sin letra.
- Con los dos vecinos fijos, 670 en H y Q recupera el caso de [B611](../cotejo/lamina003.md). Es un control ya conocido. En D2 se añade Ga4#9 frente a Ka5#7 con 380.1 entre 315 y 090. En RRC hay además dos contrastes con 3u en marcos cortos. La coincidencia de grupos frecuentes por sí sola no prueba que los pasajes sean copias.

El 003 puede persistir aunque cambie la figura. Tampoco es obligatorio en toda aparición de una misma base. Para distinguir una señal de serie de una propiedad de cada figura queda controlar la línea y la base a la vez.

Reproducir con `node brechas/cambios3.cjs cotejo --verificar`.
