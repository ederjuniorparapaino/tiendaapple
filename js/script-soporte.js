// FAQ Accordion - Funcionalidad de preguntas frecuentes
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            
            if (question) {
                question.addEventListener('click', () => {
                    // Cerrar otros items (opcional - comentar si quieres múltiples abiertos)
                    faqItems.forEach(otherItem => {
                        if (otherItem !== item && otherItem.classList.contains('active')) {
                            otherItem.classList.remove('active');
                        }
                    });
                    
                    // Toggle el item actual
                    item.classList.toggle('active');
                });
            }
        });
    }
});

// Formulario de contacto
const supportForm = document.getElementById('supportForm');

if (supportForm) {
    supportForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener valores
        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const telefono = document.getElementById('telefono').value;
        const asunto = document.getElementById('asunto').value;
        const mensaje = document.getElementById('mensaje').value;
        const terminos = document.getElementById('terminos').checked;
        
        // Validación básica
        if (!nombre || !email || !asunto || !mensaje) {
            alert('⚠️ Por favor, completa todos los campos obligatorios.');
            return;
        }
        
        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('⚠️ Por favor, ingresa un correo electrónico válido.');
            return;
        }
        
        // Validar términos
        if (!terminos) {
            alert('⚠️ Por favor, acepta los términos y condiciones.');
            return;
        }
        
        // Simular envío (en producción aquí iría fetch a backend)
        alert(`✅ ¡Gracias ${nombre}! Hemos recibido tu mensaje sobre "${asunto}". Te responderemos a ${email} en las próximas 24 horas.`);
        
        // Resetear formulario
        supportForm.reset();
    });
}

// Botones de guías (simular descarga o redirección)
const guideLinks = document.querySelectorAll('.guide-link');
if (guideLinks.length > 0) {
    guideLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const guideCard = link.closest('.guide-card');
            const guideTitle = guideCard ? guideCard.querySelector('h3').textContent : 'esta guía';
            alert(`📖 La guía "${guideTitle}" estará disponible próximamente. ¡Gracias por tu interés!`);
        });
    });
}

// Números de contacto - efecto click para copiar
const contactNumbers = document.querySelectorAll('.contact-item p');
if (contactNumbers.length > 0) {
    contactNumbers.forEach(number => {
        number.addEventListener('click', function() {
            const text = this.textContent;
            if (text.includes('@')) {
                // Es email
                navigator.clipboard.writeText(text).then(() => {
                    alert(`📧 Email "${text}" copiado al portapapeles`);
                }).catch(() => {
                    alert('⚠️ No se pudo copiar el email');
                });
            } else if (text.includes('+')) {
                // Es teléfono
                navigator.clipboard.writeText(text).then(() => {
                    alert(`📞 Número "${text}" copiado al portapapeles`);
                }).catch(() => {
                    alert('⚠️ No se pudo copiar el número');
                });
            }
        });
        number.style.cursor = 'pointer';
    });
}

// Animación para los íconos de redes sociales
const socialIcons = document.querySelectorAll('.social-links i, .social i');
if (socialIcons.length > 0) {
    socialIcons.forEach(icon => {
        icon.addEventListener('click', () => {
            let network = '';
            // Obtener la clase de red social
            if (icon.classList.contains('fa-instagram')) network = 'Instagram';
            else if (icon.classList.contains('fa-twitter')) network = 'Twitter';
            else if (icon.classList.contains('fa-facebook')) network = 'Facebook';
            else if (icon.classList.contains('fa-tiktok')) network = 'TikTok';
            else network = 'redes sociales';
            
            alert(`🔗 Serás redirigido a nuestro ${network} próximamente.`);
        });
    });
}

// Scroll suave para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});