# EXP-003 · Valoración previa

Base `5f2b876` de `main`, rama local `exp-003/revision-pokekit`. Guardé las [capturas iniciales](antes/) antes de editar el producto. Usé la exportación web de Expo en Chromium con PokeAPI a 390 × 844, 320 × 568 y 320 × 480 píxeles CSS.

El encargo pide conservar las funciones y dejó la dirección visual abierta. Mi lectura es que los cuatro accesos se entienden de un vistazo. Los colores por tipo conectan bien la lista con la ficha. Conservaría la navegación, el idioma, los iconos, las ilustraciones, los dos temas y el tratamiento de las fichas. La comparación lado a lado y la silueta del juego ya ponen el foco en la tarea.

## Oportunidades observadas

1. **Resultados confiables.** Al buscar `a` y elegir Water, [la pantalla](antes/agua.png) anuncia 585 coincidencias, muestra dos y da la lista por terminada. El código aplica el tipo a la primera tanda, cuenta la búsqueda completa y desactiva la paginación combinada. Priorizaría resolver los criterios antes de paginar.
2. **Volver a explorar.** Con [Pikachu y Water](antes/vacio.png) la sugerencia pide cambiar el nombre aunque lo que excluye a Pikachu es el tipo. La fila horizontal puede ocultar selecciones. Mostraría los tipos activos, mejoraría el contraste de la selección y permitiría quitar los filtros conservando el texto. El campo también podría indicar que acepta números y reconocer el formato de las tarjetas.
3. **Inicio compacto.** [A 320 × 480](antes/bajo.png) el pie invade Compare y el último acceso queda cortado sin desplazamiento. [A 320 × 568](antes/compacto.png) apenas hay separación. Permitiría desplazar el contenido cuando haga falta. La descripción de Compare promete una batalla aunque la herramienta compara estadísticas y debilidades.

Estas prioridades son mi interpretación de las pruebas y de AI Design Method v0.2. La identidad existente ya orienta el diseño. Propongo una intervención localizada.
