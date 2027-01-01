# Mano, barra y dirección en los recitados de Metoro

1 de enero de 2027 · B927–B940 · [Etapa anterior](guia76.md) · [Preguntas y antecedentes](planTrama.md) · [Análisis lingüístico](gramaticaTrama.md)

**El orden gráfico ofrece una pista local sobre el orden de las palabras. No se ha demostrado que la inversión introduzca ki te.** El dato común de las dos barras es su asociación con *henua*. Lo distintivo del rayado sigue abierto.

## El paralelo más próximo

| Tablilla | Primer grupo | Segundo grupo | Recitado pertinente |
|---|---|---|---|
| Tahua Aa7 | [![Ar7-078](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar7-078.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar7-078.png) | [![Ar7-079](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar7-079.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/A/Ar7-079.png) | *ko te henua / kua oho te rima* |
| Aruku Kurenga Bv8 | [![Bb8-021](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb8-021.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb8-021.png) | [![Bb8-022](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb8-022.png)](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/B/Bb8-022.png) | *kua oho te rima ki te henua* |

Ambos pasajes comparten una figura de dos manos seguida de otra con una sola y contienen *kua oho te rima*. El segundo brazo cambia de lado y la superficie también cambia. En la ventana de Aa7 se puede recuperar primero *rima*, después *henua* y otra vez *rima*. La reducción a dos términos depende de dónde se corte. [B937](ordenSinVoz.md) determina por qué este es el vecino compartido más próximo. [B938](ohoTrama.md) muestra los repartos y el control de Ab7.

## Qué se puede predecir

| Pregunta | Resultado y alcance |
|---|---|
| ¿Se conserva la textura al invertir? | En Mamari, Ca6 tiene barra lisa y Ca9 lleva cruces. La de Bv5 lleva paralelas. [B928](matrizTrama.md) |
| ¿Es indispensable 011 para la expresión completa? | Bv8 carece de 011 en los cuatro registros. La ubicación más frecuente de W35 con los bordes principales es G22, barra lisa. [B929](puenteBv8.md) |
| ¿Basta el orden interno? | La asignación de Bv5 empata. Dos dibujos de Ev6 en igual sentido admiten órdenes orales opuestos. En Er7 la misma secuencia de nombres aparece con 050.006. [B930](juntasTrama.md) y [B931](ejesKeiti.md) |
| ¿Favorece la marca a *ki te* con *henua* ya localizado? | Solo seis líneas informativas en RRC. Las alternativas no ofrecen una diferencia clara. [B932](competirTrama.md) |
| ¿Sobrevive la asociación al retirar *ki*? | En RRC hay 18 coincidencias con *henua/fenua* sin *ki* frente a 8,59 esperadas. En sentido inverso, 8 con *ki te* sin esos nombres frente a 10,13. [B933](sinHenuaTrama.md) |
| ¿Dónde se oye *henua* entre frases con igual comienzo? | A una elección por línea la marca consigue 11/18 en RRC frente a 5,94 esperadas. No se demuestra una ventaja diferencial frente a la lisa en las mismas preguntas. [B934](huecoTe.md) y [B935](dueloTrama.md) |
| ¿Qué pasa al ocultar el centro? | En Aa2 dos pares de extremos iguales recuperan *ma te henua* e *i te henua*. Cb6 termina en una retícula y *te henua*. [B936](dosBordesTrama.md) |

## Qué falta para decidir

La regla fuerte exigiría que al invertir solo la posición de la mano se invirtiesen los dos nombres y apareciese *ki te* en una alineación decidida por terceros signos. El corpus estudiado no ofrece el par con textura y ambos vecinos constantes. Una hipótesis más limitada atribuye a la figura el orden de enumeración visual de Metoro, con enlaces aportados por su formulación oral. Esa hipótesis tampoco determina cómo la habría leído un escriba.

El contraste más discriminante que falta es una versión independiente con **la misma barra reticulada y la mano al lado contrario**, límites externos claros y una indicación lingüística independiente del recitado de Metoro. Los recuentos de cuatro transcripciones no multiplican el número de testigos.

## Reproducción y auditoría

G es un grupo de signos y W un segmento oral numerado desde uno. Las páginas enlazadas conservan las tablas completas, ejemplos negativos, supuestos de los modelos y versiones de los recitados. Todas las elecciones son retrospectivas. Los pormenores más sensibles son las omisiones, los prefijos repetidos y la asignación de grupos compuestos.

Desde la raíz, con Node.js 24 y los insumos de [la etapa anterior](guia76.md) en `cotejo`, colocar los PNG de [la versión fijada de RRC](https://github.com/gpblaney/rongorongo/tree/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data) en `cotejo/RRC-64%`. Los 11 programas verifican 39 tablas. El panel principal y las tres ampliaciones reúnen 125 entradas y 124 imágenes distintas, con Bb6-023 en dos paneles. Se cotejaron sus identificadores de objeto Git con el archivo fuente. La inspección del dibujo no sustituye la observación de la madera.

```sh
node brechas/matrizTrama.cjs cotejo --verificar
node brechas/puenteBv8.cjs cotejo --verificar
node brechas/juntasTrama.cjs cotejo --verificar
node brechas/ejesKeiti.cjs cotejo --verificar
node brechas/competirTrama.cjs cotejo --verificar
node brechas/sinHenuaTrama.cjs cotejo --verificar
node brechas/huecoTe.cjs cotejo --verificar
node brechas/dueloTrama.cjs cotejo --verificar
node brechas/dosBordesTrama.cjs cotejo --verificar
node brechas/ordenSinVoz.cjs cotejo --verificar
node brechas/ohoTrama.cjs cotejo --verificar
```
