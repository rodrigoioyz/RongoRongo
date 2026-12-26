# ¿Se alternan los finales cuando los dos vecinos son los mismos?

**B22 · 26 de diciembre de 2026** · [Plan y antecedente de Horley](horleyIT.md) · [Código](contextosIT.js) · [Posiciones y recuentos](contextosIT.json)

**En otras piezas 298 y 020 aparecen uno junto al otro.** En la línea Ev7 de Keiti tienen dos posiciones distintas y consecutivas. En Tahua Aa7 el componente 020 pertenece al grupo inmediatamente anterior a 298. En las dos ediciones no se encontró un entorno de dos vecinos idénticos donde 298 ocupe el lugar de 020. Los datos tampoco bastan para descartar que en un pasaje concreto dos grafías puedan alternar.

### La diferencia entre proximidad y sustitución

| Lugar | [Lectura de Barthel, pp. 45 y 56](https://kohaumotu.org/Rongorongo/Barthel/Barthel_43-81.pdf) | Lectura de las matrices |
|---|---|---|
| Aa7 g52, ambas | 004 – 305fs’020 – 298 con superíndice – 290.025 | 004 – **305.020 – 298** – 290.025 |
| Ev7 g38, Eb7 g39 | 755 – 298 – 020 – 079.010 – 079.010 | 755 – **298 – 020** – 079.010 – 079.010 |

Son todas las apariciones de 298 de la selección externa. La de Keiti importa especialmente porque la misma línea contiene **298, 020 y dos 079 unidos a 010**. No son allí tres sustituciones de un mismo centro. En Tahua, el calificativo de 298 y la unión de 020 impiden contar el par como dos signos simples invertidos respecto de Keiti.

### Qué se pudo evaluar

Se retiraron I, T, H, P y Q antes de examinar los vecinos. Quedaron 166 líneas en D1 y 249 entradas en D2. La barra de las tablas separa ediciones. Los números son casos con vecino disponible a ambos lados sobre el total del tipo.

| Código | Grupo simple D1 | Grupo simple D2 | Componente D1 | Componente D2 |
|---|---:|---:|---:|---:|
| 298 | 2/2 | 2/2 | 2/2 | 2/2 |
| 381 | 26/27 | 22/27 | 30/31 | 27/32 |
| 020 | 39/44 | 33/39 | 60/65 | 59/67 |
| 451 | 9/9 | 9/9 | 10/10 | 10/11 |
| 079 | 14/18 | 14/18 | 24/29 | 26/31 |
| 002 | 199/224 | 193/224 | 255/287 | 255/292 |
| 021 | 11/11 | 6/6 | 16/16 | 16/16 |

El primer criterio exige que ambos vecinos sean los mismos grupos completos. El segundo pide los mismos componentes adyacentes respetando si están o no unidos al centro. En ambos se descartaron los cortes y los signos ilegibles. No se cruzaron renglones.

| Pareja | Entornos de grupos compartidos D1 / D2 | Entornos de componentes compartidos D1 / D2 |
|---|---:|---:|
| 298 y 020 | 0 / 0 | 0 / 0 |
| 381 y 020 | 0 / 0 | 0 / 0 |
| 298 y 381 | 0 / 0 | 0 / 0 |
| 451 y 079 | 0 / 0 | 0 / 0 |
| 002 y 020 | 2 / 2 | 5 / 6 |
| 002 y 021 | 0 / 0 | 0 / 0 |

Todos los entornos compartidos alcanzan piezas distintas. El primero de los dos entornos de grupos, **002 – X – 080**, remite a la serie de Aa7 y R ya conocida en [R032](../informes/Formula_080.html). El segundo, **700 – X – 001**, admite 002 en S y 020 en Cb13. El detalle de las uniones introduce otro cambio. En D1, Sb4 g36–38 se lee 700 – 002 – 001.086 y en Cb13 g3–6 se lee 700 – 020 – 001 – 086. El parecido de los componentes posteriores no es una igualdad de grupos.

**Consecuencia.** Existe una base para estudiar 002 y 020 en contextos concretos. Ese resultado no alcanza a 298 y 020. Tampoco refuta una relación gráfica entre 451 y 079 en el pasaje que señaló Horley. La comparación fuera de las piezas de partida no la corrobora mediante este criterio.

### Comprobación siguiente

En las dos líneas externas con 298, buscar si **una misma unidad de vocabulario del recitado** se localiza cerca de ambos 298, con el centro proporcional de B05. Mostrar el centro y los radios uno y dos sin elegir el más favorable. Identificar las unidades que también alcanzan los 020 contiguos y las que quedarían solo para 298 en ambas líneas. Contar todas las combinaciones de desplazamientos circulares de ambos recitados que igualan o superan el número de índices compartidos, sin seleccionar palabras tras leerlas. Si el corpus no contiene otra aparición con voz o las ventanas no separan a los vecinos, no asignar lectura.

Reproducción con `node baston/contextosIT.js --verificar`.
