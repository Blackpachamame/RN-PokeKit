# EXP-003 · Revisión de PokéKit

Opté por conservar los cuatro accesos y la estética de las fichas. El cambio de mayor impacto está en la Pokédex. Al combinar texto y tipo, ahora se puede recorrer la lista completa y volver a ampliar la búsqueda sin perder lo escrito.

[Valoración guardada antes de editar](valoracion-inicial.md) · [Capturas iniciales](antes/) · [Capturas finales](despues/)

## Buscar y filtrar

Con `a` y Water, la Pokédex contaba las 585 coincidencias de texto y aplicaba el tipo solo a las primeras 20. Después de Wartortle y Blastoise aparecía el mensaje de fin. Ahora la búsqueda y los tipos se aplican al índice completo antes de pedir las fichas en tandas de 20. El contador y la lista usan el mismo conjunto de identificadores. Al recorrerla encontré los **94 de 94** que coincidían en PokeAPI durante la prueba.

| Antes | Después |
| --- | --- |
| ![Dos fichas y fin de lista](antes/agua.png) | ![94 coincidencias, con Poliwag y Poliwrath a continuación](despues/agua.png) |

Los tipos conservan sus colores e iconos. La selección incorpora una marca y un fondo de alto contraste en ambos temas. El resumen nombra los tipos aunque queden fuera de la fila visible. Al seleccionar varios, cuenta una sola vez cada Pokémon que pertenece a cualquiera de ellos. **Clear types** conserva la consulta. [Dos tipos a 320 px](despues/dos-tipos.png) · [Modo oscuro](despues/oscuro.png)

El campo indica que admite nombres y números. Reconoce el formato de la tarjeta, por ejemplo `#0007`. Los índices de tipos se descargan al elegirlos y se reutilizan durante la visita. Una respuesta tardía se descarta si cambió la búsqueda. Ante un fallo de red en los resultados filtrados se puede reintentar la carga.

## Cuando el filtro oculta el resultado

Pikachu queda afuera de Water. La pantalla identifica el tipo que restringe la búsqueda y **Search all types** vuelve a buscar el mismo texto en toda la Pokédex. Si solo hay texto, el botón permite limpiarlo. [Pikachu tras quitar Water](despues/recuperado.png)

| Antes | Después |
| --- | --- |
| ![Sugerencia de cambiar el nombre](antes/vacio.png) | ![Acción para buscar en todos los tipos](despues/vacio.png) |

## Inicio en una pantalla pequeña

En 320 × 480 el pie de página tapaba Compare. Reduje el espacio interior de las tarjetas cuando el ancho o la altura son limitados. La pantalla admite desplazamiento y los cuatro accesos entran en esta prueba. Añadí respuesta visual al pulsar y cambié la descripción de Compare para anticipar las estadísticas y debilidades que muestra. [Final del desplazamiento](despues/bajo-fin.png)

| Antes | Después |
| --- | --- |
| ![Compare recortado y pie superpuesto](antes/bajo.png) | ![Cuatro tarjetas completas](despues/bajo.png) |

## Qué conservé

La portada ya ofrece cuatro rutas directas y la ficha permite reconocer al Pokémon por la ilustración y el color. Conservé la estructura, el inglés de la interfaz, las tarjetas con degradado, la navegación, los temas, la ficha, los favoritos, las reglas del juego y la comparación. Reutilicé el sistema de temas, los iconos, la API y las imágenes existentes. Las decisiones de intervención son mías. La valoración del usuario queda pendiente.

## Comprobaciones

Usé Playwright con Chromium sobre una exportación web local de Expo y los datos que solicita la app a PokeAPI. Las capturas principales son de 390 × 844 y las compactas de 320 × 568 o 320 × 480.

| Recorrido | Resultado observado |
| --- | --- |
| Búsqueda combinada | Comparé los identificadores al recorrer las cinco tandas de `a` y Water con los del índice del tipo, limitados a los 1025 de la app. Coincidieron los 94. Con Water o Fire verifiqué el total y los primeros 20. |
| Cambiar de criterio | Probé nombre con espacios y mayúsculas, número parcial y `#0007`, quitar tipos, limpiar texto y cambiar de consulta mientras llegaba una respuesta demorada. Se mantuvo la última búsqueda. |
| Fallos de red | Interrumpí una petición de tipo y una de ficha desde Playwright. En ambos casos el reintento recuperó los resultados. |
| Navegación | Abrí Compare tras desplazar el inicio compacto. Probé la segunda página de la lista general, abrí la ficha de Squirtle, recorrí sus tres pestañas y volví a la consulta. [Estadísticas](despues/stats.png) · [Movimientos](despues/movimientos.png) |
| Favoritos y tema | Comprobé alta, persistencia al recargar y baja de favoritos, además de la persistencia del tema oscuro. [Favoritos](despues/favoritos.png) · [Búsqueda en oscuro](despues/vacio-oscuro.png) |
| Comparador y juego | Comparé a Squirtle con Charmander. Probé ambas dificultades, revelar, fallar, acertar, avanzar y recargar para verificar el récord. |
| Código | Pasaron TypeScript, la exportación web y el empaquetado Android de Expo. ESLint terminó con cuatro avisos en archivos ajenos al cambio, tres de dependencias de efectos y uno en los tipos generados por Expo. |

La ejecución interactiva se limitó a Chromium con vistas móviles. El empaquetado Android comprueba la generación del paquete. Quedan pendientes las pruebas en dispositivos Android e iOS, el teclado nativo, la vibración, los lectores de pantalla y el gesto de tirar para actualizar. Los totales dependen de los datos de PokeAPI al momento de la consulta.
