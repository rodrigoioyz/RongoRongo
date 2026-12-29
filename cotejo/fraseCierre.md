# B466 · Cuatro veces *no te henua* como segmento completo

29 de diciembre de 2026 · [Programa](fraseCierre.js) · [Referencias, desplazamientos y controles](fraseCierre.json) · [Los repartos rivales](segundoDoble.md)

**En los tres pasajes de control de Tahua la posición calculada para el segmento completo *no te henua* coincide con un 001 simple. En Aa5 apunta a 011.010.** Esto inclina la comparación hacia el reparto A de B456 bajo un supuesto local de orden. La presencia de *henua* en el valor antiguo del signo sigue sin demostrarse.

Aquí «simple» significa un grupo de un solo componente en las matrices numéricas. [B468](niuCierre.md) comprueba los sufijos de los tres controles, 001t, 001V y 001a.

## Partir de las palabras

Se selecciona la secuencia oral **9, 3, 6** como segmento entero, sin buscar primero ninguna barra. Hay cuatro casos. Los tres controles se localizan en [la transcripción de Metoro editada por Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf), Tahua IV, X y XVI. El objetivo pertenece a XIII. Se conservan también las tres apariciones dentro de segmentos más largos en el JSON.

Se empareja cada referencia por orden solo cuando tiene el mismo número de apariciones en el dibujo y en la voz de la línea. Se elige la referencia más próxima a la frase en la **voz**. Se avanza o retrocede el mismo número de grupos gráficos, sin mirar su composición. Se excluyen del resumen los empates contradictorios y los lugares ilegibles. G numera grupos en orden de recitación, W segmentos de la voz.

| Lugar de la frase | Referencia más cercana en D1 | Desplazamiento | Grupo de llegada, D1 / D2 | Forma |
|---|---|---:|---|---|
| Ab4 W20 | Segundo 067 en G17, segundo *niu* en W18 | +2 | G19 / G19 | 001 |
| Aa2 W69 | 280 en G67, *honu* en W68 | +1 | G68 / G68 | 001 |
| Aa8 W41 | Segundo grupo con 007 en G36, segundo *Rei* en W44 | −3 | G33 / G32 | 001 |
| **Aa5 W45** | **067 en G42, *niu* en W41** | **+4** | **G46 / G43** | **011.010** |

Es una hipótesis retrospectiva. La lista inicial usa 007, 280, 067, 002, 600 y 700 con los códigos orales publicados en el programa. En Aa5 los recuentos de 002 y *maitaki* difieren, por lo que **no se usa ninguno de los dos 002 como referencia**. Al añadir las demás referencias de [B227–B228](../baston/sentidoKeiti.js), excluyendo deliberadamente 001, los cuatro resultados se mantienen. La ampliación incluye alternativas para 005 y 022. La distancia máxima de cuatro se fijó después de ver los casos.

## ¿Es habitual aterrizar en una barra?

Con las seis referencias iniciales, a distancia de uno a cuatro en Tahua sin Aa5, el resultado se puede comparar con todos los demás segmentos utilizables.

| Selección | D1 en 001 simple | D2 en 001 simple |
|---|---:|---:|
| Exactamente *no te henua* | 3/3 | 3/3 |
| Otros segmentos con la etiqueta 6 | 6/33 | 6/33 |
| Segmentos sin la etiqueta 6 | 5/329 | 5/334 |

Las posiciones pueden compartir referencias o grupo. Las dos columnas reutilizan las mismas palabras. El tamaño del conjunto, la elección posterior de controles y los posibles errores de división desaconsejan convertir estas cifras en una probabilidad de traducción. La regla no se extiende sin más a expresiones mayores. Por ejemplo, en Aa1 W57 la misma secuencia forma parte de una frase más larga y el cálculo apunta a 004.

## Qué ocurre si se retira *niu*

La [tabla de Barthel, 067](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=34) vincula 067 y *niu*. Al excluir tanto Ab4 como Aa5, 15 de las 17 líneas con 067 contienen la etiqueta 157 en D1. En D2 son 14 de 16. La coaparición de línea completa respalda la elección como referencia, aunque no certifica su posición exacta.

Al retirar 067 del repertorio ampliado, la referencia restante más próxima queda a diez segmentos en Ab4 y a **21** en Aa5. Ninguna está dentro del margen de cuatro. En Aa5 la proyección lejana daría 008. No se acepta como referencia local. El [comentario C2 de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=48) delimita las plantas por un intervalo y no asigna individualmente cada palabra.

**La bifurcación sigue siendo explícita.** Si después de *niu* se mantiene un segmento por grupo hasta *o te hetu*, W45 empieza en 011.010. Si 008 recibe también W45, el desplazamiento pierde un paso y queda solo W46 para 011.010. Las otras tres barras lisas favorecen investigar la primera opción. No autorizan a suponer que cada 011 se pronuncie como 001.

Reproducción con `node cotejo/fraseCierre.js --verificar`. El JSON conserva los resultados con distancias máximas de uno, dos, tres y cuatro, la ampliación y la exclusión de 067.
