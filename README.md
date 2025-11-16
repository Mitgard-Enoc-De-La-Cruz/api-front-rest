# Frontend - Gestión de Productos

Frontend desarrollado con JavaScript vanilla (HTML, CSS y JavaScript puro) que consume la API REST de productos.

## 🚀 Características

- ✅ Interfaz moderna y responsiva
- ✅ Operaciones CRUD completas
- ✅ Validación de formularios
- ✅ Notificaciones toast
- ✅ Modal de confirmación
- ✅ Manejo de errores
- ✅ Loading states
- ✅ Arquitectura modular

## 📋 Requisitos Previos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Servidor backend ejecutándose en `http://localhost:3000`

## 🛠️ Instalación

1. **Clonar el repositorio:**
```bash
git clone <url-del-repositorio>
cd frontend-tienda
```

2. **No requiere instalación de dependencias** (JavaScript vanilla)

## 🎯 Uso

### Opción 1: Servidor Simple con Python

```bash
# Python 3
python -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
```

Abrir en el navegador: `http://localhost:8080`

### Opción 2: Servidor Simple con Node.js

```bash
# Instalar http-server globalmente
npm install -g http-server

# Ejecutar servidor
http-server -p 8080
```

Abrir en el navegador: `http://localhost:8080`

### Opción 3: Live Server (VS Code)

1. Instalar extensión "Live Server" en VS Code
2. Click derecho en `index.html`
3. Seleccionar "Open with Live Server"

### Opción 4: Abrir directamente

Simplemente abrir el archivo `index.html` en el navegador.

**Nota:** Algunos navegadores pueden bloquear peticiones CORS al abrir archivos locales. Se recomienda usar un servidor local.

## 📁 Estructura del Proyecto

```
frontend-tienda/
│
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos de la aplicación
├── js/
│   ├── config.js       # Configuración y constantes
│   ├── api.js          # Módulo de comunicación con API
│   ├── ui.js           # Módulo de interfaz de usuario
│   └── app.js          # Lógica principal de la aplicación
└── README.md           # Este archivo
```

## ⚙️ Configuración

Editar `js/config.js` para cambiar la URL de la API:

```javascript
const CONFIG = {
    API_URL: 'http://localhost:3000/api/productos',
    // ...
};
```

## 🎨 Funcionalidades

### 1. Listar Productos
- Visualización en tabla
- Indicador de stock bajo
- Actualización automática

### 2. Crear Producto
- Formulario con validación
- Campos requeridos
- Feedback visual

### 3. Editar Producto
- Carga de datos en formulario
- Actualización en tiempo real
- Modo edición visual

### 4. Eliminar Producto
- Modal de confirmación
- Eliminación segura

### 5. Validaciones
- Nombre: mínimo 3 caracteres
- Precio: debe ser mayor a 0
- Stock: no puede ser negativo

## 🎨 Interfaz de Usuario

- **Diseño Moderno:** Interfaz limpia y profesional
- **Responsivo:** Se adapta a móviles y tablets
- **Feedback Visual:** 
  - Loading spinners
  - Toasts de notificación
  - Estados vacíos
  - Mensajes de error

## 🔧 Tecnologías Utilizadas

- **HTML5:** Estructura semántica
- **CSS3:** Estilos modernos con variables CSS
- **JavaScript (ES6+):** 
  - Clases
  - Async/Await
  - Módulos
  - Fetch API

## 📱 Compatibilidad

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 🐛 Solución de Problemas

### Error de CORS

Si aparece error de CORS, verificar que:
1. El backend tenga CORS habilitado
2. La URL de la API sea correcta
3. El backend esté ejecutándose

### No se cargan los productos

1. Verificar que el backend esté corriendo
2. Revisar la consola del navegador para errores
3. Verificar la URL de la API en `config.js`

## 📝 Notas

- La aplicación no requiere compilación ni bundling
- Todo el código es JavaScript vanilla (sin frameworks)
- Los estilos son CSS puro (sin preprocesadores)

## 🤝 Contribuir

1. Fork el proyecto
2. Crear rama de feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.
