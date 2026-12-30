# PokéKit · EXP-003, segunda ronda

[Valoración previa](valoracion-inicial.md) · [Capturas iniciales](antes/) · [Capturas finales](despues/)

Las columnas muestran la primera ronda y esta propuesta en un área de 390 × 844 píxeles CSS. Para ver los detalles, abrí cada captura desde los enlaces de abajo.

![Inicio, duelo y juego antes y después](comparacion.png)

## Inicio

Los cuatro accesos tenían el mismo peso. Elegí una portada ilustrada para la Pokédex, el recorrido que reúne búsqueda, ficha y favoritos. La escena pasa de día a noche con el tema. Favorites muestra la cantidad y hasta tres Pokémon guardados en el dispositivo. Las otras dos entradas anticipan las tareas con una silueta y una pareja enfrentada.

[Antes](antes/inicio.png) · [Después](despues/inicio.png) · [Con un favorito](despues/inicio-guardado.png) · [Tema oscuro](despues/inicio-noche.png) · [320 × 568](despues/inicio-mini.png)

## Comparador

Antes la barra más alta de cada fila llegaba al máximo. Squirtle llenaba la barra de HP con 44 y la de Defensa con 65. Ahora **Chart** coloca los seis atributos sobre una escala común para esa pareja. La posición de cada Pokémon se mantiene en las cifras, los totales y las debilidades. La línea continua con círculos y la discontinua con cuadrados distinguen los perfiles además del color.

**Values** permite leer las cantidades y las barras enfrentadas sobre la misma escala. Con texto ampliado se prioriza esta vista. Los totales suman las seis estadísticas base. Se puede buscar de cualquiera de los dos lados, probar una pareja con un toque y cambiar un solo integrante.

[Selección anterior](antes/comparar.png) · [Selección actual](despues/comparar.png) · [Búsqueda por número](despues/numero.png) · [Pikachu y Eevee](despues/pareja.png) · [Comparación anterior](antes/duelo.png) · [Gráfico](despues/duelo.png) · [Valores](despues/valores.png) · [Debilidad compartida](despues/compartidas.png) · [Tema oscuro](despues/duelo-noche.png)

## ¿Quién es este Pokémon?

La silueta recorta una luna clara. Al revelar la respuesta cambia la luz del cielo, aparece la ilustración en color y se indica por escrito qué pasó. El marcador agrupa puntuación, racha, récord y mejor racha. Las dificultades muestran el conjunto disponible. La ronda habilita las respuestas cuando está lista la imagen y permite reintentar si falla.

[Antes](antes/juego.png) · [Después](despues/juego.png) · [Revelación anterior](antes/respuesta.png) · [Revelación actual](despues/respuesta.png) · [Acierto](despues/acierto.png) · [Movimiento reducido](despues/sin-movimiento.png) · [Tema oscuro](despues/juego-noche.png) · [Reintento](despues/reintento.png)

![Filtros, pantalla vacía y revelación antes y después](detalles.png)

## Pokédex

El usuario validó la búsqueda combinada y pidió recuperar el aspecto anterior de los tipos, la lupa y los textos. Volvieron el borde por tipo, el icono sin fondo circular y el relleno del color del tipo seleccionado. Los botones exponen su estado de selección a tecnologías asistivas. El resumen mantiene el contador y **Clear types**. Descarté el rótulo adicional sobre la fila.

El estado vacío recupera la ilustración, el título y la sugerencia originales. **Search all types** quita los tipos y conserva la consulta. **Clear search** borra el texto y devuelve la lista general.

[Filtros anteriores](antes/tipos.png) · [Filtros actuales](despues/tipos.png) · [Vacío anterior](antes/vacio.png) · [Vacío con tipos](despues/vacio.png) · [Vacío con texto solo](despues/limpiar.png) · [Filtros oscuros](despues/tipos-noche.png)

## Verificación

Usé la exportación web de Expo con Playwright y Chromium en tamaños de teléfono, incluidos 390 × 844, 320 × 568 y 320 × 480. También revisé los dos temas y reduje la altura disponible durante la escritura. En la inspección corregí el centrado de VS, el espacio de los accesos en pantallas pequeñas y el desplazamiento hacia el campo de respuesta.

| Recorrido | Comprobación |
| --- | --- |
| Inicio y guardados | Entré por las cuatro rutas. Guardé a Squirtle desde la ficha, comprobé la miniatura y el contador tras recargar y lo quité de favoritos. |
| Pokédex | Recorrí los 94 identificadores distintos de `a` + Water hasta el final. Probé dos tipos, el contador y **Clear types** manteniendo `a`. Con `pikachu` + Water volví a Pikachu al quitar el filtro. Con texto sin coincidencias comprobé el regreso a la lista completa. |
| Ficha y evoluciones | Abrí `#0007` y comprobé la cadena de Squirtle, Wartortle y Blastoise en la pestaña de información. Las evoluciones se muestran como información en la ficha existente. [Captura](despues/evoluciones.png) |
| Comparador | Probé selección en ambos órdenes, búsqueda parcial y por ID, parejas rápidas, quitar y reemplazar un integrante, alternar Chart y Values, debilidades individuales y compartidas, y recuperación tras un fallo simulado. Para Squirtle y Charmander verifiqué los doce valores y los totales 314 y 309. |
| Juego | Probé ambas dificultades, cambios rápidos entre rondas, acierto con Enter, respuesta incorrecta, revelar, siguiente ronda y persistencia del récord y la mejor racha tras recargar. Revisé el movimiento al revelar y la variante de movimiento reducido. Simulé el fallo de una imagen y probé el reintento. |
| Proyecto | TypeScript y la exportación de Expo para web, Android e iOS pasaron. ESLint encontró dos avisos de dependencias de efectos en archivos preexistentes de pestañas y barras de estadísticas. |

En las capturas comparativas del juego fijé la respuesta de PokeAPI a Cubone desde el navegador para usar el mismo personaje. También probé rondas aleatorias con la API habitual. Las pruebas de altura reducida simulan el espacio que ocuparía el teclado. Quedan pendientes la ejecución en dispositivos nativos, el teclado real, los lectores de pantalla, las vibraciones y la aprobación del usuario.

## Continuidad visual

Las tres propuestas son decisiones de esta revisión. Los fondos de paisaje y cielo son composiciones propias en SVG. El inicio anticipa el escenario del juego con el mismo componente nocturno. Las ilustraciones remotas proceden de las rutas de PokeAPI que PokéKit ya utiliza, con el mismo formato de imagen que las fichas. Los datos de estadísticas y debilidades se obtienen con los servicios existentes. Las capturas documentan la interfaz en uso. Se mantienen el idioma, la marca, los cuatro destinos, los temas y los recursos locales de tipos.

Playwright se usó como herramienta temporal de inspección, instalada en la carpeta de trabajo ignorada de Expo. La interfaz usa las dependencias del proyecto. El manifiesto, el archivo de bloqueo, la versión de Expo y el SDK coinciden con la revisión de partida.
