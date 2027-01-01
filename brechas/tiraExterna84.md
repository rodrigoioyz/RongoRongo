# B1019 · ¿Se repite la pérdida de la tira con el resto del pasaje fijo?

1 de enero de 2027 · [Balance de la serie](guia84.md) · [Hallazgo de partida](copias84.md) · [Programa](tiraExterna84.cjs) · [Denominadores y control](tiraExterna84.tsv) · [Pares](testigosTira84.tsv)

**El contraste de 670 con 670.003 sigue siendo único con este criterio.** H y Q son copias emparentadas. El resultado localiza una variación gráfica entre ellas. Sigue sin determinarse si en alguna de las dos inscripciones se omitía una palabra, cambiaba la pronunciación o se representaba lo mismo de otra forma.

## Condiciones

Después de observar la diferencia entre Qr3 y Hr3, se buscó en los 8.117 registros RRC de fuera de A, B, C y E. Se partió de los 178 grupos cuya cadena termina literalmente en `.3`. Se excluyeron los 003 aislados, las variantes con sufijo en el componente final y los 003 interiores. Cada comparación retira solo el último componente y exige la cadena restante completa en otro soporte, sin un nuevo `.3` final. No se unieron grupos contiguos ni se cruzaron líneas.

En el centro y los vecinos se aceptan componentes de número positivo con sufijo opcional de letras y se retiran 128 y 999. Se respetan asimismo los sufijos de los vecinos y los límites de grupo. Es un criterio de codificación, independiente de la confianza del dibujante. El programa comprueba si el mismo grupo con tira reaparece en otro testimonio como control de repetición.

| Con dos grupos completos por lado | Candidatos con contexto | Con la base sin tira en algún otro contexto admisible o igual | Con entorno exacto y sin tira | Con entorno exacto y la misma tira |
|---|---:|---:|---:|---:|
| Entre soportes distintos | 128 | 106 | 1 | 24 |
| Entre familias distintas | 128 | 101 | 0 | 0 |
| Entre familias tras retirar H/P/Q | 42 | 30 | 0 | 0 |

La unidad de recuento es la posición original con tira. Un par que la conserva puede aportar dos posiciones al control. Las columnas de repetición y pérdida tienen oportunidades diferentes y no sirven para estimar una tasa de omisión. H/P/Q cuentan como una familia y G/K como otra. Con un grupo a cada lado se recupera el mismo par y ninguno adicional.

## Qué demuestra el único par

| Lugar | Dos grupos anteriores | Centro | Dos grupos siguientes |
|---|---|---|---|
| Qr3-038 | 600.3 – 381.10.3 | **670.3** | 99 – 7 |
| Hr3-050 | 600.3 – 381.10.3 | **670** | 99 – 7 |

En Q, tres grupos sucesivos terminan en 003. En H lo hacen los dos primeros. Los [calcos enlazados en B1017](copias84.md) permiten revisar el trazo del tercero. La inspección no resuelve el estado de los surcos originales. Como no se repite el mismo contexto entre familias siquiera en el control que conserva la tira, la falta de un segundo par independiente aporta poca información sobre su obligatoriedad.

```sh
node brechas/tiraExterna84.cjs cotejo --verificar
```
