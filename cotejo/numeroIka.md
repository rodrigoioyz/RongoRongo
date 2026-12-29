# B496 · La figura 386 junto a 710, 711 y dos 700

29 de diciembre de 2026 · [Programa](numeroIka.js) · [Inventario de los tres entornos y sus controles](numeroIka.json) · [El otro par de Keiti](doblesIka.md)

**Hay un tercer caso para comparar con los dos de Tahua.** En Er9, la secuencia 386 – 700 – 700 precede a una repetición que se reconoce también en el recitado. Justo antes de esa repetición Metoro dice *tagata* y después *ika erua*, «dos peces». En Aa7 las formas con 710 y 711 se asocian en cambio a dos expresiones de ensartar. Los tres lugares comparten las referencias a una persona y a peces.

## Localizar la repetición sin pedir peces

Se buscan en todas las líneas con voz cuatro grupos de la forma X, Y, X, 009 y cuatro segmentos de la forma A, B, A, *ragi*. X e Y deben diferir, al igual que A y B. No se admiten códigos desconocidos en las cuatro posiciones. Ningún candidato se selecciona por 386, los peces, *tagata* o el número dos. El criterio se formuló después de ver Er9. Es un control de ambigüedad, no una predicción ciega.

En cada matriz se encuentran tres secuencias gráficas y una oral. Er9 es la única coincidencia por línea. La [transcripción de Er9, p. 55](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=65) y el [recitado numerado de Er9](https://www.kohaumotu.org/rongorongo_org/metoro/er09.html) permiten cotejar el límite. Se muestran los tres grupos anteriores y los dos segmentos anteriores por separado.

| Tramo | Grupos de Er9 | Segmentos de Er9 |
|---|---|---|
| Inmediatamente anterior | G15–17, 386 – 700 – 700 | W14–15, *tagata* – *ika erua* |
| Repetición utilizada | G18–21, 380.739 – 141 – 380.739 – 009 | W16–19, *tagata vaha* – *kua viri* – *tagata vaha* – *ragi* |

La derecha queda bien delimitada. A la izquierda de 386 hay lagunas. La división entre *tagata* y *ika erua* es una propuesta dentro del tramo. Para el numeral, véanse las formas [*rua*, *erúa*](https://ids.clld.org/units/238-261). Metoro pudo contar los dibujos al describirlos. Ninguno de los dos 700 queda identificado como signo de «dos».

## Las tres posiciones comparables

En cada matriz de la [capa con voz](../baston/notasRecitado.md) hay diez posiciones de 386. Se conserva la continuidad de componentes dentro de la línea, sin exigir que el pez esté en el mismo grupo. Solo tres van inmediatamente seguidas de 700, 710 o 711. Los límites orales de Aa7 se toman de [B480](anclasSerieHP.md). La comparación nueva incorpora el segmento anterior.

| Lugar, grupos D1 | Componentes desde 386 | Dos segmentos del recitado | Rasgo que varía |
|---|---|---|---|
| Aa7 G22 | 386, 710 | W30–31, *ko te tagata* – *tui i te ika* | Aparece *i te* |
| Aa7 G34 | 386, 711 | W42–43, *kua oho te tagata* – *tui ika* | Falta *i te* y cambia la frase de persona |
| Er9 G15–17 | 386, 700, 700 | W14–15, *tagata* – *ika erua* | Dos dibujos y un numeral |

En D2 el primer lugar está en G23. [El texto de Aa7](https://kohaumotu.org/Rongorongo/Barthel/Barthel_169-225.pdf#page=21) relaciona ambas variantes con la misma acción. El pequeño contraste de partículas también podría ser una variación del recitado. Cambian otros componentes gráficos y palabras a la vez. No se atribuye *i te* a 710.

**Comprobación en sentido inverso.** En seis lugares de la capa oral un segmento termina en *tagata* y el siguiente contiene *ika*. Además de los tres citados están Ab5 W62–63, Aa1 W77–78 y Aa7 W69–70. Ninguno de estos tres exige 386. Los segmentos que contienen a la vez *ika* y el código de *erua* son Bv9 W63, Aa6 W31 y Er9 W15. Solo Er9 presenta la frase exacta en ese orden sin otras palabras.

El marco «persona y peces» sobrevive a los tres números. La distinción mejor localizada aquí es entre mencionar una acción y contar figuras. El par de Er5 en [B495](doblesIka.md) muestra por qué tampoco se puede convertir la duplicación en una regla general de lectura. Dos 700 admiten allí una descripción de ensartar. Falta un contraste en que la libertad o el estado vital del animal estén identificados independientemente de la forma.

Ejecutar `node cotejo/numeroIka.js --verificar`.
