// JavaScript ini hanya untuk interaksi dasar.
// Logika game FPS yang sesungguhnya sangat kompleks.

const joystickKnob = document.getElementById('joystick-knob');
const shootButton = document.getElementById('shoot-button');
const scopeButton = document.getElementById('scope-button');

// Logika pergerakan joystick (hanya visual)
let isDragging = false;
let startX, startY;

joystickKnob.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
});

document.addEventListener('mouseup', () => {
    isDragging = false;
    joystickKnob.style.transform = `translate(0, 0)`;
});

document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - startX;
    const deltaY = e.clientY - startY;

    // Batasan pergerakan joystick
    const maxDistance = 30;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    if (distance > maxDistance) {
        const ratio = maxDistance / distance;
        joystickKnob.style.transform = `translate(${deltaX * ratio}px, ${deltaY * ratio}px)`;
    } else {
        joystickKnob.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
    }
});

// Logika untuk tombol tembak dan scope
shootButton.addEventListener('click', () => {
    alert('Tembak!');
    // Di sini Anda akan menambahkan logika menembak
});

scopeButton.addEventListener('click', () => {
    alert('Scope!');
    // Di sini Anda akan menambahkan logika untuk membidik
});