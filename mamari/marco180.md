# R072 · El marco 006.003 y el signo 180

[Motivo y criterios](paralelo464.md) · [Programa](marco180.js) · [Resultados](marco180.json)

**El grupo 006.003 se repite a ambos lados del fragmento en H y P.** El inventario completo de 180 en estas matrices se agota en esas dos versiones. La lectura de 180 no se puede validar fuera del pasaje por este procedimiento.

| Lugar | Grupo inicial | Interior | Grupo final |
|---|---|---|---|
| Hv7 G24–27 | 006.003 | 180 **309** | 006.003 |
| Pv8 G60–63 | 006.003 | 180 **464** | 006.003 |

En el comparador, el primer grupo de ambas líneas lleva las etiquetas 006x y 003a. El segundo lleva 006 y 003a. Son grupos iguales al normalizar los números. Los dibujos no son idénticos y no se ha demostrado que funcionen como signos de apertura y cierre.

## Retirada de H, P y Q completas

- D1 contiene cinco grupos exactos 006.003. Cuatro están en el cuadro y el quinto en Ev3 G16.
- D2 contiene seis. Quedan los de Eb3 G17 y Sb7 G36 al retirar el trío.
- En las 180 líneas externas de D1 y 274 de D2 no hay dos grupos completos 006.003 en la misma línea. Tampoco queda otro 180. La prueba estricta queda sin ocasión externa.

## Qué ocurre si se eliminan los límites

Un solo texto adicional ofrece dos secuencias 006 003 en una misma línea. Es D, denominada Db2 en D1 y Db5 en D2. Los grupos son `009.006.003 606.003 081.006.003 670.003`. El intervalo entre ambas secuencias sería `606 003 081`. Ninguna de las dos apariciones de 006 003 es un grupo independiente. La versión que ignora los límites falla en su única prueba externa. No hay motivo para cortar esos dos compuestos con el fin de reproducir el esquema de H y P.

El programa registra las parejas consecutivas dentro de una línea, incluso las que no cumplen el criterio. La coincidencia del texto D en las dos fuentes es un solo caso.

## Contraste R073

¿Cuánto distingue a 309/464 la longitud del tramo compartido? Comparar cada centro legible de H con los de P que difieren en el centro y conservan dos códigos a ambos lados. Extender sin saltos hasta el primer desacuerdo, incertidumbre o borde. Informar el número de pares con mayor longitud y el de empates. Hacerlo por edición, por suma de vecinos y por el menor de los dos lados, para que una cola larga no determine por sí sola el resultado. Registrar cuántas parejas de números se repiten en dos marcos distintos y en ambas matrices con límites de grupo coincidentes. Excluir marcos que admitan además un tercer centro legible en H o P. Separar el recuento de pares de posiciones del de marcos. El análisis será descriptivo, sin interpretar el rango como probabilidad de traducción.
