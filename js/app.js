// Aplicación Principal
class App {
    constructor() {
        this.productos = [];
        this.inicializar();
    }

    // Inicializar la aplicación
    inicializar() {
        this.cargarProductos();
        this.configurarEventos();
    }

    // Configurar todos los event listeners
    configurarEventos() {
        // Formulario
        ui.elementos.form.addEventListener('submit', (e) => this.manejarSubmit(e));
        ui.elementos.cancelBtn.addEventListener('click', () => ui.limpiarFormulario());
        
        // Botón refresh
        ui.elementos.refreshBtn.addEventListener('click', () => this.cargarProductos());
        
        // Delegación de eventos para botones de la tabla
        ui.elementos.tbody.addEventListener('click', (e) => this.manejarClickTabla(e));
        
        // Modal
        ui.elementos.confirmDelete.addEventListener('click', () => this.confirmarEliminacion());
        ui.elementos.cancelDelete.addEventListener('click', () => ui.cerrarModal());
        
        // Cerrar modal al hacer click fuera
        ui.elementos.modal.addEventListener('click', (e) => {
            if (e.target === ui.elementos.modal) {
                ui.cerrarModal();
            }
        });
    }

    // Cargar todos los productos
    async cargarProductos() {
        try {
            ui.mostrarLoading();
            const response = await api.obtenerTodos();
            this.productos = response.data || [];
            ui.renderizarProductos(this.productos);
        } catch (error) {
            console.error('Error al cargar productos:', error);
            ui.mostrarError(error.message || MESSAGES.ERROR.LOAD);
        }
    }

    // Manejar submit del formulario
    async manejarSubmit(e) {
        e.preventDefault();
        
        const datos = ui.obtenerDatosFormulario();
        
        if (!ui.validarFormulario(datos)) {
            return;
        }

        if (ui.esModoEdicion()) {
            await this.actualizarProducto(ui.obtenerIdEdicion(), datos);
        } else {
            await this.crearProducto(datos);
        }
    }

    // Crear nuevo producto
    async crearProducto(datos) {
        try {
            const response = await api.crear(datos);
            ui.mostrarToast(MESSAGES.SUCCESS.CREATE);
            ui.limpiarFormulario();
            await this.cargarProductos();
        } catch (error) {
            console.error('Error al crear producto:', error);
            ui.mostrarToast(error.message || MESSAGES.ERROR.CREATE, 'error');
        }
    }

    // Actualizar producto existente
    async actualizarProducto(id, datos) {
        try {
            const response = await api.actualizar(id, datos);
            ui.mostrarToast(MESSAGES.SUCCESS.UPDATE);
            ui.limpiarFormulario();
            await this.cargarProductos();
        } catch (error) {
            console.error('Error al actualizar producto:', error);
            ui.mostrarToast(error.message || MESSAGES.ERROR.UPDATE, 'error');
        }
    }

    // Manejar clicks en la tabla
    async manejarClickTabla(e) {
        const target = e.target;
        const id = target.dataset.id;

        if (target.classList.contains('btn-edit')) {
            await this.editarProducto(id);
        } else if (target.classList.contains('btn-delete')) {
            this.prepararEliminacion(id);
        }
    }

    // Preparar eliminación de producto
    prepararEliminacion(id) {
        const producto = this.productos.find(p => p.id == id);
        if (producto) {
            ui.mostrarModalConfirmacion(producto);
        }
    }

    // Confirmar y ejecutar eliminación
    async confirmarEliminacion() {
        if (!ui.productoEliminar) return;

        try {
            await api.eliminar(ui.productoEliminar.id);
            ui.mostrarToast(MESSAGES.SUCCESS.DELETE);
            ui.cerrarModal();
            await this.cargarProductos();
        } catch (error) {
            console.error('Error al eliminar producto:', error);
            ui.mostrarToast(error.message || MESSAGES.ERROR.DELETE, 'error');
            ui.cerrarModal();
        }
    }

    // Editar producto
    async editarProducto(id) {
        try {
            const response = await api.obtenerPorId(id);
            ui.cargarProductoEnFormulario(response.data);
        } catch (error) {
            console.error('Error al obtener producto:', error);
            ui.mostrarToast('Error al cargar el producto para editar', 'error');
        }
    }
}

// Iniciar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const app = new App();
});
