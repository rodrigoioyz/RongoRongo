# B772 · Control del estilo de P frente a H

31 de diciembre de 2026 · [Guía](guia69.md) · [Código](estilo69.cjs) · [Pares](manoHP.tsv) · [Balance](balanceHP.tsv) · [Peces](estilo69.tsv) · [Vecinos de cada pez inspeccionado](aletas69.tsv)

## ¿La diferencia va siempre en la misma dirección?

Con el conjunto numérico de [B771](reservaRRC.md), se comparan solo H y P dentro de cada marco de dos vecinos por lado. Se siguen excluyendo las líneas que motivaron la búsqueda.

| Componente | En ambas | Solo P | Solo H |
|---|---:|---:|---:|
| 006 | 30 | 5 | 1 |
| 009 | 5 | 0 | 0 |

En uno de los treinta marcos comunes, P tiene dos manos en el intervalo y H una. Entre los cinco de P hay un 6u. El caso inverso existe en **Hv4-010 frente a Pv5-016**. Son pocos sitios, algunos próximos entre sí. Ni siquiera se puede dar por hecho que H abrevie siempre.

## Un control que no usa manos para definir el estilo

[Davletshin (2017), tabla 3, p. 82](https://thepolynesiansociety.org/jps/index.php/JPS/article/download/249/226#page=33) compara variantes de peces entre las tablillas. Recodificación propia de los pares que tienen H y P sin interrogante dentro de una misma clase. Se excluyen las dos filas de Pr4 para que el pasaje inicial no decida el resultado, las lecturas dudosas, las filas sin H y los cruces entre clases. Cada par cuenta una sola vez por clase. La identificación en la publicación se conserva en el programa.

| Clase del autor | Pares utilizables | P con detalle adicional | H con detalle adicional |
|---|---:|---:|---:|
| M, pez | 14 | 11 | 0 |
| N, pez espinoso | 7 | 3 | 0 |
| O, pez invertido | 5 | 4 | 2 |

Se cuenta cualquier rasgo codificado además de la branquia simple. Según la clase incluye segunda branquia, cola abultada, línea lateral, aletas adicionales o supresión de la cabeza. En O esta última es una diferencia de diseño, no más trazos. La selección publicada parte de P y estudia variantes, por lo que **no estima tasas de ornamentación del corpus**. Los peces permiten constatar diferencias gráficas en la misma dirección sin suponer un valor lingüístico para la mano.

## Por qué una aleta no resuelve la cuestión

- En Pr4:25 el autor distingue doble branquia y aletas adicionales. En [Pr4-025](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr4-025.png) se ve además el brazo que termina en dedos. Más adelante, Pr4:35 lleva el mismo tipo básico de branquia que sus paralelos y en RRC se escribe 700.9.
- En [Pr6-017](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr6-017.png) y [Pr9-032](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr9-032.png) también hay aletas adicionales según Davletshin. En ninguno se ve ese brazo. En el primero sigue un 6a en otro grupo, en el segundo sigue 2b. Se evita equiparar la letra de Davletshin con un sufijo de la transcripción T.
- En los dos pasajes de Pv3 y Pv4 de [B770](doble027.md), los peces de P tienen doble branquia según el autor, y sin embargo el 027 anterior carece de mano.

El modo de dibujar de cada versión es una explicación parcial plausible. No predice por sí solo dónde aparecerá una mano. El contraste entre versiones no demuestra una regla de omisión de partículas ni que 006 sea decorativo en todos sus usos.

Ejecutar `node brechas/estilo69.cjs cotejo --verificar` con [RRC](marcos009.md). Las cifras de peces se reconstruyen a partir de la codificación manual documentada en el programa. Las de manos se calculan a partir de los componentes. Los identificadores originales de Davletshin no se transfieren automáticamente entre catálogos.
