// Catálogo de productos (puedes agregar videos también)
const productos = [
    { 
        id: 1, 
        nombre: "iPhone 15 Pro", 
        categoria: "iPhone", 
        precio: 1099, 
        oferta: false, 
        media: "images/iphone.jpeg",  // 
        tipo: "imagen"
    },
    { 
        id: 2, 
        nombre: "iPhone 15", 
        categoria: "iPhone", 
        precio: 899, 
        oferta: false, 
        media: "images/iphone1.jpeg",     // 
        tipo: "imagen"
    },
    { 
        id: 3, 
        nombre: "iPhone 14 Pro Max", 
        categoria: "iPhone", 
        precio: 999, 
        oferta: true, 
        media: "videos/oferta2.mp4", // 
        tipo: "video"
    },
    { 
        id: 4, 
        nombre: "iPhone SE (3rd gen)", 
        categoria: "iPhone", 
        precio: 429, 
        oferta: true, 
        media: "images/iphone3.jpeg",     // 
        tipo: "imagen"
    },
    { 
        id: 5, 
        nombre: "Cargador MagSafe", 
        categoria: "accesorio", 
        precio: 49, 
        oferta: false, 
        media: "images/cargador.webp",      // 
        tipo: "imagen"
    },
    { 
        id: 6, 
        nombre: "AirPods Pro 2", 
        categoria: "accesorio", 
        precio: 249, 
        oferta: true, 
        media: "images/aiphor1.jpeg",   // 
        tipo: "iamgen"
    }
];

let filtroActivo = "all";
let terminoBusqueda = "";

function renderProductos() {
    const container = document.getElementById("productsContainer");
    if (!container) return;

    let productosFiltrados = productos.filter(prod => {
        if (filtroActivo !== "all") {
            if (filtroActivo === "oferta") {
                if (!prod.oferta) return false;
            } else {
                if (prod.categoria !== filtroActivo) return false;
            }
        }
        if (terminoBusqueda.trim() !== "") {
            return prod.nombre.toLowerCase().includes(terminoBusqueda.toLowerCase());
        }
        return true;
    });

    if (productosFiltrados.length === 0) {
        container.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:3rem; color:#999;">🤖 No encontramos productos con esos filtros.</div>`;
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
            <div class="product-card" data-id="${prod.id}">
                <div class="product-img">
                    ${mediaTag}
                </div>
                <div class="product-info">
                    <div class="product-title">${prod.nombre}</div>
                    <div class="product-price">$${prod.precio}</div>
                    ${prod.oferta ? '<span style="background:#d9480f; color:white; padding:2px 8px; border-radius:30px; font-size:0.7rem; display:inline-block; margin-bottom:8px;">🔥 Oferta</span>' : ''}
                    <div><button class="add-to-cart" data-id="${prod.id}"><i class="fas fa-bolt"></i> Añadir al volt</button></div>
                </div>
            </div>
        `;
    }).join("");

    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.getAttribute('data-id'));
            const producto = productos.find(p => p.id === id);
            alert(`⚡ ${producto.nombre} agregado a tu carrito Apple Volt.`);
        });
    });
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filtroActivo = btn.getAttribute('data-filter');
        renderProductos();
    });
});

const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        terminoBusqueda = e.target.value;
        renderProductos();
    });
}

renderProductos();