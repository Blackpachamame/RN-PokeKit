# EXP-003 · Informe final de PokéKit

**Cerrado y aprobado por el usuario en Android físico.** El usuario generó el APK definitivo, lo probó y dio por concluida la etapa de diseño e implementación. No quedan ajustes solicitados. El resultado combina una corrección verificable de la búsqueda, una identidad nueva para tres pantallas y la recuperación selectiva de decisiones visuales que el usuario prefería.

[Índice por ronda, commits y capturas](indice-evidencias.md) · [Inicio claro](evidencias/nativa3/visualFinal-light380.png) · [Inicio oscuro](evidencias/nativa3/visualFinal-dark380.png)

## Qué se quiso averiguar

El primer encargo daba libertad para usar PokéKit, conservar lo que funcionaba e intervenir donde hubiera una razón. Pedía documentar la versión de partida, preservar las funciones y trabajar en una rama experimental. El rediseño era una posibilidad. La pregunta práctica era qué descubriría una revisión autónoma y qué decidiría cambiar el usuario después de probar el resultado.

**Hechos de partida.** La versión `5f2b8763e6` ya ofrecía cuatro accesos directos, temas claro y oscuro, búsqueda y tipos en la Pokédex, fichas con evoluciones, favoritos locales, comparación de dos Pokémon y un juego de siluetas con dos dificultades y récord. [Inicio original](antes/inicio.png) · [Pokédex original](antes/pokedex.png) · [Ficha original](antes/ficha.png).

**Preferencia previa declarada al cierre.** El usuario valoraba la ficha, las evoluciones y la Pokédex con sus filtros. Veía margen de mejora en Inicio, Compare y la identidad del juego. Reservó esas preferencias durante la primera revisión. Codex sí conocía el encargo, la aplicación y la petición de usar la metodología.

**Cómo leer el informe.** Git permite comprobar cambios y secuencia. Los informes contemporáneos y la conversación registran pruebas y observaciones de sus autores. Las opiniones del usuario y su validación del dispositivo se atribuyen a él. Las interpretaciones y las hipótesis aparecen identificadas. Las imágenes muestran estados visibles en su contexto. Una imagen aislada no acredita la duración de una transición, un resultado completo de búsqueda ni el dispositivo que la produjo.

## Fuentes y método

| Fuente | Qué permite establecer |
| --- | --- |
| Historial local, diferencias entre revisiones y seis documentos originales del experimento | Secuencia de implementación, alternativas, verificaciones históricas y límites registrados en cada etapa. |
| Conversación de EXP-003 y referencias marcadas | Alcance y rectificaciones de cada encargo, mediciones comunicadas por Codex y devoluciones del usuario. Las flechas y círculos de las referencias fueron anotaciones humanas. |
| Declaración de cierre y complemento del usuario | Preferencias previas, participación externa, pruebas en teléfono, reflexión sobre la duración y aceptación final. |
| Capturas versionadas y recuperadas | Comparación visual de estados concretos. El índice conserva el origen de las copias adicionales. |

## Método y participantes

Se tomó como guía **AI Design Method v0.2**, citado en las [notas previas de la primera ronda](valoracion-inicial.md) y de la [segunda](visual/valoracion-inicial.md). Se observó el producto renderizado, se anotaron oportunidades antes de editar, se implementaron alternativas funcionales, se inspeccionaron en varios tamaños y se contrastaron con el uso humano. La metodología se mantuvo externa al repositorio de PokéKit. El cierre conserva los informes de cada etapa tal como describían su alcance en ese momento.

| Participación confirmada | Alcance de la atribución |
| --- | --- |
| Usuario | Definió el alcance, reservó sus preferencias iniciales, probó en teléfono, aportó marcas y ejemplos, eligió qué recuperar y aprobó el APK. |
| Codex | Inspección del proyecto, decisiones de implementación, edición, verificaciones y registros. La primera valoración propuso una intervención localizada. |
| ChatGPT y Claude, asistentes externos | Según el usuario, ayudaron a preparar encargos, analizar resultados y proponer soluciones. Claude también revisó código. Se desconoce el reparto exacto de hallazgos y propuestas entre asistentes. |
| Modelos y razonamiento | Según el usuario, la configuración habitual del experimento fue GPT-6.2 Sol con razonamiento alto. Para el último ajuste del ícono de tema se recomendó usar razonamiento medio. Sin un registro detallado por intervención, no se puede confirmar qué configuración se utilizó efectivamente en cada encargo, incluido el último ajuste. |

