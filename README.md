# Panel de Control de Producción

Dashboard moderno y responsivo para monitoreo de producción con visualización de productos, líneas de tiempo tipo Gantt y gráficos de métricas.

## Características

- **Tabla de Productos con Timeline Gantt**: Visualiza el estado y horarios de cada producto
- **Gráficos de Pie**: Distribución del peso por producto (planeado vs real)
- **Gráficos de Barras Diarios**:
  - Control de Inventario
  - Rendimiento (%)
  - Costo por Tonelada ($)
  - Peso Fabricado (Ton)
- **Diseño Responsivo**: Adaptable a cualquier dispositivo
- **Sin dependencias externas**: HTML, CSS y JavaScript vanilla

## Estructura de Archivos

```
Web-prueba/
├── index.html      # Página principal
├── styles.css      # Estilos CSS
├── script.js       # Lógica JavaScript y gráficos
└── README.md       # Este archivo
```

## Instrucciones de Ejecución

### Opción 1: Usando Python (Recomendado)

Si tienes Python instalado, abre una terminal en la carpeta del proyecto y ejecuta:

**Python 3:**
```bash
python -m http.server 8000
```

**Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

Luego abre tu navegador en: **http://localhost:8000**

### Opción 2: Usando Node.js

Si tienes Node.js instalado:

1. Instala un servidor HTTP simple (una sola vez):
```bash
npm install -g http-server
```

2. Ejecuta el servidor:
```bash
http-server -p 8000
```

Luego abre tu navegador en: **http://localhost:8000**

### Opción 3: Usando VS Code

Si usas Visual Studio Code:

1. Instala la extensión "Live Server"
2. Haz clic derecho en `index.html`
3. Selecciona "Open with Live Server"

### Opción 4: Abrir directamente

Simplemente abre el archivo `index.html` directamente en tu navegador (doble clic).

> Nota: Algunas funcionalidades pueden no funcionar correctamente sin un servidor debido a restricciones CORS.

## Datos de Ejemplo

El dashboard incluye datos de ejemplo (mock data) para demostrar las funcionalidades:

- **8 productos** entre Portantes y Pilotes
- **Estados**: Completado, En Proceso, Planificado, Retrasado
- **Métricas semanales** de Lunes a Domingo

## Personalización

Para modificar los datos, edita las siguientes variables en `script.js`:

- `productosData`: Datos de la tabla de productos
- `distribucionPlaneada`: Datos del gráfico pie de planificación
- `distribucionReal`: Datos del gráfico pie real
- `datosInventario`, `datosRendimiento`, `datosCosto`, `datosPeso`: Métricas diarias

## Tecnologías Utilizadas

- HTML5
- CSS3 (Variables CSS, Flexbox, Grid, Animaciones)
- JavaScript ES6+ (Canvas API para gráficos)

## Compatibilidad

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Licencia

Este proyecto es de uso libre.
