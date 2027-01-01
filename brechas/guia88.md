# B1053–B1059 · ¿Qué representa la barra junto a la herramienta?

1 de enero de 2027 · [Investigación previa sobre 063 y la propuesta *ki*](guia87.md) · [Protocolo B1053](plan88.md)

**El mejor contraste es Qv6 frente a Hv3.** En ambas tablillas aparecen un personaje con barra y otro con la posible azuela, en ese orden. En Qv6 el grupo 600 precede a cada figura y también aparece antes de 015. En Hv3 faltan esos tres 600 y se conservan los cuatro grupos intermedios y los dos extremos inmediatos. Es una forma de distinguir qué partes cambian entre copias sin asignarles una pronunciación.

| Pregunta | Resultado en los datos públicos | Evidencia |
|---|---|---|
| ¿048 proporciona una segunda palabra con 001? | Fuera de Hv7 y Pv9, 0 de 46 vecinos derechos son 001 en RRC. La clasificación de 047, 048 y 049 varía entre ediciones. | [B1054](figuras88.md) |
| ¿El caso de 522 es igual al de 532? | Tras 522 se observan dos barras en 95 posiciones. Una forma parte de otro grupo y la otra está libre. Tras 532 hay cero de 93 en RRC literal. | [B1055](figuras88.md#b1055--separar-522-de-532) |
| ¿El trazo anotado con la letra s identifica una herramienta? | De 83 apariciones de esa letra en la muestra de figuras humanas, 81 se dan en otros tipos de mano. | [B1056](figuras88.md#b1056--puede-una-letra-de-variante-confirmar-la-sílaba) |
| ¿Se repite la diferencia de 048 en una lista? | Se documenta una versión con dos 048 y otra sin ambos. Cambia también la figura anterior. No hay otro ejemplo admisible con 048 fuera de esas líneas. | [B1057](repeticion88.md) |
| ¿Cuántas series mantienen el entorno al retirar tres repeticiones? | Entre 89 inicios de RRC con tres grupos posteriores distintos, solo Qv6 frente a Hv3. La tercera marca 022 de Hv10 tiene un posible paralelo parcial en Pv11 que depende de la transcripción. | [B1058](repeticion88.md#b1058--extensión-a-tres-apariciones) |

## B1059 · Qué se puede inferir

**Sobre 063.** La ilustración es compatible con una herramienta. *Toki* está documentada en el [vocabulario material de Thomson](https://sacred-texts.com/book/te-pito-te-henua-or-easter-island/list-of-ethnographic-specimens-obtained-at-easter-island). La propuesta de lectura aparece en [Davletshin 2022](https://doi.org/10.15286/jps.131.2.185-220). Un nombre etnográfico no fija la lectura de una inscripción. El contraste entre *toki* y *kautoki* y la posibilidad de un verbo quedan [discutidos en B1052](guia87.md#b1052--del-objeto-al-nombre-y-del-nombre-al-sonido). Ambas formas nominales acabarían en la misma sílaba.

**Sobre 001.** En el paralelo de Qv6 y Hv3 el grupo `200.1` ocupa su propia posición. Un análisis que leyera su barra como terminación de la herramienta siguiente tendría que explicar el orden y la presencia de 600 entre las dos figuras en Q. El resultado deja abierta una función diferente para la barra final de `200.63.1` en otros pasajes. No se demostró un complemento fonético *-ki* en una segunda palabra identificada por medios independientes.

**Sobre las repeticiones.** El contraste de 600 cambia las tres apariciones a la vez. El candidato con 022 cambia solo la última. Por ahora no se puede agrupar esas dos operaciones y el caso anterior de la tira 003 bajo una sola regla de abreviación. Tampoco se sabe qué versión antecedió a la otra.

**Qué permitiría decidir.** Para la hipótesis fonética sería especialmente informativo identificar de forma independiente otro objeto con nombre acabado en *-ki* y anticipar, antes de examinar el paralelo, dónde alternaría su 001 final. Un objeto de frecuencia y uso semejantes cuyo nombre acabe en otra sílaba serviría de control. Las etiquetas visuales de un glosario no bastan para esa identificación.

## Alcance y reproducción

Se excluyeron A, B, C y E y las glosas de Metoro y sus derivados. Solo se emplearon materiales públicos. RRC se inicia en 8.117 grupos de 22 soportes antes de los filtros. Las otras ediciones no añaden observaciones independientes. No se volvió a buscar nombres propios, listas completas ni textos conocidos. Los dibujos enlazados son recortes de calcos públicos. No sustituyen a fotografías del soporte. Las posiciones y niveles de confianza son los del catálogo.

Los análisis de asociación y del trazo de B1054–B1056 siguen el [plan registrado](https://github.com/rodrigoioyz/RongoRongo/commit/185f05eb65ea3466ccb6599509dbeca4588e3996). Las búsquedas de simetrías y las reglas precisas de B1057 y B1058 surgieron durante el cotejo. En estas dos últimas se conservaron todas las alternativas de posición y se contaron los inicios largos una sola vez por condición. La ampliación triple contiene el contraste doble. No son dos hallazgos independientes.

Desde la raíz del proyecto con Node.js 24 y [las versiones de los datos de B1029](guia85.md#cómo-reproducir-la-serie) en `cotejo`, estos comandos comprueban 17 tablas.

```sh
node brechas/vecinos88.cjs cotejo --verificar
node brechas/cotejos88.cjs cotejo --verificar
node brechas/doble88.cjs cotejo --verificar
node brechas/triple88.cjs cotejo --verificar
```

[Código y nueve tablas de B1054–B1056](https://github.com/rodrigoioyz/RongoRongo/commit/ffde14ce2f84340f53742581b91971111be0af94) · [Código y ocho tablas de B1057–B1058](https://github.com/rodrigoioyz/RongoRongo/commit/155e6364812b6d3be8a07845fb09de965472115c)
