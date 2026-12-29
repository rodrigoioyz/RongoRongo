# Las tres menciones de henua en Br6

**B35 · 27 de diciembre de 2026** · [Método anterior R092](../mamari/anclasBr6.md) · [Plan](continuacion.md) · [Programa](pasajeBr6.js) · [Datos](pasajeBr6.json)

**El paralelismo oral con Er2 termina antes del primer 016 dudoso de Br6.** Con las quince correspondencias de R092, en el lugar que parecía vacío se encuentra el componente 015 de un grupo unido. Más adelante, una tercera mención de *henua* coincide con 001. Esta conclusión depende de emparejar en orden 063 y *toki*. No restituye los signos dañados.

## Qué se había observado

[B34](anclasBr.md) fijó una búsqueda con la figura repetida X y los interiores 001 y 016. Según el registro de la sesión anterior, Er2 y Br3 fueron los únicos marcos de ese orden. Se recuperan aquí los pasajes concretos, sin volver a presentar el barrido como ensayo nuevo. Las referencias G y W cuentan grupos y segmentos de la matriz desde 1.

| Lugar | Grupos D1 y D2 | Segmentos de voz | Observación |
|---|---|---|---|
| Er2 | G14–18, 203 – 001 – 203 – 016 – 203 | W18–22 | Los tres extremos contienen *toki*. W19 y W21 tienen *henua*. Solo W21 añade *koti*. |
| Br3 | G35–39, 745 – 001 – 745 – 016 – 745 | W34–39 | Hay dos menciones centrales consecutivas de *oho*, W36 y W37. Ambas posiciones interiores W35 y W38 dicen *ki te henua*. |
| Br6 | Ver abajo | W23–27 | Repite *toki* en los extremos y en el centro, y *henua* en ambos interiores. Falta *koti*. |

Barthel ya comparó las series de Br3 y Br6 en su [tabla de paralelos abiertos](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=163). La correspondencia de una serie gráfica no obliga a igualar la voz de cada puesto. Para numerar se usa la transcripción corrida de [Br3 y Br6](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf), no la tabla esquemática.

## Localización sin usar henua

Se comprueba que las 15 posiciones con 063 y las 15 con *toki* son las mismas que en [R092](../mamari/anclasBr6.json). Ningún parámetro depende de las palabras que quedan en medio. En el sector estudiado se resta uno a los índices gráficos de D1 para obtener D2. La columna de la derecha separa, solo como control exploratorio, el componente 063 de sus acompañantes en el orden transcrito.

| Extremos con *toki* | Extremos con 063 en D1 | Segmento interior | Grupos enteros interiores | Si se separa 063 |
|---|---|---|---|---|
| W23 y W25 | G20 y G22 | W24, *henua* | 061.022.061 | Igual |
| W25 y W27 | G22 y G23 | W26, *henua* | Ninguno | 015f, en 015f.063 |
| W27 y W29 | G23 y G25 | W28, sin *henua* | 569 | Igual |
| W29 y W31 | G25 y G27 | W30, *henua* | 001f | Igual |
| W31 y W33 | G27 y G30 | W32, sin *henua* | Laguna y 016?t | Igual |
| W33 y W35 | G30 y G32 | W34, sin *henua* | D016? | Igual |
| W35 y W37 | G32 y G33 | W36, sin *henua* | Ninguno | 037, en 063.037 |

En 9 de los 14 intervalos, la cantidad de grupos enteros coincide con la de segmentos intermedios. Al separar 063 se obtienen 11 de 14, incluidos los primeros ocho seguidos. El segundo hueco vacío se resuelve desde el lado opuesto de 063. Los demás compuestos se mantienen enteros. El control no fue ciego y quedan tres desacuerdos. Una igualdad de cantidades en una laguna no identifica un signo.

La [lista de Jaussen según Barthel, tipo d](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=37) asocia tanto 015 como 001 con *henua*. Eso ofrece una explicación posible para W26 y W30. W24 contiene más palabras y 061.022.061 queda sin interpretar. La lista y el recitado no son testimonios orales independientes.

## Cuánto hay que mover para cambiar el resultado

Se omite una de las 15 anclas gráficas y una de las 15 orales y se conservan en orden las otras 14. De los 225 emparejamientos, 45 pierden al menos uno de W23, W25 y W27. En los 180 restantes, W27 cae a más tardar en G25 de D1 o G24 de D2. El primer candidato 016 dudoso está en G29 o G28, respectivamente. Las alternativas se enumeran, sin asignarles probabilidades.

Para encerrar a la vez 001f entre los correspondientes de W23 y W25 y 016?t entre los de W25 y W27, como mínimo se deben abandonar **tres** de los quince emparejamientos posibles en cada lista. Se enumeran todas las ternas ordenadas y se maximiza el número de pares aún compatibles antes y después. Ni siquiera ese cambio deja 016 como única opción del segundo intervalo, pues incluye la laguna.

## El desgaste y una comprobación documental pendiente

[Horley (2009), fig. 4 y pp. 255–256](https://kohaumotu.org/Rongorongo/Papers/Horley_2009.pdf#page=8) describe desgaste alrededor de la perforación y un contacto escaso con los signos del recto. Es arriesgado atribuirle cada duda de [Br6](https://www.kohaumotu.org/rongorongo_org/b/br0506.html). El impreso distingue también un tercer caso, 016?/017?, bastante posterior, que la concordancia web simplifica. Los tres son 000 en la matriz.

La nota que sigue a [la voz de Br6](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf) remite a la **página 107 del manuscrito**, con parte de los signos hasta *ki te hagahaga* (W34). Es una pista para contrastar la división de 015f.063 y los dos primeros dudosos. No se ha comprobado esa hoja autógrafa ni se presupone que muestre una alineación individual.

Ejecutar `node baston/pasajeBr6.js --verificar`. En el JSON se conservan los códigos orales, cada par de R092, los intervalos, las formas de omitir un par y las ternas de pérdida mínima.
