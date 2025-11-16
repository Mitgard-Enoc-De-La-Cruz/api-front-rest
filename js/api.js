// Módulo para manejar todas las peticiones a la API
class ProductoAPI {
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
    }

    // Método genérico para hacer peticiones HTTP
    async request(endpoint = '', options = {}) {
        const url = `${this.baseUrl}${endpoint}`;
        const config = {
            headers: CONFIG.HEADERS,
            ...options
        };

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.mensaje || `HTTP Error: ${response.status}`);
            }

            return data;
        } catch (error) {
            if (error.name === 'TypeError') {
                throw new Error(MESSAGES.ERROR.NETWORK);
            }
            throw error;
        }
    }

    // Obtener todos los productos
    async obtenerTodos() {
        return await this.request();
    }

    // Obtener producto por ID
    async obtenerPorId(id) {
        return await this.request(`/${id}`);
    }

    // Crear nuevo producto
    async crear(producto) {
        return await this.request('', {
            method: 'POST',
            body: JSON.stringify(producto)
        });
    }

    // Actualizar producto existente
    async actualizar(id, producto) {
        return await this.request(`/${id}`, {
            method: 'PUT',
            body: JSON.stringify(producto)
        });
    }

    // Eliminar producto
    async eliminar(id) {
        return await this.request(`/${id}`, {
            method: 'DELETE'
        });
    }
}

// Crear instancia única de la API
const api = new ProductoAPI(CONFIG.API_URL);
