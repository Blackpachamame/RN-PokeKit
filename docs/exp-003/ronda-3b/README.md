# PokéKit · EXP-003 · Ronda 3B

Cada par muestra la misma pantalla antes y después en Chromium. Las capturas de la ficha usan el mismo Pokémon, tema y ancho para que se puedan comparar las dos versiones.

## Inicio

La línea aparecía en el borde derecho cuando el ancho de la ilustración quedaba entre dos píxeles. Extendí el fondo un punto dentro del recorte de la tarjeta. Revisé el borde a 360, 375, 380, 393 y 412 px de ancho. Esta corrección tiene su propio commit.

| Antes | Después |
| --- | --- |
| ![Borde de la tarjeta del juego](antes/inicio.png) | ![La nube llega hasta el borde de la tarjeta](despues/inicio.png) |

## Pokédex y Favoritos

Quería poder recorrer una lista de nombres y tipos sin que cambiara la posición de la ilustración de una tarjeta a otra. Reservé dos líneas para el nombre y la forma. El tipo tiene ícono y texto, y el color se concentra detrás del dibujo. El corazón, Compare y la apertura de la ficha mantienen sus propias áreas táctiles.

| Antes | Después |
| --- | --- |
| ![Pokédex con íconos de tipo](antes/pokedex.png) | ![Ilustraciones más grandes y tipos con nombre](despues/pokedex.png) |
| ![Favoritos de alturas distintas](antes/nombres.png) | ![Nombres completos alineados a 320 px](despues/nombres.png) |

A 320 px de ancho, con el tamaño de letra predeterminado, las tarjetas de Bulbasaur y las formas #0925, #0931 y #0982 pasaron de 116 y 134 px a **136 px en los cuatro casos**. La altura mínima permite que el contenido crezca si se amplía la letra. Se ven menos tarjetas cortas por pantalla.

### Espera, descarga y error

Dibujé la Pokébola roja y blanca con formas locales. La marca de agua usa la imagen que ya tenía el proyecto. El fundido de 220 ms se inicia cuando la ilustración está lista y respeta la preferencia del sistema de reducir el movimiento. Ante un error, la tarjeta muestra un ícono y **No image** e incluye la indisponibilidad de la imagen en el nombre accesible.

| Descarga en espera | Descarga completada |
| --- | --- |
| ![Dos descargas demoradas y un fallo simulado](despues/espera.png) | ![Dos ilustraciones cargadas y el error de Ivysaur visible](despues/carga.png) |

En Chromium demoré las imágenes de Bulbasaur y Venusaur y forcé un error en la de Ivysaur. Medí la opacidad de Bulbasaur en cada cuadro, de 0 a 1, y comprobé que se conservaron las dimensiones y la posición de la ilustración. Abrí la ficha de Ivysaur desde la tarjeta con error y comprobé el aviso en el árbol de accesibilidad del navegador.

## Stats

El gráfico muestra la distribución de las seis estadísticas y el total base. Comparte el orden de los ejes con el comparador. La escala del gráfico se adapta al máximo del Pokémon y se indica al pie. **Values** conserva las barras con escala fija y los valores exactos. Si falta una estadística, hay poco ancho o la letra es grande, se muestra la lista.

| Antes | Después |
| --- | --- |
| ![Barras de Bulbasaur](antes/stats.png) | ![Total y gráfico con las seis cifras de Bulbasaur](despues/stats.png) |
| ![Pikachu en modo oscuro](antes/stats-oscuro.png) | ![Distribución de Pikachu con Velocidad destacada](despues/stats-oscuro.png) |

[Ver los mismos datos de Pikachu con barras](despues/valores.png)

## Moves

Reuní tipo, categoría y nivel junto al nombre. Las columnas de potencia, precisión y PP tienen etiquetas y valores alineados. Un guion representa un dato ausente. Los filtros muestran las categorías disponibles para cada Pokémon. El contador se refiere a los movimientos que recibió la ficha, con el límite anterior de hasta 20 y el orden de aprendizaje de la app.

| Antes | Después |
| --- | --- |
| ![Movimientos de Bulbasaur con métricas representadas por símbolos](antes/moves.png) | ![Movimientos de Bulbasaur con métricas rotuladas](despues/moves.png) |
| ![Movimientos de Pikachu en modo oscuro](antes/moves-oscuro.png) | ![Lista con categorías y contador en modo oscuro](despues/moves-oscuro.png) |

[Ver los ataques especiales de Pikachu](despues/filtro.png)

## Cabecera y About

Conservé la ilustración central, los colores de tipo, el número, el nombre completo, los tipos y los accesos de la cabecera. Ajusté el contraste detrás del título y en la pestaña activa. La marca de agua sigue compartiendo posición con la pantalla de carga. En About, la categoría presenta la descripción y el peso y la altura forman un solo bloque. Así entran las habilidades y las debilidades antes de desplazarse.

| Antes | Después |
| --- | --- |
| ![Cabecera y descripción de Bulbasaur](antes/about.png) | ![Categoría como título y medidas agrupadas](despues/about.png) |
| ![Nombre largo y tipos de la forma #0931](antes/forma.png) | ![Nombre completo y cabecera con contraste reforzado](despues/forma.png) |

## Pruebas y alcance

- Con la búsqueda `a` y Water quedaron [94 resultados](despues/agua.png). Al usar el regreso a los filtros se conservaron el texto y el tipo. Probé quitar el tipo y volver desde una ficha a la búsqueda por número.
- Guardé y quité favoritos, abrí [una comparación](despues/comparar.png) desde Favoritos y recorrí las tres pestañas y la [cadena de evolución](despues/evoluciones.png).
- Confirmé los seis valores y el total de Bulbasaur, 318. En Moves conté 7 físicos, 3 especiales y 9 de estado. Al volver a All reaparecieron los 19.
- Probé ambos temas en Chromium con anchos de 320, 360 y 380 px. Verifiqué TypeScript, ESLint en los archivos de la ronda y las exportaciones de Expo para web, Android e iOS.
- La revisión visual y las interacciones corresponden a la versión web. Queda pendiente la validación en equipos físicos, con lector de pantalla y con la escala de texto del sistema ampliada.
