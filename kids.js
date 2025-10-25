import { gsap } from 'gsap';

const frames = document.querySelectorAll('.photo-frame');

gsap.from(frames, {
    y: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: 'power2.out',
    scrollTrigger: {
        trigger: '.photo-gallery',
        start: 'top center'
    }
});

const photoPlaceholders = document.querySelectorAll('.photo-placeholder');

photoPlaceholders.forEach(placeholder => {
    placeholder.addEventListener('click', () => {
        alert('Funcionalidad para agregar fotos estará disponible próximamente');
    });
});

const prayerForm = document.getElementById('prayerRequestForm');

prayerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        childName: document.getElementById('childName').value,
        parentName: document.getElementById('parentName').value,
        prayerNeed: document.getElementById('prayerNeed').value
    };

    const mailtoLink = `mailto:alavrezrodriguezezequiel@gmail.com?subject=Petición de Oración - ${formData.childName}&body=Nombre del niño: ${formData.childName}%0D%0ANombre del padre/madre: ${formData.parentName}%0D%0ANecesidad de oración: ${formData.prayerNeed}`;

    window.location.href = mailtoLink;
    
    prayerForm.reset();
});