Se usaron Git, TypeScript, ESLint, React Native, Expo y sus exportaciones. Los informes documentan Playwright y Chromium, la inspección de la interfaz y del árbol de accesibilidad, datos de PokéAPI, respuestas demoradas y fallos simulados. Las comprobaciones posteriores también usaron Chromium con controles de depuración y datos de prueba. Las ilustraciones aprovecharon recursos de la app y SVG. El usuario pasó de la web móvil a APK generados con EAS. La comparación de manifiesto y archivo de bloqueo entre la base y la entrega no muestra cambios. No se estimó el tiempo humano, que carece de registro sistemático.

## Evolución y decisiones

### 1 · Una búsqueda que terminaba demasiado pronto

**Hallazgo de Codex.** Al combinar `a` y Water se contaban coincidencias de texto sobre el conjunto completo, pero el tipo se aplicaba solo a la primera tanda de 20 y se interrumpía la paginación. La lista daba por terminada la búsqueda tras dos resultados. Además, al buscar Pikachu con Water la sugerencia invitaba a modificar el texto. En 320 × 480 el pie de Inicio invadía Compare.

**Decisión.** Resolver los criterios sobre los identificadores antes de paginar, usar el mismo conjunto para lista y contador, admitir números como `#0007`, descartar respuestas obsoletas y ofrecer reintento. Se pudieron quitar tipos sin perder la búsqueda. Inicio ganó desplazamiento y un ajuste compacto. Codex decidió conservar la navegación y el lenguaje visual general.

**Resultado y valoración.** El recorrido documentado comparó las cinco tandas con el índice de la API y obtuvo **94 de 94** identificadores dentro de los 1.025 de la aplicación. El total corresponde a aquella consulta. En su primera evaluación, el usuario escribió:

> "la verdad que solo veo un cambio en los filtros de tipos de pokemon en pokedex, un cambio innecesario y que prefiero como estaba".

Al principio, el usuario no había percibido la corrección funcional de la búsqueda combinada. Cuando se la señalaron, la probó y confirmó que funcionaba y aportaba valor. Mantuvo su preferencia por los botones de tipo originales. Pidió recuperar también el aspecto y los textos del estado vacío, conservando las acciones. [Registro y pruebas de la ronda 1](README.md) · [Antes](antes/agua.png) · [Después](despues/agua.png) · [Última tanda](despues/ultima-pagina.png).

### 2 · Una dirección visual explícita

Con el feedback y la intervención externa, el usuario abrió tres frentes y pidió preservar la ficha y sus evoluciones durante esta ronda. Se recuperaron el estilo original de los tipos y el estado vacío. Se conservaron el contador, **Clear types**, la búsqueda corregida y, según el caso, **Clear search** o **Search all types**. Se retiró el rótulo adicional «Filtering by N types».

- **Inicio.** Frente a cuatro accesos de peso similar, se eligió una portada de Pokédex con paisaje diurno y nocturno, favoritos con cantidad y miniaturas, y dos entradas ilustradas para el juego y Compare. El tablero de cuatro ilustraciones quedó como alternativa considerada en la valoración previa.
- **Compare.** Codex detectó que el máximo de cada fila llenaba la barra incluso con valores distintos entre atributos. El nuevo gráfico usa una escala común para la pareja, marcadores y trazos diferenciados, cifras, totales y debilidades compartidas. Values ofrece lectura exacta. Se incorporaron parejas rápidas y selección desde ambos lados.
- **Juego.** La silueta pasó al centro de una escena nocturna. La luz y el texto comunican la revelación. El marcador agrupa puntuación, racha y mejores resultados. Se incorporó recuperación ante fallos de imagen. La inspección llevó a corregir el centrado de VS, el espacio compacto y el acceso al campo de respuesta.

**Valoración textual del usuario**

> ¡Puedo decir que los cambios quedaron increíbles!
> no me esperaba que se vea tan bien en esta pasada.

[Comparación de Inicio, Compare y juego](visual/comparacion.png) · [Filtros y estados](visual/detalles.png) · [Registro de la ronda 2](visual/README.md).

### 3A · Uso en teléfono y navegación

El usuario señaló la leyenda rota con nombres largos, el selector Easy/Hard desalineado, los trazos sueltos del cielo, el salto de la Pokébola entre carga y ficha y la dificultad de volver a los filtros después de recorrer la lista. Pidió además poder iniciar una comparación allí donde elegía un Pokémon.

