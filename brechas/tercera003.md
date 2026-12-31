# B821 · ¿Quedó oculta una tercera aparición al dividir los signos?

31 de diciembre de 2026 · [Criterio](planTercera.md) · [Código](tercera003.cjs) · [Cobertura](tercera003.tsv) · [Casos a una diferencia o menos](cercaTercera.tsv) · [Final sin condicionar el cuerpo](colaTercera.tsv) · [Dudas](dudaTercera.tsv)

**No se recupera otra pieza.** El resultado se mantiene incluso al permitir que 050 quede unido a otro grupo, separar el último 003 o ignorar la identidad del cuerpo que precede a 074. Se comprobó también el caso donde la secuencia comienza o termina en un borde de línea.

| Edición | Líneas con datos | Ventanas legibles de cinco componentes dentro de línea | Ventanas en empalmes numéricos | Localizaciones con los cinco componentes |
|---|---:|---:|---:|---|
| T | 244 | 10 428 | 359 | Bv3 |
| D1 | 244 | 10 580 | 363 | Bv3 |
| D2 | 291 | 11 206 | 442 | Bb3 |
| RRC | 327 | 12 605 | 638 | Bb3 y Rv5 |

Las filas no se suman. Son transcripciones de material en gran parte común. En T, D1 y D2 se pide el número 206. En RRC se buscan 206 y, como pistas, las dos codificaciones observadas en B y R, **200** y **226**. En RRC ninguna de las dos semillas está escrita literalmente con 206. Las ventanas se superponen y no cuentan como observaciones independientes.

### Tres controles

- Se conservan todos los componentes, incluso cuando comparten grupo. En cinco posiciones se puntúan cuerpo, 074, 050 y 003. La cuarta posición X debe ser legible y no se puntúa. Entre las ventanas legibles que conservan tres o cuatro de los cuatro requisitos solo aparecen los lugares conocidos. El control de cuatro posiciones 074–050–X–003 comienza en cualquier lugar, incluso al principio de la línea.
- Los empalmes se generan entre líneas numéricamente consecutivas del mismo lado de catálogo. Se excluyen I y X de esta ampliación por la disposición del bastón y los bloques. No se presupone que el orden numérico sea lectura demostrada. Se retienen las barreras explícitas de cada capa, los huecos de numeración internos de RRC y las marcas de T. Los campos no numéricos y 0, 128 y 999 no cuentan como signos legibles. Los fragmentos sin datos y las pérdidas anteriores o posteriores a lo catalogado quedan fuera.
- Sustituir todas las alternativas registradas en el campo *alternates_str* de RRC tampoco añade una posición. No se trata de un quinto testimonio. En las tablas, un punto indica unión, un guion separa grupos y una barra separa líneas. Las letras de variante no se exigen al comparar los números.

### Por qué cambia la cuenta en R

En [Ra4 de Barthel](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=87) la figura de la derecha es dudosa. T bloquea el campo entero 301?.3 y las otras matrices dan 0.3. En [Bv3](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=59) se separan 381 y 3. D2 y RRC los unen. La columna de tres grupos exige unión al final y 050 aislado. El vecino distinto de [Nb2](https://kohaumotu.org/Rongorongo/Barthel/Barthel_complete.pdf#page=85) sigue siendo otra figura con 074.

El barrido no juzga signos borrados, cuerpos que se escribirían con más de un componente ni inserciones. Hv11, con grupos intermedios, exige un cotejo aparte. La [predicción original](derecha003.md) queda sin un nuevo lugar donde ponerla a prueba.

Reproducir con `node brechas/tercera003.cjs cotejo --verificar`. Las letras A–Z de RRC son identificadores del catálogo y no una certificación de autenticidad o independencia de 26 objetos.
