# El segmento de Er7 y Cb5 no selecciona de manera estable a 002

**B140 · 27 de diciembre de 2026** · [Prueba fijada](planHauResultado.md) · [Código](competenciaHau.js) · [Distancias y posiciones](competenciaHau.json)

La expresión completa de tres palabras que sigue a *kua tuu* en Er7 W23 aparece también en Cb5 W15. En las dos líneas de partida la proyección por centros favorece a 002 sobre 005 en las dos ediciones. Precisamente en Er7 el segmento precedente cae en la misma posición, por lo que no es una atribución limpia. Dejamos las dos líneas fuera.

En el resto hay 35 segmentos completos en 22 renglones. Cada renglón da un voto al código con más victorias locales. Los números de la tabla cuentan líneas, no se suman ediciones ni criterios.

| Comparación | Gana 005 | Gana 002 | Quedan lejos | Empate de votos |
|---|---:|---:|---:|---:|
| D1 simples | 17 | 2 | 3 | 0 |
| D2 simples | 14 | 3 | 4 | 1 |
| D1 también componentes | 18 | 3 | 1 | 0 |
| D2 también componentes | 17 | 4 | 1 | 0 |

Se compara cada posición por distancia en unidades de grupo, sin ajustar el margen de dos. Un grupo con ambos componentes a la misma distancia empata. El JSON guarda la distancia multiplicada por dos veces el número de segmentos de la línea para evitar la decisión por redondeo.

**La opción 005 supera el criterio comparativo**. Es una comparación entre dos candidatos, con el mismo recitador. No convierte a 005 en traducción segura. La [asociación general ya era conocida](../informes/Rongorongo_144_y_hau.html). Lo que falla aquí es trasladar la coincidencia puntual con 002 a otras líneas.

## ¿Dónde cae 005 en el Bastón?

| Puesto completo por número | Campos de I.csv |
|---|---|
| Base X antes de 076 | I10#13 e I9#48 |
| Y | I11#119, I3#52 e I13#77 |
| Z | I2#70 |

Son seis casos. Tres Y frente a un Z es muy poca evidencia para preferir una posición. También aparece la base como X. Leer siempre el mismo nombre en uno de estos puestos exigiría justificar qué cambia en los demás. No se conserva el supuesto verbo externo de Er7 en una secuencia comparable. No se asigna a 005 la función de resultado.

`node baston/competenciaHau.js I.csv --verificar`
