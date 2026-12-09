import * as THREE from 'three';

const container = document.getElementById('webgl-container');

// 1. ESCENA
const scene = new THREE.Scene();
// El fondo ahora se maneja desde el CSS (body), pero dejamos la escena transparente para ver el fondo oscuro
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
container.appendChild(renderer.domElement);

// 2. LUCES (Para que los objetos brillen)
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xd946ef, 2, 20); // Luz Rosa Neón
pointLight.position.set(2, 3, 4);
scene.add(pointLight);

const pointLight2 = new THREE.PointLight(0x8b5cf6, 2, 20); // Luz Morada
pointLight2.position.set(-3, -2, 2);
scene.add(pointLight2);

// 3. OBJETOS FLOTANTES (Cristales Mágicos)
const objects = [];

// Función para crear formas geométricas
function createFloatingShape(geometryType, color, x, y, z, size) {
    const geometry = new THREE[geometryType](); // Puede ser OctahedronGeometry, TorusGeometry, etc.
    const material = new THREE.MeshStandardMaterial({
        color: color,
        wireframe: true, // Efecto de red/cristal
        emissive: color,
        emissiveIntensity: 0.5
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.scale.set(size, size, size);
    scene.add(mesh);
    objects.push(mesh); // Guardamos para animarlo después
}

// Creamos varias formas dispersas por la pantalla
createFloatingShape('OctahedronGeometry', 0xd946ef, -3, 1, 0, 1.2); // Rosa
createFloatingShape('IcosahedronGeometry', 0x8b5cf6, 3, -1, -2, 1.5); // Morado
createFloatingShape('TorusGeometry', 0xd946ef, 2, 2, -4, 1); // Rosa
createFloatingShape('TetrahedronGeometry', 0x8b5cf6, -2, -2, -1, 0.8); // Morado

// 4. PARTÍCULAS (Estrellas mágicas)
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 700;
const posArray = new Float32Array(particlesCount * 3);

for(let i = 0; i < particlesCount * 3; i++) {
    // Dispersamos las partículas en un rango de -10 a 10
    posArray[i] = (Math.random() - 0.5) * 15;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
const particlesMaterial = new THREE.PointsMaterial({
    size: 0.05,
    color: 0xd946ef, // Color rosa para las estrellitas
    transparent: true,
    opacity: 0.8
});
const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// 5. ANIMACIÓN
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    // Rotar y flotar los cristales suavemente
    objects.forEach((obj, index) => {
        obj.rotation.x = elapsedTime * 0.2 * (index % 2 === 0 ? 1 : -1);
        obj.rotation.y = elapsedTime * 0.3;
        // Efecto de flotación (sube y baja)
        obj.position.y += Math.sin(elapsedTime * 2 + index) * 0.005; 
    });

    // Rotar todo el campo de partículas
    particlesMesh.rotation.y = elapsedTime * 0.05;

    renderer.render(scene, camera);
}

animate();

// 6. RESPONSIVE
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});