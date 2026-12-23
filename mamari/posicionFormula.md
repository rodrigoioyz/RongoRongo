# R106 · Recuperación del lugar y del orden de lectura

[Regla previa](planFormula059.md) · [Pesos](lexicoFormula.js) · [Programa](posicionFormula.js) · [Resultados](posicionFormula.json)

Se proporcionó cada línea entera del recitado por separado, sin indicar el comienzo, el sentido ni las palabras buscadas. La respuesta recuperada fue la misma en las dos matrices, tanto con 81 líneas de entrenamiento como usando solo Tahua y Mamari. La comparación se hizo contra la alineación conocida de R041 y R099.

| Línea suministrada | Ventanas de cinco en ambos sentidos | Ganadora única | Orden real entre 120 permutaciones, fijado el sentido |
|---|---:|---|---|
| [Aruku-Kurenga Bv12](https://kohaumotu.org/rongorongo_org/metoro/bv12.html) | 118 | 18 → 22 | Primero sin empate |
| [Keiti Ev6](https://kohaumotu.org/rongorongo_org/metoro/ev06.html) | 82 | 35 → 31 | Primero sin empate |

## Recuperar y generar son tareas diferentes

A cada segmento se le asigna el mayor exceso positivo obtenido en el entrenamiento entre las palabras que realmente contiene. Se suman esos cinco máximos. Con las otras 81 líneas y radio uno, los términos que más aportan en las ventanas ganadoras son *ihe*, *ariki*, *ika*, *manu* y *haú* en B. En E el tercero es *kai*. El cálculo puede reconocer *ihe* en el recitado aunque la primera palabra que propondría para un 004 sin recitado sea otra.

La posición y el orden se mantienen con radio cero y al reemplazar 600 por 400. Esa sustitución permite recuperar el mismo pasaje sin discriminar el dibujo de K. No hay una recitación histórica de K que valide las palabras exactas. El contraste entre permutaciones se hace con el pasaje en una dirección fija, pues admitir a la vez la secuencia inversa y el recorrido inverso produciría una igualdad trivial. Los 120 órdenes no son 120 ensayos independientes.

## Control más difícil

El recitado de entrada fue elegido sabiendo que la línea contenía la fórmula. Para eliminar esa ventaja, entrenar solo con A y C y ordenar todas las ventanas de cinco segmentos de **las 39 líneas de B y E juntas** en ambos sentidos, sin filtrar por contenido gráfico. Registrar si los dos primeros lugares son los esperados y mostrar las mejores alternativas. Repetir dejando a cero el peso de cada puesto por separado, sin mover las ventanas. Comparar con el centro solo y con los extremos solos. Las comparaciones por edición comparten datos y se interpretarán como análisis de sensibilidad.
