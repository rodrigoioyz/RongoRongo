# Un regreso de 726 a 726 en cinco grupos

**B13 · 26 de diciembre de 2026** · [Criterios de búsqueda](longitud530.md#un-caso-que-sí-permite-comparar-ambos-sentidos-en-un-mismo-renglón) · [Programa](vuelta726.js) · [Todos los resultados](vuelta726.json)

En el Bastón, [línea I4 de Barthel, p. 71](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf), la misma forma aparece antes y después de dos centros distintos. Las dos matrices conservan la estructura en g23–27. El impreso mantiene el prefijo V en ambos extremos.

| Primer inicio | Intermedio | Segundo inicio | Intermedio | Retorno |
|---|---|---|---|---|
| V726.076 | 531a | 002.076 | 532a | V726.076 |

Es el único caso de este tamaño que conserva los mismos cinco grupos numéricos en ambas matrices. No es un palíndromo completo. Lo simétrico es la sucesión de los inicios. La [nota 3 de Davletshin](https://doi.org/10.4000/jso.6658) incluye estos dos números en la familia amplia, pero distingue una unión de una variante. No se sigue que ambos intermedios signifiquen lo mismo.

### Cuántos otros ejemplos existen

Se tomaron de todo el corpus tres inicios consecutivos, sin elegir el centro ni limitar la distancia. Se interrumpe el recorrido al final del renglón, en 000 o 999 y en un 076 aislado. Cada inicio exige un grupo legible de al menos dos componentes terminado en 076. Se llama retorno a A, B, A cuando A y B son distintos. Se considera corto si hay un solo grupo intermedio en cada espacio.

| Matriz | Ternas | Con primer cambio | Retornos | Cortas con primer cambio | Retornos cortos | Retornos cortos con dos intermedios simples de 530–539 |
|---|---:|---:|---:|---:|---:|---:|
| D1 | 167 | 164 | 13 | 2 | 2 | 1 |
| D2 | 148 | 145 | 10 | 1 | 1 | 1 |

Todos los retornos registrados se encuentran en I. El denominador de casos cortos es de solo dos o uno. Su unicidad no establece una regla y no permite estimar qué ocurriría en otra pieza. En ningún retorno corto coinciden los dos intermedios.

### Las dos comprobaciones relevantes

**I8.** El otro caso corto en D1, Ia08 g81–85, es 090.076 – 057 – 600.076 – 161 – 090.076. La p. 72 separa 161. D2, Ia4 g80–83, agrupa 600.076.161. El 076 queda en el interior y deja de satisfacer la definición del inicio. El cambio explica la pérdida de ese caso corto.

**I3.** Justo antes del primer D530 del par de [B03](retornos530.md), el impreso trae 023.076 – 146f – V001.069 – D280.076 – 160 – 676 – 023.076. El segundo 023.076 de este retorno es el primero del pasaje que continúa con 022h – D530 – 451 – 430.076 – D530 – 298. En D1 el retorno empieza en g68 y acaba en g74. En D2 va de g67 a g73. El paralelo que parecía comenzar con 023.076 en realidad comparte ese grupo con una secuencia anterior. No se deben contar ambos patrones como observaciones independientes.

Verificación con `node baston/vuelta726.js --verificar`. Las tres posiciones del archivo JSON se cuentan desde uno. Las columnas de longitud describen los grupos de la matriz, sin reconstruir incisiones a partir de códigos.
