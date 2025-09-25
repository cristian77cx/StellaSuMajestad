// Carrito de compras
let carrito = [];

// Función para agregar producto al carrito
function agregarAlCarrito(producto, cantidad) {
    // Verificar si el producto ya está en el carrito
    const itemExistente = carrito.find(item => item.producto.id === producto.id);
    
    if (itemExistente) {
        itemExistente.cantidad += cantidad;
    } else {
        carrito.push({
            producto: producto,
            cantidad: cantidad
        });
    }
    
    actualizarCarrito();
    mostrarNotificacion(`${producto.nombre} agregado al carrito`);
}

// Función para actualizar la visualización del carrito
function actualizarCarrito() {
    const carritoItems = document.getElementById('carrito-items');
    const carritoContador = document.getElementById('carrito-contador');
    const totalPedido = document.getElementById('total-pedido');
    
    carritoItems.innerHTML = '';
    let total = 0;
    
    carrito.forEach((item, index) => {
        const precioItem = (item.cantidad / 100) * item.producto.precio;
        total += precioItem;
        
        const itemElement = document.createElement('div');
        itemElement.className = 'carrito-item';
        itemElement.innerHTML = `
            <div class="carrito-item-info">
                <h4>${item.producto.nombre}</h4>
                <p class="carrito-item-cantidad">${item.cantidad}g</p>
            </div>
            <div class="carrito-item-precio">$${precioItem.toFixed(2)}</div>
            <button class="eliminar-item" data-index="${index}"><i class="fas fa-trash"></i></button>
        `;
        carritoItems.appendChild(itemElement);
    });
    
    // Agregar event listeners a los botones de eliminar
    document.querySelectorAll('.eliminar-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = parseInt(btn.getAttribute('data-index'));
            eliminarDelCarrito(index);
        });
    });
    
    totalPedido.textContent = `$${total.toFixed(2)}`;
    carritoContador.textContent = carrito.length;
}

// Función para eliminar producto del carrito
function eliminarDelCarrito(index) {
    const productoEliminado = carrito[index].producto.nombre;
    carrito.splice(index, 1);
    actualizarCarrito();
    mostrarNotificacion(`${productoEliminado} eliminado del carrito`);
}

// Función para mostrar notificación
function mostrarNotificacion(mensaje) {
    // Eliminar notificación existente si hay
    const notificacionExistente = document.querySelector('.notificacion');
    if (notificacionExistente) {
        notificacionExistente.remove();
    }
    
    const notificacion = document.createElement('div');
    notificacion.className = 'notificacion';
    notificacion.textContent = mensaje;
    notificacion.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background-color: #2c5530;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        z-index: 2000;
        animation: fadeInOut 3s;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;
    
    // Agregar estilos de animación
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInOut {
            0% { opacity: 0; transform: translateX(-50%) translateY(20px); }
            20% { opacity: 1; transform: translateX(-50%) translateY(0); }
            80% { opacity: 1; transform: translateX(-50%) translateY(0); }
            100% { opacity: 0; transform: translateX(-50%) translateY(20px); }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        if (notificacion.parentNode) {
            notificacion.remove();
        }
    }, 3000);
}

// Función para enviar pedido por WhatsApp
function enviarPedidoWhatsApp() {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    
    let mensaje = "Hola, me gustaría realizar el siguiente pedido:%0A%0A";
    
    carrito.forEach(item => {
        const precio = (item.cantidad / 100) * item.producto.precio;
        mensaje += `- ${item.producto.nombre}: ${item.cantidad}g ($${precio.toFixed(2)})%0A`;
    });
    
    const total = carrito.reduce((sum, item) => sum + (item.cantidad / 100) * item.producto.precio, 0);
    mensaje += `%0ATotal: $${total.toFixed(2)}%0A%0AMuchas gracias!`;
    
    // Reemplaza con tu número de WhatsApp (formato: código país + número sin espacios ni símbolos)
    const numeroWhatsApp = "1234567890";
    const url = `https://wa.me/${numeroWhatsApp}?text=${mensaje}`;
    
    window.open(url, '_blank');
    
    // Opcional: limpiar carrito después de enviar
    carrito = [];
    actualizarCarrito();
    mostrarNotificacion('Pedido enviado por WhatsApp');
}

