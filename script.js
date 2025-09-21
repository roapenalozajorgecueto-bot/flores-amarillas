// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // Agregar interactividad adicional
    const flowers = document.querySelectorAll('.flower');
    const lamp = document.querySelector('.lamp');
    const lightEffect = document.querySelector('.light-effect');
    
    // Efecto de parpadeo cuando la lámpara se enciende
    setTimeout(() => {
        document.body.style.background = 'linear-gradient(135deg, #2c1810 0%, #3e2723 50%, #4e342e 100%)';
        document.body.style.transition = 'background 2s ease-out';
    }, 6000);
    
    // Efecto de brillo en los pétalos cuando se iluminan
    setTimeout(() => {
        flowers.forEach(flower => {
            const petals = flower.querySelectorAll('.petal');
            petals.forEach(petal => {
                petal.style.background = 'linear-gradient(45deg, #ffeb3b, #fff59d, #fffde7)';
                petal.style.transition = 'background 1s ease-out';
                petal.style.boxShadow = '0 4px 20px rgba(255, 235, 59, 1)';
            });
        });
    }, 6500);
    
    // Efecto de partículas de luz
    createLightParticles();
    
    // Sonido visual (efecto de onda)
    createSoundWaves();
});

// Crear partículas de luz
function createLightParticles() {
    const scene = document.querySelector('.scene');
    
    setTimeout(() => {
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'light-particle';
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: #ffeb3b;
                border-radius: 50%;
                top: 50%;
                left: 50%;
                opacity: 0;
                animation: particleFloat 3s ease-out ${i * 0.1}s forwards;
                pointer-events: none;
            `;
            
            // Posición aleatoria
            const angle = (Math.PI * 2 * i) / 20;
            const distance = 100 + Math.random() * 200;
            particle.style.transform = `translate(-50%, -50%) rotate(${angle}rad) translateX(${distance}px)`;
            
            scene.appendChild(particle);
        }
    }, 6500);
}

// Crear ondas de sonido visual
function createSoundWaves() {
    const scene = document.querySelector('.scene');
    
    setTimeout(() => {
        for (let i = 0; i < 3; i++) {
            const wave = document.createElement('div');
            wave.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                width: 100px;
                height: 100px;
                border: 2px solid rgba(255, 235, 59, 0.6);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                opacity: 0;
                animation: soundWave 2s ease-out ${i * 0.3}s forwards;
                pointer-events: none;
            `;
            scene.appendChild(wave);
        }
    }, 6200);
}

// Agregar animaciones CSS adicionales dinámicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes particleFloat {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0);
        }
        50% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
        }
    }
    
    @keyframes soundWave {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
        }
        50% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(3);
        }
    }
`;
document.head.appendChild(style);

// Efecto de mouse move para interactividad
document.addEventListener('mousemove', function(e) {
    const flowers = document.querySelectorAll('.flower');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    flowers.forEach((flower, index) => {
        const offsetX = (mouseX - 0.5) * 20 * (index + 1);
        const offsetY = (mouseY - 0.5) * 10 * (index + 1);
        flower.style.transform += ` translate(${offsetX}px, ${offsetY}px)`;
    });
});