Para Maushold Family of Four, Squawkabilly Green Plumage y Dudunsparce Two Segment se separaron especie y forma, se compartió la geometría de carga y ficha y se conservaron nombres completos en Pokédex y Favoritos. En Compare se truncó solo la leyenda. Las tarjetas pasaron a mostrar tipos mediante íconos con nombres accesibles y las debilidades conservaron texto. Ficha, listas y favoritos permiten preseleccionar un integrante. El acceso temporal a filtros recupera la cabecera. Se centraron las dificultades y se quitaron las constelaciones y los trazos aislados del fondo compartido. El usuario aprobó estas soluciones y pidió igualar la altura de las dos ilustraciones inferiores, los títulos y las flechas de Inicio. Ese ajuste tuvo un commit propio.

[Registro 3A](ronda-3a/README.md) · [Ficha con forma larga](ronda-3a/despues/detalle.png) · [Regreso a filtros](ronda-3a/despues/regreso.png).

### 3B · Explorar una alternativa y recuperar lo preferido

Primero se corrigió por separado el hilo visible a la derecha de la ilustración del juego en Inicio. Codex lo asoció al recorte en anchos fraccionarios. La exploración posterior propuso tarjetas de altura uniforme, tipos con nombre, ilustraciones mayores y una Pokébola de fondo. A 320 px las alturas observadas de 116 y 134 px se unificaron en 136 px. Cabían menos tarjetas cortas. **El usuario prefirió la composición anterior** y eligió recuperar relieve, tipografía, degradado, tamaño de imagen y tipos solo con ícono. El dato de 136 px describe la alternativa descartada. La recuperación conservó nombres completos en dos líneas, Compare, la Pokébola pequeña de espera, la transición y el aviso de error. Se retiró la gran marca de agua de la tarjeta.

**En la ficha**, el usuario aprobó Stats y Moves y consideró satisfactorio About. Stats incorporó el perfil de seis ejes, total y alternativa de valores. Moves agrupó tipo, categoría, nivel y columnas rotuladas, con filtros y contador. Se agruparon medidas en About y se recuperó el espaciado previo de las pestañas manteniendo el texto activo oscuro y su contraste.

**Retoques derivados de la inspección.** El usuario señaló el desplazamiento de la lupa y luego del indicador de carga. Se eliminó el disco interior y se usó una referencia común para el centro. El encargo atribuye a Codex la detección de 21 px de desborde de la Pokébola girada a 320 px. El ajuste contuvo el fondo de la ficha. [Exploración 3B](ronda-3b/README.md) · [Tarjetas recuperadas](evidencias/ajuste3b/favoritos3.png) · [Corrección de la ficha](evidencias/final3b/despues-header320.png).

### Prueba nativa · Cargas, accesos y rendimiento

Tras usar un APK, el usuario describió la demora del tema, mayor al profundizar en Pokédex y perceptible en Compare. Recordó que también ocurría en la versión original. Según el usuario, las dos pistas técnicas surgieron de la revisión de código de Claude. Claude señaló la espera de la escritura en AsyncStorage y la cantidad de tarjetas que la lista mantenía montadas. Codex confirmó esa espera, una segunda actualización para resolver el tema y una ventana de diez pantallas en la Pokédex.

En la misma etapa se atendieron dos estados de carga. Favoritos podía anunciar una lista vacía antes de terminar la lectura local. Ahora utiliza tres tarjetas de espera y el skeleton compartido representa las dos acciones y los tipos. Se mantuvieron los indicadores específicos del selector y las ilustraciones. El acceso a Compare en Pokédex y Favoritos pasó a ser solo un ícono, con nombre accesible y área de 44 × 44. El usuario pidió eliminar el disco que tapaba la luna y ocultar las aves de noche, conservando las montañas y la versión diurna del paisaje. La luna se dibujó como una figura única y se aclararon las hojas. Se incorporó la doble flecha entre Pikachu y Eevee.

### Revisión visual y cierre del ícono

