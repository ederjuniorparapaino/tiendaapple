// Servicios de reparación con imágenes y videos
const servicios = [
    {
        id: 1,
        nombre: "Cambio de Pantalla",
        dispositivo: "iPhone",
        precio: 89,
        garantia: "6 meses",
        descripcion: "Reemplazo de pantalla con piezas originales. Incluye calibración de color y sensibilidad.",
        media: "videos/soporte1.mp4",
        tipo: "video"
    },
    {
        id: 2,
        nombre: "Cambio de Batería",
        dispositivo: "iPhone",
        precio: 59,
        garantia: "12 meses",
        descripcion: "Batería original con certificación Apple. Recupera la duración de tu dispositivo.",
        media: "videos/soporte.mp4",
        tipo: "video"
    },
    {
        id: 3,
        nombre: "Reparación de Cámara",
        dispositivo: "iPhone",
        precio: 79,
        garantia: "6 meses",
        descripcion: "Reparación de cámara frontal o trasera. Pruebas de enfoque y calidad.",
        media: "videos/soporte3.mp4",
        tipo: "video"
    },
    {
        id: 4,
        nombre: "Limpieza de Puertos",
        dispositivo: "iPhone/iPad",
        precio: 39,
        garantia: "3 meses",
        descripcion: "Limpieza profunda de puerto de carga y altavoces.",
        media: "videos/soporte2.mp4",
        tipo: "video"
    },
    {
        id: 5,
        nombre: "Recuperación de Datos",
        dispositivo: "Mac/iPhone",
        precio: 129,
        garantia: "No aplica",
        descripcion: "Recuperación de fotos, contactos y documentos perdidos.",
        media: "images/recupercion.avif",
        tipo: "imagen"
    },
    {
        id: 6,
        nombre: "Mantenimiento General",
        dispositivo: "Mac",
        precio: 99,
        garantia: "3 meses",
        descripcion: "Limpieza interna, cambio de pasta térmica y optimización.",
        media: "videos/soporte4.mp4",
        tipo: "video"
    }
];

// Galería de trabajos realizados
const galeria = [
    { id: 1, categoria: "iphone", media: "videos/soporte.mp4", titulo: "iPhone 14 Pro - Pantalla rota", tipo: "video" },
    { id: 2, categoria: "iphone", media: "images/images.jpg", titulo: "iPhone 12 - Cambio de batería", tipo: "imagen" },
    { id: 3, categoria: "mac", media: "images/MACBOOKS.jpg", titulo: "MacBook Pro - Reparación placa madre", tipo: "imagen" },
    { id: 4, categoria: "mac", media: "videos/soporte4.mp4", titulo: "MacBook Air - Mantenimiento", tipo: "video" },
    { id: 5, categoria: "ipad", media: "images/reparacion.jpg", titulo: "iPad Pro - Cambio de pantalla", tipo: "imagen" },
    { id: 6, categoria: "iphone", media: "images/iphonereparacion.jpg", titulo: "iPhone 15 - Reparación completa", tipo: "imagen" }
];

// Renderizar servicios
function renderServicios() {
    const container = document.getElementById('servicesContainer');
    if (!container) return;

    container.innerHTML = servicios.map(servicio => {
        const mediaTag = servicio.tipo === 'video'
            ? `<video class="service-media" autoplay muted loop playsinline>
                    <source src="${servicio.media}" type="video/mp4">
                </video>`
            : `<img class="service-media" src="${servicio.media}" alt="${servicio.nombre}" onerror="this.src='https://placehold.co/400x300/1a1a1a/d9480f?text=${encodeURIComponent(servicio.nombre)}'">`;

        return `
            <div class="service-card">
                ${mediaTag}
                <div class="service-info">
                    <h3>${servicio.nombre}</h3>
                    <p>${servicio.descripcion}</p>
                    <div class="service-price">$${servicio.precio}</div>
                    <span class="service-garantee"><i class="fas fa-shield-alt"></i> ${servicio.garantia}</span>
                </div>
            </div>
        `;
    }).join('');
}

let filtroGaleria = 'all';

// Renderizar galería
function renderGaleria() {
    const container = document.getElementById('galleryContainer');
    if (!container) return;

    const itemsFiltrados = filtroGaleria === 'all' 
        ? galeria 
        : galeria.filter(item => item.categoria === filtroGaleria);

    container.innerHTML = itemsFiltrados.map(item => {
        const mediaTag = item.tipo === 'video'
            ? `<video autoplay muted loop playsinline>
                    <source src="${item.media}" type="video/mp4">
                </video>`
            : `<img src="${item.media}" alt="${item.titulo}" loading="lazy" onerror="this.src='https://placehold.co/400x400/1a1a1a/d9480f?text=${encodeURIComponent(item.titulo)}'">`;

        return `
            <div class="gallery-item" data-categoria="${item.categoria}">
                ${mediaTag}
                <div class="gallery-overlay">
                    <h4>${item.titulo}</h4>
                </div>
            </div>
        `;
    }).join('');
}

// Formulario de cotización
const quoteForm = document.getElementById('quoteForm');
if (quoteForm) {
    quoteForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const telefono = document.getElementById('telefono').value;
        const dispositivo = document.getElementById('dispositivo').value;
        const problema = document.getElementById('problema').value;
        
        if (!nombre || !email || !telefono || !dispositivo || !problema) {
            alert('⚠️ Por favor, completa todos los campos obligatorios.');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('⚠️ Por favor, ingresa un correo electrónico válido.');
            return;
        }
        
        alert(`✅ ¡Gracias ${nombre}! Hemos recibido tu solicitud de cotización para ${dispositivo}. Te contactaremos a ${telefono} o ${email} en menos de 1 hora.`);
        quoteForm.reset();
        document.getElementById('file-name').textContent = '';
    });
}

// Carga de archivos
const fileInput = document.getElementById('fotos');
if (fileInput) {
    fileInput.addEventListener('change', function(e) {
        const files = e.target.files;
        const fileNameSpan = document.getElementById('file-name');
        if (files.length > 0) {
            fileNameSpan.textContent = `${files.length} archivo(s) seleccionado(s)`;
        } else {
            fileNameSpan.textContent = '';
        }
    });
    
    // Trigger para abrir selector de archivos
    document.querySelector('.file-label').addEventListener('click', function() {
        fileInput.click();
    });
}

// Filtros de galería
const filterBtns = document.querySelectorAll('.gallery-filter-btn');
if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filtroGaleria = btn.getAttribute('data-filter');
            renderGaleria();
        });
    });
}

// Scroll suave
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

// Inicializar
renderServicios();
renderGaleria();