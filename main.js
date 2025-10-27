// Variables globales
let scene, camera, renderer, cubes = [];
let animationId;

// Inicializar la escena
function init() {
    // Crear la escena
    scene = new THREE.Scene();
    
    // Crear la cámara
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;
    
    // Crear el renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0); // Transparente
    document.body.appendChild(renderer.domElement);
    
    // Crear geometría y material para los cubos
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    
    // Crear múltiples cubos con diferentes colores
    const colors = [0xff6b6b, 0x4ecdc4, 0x45b7d1, 0x96ceb4, 0xfeca57, 0xff9ff3];
    
    for (let i = 0; i < 6; i++) {
        const material = new THREE.MeshBasicMaterial({ 
            color: colors[i],
            wireframe: false,
            transparent: true,
            opacity: 0.8
        });
        
        const cube = new THREE.Mesh(geometry, material);
        
        // Posicionar los cubos en un círculo
        const angle = (i / 6) * Math.PI * 2;
        cube.position.x = Math.cos(angle) * 3;
        cube.position.y = Math.sin(angle) * 3;
        cube.position.z = Math.sin(i) * 2;
        
        // Agregar rotación inicial aleatoria
        cube.rotation.x = Math.random() * Math.PI;
        cube.rotation.y = Math.random() * Math.PI;
        
        scene.add(cube);
        cubes.push(cube);
    }
    
    // Agregar iluminación
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);
    
    // Agregar un cubo central más grande
    const centralGeometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
    const centralMaterial = new THREE.MeshPhongMaterial({ 
        color: 0xffffff,
        shininess: 100,
        transparent: true,
        opacity: 0.9
    });
    const centralCube = new THREE.Mesh(centralGeometry, centralMaterial);
    centralCube.position.set(0, 0, 0);
    scene.add(centralCube);
    cubes.push(centralCube);
    
    // Manejar redimensionamiento de ventana
    window.addEventListener('resize', onWindowResize, false);
    
    // Iniciar la animación
    animate();
}

// Función de animación
function animate() {
    animationId = requestAnimationFrame(animate);
    
    // Rotar cada cubo
    cubes.forEach((cube, index) => {
        cube.rotation.x += 0.01;
        cube.rotation.y += 0.01;
        
        // Hacer que los cubos orbiten alrededor del centro
        if (index < 6) {
            const time = Date.now() * 0.001;
            const angle = (index / 6) * Math.PI * 2 + time * 0.5;
            cube.position.x = Math.cos(angle) * 3;
            cube.position.y = Math.sin(angle) * 3;
            cube.position.z = Math.sin(time + index) * 2;
        }
    });
    
    // Rotar la cámara ligeramente
    camera.position.x = Math.sin(Date.now() * 0.0005) * 0.5;
    camera.position.y = Math.cos(Date.now() * 0.0003) * 0.3;
    camera.lookAt(scene.position);
    
    renderer.render(scene, camera);
}

// Manejar redimensionamiento de ventana
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Agregar interactividad con el mouse
function addMouseInteraction() {
    const mouse = new THREE.Vector2();
    
    function onMouseMove(event) {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        
        // Mover la cámara basándose en la posición del mouse
        camera.position.x = mouse.x * 2;
        camera.position.y = mouse.y * 2;
        camera.lookAt(scene.position);
    }
    
    window.addEventListener('mousemove', onMouseMove, false);
}

// Función para cambiar el modo de visualización
function toggleWireframe() {
    cubes.forEach(cube => {
        cube.material.wireframe = !cube.material.wireframe;
    });
}

// Agregar controles de teclado
function addKeyboardControls() {
    document.addEventListener('keydown', (event) => {
        switch(event.key) {
            case 'w':
            case 'W':
                toggleWireframe();
                break;
            case 'r':
            case 'R':
                // Reiniciar posiciones
                cubes.forEach((cube, index) => {
                    if (index < 6) {
                        const angle = (index / 6) * Math.PI * 2;
                        cube.position.x = Math.cos(angle) * 3;
                        cube.position.y = Math.sin(angle) * 3;
                        cube.position.z = Math.sin(index) * 2;
                    }
                });
                break;
        }
    });
}

// Inicializar todo cuando la página esté cargada
window.addEventListener('load', () => {
    init();
    addMouseInteraction();
    addKeyboardControls();
    
    // Mostrar instrucciones
    console.log('Controles:');
    console.log('W - Alternar modo wireframe');
    console.log('R - Reiniciar posiciones');
    console.log('Mover el mouse para controlar la cámara');
});

// Limpiar recursos al cerrar la página
window.addEventListener('beforeunload', () => {
    if (animationId) {
        cancelAnimationFrame(animationId);
    }
    if (renderer) {
        renderer.dispose();
    }
});
