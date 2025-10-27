# Proyecto Three.js - Animación 3D

Un proyecto sencillo de animación 3D utilizando la librería Three.js que muestra cubos rotando y orbitando en el espacio 3D.

## Características

- **6 cubos coloridos** que orbitan alrededor de un cubo central
- **Animación continua** con rotación y movimiento orbital
- **Interactividad con el mouse** - mueve el mouse para controlar la cámara
- **Controles de teclado**:
  - `W` - Alternar entre modo sólido y wireframe
  - `R` - Reiniciar posiciones de los cubos
- **Iluminación realista** con luces ambientales y direccionales
- **Diseño responsivo** que se adapta al tamaño de la ventana

## Cómo usar

1. Abre el archivo `index.html` en tu navegador web
2. Los cubos comenzarán a animarse automáticamente
3. Mueve el mouse para cambiar la perspectiva de la cámara
4. Usa las teclas W y R para interactuar con la animación

## Estructura del proyecto

- `index.html` - Archivo HTML principal
- `style.css` - Estilos CSS para la interfaz
- `main.js` - Lógica principal de Three.js y animaciones

## Tecnologías utilizadas

- **Three.js** - Librería de JavaScript para gráficos 3D
- **HTML5** - Estructura de la página
- **CSS3** - Estilos y efectos visuales
- **JavaScript ES6+** - Lógica de programación

## Conceptos de Three.js implementados

- **Scene** - Escena 3D contenedora
- **Camera** - Cámara perspectiva para visualización
- **Renderer** - Motor de renderizado WebGL
- **Geometry** - Geometría de los objetos (BoxGeometry)
- **Material** - Materiales con diferentes propiedades
- **Mesh** - Objetos 3D combinando geometría y material
- **Lighting** - Sistema de iluminación (AmbientLight, DirectionalLight)
- **Animation Loop** - Bucle de animación con requestAnimationFrame
- **Event Handling** - Manejo de eventos de mouse y teclado

## Personalización

Puedes modificar fácilmente:
- Colores de los cubos en el array `colors`
- Velocidad de rotación cambiando los valores de incremento
- Posiciones orbitales modificando los cálculos de ángulo
- Tamaños de los cubos ajustando los parámetros de `BoxGeometry`
- Efectos de iluminación modificando las propiedades de las luces

¡Disfruta explorando el mundo 3D con Three.js!
