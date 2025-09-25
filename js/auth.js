// Sistema de autenticación mejorado
class AuthSystem {
    constructor() {
        this.usuarios = [
            { usuario: 'admin', password: 'chiles123', nombre: 'Administrador', rol: 'admin' },
            { usuario: 'vendedor', password: 'chiles456', nombre: 'Vendedor', rol: 'vendedor' }
        ];
    }
    
    // Verificar credenciales
    login(usuario, password) {
        const usuarioEncontrado = this.usuarios.find(u => 
            u.usuario === usuario && u.password === password
        );
        
        if (usuarioEncontrado) {
            // Guardar en localStorage (en un caso real usaríamos tokens JWT)
            localStorage.setItem('usuarioLogueado', 'true');
            localStorage.setItem('nombreUsuario', usuarioEncontrado.nombre);
            localStorage.setItem('rolUsuario', usuarioEncontrado.rol);
            localStorage.setItem('tiempoLogin', new Date().getTime());
            
            return { exito: true, usuario: usuarioEncontrado };
        }
        
        return { exito: false, error: 'Credenciales incorrectas' };
    }
    
    // Verificar si hay sesión activa
    verificarSesion() {
        const logueado = localStorage.getItem('usuarioLogueado');
        const tiempoLogin = localStorage.getItem('tiempoLogin');
        
        if (!logueado) return false;
        
        // Verificar si la sesión ha expirado (24 horas)
        const ahora = new Date().getTime();
        const diferencia = ahora - parseInt(tiempoLogin);
        const horas = diferencia / (1000 * 60 * 60);
        
        if (horas > 24) {
            this.logout();
            return false;
        }
        
        return true;
    }
    
    // Cerrar sesión
    logout() {
        localStorage.removeItem('usuarioLogueado');
        localStorage.removeItem('nombreUsuario');
        localStorage.removeItem('rolUsuario');
        localStorage.removeItem('tiempoLogin');
    }
    
    // Obtener información del usuario actual
    getUsuarioActual() {
        if (!this.verificarSesion()) return null;
        
        return {
            nombre: localStorage.getItem('nombreUsuario'),
            rol: localStorage.getItem('rolUsuario')
        };
    }
}

// Crear instancia global
const authSystem = new AuthSystem();