- **Observación del usuario.** Al cambiar a oscuro fuera de Inicio y volver, la luna aparecía invertida. En la tarjeta de Pokédex vio bordes extraños y una franja de otro verde. Pidió equilibrio entre las dos figuras de Compare, división en partes iguales, la misma paleta que en la pantalla y márgenes coherentes en la cabecera.
- **Inspección de Codex.** La rotación acumulada convivía con valores animados de cada botón. El primer ajuste dejó la luna fija. En el paisaje, el trazado frontal terminaba en la coordenada 259 de 270. También se observó un halo por la composición de capas en esquinas redondeadas. Se prolongó el trazado, se retiró el fondo de respaldo y se ajustó el recorte. En Compare se compensaron los márgenes transparentes de los dibujos según sus siluetas, se centró el ícono y se trazó una diagonal que reparte el área por mitades. Inicio comparte los tonos de los dos paneles de Compare. La cabecera recuperó los márgenes de 20 px en teléfono.
- **Refinamiento aprobado.** El usuario validó lo anterior y solicitó recuperar el giro de la luna. En `5aa47e82eb` un único `Animated.View` contiene ambos íconos. Solo el botón pulsado cancela el giro anterior y anima de −360° a 0° si el sistema permite movimiento. El cambio quedó localizado en ThemeToggle, sin volver a intervenir en la resolución del tema. El usuario limitó expresamente la verificación a TypeScript y una prueba web breve.

[Inicio de noche](evidencias/nativa3/visualFinal-dark380.png) · [Compare en claro](evidencias/nativa3/visualFinal-comparedia.png) · [Compare en oscuro](evidencias/nativa3/visualFinal-compare.png). Estas vistas web corresponden a la revisión visual previa al último ajuste de movimiento.

## Cambio de tema · Qué se midió

**Intervenciones verificables en el historial.** El [proveedor de tema](../../context/ThemeContext.tsx) deriva el tema activo durante la actualización, guarda la preferencia después y protege la primera elección de una lectura tardía. La [lista](../../app/pokedex.tsx) pasó de 10 a 8 alturas de ventana, con 8 elementos iniciales y lotes más frecuentes. Se aislaron del tema las ilustraciones ya cargadas y los íconos de tipo. Compare reutiliza los estilos de ambas paletas.

**Mediciones históricas de Codex.** Versión web de producción, Chromium con CPU ralentizada por un factor de dos, vista de 380 × 820, datos de prueba controlados y nueve alternancias por caso medido. La mediana representa el tiempo desde la activación del control hasta la actualización observada en el DOM. Las tarjetas montadas incluyen las que la lista conserva fuera de la vista.

| Escenario | Antes | Tras optimizar | Observación |
| --- | ---: | ---: | --- |
| Pokédex recién abierta | 76 ms | 39 ms | 20 tarjetas en ambas versiones |
| Pokédex tras 13.500 px | 156 ms | 72 ms | 58 → 49 tarjetas montadas y 116 → 49 ejecuciones de tarjeta |
| Compare con dos Pokémon | 48 ms | 20 ms | Dos actualizaciones del proveedor pasaron a una |
| Inicio | 9,5 ms | 9,5 ms | Referencia de pantalla ligera |

Las medianas observadas bajaron alrededor del 54 % en la lista avanzada y del 59 % en Compare. En una simulación con 80 ms de espera añadida a la resolución de la escritura, la medición inicial con 20 tarjetas pasó de 162,3 a 39 ms. Esa demora era artificial. **Interpretación.** El resultado es compatible con quitar la espera del recorrido visible y reducir el trabajo por cambio. Se aplicaron varias modificaciones juntas. No se puede asignar a cada una una fracción de la mejora ni extrapolar estas cifras a Android.

**Compromiso con el desplazamiento.** Se exploraron ventanas menores y se detectaron huecos. El ensayo de desplazamiento continuo con la configuración elegida llegó a 11.000 px/s sin huecos observados. A 14.200 px/s hubo huecos en 10 de 103 cuadros frente a 13 de 109 antes. Los saltos programáticos extremos también expusieron el límite de la lista. Son recorridos web sintéticos.

**Control posterior.** El usuario percibió una mejora importante en web después de `05e2ab2bcd`. En la revisión visual siguiente se registraron 24 alternancias por versión a la misma profundidad. La mediana fue de 69,1 ms antes y 69,4 ms después, con dos picos de 134 y 140 ms en la revisión nueva. Se conservó una actualización del proveedor y una por tarjeta montada. Es una comparación distinta, con la optimización ya presente a ambos lados. El último giro se verificó funcionalmente por pedido del usuario. No hay una serie de rendimiento posterior a ese último cambio. Las cifras se conservan en la conversación, sin las trazas crudas ni los perfiles temporales originales.

## Verificaciones acumuladas y alcance

