# B665 · En marcos cortos se aísla f, pero casi siempre entre dos signos repetidos

29 de diciembre de 2026 · [Inventario anterior](../variantes/README.md) · [Diseño](plan.md)

Exploración posterior al cero de B655. Reduje el mínimo de dos componentes por lado a uno. Mantuve los separadores y todas las letras de los vecinos. En la segunda serie dejé que el centro tuviera otras letras, **siempre que eliminar solo f conservara exactamente todas las demás en el mismo orden**.

|Alcance|Pares con f sola frente a lisa|Pares con otras letras constantes|
|---|---:|---:|
|Uno a cada lado|25|3|
|Dos a izquierda, uno a derecha|0|0|
|Uno a izquierda, dos a derecha|0|2|

Los 25 pares principales se reparten entre **nueve marcos** para 001, 010, 062, 093, 208 y 305. En 24 pares el vecino izquierdo y el derecho tienen la misma grafía. Doce corresponden solo a 003a–093.003a. Contarlos como 25 demostraciones de intercambiabilidad exageraría su alcance. Los tres pares de la misma línea son dos en Ab3 y uno en Ab1.

## Dos pasajes que permiten ver el problema

**Ab3.** En #7 aparece 093 y en #10 y #12 se transcribe 093f en el mismo marco corto. En el [recuento del borde superior](borde.tsv), Ab03-013 tiene cero y un saliente en las dos series. Ab03-018 y Ab03-022 tienen tres en ambas. El texto digitalizado de [Barthel, p. 46](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=56) presenta los tres grupos como 93.3. La capa con letras distingue diferencias observables que esa secuencia numérica no detalla. Las parejas de puntos no garantizan que una misma palabra cambie de significado.

**Ab1.** En los tres grupos 305/020 de esta línea la capa T anota lo siguiente.

|Grupo|Coordenadas XML|Forma|
|---|---|---|
|4|Ab01-005 y 006|305.020ehy|
|51|Ab01-073 y 074|305f.020ehy|
|63|Ab01-087 y 088|305.020efhy|

Los grupos 4 y 63 comparten además 600.007–290–025b. Es el tramo asimétrico más largo al admitir otras letras. Al inspeccionar los dibujos, en **ambos** lugares 51 y 63 se ven proyecciones hacia la izquierda en la cabeza del primer componente. El propio [texto digitalizado de Barthel, pp. 45–46](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=55) coloca la f inmediatamente detrás de 305 en las dos entradas tardías. Los apóstrofos deben cotejarse en el facsímil. No es seguro atribuir una modificación a 020 por la ubicación de la letra en T. En particular no se ha demostrado que un modificador pase de una palabra a la siguiente.

El par ampliado de Ev6#11 y Hv12#36 conserva 004–522(f)y–700–600–059f. La fórmula ya se conocía por [B583](../cotejo/entornos522.md). Lo nuevo es que solo este caso y el de 020 en Ab1 se prolongan a la derecha entre los 28 pares. Ambos dependen de otras letras.

[Tabla de pares y extensiones máximas](cortos.tsv) · [Resultados](cortos.json) · [Código](cortos.cjs).
