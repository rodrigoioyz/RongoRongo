# B744 · Hiva en H y E. ¿Un simple cambio de numeración?

31 de diciembre de 2026 · [Foto H, fig. 5](https://evols.library.manoa.hawaii.edu/bitstreams/8c5ad8ee-578a-4829-b6c3-86e8d50e9b4c/download#page=8) · [Tabla 3 de la edición comparada](https://evols.library.manoa.hawaii.edu/bitstreams/c162b71e-9758-43f4-93d1-d2f718261fc9/download#page=13) · [Datos](sucesionE.tsv) · [Programa](sucesionE.cjs)

**La separación de los nombres en E alcanza a la narración.** Si solo hubiera cambiado la numeración de la lista, esperaríamos encontrar los dos nombres compuestos en el relato y ningún intercambio entre sus componentes. Esa predicción falla. En dos episodios sucesivos, Matua aparece primero como destinatario de una entrega de Taana y después como quien hace otra entrega a Hotu.

## Qué dicen las fuentes

Se revisó la [foto de la Biblioteca William Mulloy publicada en 2014](https://hdl.handle.net/10524/65052), p. 42, mitad superior, H 13, renglones 3–11. Se distinguen siete entradas, dos nombres compuestos al final y un cómputo de siete. La lectura de letras débiles se apoya en la tabla 3, p. 35, de [Horley y López Labbé 2015](https://hdl.handle.net/10524/75827). La misma obra, p. 38, ya describe la división de nombres. El aporte de este cotejo es probar su alcance fuera de la lista con un control que pueda fallar.

| Testimonio | Rasgo que permite discriminar |
|---|---|
| H, entradas 6–7 | Taana Harai y Hotu Matua ocupan una entrada cada uno. H empieza por Tangaroa y escribe Tiki Hatu en segundo lugar. |
| A, inicio de la lista insular, tabla 4, p. 37 | Conserva juntos ambos nombres en el enlace anterior a Tuu Maheke. No se le atribuye aquí una lista completa de Hiva. |
| F, tabla 3 | Incluye Oto Uta al inicio como E y mantiene compuestos los dos nombres finales como H. No hace falta que ambos cambios se transmitan juntos. |
| E, entradas 7–10 | Harai, Taana, Matua y Hotu. La serie comienza por Oto Uta y da Tiki Hati en tercer lugar. |

En E hay que invertir el orden interno de **cada** pareja para obtener la sucesión. Por ejemplo, la mención de Hotu seguida de *a* y Matua enlaza al primero con el nombre previo. Una simple división por espacios daría un orden incorrecto.

## Contraste interno en E

Se buscó en las [páginas 58–74 de Scheuermann, V8-1.4](https://forschungskontor.hier-im-netz.de/8-Alt-Rapanui%20V8-1.4.pdf#page=59), una transcripción moderna en alfabeto latino. Las referencias son página y renglón de esa edición, con palabra cuando hay tres cifras. No son números del cuaderno ni coordenadas de los dibujos.

1. En 59.6–15 se extrajeron las diez cabeceras. En **9 de 9** enlaces, el término tras la partícula aislada *a* coincide con la cabecera anterior. Es una regularidad de esta serie. No se presupone que cada enlace describa filiación biológica.
2. En 59.46–49, las fórmulas de tiempo recuperan **los puestos 4–10, en orden**, incluyendo las cuatro personas finales. Se respetó la forma inicial *au* frente a los seis *tau* siguientes. En 59.50–55 la narración pasa de Ataranga a Taana sin un episodio autónomo para Harai en ese tramo.
3. Se localizaron todas las apariciones de *pahera ariki* y se extrajeron los participantes mediante dos construcciones distintas con *avai* y *kia*. La forma de cada construcción se fijó después de inspeccionar el texto.

| Pasaje | Entrega en el relato | Posiciones de la primera lista |
|---|---|---|
| 59.62–63 | Taana → Matua | 8 → 9 |
| 65.89–91 | Matua → Hotu | 9 → 10 |
| 71.98–99 | Teke → Iko | Ambos fuera de la lista |

El tercer ejemplo impide usar la fórmula de entrega como criterio suficiente de pertenencia a esta genealogía. En 66.18–21 también se distinguen Matua y Hotu como interlocutores. Hay cinco casos de la cadena exacta *a matua kia hotu* en el texto. Para Harai y Taana la prueba es más débil. Hay periodos diferenciados y una repetición del enlace en 73.20–21, sin transferencia equivalente en los tres casos detectados.

No se encuentran las dos parejas sin la partícula intermedia como secuencias exactas de palabras. Con ella aparecen dos y tres veces respectivamente, incluyendo la lista. Las grafías unidas, modernizadas o con otra segmentación pueden escapar al recuento. Las tres pruebas reutilizan E y **no son tres fuentes independientes**.

## Consecuencia para Tori 4

H y E pueden conservar versiones distintas aun cuando los investigadores atribuyan la letra a una misma persona. Se descarta como explicación completa un cambio de numeración limitado a la lista. Tanto la ampliación deliberada de una tradición breve como la condensación de una tradición extensa, o el uso de modelos diferentes, siguen siendo posibles. La coherencia de E no demuestra el sentido H → E, la historicidad de diez generaciones ni un valor de signo en [Tori 4](fuenteE.md).

## Reproducción

Usar [la preparación de B736](vakaE.md#repetir-el-recuento) y Node.js 20 o superior. El programa verifica las 17 páginas y 16 200 palabras, compara todos los registros con el TSV y falla si aparece una entrega sin clasificar. Sin la opción final regenera la tabla.

```sh
node brechas/sucesionE.cjs paginas58-74.txt --verificar
```

La [edición fotográfica de 2014](https://evols.library.manoa.hawaii.edu/bitstreams/8c5ad8ee-578a-4829-b6c3-86e8d50e9b4c/download) se identifica por SHA-256 `a0ded9957fc247e164727a1d053a577902a75c95787b8c986a0e3bf2092cc2ae`. Se enlazan las imágenes en el archivo de origen.
