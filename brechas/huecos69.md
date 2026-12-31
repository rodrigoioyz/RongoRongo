# B769 · Una mano variable fuera del ejemplo inicial y muy pocos controles de 009

31 de diciembre de 2026 · [Protocolo anterior al recuento](planOmisiones.md) · [Código](huecos69.cjs) · [Recuentos](huecos69.tsv) · [Cada marco](pares69.tsv) · [Pasajes principales](lugares69.tsv)

**La diferencia de conservación no se generaliza con estos datos.** Al retirar siete líneas conocidas, en la transcripción con letras hay una ausencia de 006 entre ocho contextos y ninguna de 009 entre tres. Con tres componentes coincidentes a cada lado del hueco, permanecen los dos signos en todos los pocos casos que pasan el filtro.

## Prueba principal

Se ocultaron a la vez 006 y 009, incluidas sus variantes, antes de buscar correspondencias entre objetos. Con dos componentes visibles a cada lado se hallaron 353 marcos compartidos bajo las condiciones de [B768](planOmisiones.md). Solo once tienen en el centro alguno de los dos signos. El denominador para decidir si falta la mano es ocho, no 353. Los resultados son recuentos de marcos y no de inscripciones independientes. Tres coincidencias de 073.006 pertenecen a la misma serie de G y K.

| Edición y alcance | Vecinos por lado | Marcos compartidos | 006 presente en todos los testigos del marco | 009 presente en todos |
|---|---:|---:|---:|---:|
| T, sin las siete líneas | 2 | 353 | 7/8 | 3/3 |
| T, sin las siete líneas | 3 | 178 | 5/5 | 1/1 |
| T, sin las siete líneas | 4 | 95 | 4/4 | Sin casos |
| T, sin las siete líneas, 006 o 064 | 2 | 347 | 12/13 | 3/3 |
| D1, sin las siete líneas | 2 | 361 | 7/8 | 3/3 |
| D2, sin las siete líneas | 2 | 431 | 9/11 | 3/3 |
| T, incluidas las siete líneas | 2 | 420 | 10/12 | 4/4 |

Al reincorporar el caso que motivó el estudio, el detector recupera la diferencia de Pr4 y Hr4 en **026–700 | 200–070**. No recupera la de 065, porque allí difiere también el entorno. Es una limitación comprobable de la exigencia de vecinos idénticos. El método tampoco detecta la sustitución por una figura ajena al conjunto ocultado si esa figura rompe el marco.

## El hallazgo fuera de las líneas conocidas

| Lugar | Secuencia T | Campo antes de 700 |
|---|---|---|
| Bv6:20–23 | 600 → **27.6** → 700 → 11.209a | Con mano |
| Hv1:23–26 | 600 → **27** → 700 → 11 | Sin mano explícita |
| Pv3:29–32 | 600 → **27** → 700c → 11 | Sin mano explícita |
| Qv4:14–17 | 600 → **27** → 700 → 11 | Sin mano explícita |

Es el único vacío del recuento principal. Aquí la mano va **antes de 700 y ligada a 027**. En Pr4:31 va después de 700. En Bv6 cambia también el resto del campo que empieza por 011. Hay que cotejar los dibujos y la extensión del paralelo antes de hacer una inferencia sobre el idioma.

En D2 hay otra diferencia en Ka1 en torno a 522–045 | 061–260. T y D1 no aportan esa misma mano en K. No se interpreta la diferencia de edición como una segunda omisión confirmada en madera.

## Qué aporta 009

Los tres marcos de 009 corresponden a 045.061.009 en B/G/K y a dos sitios de Hr1/Pr1. En Hr1:30–31 el 001 y el 009 están en campos distintos. En Pr1:28 forman un solo grupo con 005. **Lo que se conserva es la secuencia de componentes, aun cuando cambie la unión gráfica.** El recuento no permite separar una raíz, una partícula escrita regularmente o una parte de un emblema.

Ejecutar `node brechas/huecos69.cjs cotejo --verificar` con [las fuentes de B755](censoH11.md). «reserva» excluye las siete líneas. «otras» incluye todo marco que no sea exclusivo de H/P/Q. En los lugares, 0 es ausencia observada entre dos vecinos legibles y el guion indica que no hay referencia de componente interior. Los controles se superponen y las transcripciones no se suman.
