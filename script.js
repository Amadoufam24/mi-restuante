// ============================================
// NAVIGATION FUNCTIONALITY
// ============================================

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Header scroll effect
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Active navigation link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function activateNavLink() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', activateNavLink);

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerOffset = 100;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// MENU CATEGORY TOGGLE
// ============================================
const menuCategoryBtns = document.querySelectorAll('.menu-category-btn');
const menuCategoryContents = document.querySelectorAll('.menu-category-content');

menuCategoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons and contents
        menuCategoryBtns.forEach(b => b.classList.remove('active'));
        menuCategoryContents.forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Show corresponding content
        const category = btn.getAttribute('data-category');
        const content = document.getElementById(category);
        if (content) {
            content.classList.add('active');
        }
    });
});

// ============================================
// BOOKING FORM HANDLING
// ============================================
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
    // Set minimum date to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(bookingForm);
        const bookingData = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            date: formData.get('date'),
            time: formData.get('time'),
            guests: formData.get('guests'),
            notes: formData.get('notes')
        };
        
        // Validate form
        if (!bookingData.name || !bookingData.email || !bookingData.phone || 
            !bookingData.date || !bookingData.time || !bookingData.guests) {
            alert('Por favor, completa todos los campos requeridos.');
            return;
        }
        
        // Validate date is not in the past
        const selectedDate = new Date(bookingData.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            alert('Por favor, selecciona una fecha válida (hoy o en el futuro).');
            return;
        }
        
        // Simulate form submission
        console.log('Reserva enviada:', bookingData);
        
        // Show success message
        alert(`¡Reserva confirmada!\n\nGracias ${bookingData.name}, tu reserva para ${bookingData.guests} personas el ${bookingData.date} a las ${bookingData.time} ha sido registrada. Te contactaremos pronto para confirmar.`);
        
        // Reset form
        bookingForm.reset();
        
        // In a real application, you would send this data to a server
        // Example:
        // fetch('/api/bookings', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(bookingData)
        // })
        // .then(response => response.json())
        // .then(data => {
        //     alert('Reserva confirmada!');
        //     bookingForm.reset();
        // })
        // .catch(error => {
        //     alert('Error al procesar la reserva. Por favor, intenta de nuevo.');
        // });
    });
}

// ============================================
// CONTACT FORM HANDLING
// ============================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const contactData = {
            name: contactForm.querySelector('input[type="text"]').value,
            email: contactForm.querySelector('input[type="email"]').value,
            subject: contactForm.querySelectorAll('input[type="text"]')[1].value,
            message: contactForm.querySelector('textarea').value
        };
        
        // Validate form
        if (!contactData.name || !contactData.email || !contactData.subject || !contactData.message) {
            alert('Por favor, completa todos los campos.');
            return;
        }
        
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(contactData.email)) {
            alert('Por favor, ingresa un email válido.');
            return;
        }
        
        // Simulate form submission
        console.log('Mensaje enviado:', contactData);
        
        // Show success message
        alert(`¡Mensaje enviado!\n\nGracias ${contactData.name}, tu mensaje ha sido recibido. Te responderemos pronto a ${contactData.email}.`);
        
        // Reset form
        contactForm.reset();
        
        // In a real application, you would send this data to a server
        // Example:
        // fetch('/api/contact', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(contactData)
        // })
        // .then(response => response.json())
        // .then(data => {
        //     alert('Mensaje enviado!');
        //     contactForm.reset();
        // })
        // .catch(error => {
        //     alert('Error al enviar el mensaje. Por favor, intenta de nuevo.');
        // });
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.dish-card, .story-card, .menu-item, .contact-card');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ============================================
// LOADING ANIMATION
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('es-ES', options);
}

// Format time for display
function formatTime(timeString) {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}

// ============================================
// CONSOLE WELCOME MESSAGE
// ============================================
console.log('%c🍽️ Bienvenido a Feliciano Restaurant 🍽️', 'color: #c9a961; font-size: 20px; font-weight: bold;');
console.log('%cDesarrollado con ❤️ para una experiencia culinaria inolvidable', 'color: #666; font-size: 12px;');

