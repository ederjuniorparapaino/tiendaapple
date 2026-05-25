// Catálogo de productos EN OFERTA
const productosOfertas = [
    { 
        id: 1, 
        nombre: "iPhone 14 Pro Max", 
        categoria: "iPhone", 
        precioOriginal: 1299,
        precioOferta: 999,
        descuento: 23,
        oferta: true, 
        media: "images/iphone4.jpeg",
        tipo: "imagen"
    },
    { 
        id: 2, 
        nombre: "iPhone SE (3rd gen)", 
        categoria: "iPhone", 
        precioOriginal: 499,
        precioOferta: 429,
        descuento: 14,
        oferta: true, 
        media: "videos/oferta.mp4",
        tipo: "video"
    },
    { 
        id: 3, 
        nombre: "AirPods Pro 2", 
        categoria: "accesorio", 
        precioOriginal: 279,
        precioOferta: 199,
        descuento: 29,
        oferta: true, 
        media: "videos/airpode.mp4",
        tipo: "video"
    },
    { 
        id: 4, 
        nombre: "MacBook Air M2", 
        categoria: "mac", 
        precioOriginal: 1199,
        precioOferta: 999,
        descuento: 17,
        oferta: true, 
        media: "videos/mac.mp4",
        tipo: "video"
    },
    { 
        id: 5, 
        nombre: "Apple Watch Series 8", 
        categoria: "watch", 
        precioOriginal: 429,
        precioOferta: 349,
        descuento: 19,
        oferta: true, 
        media: "images/serieb.jpeg",
        tipo: "imagen"
    },
    { 
        id: 6, 
        nombre: "iPad Air", 
        categoria: "iPad", 
        precioOriginal: 599,
        precioOferta: 499,
        descuento: 17,
        oferta: true, 
        media: "images/ipad.jpg",
        tipo: "imagen"
    },
    { 
        id: 7, 
        nombre: "Cargador MagSafe", 
        categoria: "accesorio", 
        precioOriginal: 59,
        precioOferta: 39,
        descuento: 34,
        oferta: true, 
        media: "images/cargador.webp",
        tipo: "imagen"
    },
    { 
        id: 8, 
        nombre: "iPhone 15 Plus", 
        categoria: "iPhone", 
        precioOriginal: 999,
        precioOferta: 899,
        descuento: 10,
        oferta: true, 
        media: "images/iphone1.jpeg",
        tipo: "imagen"
    }
];

let filtroActivo = "all";
let terminoBusqueda = "";

function renderProductos() {
    const container = document.getElementById("productsContainer");
    if (!container) return;

    let productosFiltrados = productosOfertas.filter(prod => {
        if (filtroActivo !== "all") {
            if (prod.categoria !== filtroActivo) return false;
        }
        if (terminoBusqueda.trim() !== "") {
            return prod.nombre.toLowerCase().includes(terminoBusqueda.toLowerCase());
        }
        return true;
    });

    if (productosFiltrados.length === 0) {
        container.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:3rem; color:#999;">🤖 No encontramos productos en oferta con esos filtros.</div>`;
        return;
    }

    container.innerHTML = productosFiltrados.map(prod => {
        const mediaTag = prod.tipo === "video" 
            ? `<video autoplay muted loop playsinline>
                    <source src="${prod.media}" type="video/mp4">
                    Tu navegador no soporta el video.
                </video>`
            : `<img src="${prod.media}" alt="${prod.nombre}" onerror="this.src='https://placehold.co/400x400/1a1a1a/d9480f?text=${encodeURIComponent(prod.nombre)}'">`;
        
        return `
            <div class="product-card oferta-especial" data-id="${prod.id}">
                <div class="product-img">
                    ${mediaTag}
                </div>
                <div class="product-info">
                    <div class="product-title">${prod.nombre}</div>
                    <div>
                        <span class="precio-original">$${prod.precioOriginal}</span>
                        <span class="precio-oferta">$${prod.precioOferta}</span>
                        <span class="porcentaje-descuento">-${prod.descuento}%</span>
                    </div>
                    ${prod.oferta ? '<span style="background:#d9480f; color:white; padding:2px 8px; border-radius:30px; font-size:0.7rem; display:inline-block; margin:8px 0;">🔥 Oferta especial</span>' : ''}
                    <div><button class="add-to-cart" data-id="${prod.id}"><i class="fas fa-bolt"></i> Aprovechar oferta</button></div>
                </div>
            </div>
        `;
    }).join("");

    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.getAttribute('data-id'));
            const producto = productosOfertas.find(p => p.id === id);
            alert(`⚡ ${producto.nombre} agregado a tu carrito con ${producto.descuento}% de descuento. ¡Excelente elección!`);
        });
    });
}

// Configurar filtros
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filtroActivo = btn.getAttribute('data-filter');
        renderProductos();
    });
});

// Búsqueda
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        terminoBusqueda = e.target.value;
        renderProductos();
    });
}

// Contador regresivo (7 días desde ahora)
function startCountdown() {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 7);
    targetDate.setHours(23, 59, 59, 999);

    function updateCountdown() {
        const now = new Date();
        const diff = targetDate - now;

        if (diff <= 0) {
            document.getElementById('days').innerText = '00';
            document.getElementById('hours').innerText = '00';
            document.getElementById('minutes').innerText = '00';
            document.getElementById('seconds').innerText = '00';
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (86400000)) / (3600000));
        const minutes = Math.floor((diff % 3600000) / 60000);
        const seconds = Math.floor((diff % 60000) / 1000);

        document.getElementById('days').innerText = String(days).padStart(2, '0');
        document.getElementById('hours').innerText = String(hours).padStart(2, '0');
        document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
        document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Función para copiar cupón
function copyCoupon() {
    const coupon = 'APPLEVOLT20';
    navigator.clipboard.writeText(coupon).then(() => {
        alert('✅ ¡Cupón copiado! Úsalo en tu próxima compra.');
    }).catch(() => {
        alert('⚠️ No se pudo copiar el cupón. Cópialo manualmente: ' + coupon);
    });
}

// Inicializar
renderProductos();
startCountdown();

// Exponer función copyCoupon globalmente
window.copyCoupon = copyCoupon;