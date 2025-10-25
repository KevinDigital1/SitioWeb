import { gsap } from 'gsap';

let lastScroll = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > lastScroll) {
        gsap.to(header, { y: '-100%', duration: 0.3 });
    } else {
        gsap.to(header, { y: '0%', duration: 0.3 });
    }
    
    lastScroll = currentScroll;
});

document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.cta-button, .submit-button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            gsap.to(button, { scale: 1.05, duration: 0.3 });
        });
        
        button.addEventListener('mouseleave', () => {
            gsap.to(button, { scale: 1, duration: 0.3 });
        });
    });

    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(link, { color: '#ffd700', duration: 0.3 });
        });
        
        link.addEventListener('mouseleave', () => {
            gsap.to(link, { color: 'var(--text-dark)', duration: 0.3 });
        });
    });

    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, { y: -10, duration: 0.3 });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, { y: 0, duration: 0.3 });
        });
    });

    gsap.from('.logo', {
        opacity: 0,
        x: -50,
        duration: 1,
        ease: 'power2.out'
    });

    gsap.from('nav ul li', {
        opacity: 0,
        y: -20,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.3,
        ease: 'power2.out'
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
});

const sections = document.querySelectorAll('section');

const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            gsap.to(entry.target, {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power2.out'
            });
            
            if (entry.target.classList.contains('about')) {
                const cards = entry.target.querySelectorAll('.mission-card');
                gsap.from(cards, {
                    opacity: 0,
                    y: 50,
                    duration: 0.8,
                    stagger: 0.2,
                    delay: 0.3,
                    ease: 'power2.out'
                });
            }
        }
    });
}, observerOptions);

sections.forEach(section => {
    gsap.set(section, {
        opacity: 0,
        y: 50
    });
    observer.observe(section);
});

document.querySelectorAll('.mission-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card, { 
            y: -10, 
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(card, { 
            y: 0, 
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});