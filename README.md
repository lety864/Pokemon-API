# Buscador Pokémon

## Descripción del Proyecto

Consumir la API https://pokeapi.co/api/v2/pokemon/${param}, donde param puede tomar el valor de "id" o "name" del pokemon.
Crear una interfaz que dé al usuario la opción de hacer la búsqueda por id de manera aleatoria (Considerar un rango del 1 al 150) o por nombre. Ejemplos:
- Búsqueda por id: https://pokeapi.co/api/v2/pokemon/132
- Búsqueda por nombre: https://pokeapi.co/api/v2/pokemon/ditto

Mostrar la ficha del pokémon con la información más representativa. Para la elaboración de la ficha puede hacer uso de bootstrap, materialize o cualquier otra librería externa, en su defecto elaborarla nativamente con HTML y CSS.
Colocar un botón para que despliegue más información detallada del pokémon (puede ser en un modal o una nueva página).
Colocar un botón para añadir el pokemon a una tabla, si el usuario así lo desea, se generará una fila dinámicamente por cada criatura añadida (Un máximo de 6). Sí el pokémon que se desea añadir ya existe en la tabla, éste no se insertará.

---

## Funciones del Componente

| Función | Descripción |
|---------|-------------|
| `constructor()` | Inicializa el componente con las propiedades iniciales: búsqueda vacía, sin pokémon seleccionado, equipo vacío y sin errores. |
| `createRenderRoot()` | Permite que los estilos de Bootstrap se apliquen correctamente dentro del componente LitElement. |
| `actualizarBusqueda(event)` | Captura el valor del input del usuario y lo almacena en la propiedad `buscar` para usarlo en las búsquedas. |
| `buscarPokemon()` | Realiza la búsqueda de un pokémon en la API usando el parámetro ingresado (nombre o ID). Valida la entrada, maneja errores y muestra un indicador de carga. |
| `buscarAleatorio()` | Genera un ID aleatorio entre 1 y 150 y ejecuta la búsqueda automáticamente con ese ID. |
| `cambiarDetalles()` | Alterna la visibilidad de la información detallada del pokémon (tipos, habilidades, experiencia base). |
| `agregarAlequipo()` | Añade el pokémon actual al equipo si cumple las condiciones: no está duplicado y el equipo tiene menos de 6 pokémon. |
| `eliminarPokemon(id)` | Remueve un pokémon específico del equipo basándose en su ID. |
| `renderDetalles()` | Genera el HTML para mostrar la información detallada del pokémon (experiencia base, tipos y habilidades) si está activada la visualización. |
| `renderPokemon()` | Genera la tarjeta del pokémon con su imagen, nombre, ID, altura, peso y botones para ver detalles y agregarlo al equipo. |
| `renderTabla()` | Genera la tabla dinámica que muestra todos los pokémon del equipo con su información y botión para eliminarlos. |
| `render()` | Renderiza la interfaz completa del componente incluyendo el campo de búsqueda, botones, tarjeta del pokémon y tabla del equipo. |

---

## Tecnologías Utilizadas

- **LitElement**: Framework para crear componentes web reutilizables
- **PokeAPI**: API REST para obtener datos de pokémon
- **Bootstrap**: Framework CSS para los estilos
- **JavaScript ES6+**: Lenguaje de programación

## Cómo Usar

1. Abre `index.html` en tu navegador
2. Ingresa el nombre o ID de un pokémon en el campo de búsqueda
3. Haz clic en "Buscar" o usa el botón "Aleatorio" para una búsqueda aleatoria
4. Visualiza los detalles del pokémon y agrégalo a tu equipo si deseas
5. Gestiona tu equipo de hasta 6 pokémon
