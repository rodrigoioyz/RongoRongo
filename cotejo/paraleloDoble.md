# B448 · Hasta dónde llega K y qué sigue a 200.200.011 en G, A y V

29 de diciembre de 2026 · [Programa](paraleloDoble.js) · [Posiciones y límites por edición](paraleloDoble.json) · [Inventario de partida](soportesOnce.md)

**La tablilla de Londres K no conserva un equivalente de Gr8 #38.** El tercer testimonio registrado por Barthel es la pieza V de Honolulu. En las tres transcripciones el componente que sigue a 200.200.011 es **002**. El eventual 076 de G es dudoso. Ninguno de estos pasajes ofrece 200.200.001 en el mismo entorno.

## Qué se conserva

| Testimonio | Antes | Grupo | Después | Coordenadas D1 / D2 |
|---|---|---|---|---|
| Tahua, [Aa5](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=55) | 001 | 200.200.011 | 002a, 044ax | Aa5 #39 / Aa5 #36 |
| Pequeña Santiago, [Gr8](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=68) | 256 | 200.200.011 | 002.076? y borde | Gr8 #38 / Ga8 #27 |
| Honolulu B.3622, [V](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=91) | 051 | 200.200.011 | 002, tres veces 048.010 | Ausente / Va1 #2 |

La tabla retiene las letras de [la matriz con variantes](https://github.com/jgregoriods/rongopy/blob/f7f6e80de273d756f68215b351c05df986e1fa70/ga_lstm/tablets/tablets.json) para A y G y la [edición de V](https://www.kohaumotu.org/rongorongo_org/translit/v.html) para el tercer pasaje. En el impreso de Aa5 figura 002 sin letra. Los índices de [011, p. 94](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=104) y [200, p. 120](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=130) ya reunían las tres referencias. El cotejo de matrices recupera un paralelo conocido y comprueba qué parte resiste los cambios de segmentación. D1 y D2 son ediciones, no dos piezas adicionales.

## El límite de K

En las dos matrices solo hay dos lugares donde 773 precede a un grupo iniciado por 260. En D1, Gr7 #12–15 y Kv4 #15–18 dan 773 – 260.011 – 020 y luego 306.124 frente a 306.700. **El 011 compartido pertenece a 260.011**. En D2, Kb4 #18–21 conserva 773 – 260.?.? – ? – 306. El resto de Kv5 es 070 y una posición ilegible en D1, solo 070 en D2. Véanse el [paralelo G/K](https://www.kohaumotu.org/Rongorongo/Paralleltexts/parallel_GK.html) y la [sinopsis impresa](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=68).

Tras ese 773, en G median 60 pasos hasta el grupo de interés en D1 y 48 en D2, contando el punto de llegada. En K quedan cinco y cuatro posiciones registradas respectivamente. La cuenta no supone una copia exacta ni estima cuánto texto se perdió. K acaba antes de poder servir para elegir 001 u 011 en ese pasaje.

## Por qué importa el borde de Gr8

Los únicos dos 187 de las 244 líneas de D1 y de las 338 de D2 están en este sector. El [índice de Barthel, p. 119](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=129) da esas mismas dos líneas.

| Lugar | Sucesión de grupos |
|---|---|
| Gr8 #28–31, Ga8 #18–21 | 059f – **002.076** – 187 – 200.010, con 124 unido a este último en D2 |
| Fin de Gr8 #36–39, Ga8 #25–28 | 059f – 256 – **200.200.011** – 002.076? |
| Gv1 y Gb1 #1–3 | **059f.076** – 187 – 186 |

Al final, D1 solo conserva 002 más un componente desconocido y D2 conserva únicamente 002. El signo inmediatamente anterior a 187 al volver la pieza es **059f.076**, no el grupo dudoso del final de la cara anterior. El indicio común es que 187 sigue a un grupo terminado en 076 con dos bases diferentes. Restaurar otro 076 en el borde para formar una segunda secuencia 002.076 – 187 exigiría además saltar 059f.076. El programa no salta ese grupo ni presupone una oración continua entre caras. Las [correcciones de G](../baston/correcciones_G_reverso.json) no modifican estas posiciones.

## Dos controles de procedencia

- **Honolulu V.** [Barthel, p. 32](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=42) identifica la pieza como B.3622 del Bishop Museum. Registra las dudas de Métraux, la incisión con acero y la ejecución irregular, aunque defiende su autenticidad. [La revisión del catálogo, nota 6](https://doi.org/10.1080/01611194.2023.2175186) recoge la descripción anterior de Ropiteau, con una cara quemada y dos signos de aspecto más reciente. No se deben trasladar esas observaciones automáticamente a cada signo de la línea principal. La [reseña de V que cita a Fischer](https://en.wikipedia.org/wiki/Rongorongo_text_V#Provenance) atribuye al propio paralelo con A y G un papel en la defensa de la autenticidad. Esa cita es indirecta. Usar la misma semejanza para autenticar V y después contar V como confirmación independiente sería circular. Con V o sin ella sigue la base 002. No se ha comprobado una nueva edición que sustituya por 001 el 011 de este grupo en V.
- **San Diego.** [Melka y Schoch (2020)](https://doi.org/10.1080/01611194.2019.1706065) proponen comparar SDa5, 001.300.300, con el grupo de Gr8. La propuesta invierte el orden, intercambia 300 y 200 y admite equivalencia entre 001 y 011. Con esos tres cambios simultáneos no se puede aislar el valor del rayado. No es una aparición documentada de 200.200.001.

El paralelo permite delimitar una secuencia recurrente. No establece que 002 pertenezca a la misma unidad lingüística, que la pareja designe un territorio o que en G se pronunciara lo que Metoro dijo en A.

Verificar desde la raíz con `node cotejo/paraleloDoble.js DATOS --verificar`. DATOS contiene tablets.json. Se comprueban sus datos mediante [base.js](base.js) y la huella de [las matrices](../experimentos/Viento_lluvia.js).
