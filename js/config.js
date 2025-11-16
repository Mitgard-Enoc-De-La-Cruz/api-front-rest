// Configuración de la API
const CONFIG = {
    API_URL: 'http://localhost:3000/api/productos',
    TIMEOUT: 10000, // 10 segundos
    HEADERS: {
        'Content-Type': 'application/json'
    }
};

// Mensajes de la aplicación
const MESSAGES = {
    SUCCESS: {
        CREATE: 'Producto creado exitosamente',
        UPDATE: 'Producto actualizado exitosamente',
        DELETE: 'Producto eliminado exitosamente'
    },
    ERROR: {
        LOAD: 'Error al cargar los productos',
        CREATE: 'Error al crear el producto',
        UPDATE: 'Error al actualizar el producto',
        DELETE: 'Error al eliminar el producto',
        NETWORK: 'Error de conexión. Verifica que el servidor esté ejecutándose',
        VALIDATION: 'Por favor completa todos los campos requeridos'
    }
};

// Configuración de validación
const VALIDATION = {
    NOMBRE_MIN_LENGTH: 3,
    NOMBRE_MAX_LENGTH: 100,
    DESCRIPCION_MAX_LENGTH: 500,
    PRECIO_MIN: 0.01,
    PRECIO_MAX: 999999.99,
    STOCK_MIN: 0,
    STOCK_MAX: 999999
};
