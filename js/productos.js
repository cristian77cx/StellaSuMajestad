// Base de datos de productos (simplificada)
const productos = [
    {
        id: 1,
        nombre: "Ají Limo Peruano",
        precio: 15000,
        imagen: "images/productos/Ají Limo Peruano.jpg",
    },
    {
        id: 2,
        name: "Ají Jalapeño",
        image: "images/productos/Ají Jalapeño.jpg",
        price: 20000,
        unit: "libra"
    },
    {
        id: 3,
        nombre: "Chile En Polvo",
        precio: 17000,
        imagen: "images/productos/Chile En Polvo.jpg",
    },
    {
        id: 4,
        nombre: "Limón Deshidratado",
        precio: 10000,
        imagen: "images/productos/Limón Deshidratado.jpg",
    },
    {
        id: 5,
        name: "Ají Dulce",
        image: "images/productos/Ají Dulce.jpg",
        price: 12000,
        unit: "libra"
    },
    {
        id: 6,
        nombre: "Maca Peruana",
        precio: 10000,
        imagen: "images/productos/Maca Peruana.jpg",
    },
    {
        id: 7,
        nombre: "Ají Amarillo Peruano",
        precio: 20000,
        imagen: "images/productos/Ají Amarillo Peruano.jpg",
    },
    {
        id: 8,
        nombre: "Ají Habanero Rojo",
        precio: 20000,
        imagen: "images/productos/Ají Habanero Rojo.jpg",
    },
    {
        id: 9,
        nombre: "Ala Cena Peruana",
        precio: 40000,
        imagen: "images/productos/Ala Cena Peruana.jpg",
    },
    {
        id: 10,
        nombre: "Bebidas del pacífico",
        precio: 1000,
        imagen: "images/productos/Bebidas del pacífico.jpg",
    },
    {
        id: 11,
        nombre: "Ají Habanero Verde",
        precio: 20000,
        imagen: "images/productos/Ají Habanero Verde.jpg",
    },
    {
        id: 12,
        nombre: "Camote Peruano",
        precio: 15000,
        imagen: "images/productos/Camote Peruano.jpg",
    },
    {
        id: 13,
        nombre: "Chamoy",
        precio: 25-40-25,
        imagen: "images/productos/Chamoy.jpg",
    },
    {
        id: 14,
        nombre: "Chile Ancho",
        precio: 15000,
        imagen: "images/productos/Chile Ancho.jpg",
    },
    {
        id: 15,
        nombre: "Chile Chipotle",
        precio: 15000,
        imagen: "images/productos/Chile Chipotle.jpg",
    },
    {
        id: 16,
        nombre: "Chile De Arbol",
        precio: 15000,
        imagen: "images/productos/Chile De Arbol.jpg",
    },
    {
        id: 17,
        nombre: "Chile Meco En Polvo",
        precio: 22000,
        imagen: "images/productos/Chile Meco En Polvo.jpg",
    },
    {
        id: 18,
        nombre: "Chile Morita",
        precio: 15000,
        imagen: "images/productos/Chile morita.jpg",
    },
    {
        id: 19,
        nombre: "Chile pasilla",
        precio: 15000,
        imagen: "images/productos/Chile Pasilla.jpg",
    },
    {
        id: 20,
        nombre: "Chipotle En Conversa",
        precio: 22000,
        imagen: "images/productos/Chipotle En Conserva.jpg",
    },
    {
        id: 21,
        nombre: "Cúrcuma",
        precio: 15000,
        imagen: "images/productos/Cúrcuma.jpg",
    },
    {
        id: 22,
        nombre: "Embutido De Ají Habanero",
        precio: 17000,
        imagen: "images/productos/Embutido De Ají Habanero.jpg",
    },
    {
        id: 23,
        nombre: "Especias Naturales",
        precio: 26000,
        imagen: "images/productos/Especias Naturales.jpg",
    },
    {
        id: 24,
        nombre: "Flor De Jamaica",
        precio: 30000,
        imagen: "images/productos/Flor De Jamaica.jpg",
    },
    {
        id: 25,
        nombre: "Kayena",
        precio: 22000,
        imagen: "images/productos/Kayena.jpg",
    },
    {
        id: 26,
        nombre: "Leche Gloria Peruana",
        precio: 27000,
        imagen: "images/productos/Leche Gloria Peruana.jpg",
    },
    {
        id: 27,
        nombre: "Maiz Cancha",
        precio: 15000,
        imagen: "images/productos/Maiz Cancha.jpg",
    },
    {
        id: 28,
        nombre: "Maiz Morado",
        precio: 20000,
        imagen: "images/productos/Maiz Morado.jpg",
    },
    {
        id: 29,
        nombre: "Pasta De Achote",
        precio: 110.000,
        imagen: "images/productos/Pasta De Achote.jpg",
    },
    {
        id: 30,
        nombre: "Pimienta",
        precio: 22000,
        imagen: "images/productos/Pimienta.jpg",
    },
    {
        id: 31,
        nombre: "Salsa Valentina",
        precio: 40000,
        imagen: "images/productos/Salsa Valentina.jpg",
    },
    {
        id: 32,
        nombre: "Salsa Verde De Tomatillo",
        precio: 40000,
        imagen: "images/productos/Salsa Verde De Tomatillo.jpg",
    },
    {
        id: 33,
        nombre: "Tortilla Mexicana",
        precio: 22000,
        imagen: "images/productos/Tortilla Mexicana.jpg",
    },
];