| Etapa | Comprobaciones registradas y resultado |
| --- | --- |
| 1 | Además del cruce de identificadores se probaron tipos múltiples, reintentos de red, recarga de favoritos, tema y récord, navegación y ambas dificultades. Pasaron TypeScript, web y empaquetado Android. ESLint informó cuatro avisos, incluidos efectos previos y tipos de Expo. |
| 2 | Se repitió la búsqueda completa, se revisó la cadena de Squirtle y se cotejaron doce estadísticas y totales de 314 y 309 para Squirtle y Charmander. Se probaron parejas, sustituciones, fallos, teclado simulado, rachas y movimiento reducido. Para la comparación visual del juego se fijó un personaje y también se probaron rondas aleatorias. Pasaron TypeScript y las exportaciones web, Android e iOS. Se consignaron dos avisos de ESLint en código previo. |
| 3A | Carga aplazada a 320 px. La Pokébola conservó su cuadro de 220 × 220 y el arte su cuadro de 180 × 180 para el control y tres nombres largos. Se verificaron etiquetas accesibles en Chromium, tres accesos al comparador, regreso a filtros y centrado de dificultades a 360 px. Pasaron TypeScript y las tres exportaciones. Se informaron dos avisos previos. |
| 3B | Se inspeccionó el borde del juego a cinco anchos entre 360 y 412 px. Se demoraron dos ilustraciones y se provocó un fallo en otra. Se verificaron el fundido de 220 ms y la estabilidad del espacio. Se comprobaron el total de Bulbasaur (318), los 19 movimientos recibidos, la vuelta a All, guardados y evoluciones. Pasaron TypeScript, ESLint sobre el alcance de la ronda y las tres exportaciones. |
| Tras la prueba nativa | En web se probaron lectura tardía, tema del sistema, persistencia y toques seguidos, carga y vaciado de favoritos, preselección desde listas, parejas rápidas y gráfico y valores. Pasaron TypeScript, ESLint y las exportaciones web y Android. |
| Revisión visual | Dos temas y seis anchos de 320 a 600 px, incluida una vista de doble densidad. Se comprobó el centro de Compare, el recorte del paisaje y la posición de los botones. Se alternó desde Inicio, Pokédex, Compare y juego, se volvió a Inicio, se ensayaron 11 toques rápidos por pantalla y recargas con cada tema. Pasaron TypeScript, ESLint y exportaciones web y Android. |
| Último giro | TypeScript sin emisión y prueba breve en Chromium sobre Expo web. Se observaron giros del sol y la luna, toques rápidos en Compare y regreso a Inicio con orientación correcta. Con movimiento reducido cambió el tema sin giro. La verificación fue deliberadamente acotada. |

**Validación humana y límites.** Expo Go no logró cargar el proyecto. La causa sigue indeterminada. El usuario probó primero la web desde el celular y después APK de EAS. En el cierre confirmó que generó y probó el APK final en un Android físico, que la aplicación funciona muy bien y que aprueba los resultados. Esta aceptación satisface el criterio de cierre. Los pendientes de Android de los primeros informes reflejan aquel momento.

Faltan el identificador verificable del build final, la huella del APK, el modelo del teléfono, la versión del sistema y un desglose por función de esa prueba física. El registro disponible no permite certificar por separado TalkBack, VoiceOver, teclado, vibración, áreas seguras, tamaño de letra del sistema, actualización por gesto, rendimiento nativo ni ejecución en un iPhone. La generación de paquetes y las vistas web móviles tienen otro alcance. Estos límites documentales no generan encargos abiertos.

## Reflexión humana sobre la duración

**Valoración retrospectiva del usuario, en primera persona**

> Considero que EXP-003 se extendió principalmente porque fui encontrando detalles y oportunidades de mejora al probar cada implementación. No significa que Codex haya trabajado mal: creo que, de haberlos identificado al principio, se habrían resuelto en menos encargos.

La secuencia permite distinguir por qué se volvió sobre una pantalla. La clasificación se refiere al motivo de cada pedido. Una misma pantalla pudo recibir una corrección y una ampliación en momentos distintos.

