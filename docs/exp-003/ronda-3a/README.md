# PokéKit · EXP-003 · Ronda 3A

Tomé como referencia la ronda 2 y las observaciones de la prueba en el teléfono. Las capturas de la izquierda son de la versión web al empezar esta ronda. A la derecha se ve el mismo caso después de los ajustes.

## Una ficha que se mantiene estable al cargar

Separé la especie y la forma en dos niveles de lectura. El título reserva el mismo espacio con un nombre corto y con los tres nombres largos. La Pokébola, los tipos y la ilustración comparten las mismas referencias de posición durante la carga y con los datos visibles. El botón de las dos flechas permite comparar desde la ficha.

| Antes | Después |
| --- | --- |
| ![Carga con la Pokébola arriba](antes/skeleton.png) | ![Carga con la Pokébola junto a la ilustración](despues/cargando.png) |
| ![El título desplaza la ilustración](antes/ficha.png) | ![El nombre completo ocupa dos niveles](despues/detalle.png) |

Para comprobar el salto, demoré la respuesta de la ficha y medí la posición en el navegador. A 320 px de ancho, la Pokébola ocupó 220 × 220 px desde (100, 136) en ambas etapas. La ilustración cargada ocupó 180 × 180 px desde (70, 166) en los cuatro casos. La silueta dentro de ese espacio depende de cada dibujo.

| A 320 px | Carga | Ficha | Pokédex |
| --- | --- | --- | --- |
| #0001 · Control | [Carga](despues/mini-carga-0001.png) | [Ficha](despues/mini-ficha-0001.png) | [Tarjeta](despues/mini-lista-0001.png) |
| #0925 | [Carga](despues/mini-carga-0925.png) | [Ficha](despues/mini-ficha-0925.png) | [Tarjeta](despues/mini-lista-0925.png) |
| #0931 | [Carga](despues/mini-carga-0931.png) | [Ficha](despues/mini-ficha-0931.png) | [Tarjeta](despues/mini-lista-0931.png) |
| #0982 | [Carga](despues/mini-carga-0982.png) | [Ficha](despues/mini-ficha-0982.png) | [Tarjeta](despues/mini-lista-0982.png) |

## Comparar desde donde elegís

En Pokédex y Favoritos, **Compare** abre el comparador con el Pokémon elegido en A. Tocar la tarjeta abre el detalle y el corazón gestiona el favorito. Cada acción tiene su propio botón y nombre accesible. Las tarjetas pueden crecer una línea para mostrar la forma completa.

| Antes | Después |
| --- | --- |
| ![Resultado de la búsqueda por número](antes/card.png) | ![Resultado con forma completa y acceso al comparador](despues/busqueda.png) |
| ![Favoritos con nombres recortados](antes/favoritos.png) | ![Tres nombres completos y acción Compare](despues/favoritos.png) |

[Los tres favoritos a 320 px](despues/mini-favoritos.png) · [Elegir desde Favoritos](despues/desde-favoritos.png) · [Duelo iniciado en la ficha](despues/desde-ficha.png)

Probé los tres puntos de entrada, elegí el segundo por número y desde **From favorites**, lo quité y lo reemplacé. Las sugerencias excluyen el Pokémon ya elegido. Volver desde el comparador recuperó la búsqueda por número. También abrí el comparador directamente con un ID válido y con cero, y probé las parejas rápidas, el gráfico y la tabla.

## Comparador

Las tarjetas muestran los tipos con íconos. Verifiqué los nombres de los cuatro íconos en el árbol de accesibilidad de Chromium. La leyenda mantiene cada marcador junto a su texto en una línea y recorta el final si hace falta. Arriba se conserva el nombre completo. En [debilidades](despues/debilidades.png) cada ícono sigue acompañado por su nombre. [Duelo a 320 px](despues/duelo-mini.png)

| Antes | Después |
| --- | --- |
| ![El segundo marcador queda encima del nombre](antes/duelo.png) | ![Dos marcadores alineados y los nombres completos en las tarjetas](despues/duelo.png) |

## Volver a los filtros

Cuando la cabecera sale de la vista, **↑ Filters** vuelve a la búsqueda, los tipos y la flecha de navegación. Desaparece al subir. Al probarlo con `a` y **Water**, se conservaron la consulta, el tipo y los [94 resultados](despues/regreso.png). También probé el regreso tras avanzar 4700 px en la lista completa.

| Antes | Después |
| --- | --- |
| ![Lista sin acceso a la cabecera](antes/lista.png) | ![Acceso temporal a los filtros](despues/profundo.png) |

## Juego e inicio

Centré el nombre y el alcance de cada dificultad dentro del selector. A 360 px, los centros verticales de ambos textos coincidieron con el centro de los controles de 44 px al elegir [Easy](despues/juego-360.png) y [Hard](despues/dificil.png). También probé revelar la respuesta. Quité los segmentos aislados y las constelaciones del fondo compartido. Conservé la luna, la órbita, los puntos de luz, las estrellas y las nubes. La silueta cambia con cada partida.

| Antes | Después |
| --- | --- |
| ![Selector alto y trazos en el cielo](antes/juego.png) | ![Selector centrado y cielo despejado](despues/juego.png) |
| ![Acceso al juego en inicio](antes/inicio-mini.png) | ![Fondo simplificado en el inicio compacto](despues/inicio-mini.png) |

## Alcance de la comprobación

Probé la exportación web en Chromium con datos de PokéAPI, temas claro y oscuro y anchos de 320, 360 y 380 px. TypeScript pasó y Expo exportó web, Android e iOS. ESLint informó dos advertencias previas de dependencias de efectos en PokémonTabs y StatBar.

Quedan para validación en dispositivo las áreas seguras, el aumento del tamaño de letra y la lectura con TalkBack o VoiceOver. Las exportaciones móviles comprueban el empaquetado. La evaluación visual y de uso de esta ronda queda abierta a tu devolución.
