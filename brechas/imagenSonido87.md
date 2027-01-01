# B1050–B1051 · ¿Qué parte del dibujo puede cambiar sin alterar su entorno?

Dos exploraciones motivadas por [B1047–B1049](otraPalabra87.md). Son controles posteriores a la observación de los ejemplos. No son predicciones a ciegas. Los códigos se refieren a componentes gráficos y las letras X e Y representan variables.

## B1050 · Dos animales diferentes en la misma posición

[Programa](intercambio87.cjs) · [Intercambios](intercambio87.tsv) · [Todos los bloques](bloques87.tsv) · [Pares exactos](correspondencias87.tsv) · [Grupos completos](opacos87.tsv) y [resumen](controlGrupos87.tsv)

Los dos animales de [Davletshin 2022, figs. 3a y 10](https://doi.org/10.15286/jps.131.2.185-220) pueden comprobarse manteniendo fijo todo lo demás, incluidos los dos 001.

| Línea | Izquierda | Bloque | Derecha |
|---|---|---|---|
| Hv9 | 1.h.10 | ![Hv9-023](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv9-023.png) ![Hv9-024](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv9-024.png) ![Hv9-025](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv9-025.png) ![Hv9-026](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hv9-026.png) | 40 |
| Pv10 | 1.h.10 | ![Pv10-033](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pv10-033.png) ![Pv10-034](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pv10-034.png) ![Pv10-035](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pv10-035.png) ![Pv10-036](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pv10-036.png) | 40 |

**Pregunta.** Si los dibujos 790 y 730 representan la misma sílaba en otros lugares, ¿se intercambian nuevamente entre los mismos vecinos?

* Al retirar **las dos líneas enteras** de la lista desaparecen todos los intercambios de 790 con 730 entre objetos distintos con un vecino idéntico a cada lado. En RRC quedan 6 posiciones de 790 y 50 de 730 con estos flancos. En T quedan 5 y 17. Con dos vecinos por lado tampoco hay casos. Los objetos con varias ocurrencias pueden contribuir varias posiciones. El resultado depende de pocas oportunidades porque cuatro 790 se concentran en una misma repetición.
* Se generalizó la pregunta a cualquier secuencia `X Y X Y` que cambie ambas X por otra figura y conserve Y y sus vecinos externos. También se comprobó si algún bloque `X 1 X 1` se acorta a `X X` entre los mismos vecinos en otro objeto. En las cinco capas no aparece esa reducción de 001 con un vecino a cada lado. La escasez de ejemplos limita esta comparación.
* En el barrido por componentes la letra h sin número de `1.h.10` interrumpe el tramo RRC. Solo el segundo animal de cada línea conserva ambos vecinos inmediatos. T mantiene la secuencia completa y permite recuperar el par `10 [730 1 730 1 / 790 1 790 1] 40`. En T el único otro cambio de X con un flanco por lado involucra Y = 10. No se preservan los dos vecinos de ambos extremos al ampliar la ventana a dos.
* Como control se conservaron los **grupos enteros** de RRC. Se aceptan números con letras y el segmento literal h, sin extraer un supuesto 001 de `1.h.10`. Se excluyen códigos rotos o dudosos, 128 y 999. Entre 39 bloques de cuatro grupos alternados distintos X e Y con flancos admisibles, siete tienen Y = 1. Solo un par de objetos conserva los dos flancos e Y mientras cambia X en ambos lugares. Es Hv9/Pv10. Sin esas líneas quedan 37 bloques y ningún par.

Una misma posición admite dos dibujos diferentes. Eso favorece investigar una equivalencia local. Un sonido compartido, una clase de animales, variantes de una enumeración o sustituciones de copia siguen siendo explicaciones posibles. Que el caso sea único en este filtro no es una probabilidad de acierto. Se eligió el filtro después de reconocer el caso y las copias paralelas tienen más oportunidades de coincidir.

## B1051 · El mismo objeto en figuras diferentes

[Programa](portadores87.cjs) · [Recuento](portadores87.tsv) · [Todas las parejas](portadoresPares87.tsv) · [Casos de 063](antes63_87.tsv)

| Lugar | Dibujo | Componentes alineados en RRC |
|---|---|---|
| Hr7-019 | ![Hr7-019](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/H/Hr7-019.png) | `532 9 [200] 63 90f 532 40 522 69` |
| Pr6-051 | ![Pr6-051](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/P/Pr6-051.png) | `532 9 [522] 63 90f 532 40 522 69` |
| Qr7-007 | ![Qr7-007](https://raw.githubusercontent.com/gpblaney/rongorongo/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25/Q/Qr7-007.png) | `532 9 [200] 63 90f 522 40 522 69` |

El extremo curvo derecho se conserva en los calcos. En P cambia la cabeza de la figura. Q también difiere dos posiciones después de 063. En los tres se registra 063 sin 001. Esta alineación separa la figura que lleva la herramienta del componente de la herramienta y permite estudiar cada uno por su cuenta. No implica que 200 y 522 sean sinónimos ni que se pronuncien igual.

1. En toda la muestra externa se enfrentaron 200 y 522, con al menos dos objetos y una sola posición por objeto y marco. Con un vecino a cada lado hay 15 marcos que admiten ambos números. Con dos vecinos pasan a uno, `532 9 _ 63 90f`. Con tres desaparece. Las capas numéricas T, D1 y D2 no recuperan esa alternancia literal. Por ejemplo, T registra Hr7#18 como 203, Pr6#53 como 520.63h y Qr7#2 como 303.
2. En un análisis complementario se compararon grupos que comienzan por `X.63` o por `63`. Se deja intacto lo que sigue y se compara lo que precede al grupo. Con dos flancos por lado, de 29 posiciones elegibles solo se recupera el cambio entre H y P. Con uno se añade `600 [600/200].63 256` de Pr8-014 y Qv6-028. No se localiza una sustitución de un 063 aislado por una figura con 063 en los mismos flancos. Solo seis de los siete aislados tienen ambos vecinos.

El resultado sugiere que dos preguntas requieren pruebas distintas. Una es si la herramienta se reconoce dentro de dibujos diferentes. La otra es si al hacerlo siempre se pronuncia la palabra que la nombra. Los recortes enlazados son [calcos RRC](https://github.com/gpblaney/rongorongo/tree/9311a34d7955ca6037dcc998c7e604af3cee4fc6/data/RRC-64%25).

```sh
node brechas/intercambio87.cjs cotejo --verificar
node brechas/portadores87.cjs cotejo --verificar
```
