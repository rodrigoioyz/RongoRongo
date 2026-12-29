# Qué se puede atribuir a la construcción completa

**B316–B318 · 28 de diciembre de 2026** · [Código](reglaCompleta.js) · [Cada restricción](reglaCompleta.json) · [Coste de admitir homónimos](costeNombres.md)

## B316 · Permitir que 087 cambie con 021

[La prueba anterior](dosProgenitores.md) obligaba al signo central a identificar el sexo por sí solo. Ahora se permite que el valor dependa además de si el primer grupo lleva el círculo. Se mantienen separados 13 y V13. Las ocho combinaciones posibles de marca y centro permiten 256 tablas de dos roles. Se conservan las trece ventanas sin 076 autónomo final. Se asume que las grafías de ambos extremos son identidades estables y no se agrupan 090 y 021:090.

| Centro impreso | Sin círculo en X | Con círculo en X |
|---|---:|---:|
| V13 | 3 | 0 |
| 13 | 1 | 0 |
| V1 | 4 | 0 |
| 87 | 2 | 3 |

Hay cinco casillas observadas. **Solo 87 permite comparar las dos columnas**. La tabla incluye otras bases. Si se restringe a 090, quedan tres V13, un 13, tres V1 y un 87 sin círculo y los tres 87 con círculo.

El programa exige igualdad de rol cuando se repite el mismo progenitor y diferencia cuando dos progenitores distintos comparten un hijo. Los nombres de los extremos no se solapan aquí. Si el adulto estuviera a la derecha, ninguna tabla sirve. A la izquierda quedan 16 de 256. Las tres casillas vacías tienen ocho maneras de rellenarse. Sobre las cinco observadas **solo queda una partición, con dos maneras de ponerle nombre**. Los cuatro centros sin círculo caen juntos y 87 con círculo al otro lado. En particular, el 87 de I3 #65 debe caer junto al V13 de I3 #30 y separado del 87 de I4–I6.

En estos datos basta mirar 021 para reproducir esa partición. No se sabe si 021 la causa. Si 090 y 021:090 se han definido como identidades diferentes, y luego se pide un sexo constante por identidad y distinto por progenitor de cada hijo, parte del resultado viene impuesta por el propio modelo.

## B317 · Retirar cada par entero

Se retiran las dos referencias al mismo tercero y se pregunta si todas las tablas aún posibles fuerzan lados opuestos en las dos casillas retiradas. No se permite aprender del signo retirado en ese par. Se mantienen los demás casos de la misma grafía.

| Tercero retirado | Tablas que fuerzan la oposición en ese par | Explicación |
|---|---:|---|
| 291 | 16 de 16 | V13 se conserva en I3 e I6. |
| 224 | 16 de 16 | V1 se conserva en otros lugares de 090. |
| 755 | 16 de 32 | La única grafía 13 sin V desaparece al retirar este par. |

El 50 % de 755 es la división exacta entre dos posibilidades no restringidas. No estima una probabilidad de parentesco. Si se colapsaran 13 y V13 se borraría esta incertidumbre. Los dos primeros resultados se apoyan todavía en los otros pares de partida y la repetición de 090. No son una validación independiente.

## B318 · Cuánto depende de los tres pares originales

| Selección | Ventanas | Hijos que exigen dos lados distintos |
|---|---:|---:|
| Todas sin 076 autónomo al final | 13 | 3 |
| Cierre inmediato después del tercero | 11 | 2 |
| Además excluir 224 por la agrupación alternativa | 9 | 1 |
| Además excluir la marca discutida de I6 #54 | 8 | 0 |
| Omitir los seis casos que originaron la hipótesis | 7 | 0 |

Al exigir los tres filtros quedan compatibles tanto la oposición por círculo como una regla constante que no distinga lados. Retirando los seis ejemplos de partida no queda un grupo con círculo en esta selección. Todas las restricciones nuevas son de igualdad, ninguna exige otro progenitor.

**Prueba pendiente.** Una nueva pareja que comparta un tercero identificable sin usar el círculo, mantenga el mismo centro y varíe 021, permitiría evaluar la marca con el centro fijo. Una de las casillas vacías con un referente identificado por otra vía pondría a prueba la extensión de la regla. Para poner los nombres de madre y padre haría falta además reconocer el lado de al menos un adulto por una fuente independiente. Una nueva repetición sin esa información conservaría la simetría.
