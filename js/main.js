const scene = document.querySelector('a-scene');

// Create the Sun
const sun = document.createElement('a-entity');
sun.setAttribute('gltf-model', 'assets/models/sun.glb');
sun.setAttribute('position', '0 1 -5');
sun.setAttribute('scale', '2 2 2');
scene.appendChild(sun);

// Create Earth
const earth = document.createElement('a-entity');
earth.setAttribute('gltf-model', 'assets/models/earth.glb');
earth.setAttribute('position', '3 1 -5');
earth.setAttribute('scale', '1 1 1');
scene.appendChild(earth);

// Create Moon
const moon = document.createElement('a-entity');
moon.setAttribute('gltf-model', 'assets/models/moon.glb');
moon.setAttribute('position', '0.5 0.5 0');
moon.setAttribute('scale', '0.5 0.5 0.5');
earth.appendChild(moon);

// Animation for Earth orbiting the Sun
let earthAngle = 0;
const earthOrbitRadius = 3;
const earthOrbitSpeed = 0.01;

function animate() {
    earthAngle += earthOrbitSpeed;
    earth.setAttribute('position', `${Math.cos(earthAngle) * earthOrbitRadius} 1 ${Math.sin(earthAngle) * earthOrbitRadius - 5}`);
    moon.setAttribute('position', `${Math.cos(earthAngle * 2) * 0.5} 0.5 ${Math.sin(earthAngle * 2) * 0.5}`);
    requestAnimationFrame(animate);
}

animate();