// Inicializar funcionalidades del carrito
document.addEventListener('DOMContentLoaded', function() {
    // Abrir/cerrar carrito
    document.getElementById('carrito-btn').addEventListener('click', () => {
        document.getElementById('carrito').classList.add('open');
    });
    
    document.getElementById('cerrar-carrito').addEventListener('click', () => {
        document.getElementById('carrito').classList.remove('open');
    });
    
    // Enviar pedido por WhatsApp
    document.getElementById('enviar-pedido').addEventListener('click', enviarPedidoWhatsApp);
    
    // Navegación suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Menú hamburguesa para móviles
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger) hamburger.classList.remove('active');
            if (navMenu) navMenu.classList.remove('active');
        });
    });
    
    // ========== SISTEMA DE LOGIN ==========
    
    // Inicializar sistema de auth
    if (typeof authSystem !== 'undefined') {
        authSystem.actualizarUI();
    }
    
    // Modal de login para clientes
    const loginModal = document.getElementById('loginModal');
    const registroModal = document.getElementById('registroModal');
    const loginBtn = document.getElementById('login-cliente-btn');
    const closeLogin = document.getElementById('closeLogin');
    const closeRegistro = document.getElementById('closeRegistro');
    const registrarBtn = document.getElementById('registrar-btn');
    const logoutBtn = document.getElementById('logout-btn');
    
    // Abrir modal de login
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (loginModal) loginModal.style.display = 'block';
        });
    }
    
    // Cerrar modales
    if (closeLogin) {
        closeLogin.addEventListener('click', function() {
            if (loginModal) loginModal.style.display = 'none';
        });
    }
    
    if (closeRegistro) {
        closeRegistro.addEventListener('click', function() {
            if (registroModal) registroModal.style.display = 'none';
        });
    }
    
    // Abrir modal de registro
    if (registrarBtn) {
        registrarBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (loginModal) loginModal.style.display = 'none';
            if (registroModal) registroModal.style.display = 'block';
        });
    }
    
    // Cerrar sesión
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof authSystem !== 'undefined') {
                authSystem.logout();
                mostrarNotificacion('Sesión cerrada correctamente');
            }
        });
    }
    
    // Login de cliente
    const loginFormCliente = document.getElementById('loginFormCliente');
    if (loginFormCliente) {
        loginFormCliente.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email-cliente').value;
            const password = document.getElementById('password-cliente').value;
            const errorDiv = document.getElementById('loginError');
            
            if (typeof authSystem !== 'undefined') {
                const resultado = authSystem.login(email, password);
                
                if (resultado.exito) {
                    if (loginModal) loginModal.style.display = 'none';
                    mostrarNotificacion(resultado.mensaje);
                    this.reset();
                    if (errorDiv) errorDiv.style.display = 'none';
                } else {
                    if (errorDiv) {
                        errorDiv.textContent = resultado.error;
                        errorDiv.style.display = 'block';
                    }
                }
            }
        });
    }
    
    // Registro de nuevo cliente
    const registroForm = document.getElementById('registroForm');
    if (registroForm) {
        registroForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre-completo').value;
            const telefono = document.getElementById('telefono').value;
            const email = document.getElementById('email-registro').value;
            const password = document.getElementById('password-registro').value;
            const confirmarPassword = document.getElementById('confirmar-password').value;
            const errorDiv = document.getElementById('registroError');
            
            // Validar contraseñas
            if (password !== confirmarPassword) {
                if (errorDiv) {
                    errorDiv.textContent = 'Las contraseñas no coinciden';
                    errorDiv.style.display = 'block';
                }
                return;
            }
            
            if (password.length < 6) {
                if (errorDiv) {
                    errorDiv.textContent = 'La contraseña debe tener al menos 6 caracteres';
                    errorDiv.style.display = 'block';
                }
                return;
            }
            
            if (typeof authSystem !== 'undefined') {
                const resultado = authSystem.registrar(nombre, email, telefono, password);
                
                if (resultado.exito) {
                    if (registroModal) registroModal.style.display = 'none';
                    mostrarNotificacion(resultado.mensaje);
                    this.reset();
                    if (errorDiv) errorDiv.style.display = 'none';
                } else {
                    if (errorDiv) {
                        errorDiv.textContent = resultado.error;
                        errorDiv.style.display = 'block';
                    }
                }
            }
        });
    }
    
    // Cerrar modales al hacer clic fuera
    window.addEventListener('click', function(e) {
        if (loginModal && e.target === loginModal) {
            loginModal.style.display = 'none';
        }
        if (registroModal && e.target === registroModal) {
            registroModal.style.display = 'none';
        }
    });
});