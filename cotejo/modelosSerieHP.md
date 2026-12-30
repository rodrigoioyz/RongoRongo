# B474 · Qué se repite en genealogías y deslindes conocidos

29 de diciembre de 2026 · [Prueba en las tablillas](cadenaSerieHP.md) · [Codificación](modelosSerieHP.js) · [Enlaces por transición](modelosSerieHP.json)

El cero de [B473](cadenaSerieHP.md) se puede comparar con estructuras rapanui cuyo sentido sí conocemos. Un parentesco explícito permite un control más flexible que buscar solo padre e hijo directos. Dos hermanos también comparten un nombre, el del padre. Las fuentes se seleccionaron porque expresan relaciones conocidas. No son una muestra al azar de toda la tradición oral.

| Documento | Qué se compara | Contacto directo | Algún referente común |
|---|---|---:|---:|
| Manuscrito alfabético E, p. 1, jefes de Hiva 1–10 | El anterior es el padre del siguiente | 8/9 | 9/9 |
| Manuscrito alfabético H, p. 12, números 20–30 | Mismo criterio | 7/10 | 9/10 |
| Tepano y Veriveri, tramos 4–8 | El final reaparece como inicio | 3/4 | 3/4 |
| Hv9 y Pv10–11, cada uno en D2 | Repetición gráfica entre dos entradas | 0/6 de borde | 0/6 aun con un solo componente |

En la primera genealogía, las entradas 4 y 5 comparten padre. Se equiparan *Kūmā* y *Kumā* dentro de un nombre. Si se separan, los cómputos bajan a 7/9 y 8/9. En la segunda, se ignora la mayúscula inicial del artículo. Las filas 29 y 30 no comparten participante. El manuscrito alfabético H es otro documento distinto de la tablilla H. En los deslindes se conserva la diferencia *Ana Onero* frente a *Ana Orero* del texto rapanui, aunque el castellano da la misma forma. Equipararlas daría 4/4. En este pasaje la palabra para la tierra de un grupo es *kaiŋa*. La clasificación de un deslinde no depende de encontrar *henua*.

## La alternativa que sobrevive

El manuscrito E, p. 78, tiene cinco caladeros con una fórmula final de pertenencia común. Uka Tepano enumera diecinueve roquedos encabezados por *Puku*. Ambas son listas de sitios con una expresión recurrente que puede retirarse sin dejar una cadena de fronteras. Una serie de caladeros también podría contener alusiones marinas. Una figura de pez no distingue por sí sola el lugar de pesca de la captura.

Los referentes se codificaron a mano por identidad, sin títulos, partículas ni numerales. Las filas de las tablillas se comparan en un nivel más elemental, los componentes gráficos. Por eso la tabla ilustra predicciones de modelos concretos, sin prueba estadística entre idiomas o estimación de probabilidad. Solo se debilitan modelos que exigen repetir un nombre con escritura reconocible.

## Fuentes y reproducción

- [Horley, Davletshin y Wieczorek, *How Many Scripts Were There on Easter Island?*, pp. 383–388](https://www.academia.edu/43898597/How_Many_Scripts_Were_There_On_Easter_Island). Transcripciones 178, 179, 187 y 188 en las notas.
- [Tepano y Veriveri en Englert, *He huru Rapanui*, 1939, pp. 192–193, n.º 7, renglones 4–8](https://rapanui.polycorpora.org/costumbres07). Se toman los cinco tramos contiguos con ambos extremos explícitos después de la explicación de los grupos.

`node cotejo/modelosSerieHP.js --verificar` recalcula los enlaces de las codificaciones, no la identificación filológica de los nombres. Las parejas del JSON se numeran a partir de 1 dentro de cada extracto.