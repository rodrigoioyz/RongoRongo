# B1017 · Cómo dos aves parecen intercambiables al recortar demasiado el texto

1 de enero de 2027 · [Programa](copias84.cjs) · [Resumen de controles](copias84.tsv) · [Todos los candidatos](cambios84.tsv) · [25 calcos con enlace](pasajes84.tsv)

Se hizo una prueba complementaria después de [B1014](prueba84.md). Esta vez se compararon soportes emparentados **dentro** de H/P/Q y dentro de G/K. Se mantuvieron fuera A, B, C y E. Se compararon 005 con 052 y los tres pares de aves. El objetivo era averiguar qué pierde una comparación que solo exige un vecino por lado.

## La falsa sustitución

En la edición T aparecen `003a–600.003a` en Hr3 y `003a–670.003a` en Qr3. Si basta con un vecino, Qr3 #38 puede emparejarse tanto con Hr3 #42 como con Hr3 #48. D1 y D2 reproducen esa coincidencia numérica. Al restituir la serie que desemboca en 099 y 007 cambia la alineación.

| Tablilla y posiciones en T | Primero | Intermedio | Después | Final |
|---|---|---|---|---|
| Gran Santiago, Hr3 #48–52 | 600.3a | 385.3a | 670 | 99 – 7 |
| Pequeña San Petersburgo, Qr3 #36–40 | 600.3a | 385.3a | 670.3a | 99b – 7 |

También hay una variante de 099 en T. Los cinco grupos correspondientes de RRC forman el siguiente par.

| Catálogo | Secuencia |
|---|---|
| H | `600.3 – 381.10.3 – 670 – 99 – 7` |
| Q | `600.3 – 381.10.3 – 670.3 – 99 – 7` |

En esas dos cadenas de RRC solo varía el 003 de la tercera posición. Se puede comparar [Hr3-050](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr3-050.png) con [Qr3-038](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr3-038.png). El segundo tiene una tira dentada a la derecha. Las dos posiciones anteriores y las dos siguientes conservan los códigos, con variaciones de trazo. P ofrece [Pr3-041](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr3-041.png), codificado 381.670.4.3 con confianza 1. No se lo cuenta como una tercera repetición exacta.

**El 600 de H corresponde al 600 de Q y el 670 de H al 670 de Q.** El emparejamiento corto comparaba posiciones distintas de la serie. Esta variación de 003 queda documentada sin asignarle una palabra.

## 005 y 052

El otro candidato de T y D1 tiene 760 y 050 por vecinos. En Hr8 #34, 005k es un grupo separado. En Pr7 #53, 052x se une a 760. [B808](cortes760.md) ya examinó el primer 760 de P con 050. Esta comparación enfrenta el segundo 760 de P con H. En RRC, [Hr8-031](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr8-031.png) y [Hr8-032](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr8-032.png) preceden a 2b.50, mientras [Pr7-052](https://github.com/gpblaney/rongorongo/blob/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr7-052.png) contiene 760.52 y precede a 50. Basta con conservar los límites para que la igualdad estricta desaparezca. Es una posible alternancia local con cambio de unión. No basta para sostener que siempre se puedan sustituir.

## Comprobación de sensibilidad

En H/P/Q y con dos vecinos por lado, T encuentra siete contextos entre soportes que mantienen 600, dos que mantienen 430 y uno que mantiene 670. En ninguna edición hay un intercambio de estos tres signos con ambos vecinos de cada lado y los límites conservados. Tampoco lo hay entre G y K. El recuento se refiere a contextos de código, sin inferir que cada uno sea una tradición independiente.

```sh
node brechas/copias84.cjs cotejo --verificar
```

[Volver al conjunto de resultados](guia84.md)