| Motivo | Ejemplo y criterio de clasificación |
| --- | --- |
| Requisito previo pendiente o parcialmente cumplido | Tras pedir centrar la búsqueda en Compare, la lupa quedó centrada y el indicador de carga aún saltaba. Es una continuidad incompleta del criterio de alineación. La comprobación explícita del indicador llegó después. No hay constancia de una orden anterior que lo nombrara. |
| Problema introducido durante el trabajo | La tarjeta ilustrada del juego apareció en la ronda 2. En esa composición se observó el borde fino y se corrigió en un commit aislado. El trazado corto del paisaje también pertenece a una ilustración incorporada durante la revisión. |
| Refinamiento por preferencia | El usuario eligió recuperar los botones de tipo, el relieve de las tarjetas y el padding de las pestañas después de ver alternativas funcionales. Igualar el peso de ambos protagonistas de Compare fue otro ajuste de composición. |
| Requisito descubierto con el uso | Tras recorrer muchas tarjetas se hizo evidente la necesidad de volver rápidamente a los filtros. Al alternar el tema desde otra pantalla y regresar se explicitó que la luna debía permanecer derecha en toda la navegación. La fecha del hallazgo no fija el origen del defecto. |
| Ampliación del alcance | La segunda ronda añadió una exploración visual profunda tras el ajuste localizado. Elegir un contrincante desde ficha o listas y rediseñar Stats y Moves fueron objetivos nuevos. La ficha se abrió a cambios en una etapa posterior a su exclusión inicial. |
| Problema preexistente | La discrepancia entre lista y contador y la superposición del pie aparecen en la línea base. El usuario también recordaba lentitud en el original. El desfase entre skeleton y cabecera se mostró en capturas aportadas de la versión instalada. |

La solución de luna fija cumplía la orientación solicitada. Recuperar el giro completo de ambas figuras fue una decisión posterior. El inventario distingue este caso de una regresión. El número de rondas mezcla estos motivos y tampoco coincide con el número de commits. El registro carece de tiempos humanos y de una ejecución comparable con los requisitos completos desde el comienzo. La posibilidad de resolverlo en menos encargos queda como hipótesis del usuario. El recuento por sí solo no permite valorar calidad o eficiencia.

## Qué aporta el caso a AI Design Lab

1. **Guardar la preferencia inicial con fecha y acceso restringido.** Aquí la revisión detectó un problema de resultados en una pantalla que gustaba. La exploración de los tres frentes que preocupaban al usuario llegó después de que este los nombrara. Registrar ambas lecturas permite ver las coincidencias y las prioridades que cada parte pasó por alto.
2. **Pedir una decisión por componente.** En los filtros y en las tarjetas se recuperó una apariencia previa sin descartar mejoras de comportamiento. Para otra experiencia conviene registrar por separado la decisión visual, el comportamiento a conservar y el ejemplo que lo demuestra.
3. **Revisar transiciones además de pantallas.** Carga y ficha, lupa e indicador, tema y regreso son pares de estados. Una captura aislada puede verse correcta aunque al pasar de un estado a otro algo salte. Una comprobación breve que recorra el par tiene más valor para estos casos.
4. **Elegir la verificación según el riesgo.** En la lista importaba identificar el conjunto completo y medir la respuesta con muchas tarjetas. Para el giro aislado se acordó una prueba funcional corta. El momento de detenerse también es una decisión de diseño.
5. **Archivar al terminar cada ronda.** Conviene vincular imágenes, trazas, commit, condiciones de prueba y veredicto mientras siguen disponibles. El rescate desde una carpeta ignorada recuperó estados visuales. Los datos crudos perdidos limitan el análisis de los picos.

**Límite de interpretación.** Cambiaron al mismo tiempo el alcance, la información disponible, la experiencia acumulada, los asistentes y el medio de prueba. Las preferencias previas ocultas ayudan a describir la primera revisión. Con un producto, un evaluador y rondas dependientes entre sí, no se puede aislar un efecto causal de la metodología, un modelo, un nivel de razonamiento ni la participación de un asistente.

## Estado del repositorio y cierre documental

Rama `exp-003/revision-pokekit`. La revisión partió de `5f2b8763e6` y dejó once commits de producto y documentación de ronda. El último de implementación es `5aa47e82ebcab7fefda104605894befd0242347c`. El [índice de evidencias](indice-evidencias.md) enlaza la secuencia y distingue las versiones exploratorias de las aprobadas. El commit de cierre se identifica en Git por el asunto «EXP-003: cerrar el experimento y preservar las evidencias por ronda» y es hijo directo de la revisión del giro. Incluye el informe, el índice y las copias documentales. Conserva las fuentes originales en su lugar. Se realizó únicamente una comprobación de archivo, rutas, integridad y estado de Git durante este cierre.