// Función para cargar productos en la página
function cargarProductos() {
    const grid = document.getElementById('productos-grid');
    grid.innerHTML = '';

    productos.forEach(producto => {
        const card = document.createElement('div');
        card.className = 'producto-card';
        card.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}" class="producto-img" 
                 onerror="this.src='https://via.placeholder.com/300x200/2c5530/ffffff?text=${encodeURIComponent(producto.nombre)}'">
            <div class="producto-info">
                <h3>${producto.nombre}</h3>
                <p class="producto-precio">$${producto.precio} / 100g</p>
                <button class="cta-button producto-btn" data-id="${producto.id}">Seleccionar Cantidad</button>
            </div>
        `;
        grid.appendChild(card);
    });

    // Event listeners a los botones
    document.querySelectorAll('.producto-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'));
            abrirModalProducto(id);
        });
    });
}

// Modal producto
function abrirModalProducto(id) {
    const producto = productos.find(p => p.id === id);
    if (!producto) return;

    const modalImg = document.getElementById('modal-img');
    modalImg.src = producto.imagen;
    modalImg.alt = producto.nombre;
    modalImg.onerror = function() {
        this.src = 'https://via.placeholder.com/300x200/2c5530/ffffff?text=' + encodeURIComponent(producto.nombre);
    };

    document.getElementById('modal-nombre').textContent = producto.nombre;

    const cantidadInput = document.getElementById('cantidad');
    const precioTotal = document.getElementById('precio-total');
    const equivalenteLibras = document.getElementById('equivalente-libras');

    function actualizarPrecio() {
        const cantidad = parseInt(cantidadInput.value) || 0;
        const precio = (cantidad / 100) * producto.precio;
        precioTotal.textContent = `$${precio.toFixed(2)}`;

        const libras = (cantidad / 453.592).toFixed(2);
        equivalenteLibras.textContent = `${libras} lb`;
    }

    cantidadInput.addEventListener('input', actualizarPrecio);
    actualizarPrecio();

    const agregarBtn = document.getElementById('agregar-pedido');
    agregarBtn.onclick = () => {
        agregarAlCarrito(producto, parseInt(cantidadInput.value));
        cerrarModal();
    };

    document.getElementById('productoModal').style.display = 'block';
}

// Cerrar modal
function cerrarModal() {
    document.getElementById('productoModal').style.display = 'none';
}

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    cargarProductos();

    document.querySelector('.close').addEventListener('click', cerrarModal);
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('productoModal');
        if (e.target === modal) {
            cerrarModal();
        }
    });
});
