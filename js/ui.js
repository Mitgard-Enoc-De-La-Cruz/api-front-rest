// Módulo para manejar la interfaz de usuario
class UI {
    constructor() {
        this.elementos = {
            // Formulario
            form: document.getElementById('producto-form'),
            formTitle: document.getElementById('form-title'),
            productoId: document.getElementById('producto-id'),
            nombre: document.getElementById('nombre'),
            descripcion: document.getElementById('descripcion'),
            precio: document.getElementById('precio'),
            stock: document.getElementById('stock'),
            submitBtn: document.getElementById('submit-btn'),
            cancelBtn: document.getElementById('cancel-btn'),

            // Tabla
            tbody: document.getElementById('productos-tbody'),
            refreshBtn: document.getElementById('refresh-btn'),
            
            // Estados
            loading: document.getElementById('loading'),
            errorMessage: document.getElementById('error-message'),
            emptyState: document.getElementById('empty-state'),
            
            // Modal
            modal: document.getElementById('confirm-modal'),
            modalProductName: document.querySelector('.modal-product-name'),
            confirmDelete: document.getElementById('confirm-delete'),
            cancelDelete: document.getElementById('cancel-delete'),
            
            // Toast
            toastContainer: document.getElementById('toast-container')
        };

        this.modoEdicion = false;
        this.productoEliminar = null;
    }

    // Mostrar loading
    mostrarLoading() {
        this.elementos.loading.classList.remove('hidden');
        this.elementos.errorMessage.classList.add('hidden');
        this.elementos.emptyState.classList.add('hidden');
    }

    // Ocultar loading
    ocultarLoading() {
        this.elementos.loading.classList.add('hidden');
    }

    // Mostrar error
    mostrarError(mensaje) {
        this.elementos.errorMessage.textContent = mensaje;
        this.elementos.errorMessage.classList.remove('hidden');
        this.ocultarLoading();
    }

    // Limpiar errores
    limpiarError() {
        this.elementos.errorMessage.classList.add('hidden');
    }

    // Mostrar toast notification
    mostrarToast(mensaje, tipo = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${tipo}`;
        
        const icon = tipo === 'success' ? '✓' : '✕';
        toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${mensaje}</span>`;
        
        this.elementos.toastContainer.appendChild(toast);

        // Animación de entrada
        setTimeout(() => toast.classList.add('show'), 100);

        // Remover después de 3 segundos
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Renderizar lista de productos
    renderizarProductos(productos) {
        this.ocultarLoading();
        this.limpiarError();

        if (!productos || productos.length === 0) {
            this.elementos.tbody.innerHTML = '';
            this.elementos.emptyState.classList.remove('hidden');
            return;
        }

        this.elementos.emptyState.classList.add('hidden');
        
        this.elementos.tbody.innerHTML = productos.map(producto => `
            <tr data-id="${producto.id}">
                <td>${producto.id}</td>
                <td class="producto-nombre">${this.escaparHTML(producto.nombre)}</td>
                <td class="producto-descripcion">${this.escaparHTML(producto.descripcion || '-')}</td>
                <td class="producto-precio">$${parseFloat(producto.precio).toFixed(2)}</td>
                <td class="producto-stock">
                    <span class="stock-badge ${producto.stock < 10 ? 'stock-bajo' : ''}">${producto.stock}</span>
                </td>
                <td class="acciones">
                    <button class="btn btn-small btn-edit" data-id="${producto.id}" title="Editar">
                        ✏️
                    </button>
                    <button class="btn btn-small btn-delete" data-id="${producto.id}" title="Eliminar">
                        🗑️
                    </button>
                </td>
            </tr>
        `).join('');
    }

    // Obtener datos del formulario
    obtenerDatosFormulario() {
        return {
            nombre: this.elementos.nombre.value.trim(),
            descripcion: this.elementos.descripcion.value.trim(),
            precio: parseFloat(this.elementos.precio.value),
            stock: parseInt(this.elementos.stock.value)
        };
    }

    // Validar formulario
    validarFormulario(datos) {
        if (!datos.nombre || datos.nombre.length < VALIDATION.NOMBRE_MIN_LENGTH) {
            this.mostrarToast(`El nombre debe tener al menos ${VALIDATION.NOMBRE_MIN_LENGTH} caracteres`, 'error');
            return false;
        }

        if (datos.nombre.length > VALIDATION.NOMBRE_MAX_LENGTH) {
            this.mostrarToast(`El nombre no puede exceder ${VALIDATION.NOMBRE_MAX_LENGTH} caracteres`, 'error');
            return false;
        }

        if (isNaN(datos.precio) || datos.precio < VALIDATION.PRECIO_MIN) {
            this.mostrarToast('El precio debe ser mayor a 0', 'error');
            return false;
        }

        if (isNaN(datos.stock) || datos.stock < VALIDATION.STOCK_MIN) {
            this.mostrarToast('El stock no puede ser negativo', 'error');
            return false;
        }

        return true;
    }

    // Cargar producto en formulario para editar
    cargarProductoEnFormulario(producto) {
        this.modoEdicion = true;
        this.elementos.productoId.value = producto.id;
        this.elementos.nombre.value = producto.nombre;
        this.elementos.descripcion.value = producto.descripcion || '';
        this.elementos.precio.value = producto.precio;
        this.elementos.stock.value = producto.stock;
        
        this.elementos.formTitle.textContent = 'Editar Producto';
        this.elementos.submitBtn.textContent = 'Actualizar Producto';
        this.elementos.cancelBtn.classList.remove('hidden');
        
        // Scroll al formulario
        this.elementos.form.scrollIntoView({ behavior: 'smooth', block: 'start' });
        this.elementos.nombre.focus();
    }

    // Limpiar formulario
    limpiarFormulario() {
        this.modoEdicion = false;
        this.elementos.form.reset();
        this.elementos.productoId.value = '';
        this.elementos.formTitle.textContent = 'Agregar Nuevo Producto';
        this.elementos.submitBtn.textContent = 'Agregar Producto';
        this.elementos.cancelBtn.classList.add('hidden');
    }

    // Mostrar modal de confirmación
    mostrarModalConfirmacion(producto) {
        this.productoEliminar = producto;
        this.elementos.modalProductName.textContent = producto.nombre;
        this.elementos.modal.classList.remove('hidden');
    }

    // Cerrar modal
    cerrarModal() {
        this.elementos.modal.classList.add('hidden');
        this.productoEliminar = null;
    }

    // Escapar HTML para prevenir XSS
    escaparHTML(texto) {
        const div = document.createElement('div');
        div.textContent = texto;
        return div.innerHTML;
    }

    // Obtener ID del producto en modo edición
    obtenerIdEdicion() {
        return this.elementos.productoId.value;
    }

    // Verificar si está en modo edición
    esModoEdicion() {
        return this.modoEdicion;
    }
}

// Crear instancia única de UI
const ui = new UI();
