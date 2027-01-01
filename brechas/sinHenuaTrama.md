# B933 · Separar la palabra y las partículas

[Programa](sinHenuaTrama.cjs) · [Cuatro transcripciones, cuatro márgenes y retiradas de tablillas](sinHenuaTrama.tsv)

¿Cuánto se conserva de cada asociación al retirar la otra? Para buscar *ki te* se excluye todo W que contenga *henua* o *fenua*, incluso si la expresión antecede a otra palabra. Para buscar *henua* o *fenua* sin *ki* se excluye como resultado cualquier W que contenga *ki*. Las búsquedas de partículas exigen palabras separadas dentro de W. Se permite un máximo de una coincidencia por G y W en cada contraste. El recuento expresa proximidad, sin asignar una traducción al glifo.

| RRC, 31 grupos con marca, margen de dos W | Observado | Media de desplazamientos | Cola superior |
|---|---:|---:|---:|
| *henua* o *fenua* sin *ki* | 18 | 8,59 | 0,000079 |
| *ki te* sin *henua* ni *fenua* | 8 | 10,13 | 0,877 |
| *ki* sin esos nombres | 10 | 13,52 | 0,967 |
| *te* sin esos nombres | 28 | 28,22 | 0,711 |
| *henua* o *fenua* sin *te* | 3 | 1,73 | 0,238 |

La primera fila conserva un exceso en T y D1 (18 frente a 8,28) y D2 (16 frente a 8,18). En RRC se mantiene al retirar todo Tahua (7 frente a 3,00), Aruku Kurenga (17 frente a 8,11), Mamari (15 frente a 7,64) o Keiti (15 frente a 7,00). Se mantiene con la marca simple P sola (17 frente a 8,26). Solo hay tres X con trama cruzada y una coincidencia sin *ki*. No se les puede atribuir el resultado agregado. Las barras L también muestran exceso para el nombre sin *ki* (174 frente a 113,22).

La primera fila es compatible con una pista compartida para suscitar *henua* en el recitado. La escasez de casos sin *te* deja abierta la posibilidad de que Metoro reconociera un grupo nominal completo. El contraste no establece que el nombre estuviera escrito, ni excluye un uso distinto en otro pasaje.

## Referencia estadística

Para cada objetivo se rota su vector por todos los desplazamientos de cada línea por separado y se vuelve a calcular el máximo de coincidencias ordenadas. Se combinan las distribuciones mediante convolución. En la búsqueda de partículas se rotan solo los puestos sin *henua/fenua* (cond 1). También se informa la variante que gira por todos los puestos después de vaciar las etiquetas en W con esos nombres (cond 0). Para el objetivo nominal se gira por la línea íntegra. Las poblaciones de referencia difieren, por lo que no se restan sus probabilidades.

M reúne ambas marcas de RRC o el código 011 en los otros registros, L son barras sin esa marca. nl cuenta líneas donde coexisten las dos señales, n cuenta W candidatos en líneas con la clase gráfica y ng todos los G de esa clase. soloKi exige *ki* sin la secuencia *ki te*, soloTe exige *te* sin *ki*. Los recitados formularios pueden tener posiciones preferidas. Las colas son descriptivas bajo ese modelo, sin corrección por exploración ni independencia entre transcripciones.
