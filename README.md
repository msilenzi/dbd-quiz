# Quiz DBD - Repaso para el Final

Una aplicación web estática (SPA) para repasar y simular exámenes finales de la materia Diseño de Bases de Datos (DBD).

## Características

- **Modo práctica:** al elegir una opción ves al instante si acertaste. Tu respuesta se marca en rojo si es incorrecta y la correcta en verde.
- **Modo simulacro:** preguntas al azar (10, 20, 30, 40, 50 o todas) sin corrección hasta el final. Podés navegar entre preguntas y cambiar respuestas antes de finalizar.
- **Modo repaso:** arma la tanda (10, 20, 30, 40, 50 o todas) según tu historial: primero las que fallaste la última vez, después las que nunca viste, después las que más te cuestan (por porcentaje de error) y al final las dominadas (acertadas 2 o más veces seguidas). Corrige al instante, como la práctica.
- **Resultado y revisión:** nota total, desglose por tema y revisión de cada pregunta con tu respuesta y la correcta.
- **Explicaciones:** cada pregunta tiene una explicación breve que va indicando a qué opción se refiere (por ejemplo, "Son correctas a y d: …" o "… no admite nulos (c)"). Cuando se conoce de dónde sale la respuesta (corrección de la cátedra, clave de respuestas, apunte de alumnos, etc.), se aclara en un párrafo aparte.
- **Respuestas dudosas:** las preguntas con el campo `dudosa: true` muestran un aviso (⚠) al corregirlas: son respuestas sin confirmación oficial o en las que las fuentes se contradicen. Con la opción **Excluir dudosas** quedan afuera de la práctica, el simulacro y el repaso.
- **Repasar errores:** al terminar podés practicar solo las preguntas que fallaste.
- **Continuar después:** la práctica, el simulacro o el repaso en curso se guarda en cada paso. Si cerrás la pestaña o tocás **Pausar**, en el inicio aparece un botón **Continuar** que vuelve a la misma pregunta con tus respuestas. Se guarda una sola sesión: empezar otra reemplaza la anterior (antes te pide confirmación). Un simulacro finalizado ya no se puede retomar.
- **Historial:** el navegador recuerda, por pregunta, cuántas veces acertaste y fallaste, el resultado de la última vez y los aciertos seguidos. Se usa en el modo repaso y en el filtro de las que fallaste la última vez.
- **Incluir similares:** muchas preguntas son variantes de otra (mismo enunciado, con una palabra cambiada en las opciones). Vienen agrupadas en `gruposSimilares`, al final de `preguntas.js`. Con la opción desactivada (por defecto) aparece una sola variante de cada grupo, elegida al azar; activada, pueden aparecer todas en la misma práctica o simulacro.
- **Filtro por temas:** Conceptos fundamentales, Modelo conceptual, Modelo lógico, Modelo físico, Normalización, Álgebra relacional, SQL y Seguridad e integridad de datos (se pueden combinar). Aplica a todos los modos.
- **Atajos de teclado:** `a`–`i` o `1`–`9` para elegir, `←` `→` para moverte, `Enter` para avanzar.

## Uso Local

Para usarlo en tu computadora, simplemente descargá los archivos y hacé doble clic en `index.html` para abrirlo en cualquier navegador web. El navegador leerá los datos directamente desde `preguntas.js`.

## Formato de las preguntas

Cada pregunta de `bancoPreguntas` (en `preguntas.js`) tiene esta forma:

```js
{ id: 501, categoria: "normalizacion", pregunta: "...", opciones: ["a. ...", "b. ..."], correcta: 1, explicacion: "...", dudosa: true }
```

- `categoria`: `fundamentos`, `conceptual`, `logico`, `fisico`, `normalizacion`, `algebra`, `sql` o `seguridad`.
- `correcta`: índice (desde 0) de la opción correcta.
- `explicacion`: la explicación teórica y, opcionalmente, un segundo párrafo (separado por `\n\n`) con la procedencia de la respuesta.
- `dudosa`: opcional, solo en las respuestas no confirmadas.
- Los saltos de línea (`\n`) en el enunciado y en las opciones se respetan (se usan para esquemas de tablas y consultas SQL).

## Disclaimer

Las preguntas salen de finales y teóricos de promoción de 2017 a 2025, de las guías de preguntas de Moodle (Modelado, Consultas y Seguridad e integridad) y de simulacros de la cátedra. Se omitieron los finales a desarrollar y las preguntas ilegibles o demasiado ambiguas.

No todas las respuestas tienen el mismo respaldo. De mayor a menor confiabilidad:

1. Capturas de Moodle con la respuesta oficial y exámenes corregidos por la cátedra.
2. Claves de respuestas de las guías y recopilaciones hechas por alumnos.
3. Respuestas justificadas en apuntes de alumnos.
4. Respuestas deducidas de la teoría (cuando el examen no estaba corregido).

Cuando las fuentes se contradicen se priorizó la corrección de la cátedra, y la pregunta quedó marcada como dudosa. Ojo con los criterios propios de la cátedra, que a veces difieren del SQL estándar o de la teoría general (por ejemplo, no acepta `HAVING` sin `GROUP BY`, y distingue estrictamente "puede" de "debe").

Las explicaciones son un resumen propio y pueden tener errores: ante la duda, valen las diapositivas de la cátedra y el libro (Bertone y Thomas, *Introducción a las Bases de Datos*). También puede haber errores de transcripción en `preguntas.js`.
