// ==========================================
// DATOS DE EJEMPLO (MOCK DATA)
// ==========================================

const productosData = [
    {
        nombre: 'Portante P-100',
        tipo: 'portante',
        estado: 'completado',
        inicio: 6,
        fin: 10
    },
    {
        nombre: 'Pilote H-250',
        tipo: 'pilote',
        estado: 'en-proceso',
        inicio: 8,
        fin: 14
    },
    {
        nombre: 'Portante P-200',
        tipo: 'portante',
        estado: 'en-proceso',
        inicio: 10,
        fin: 16
    },
    {
        nombre: 'Pilote H-300',
        tipo: 'pilote',
        estado: 'planificado',
        inicio: 12,
        fin: 18
    },
    {
        nombre: 'Portante P-150',
        tipo: 'portante',
        estado: 'retrasado',
        inicio: 7,
        fin: 12
    },
    {
        nombre: 'Pilote H-400',
        tipo: 'pilote',
        estado: 'completado',
        inicio: 6,
        fin: 9
    },
    {
        nombre: 'Portante P-300',
        tipo: 'portante',
        estado: 'planificado',
        inicio: 14,
        fin: 18
    },
    {
        nombre: 'Pilote H-200',
        tipo: 'pilote',
        estado: 'en-proceso',
        inicio: 11,
        fin: 15
    }
];

// Datos para gráficos de pie
const distribucionPlaneada = [
    { label: 'Portante P-100', valor: 25, color: '#3b82f6' },
    { label: 'Portante P-200', valor: 20, color: '#60a5fa' },
    { label: 'Portante P-150', valor: 15, color: '#93c5fd' },
    { label: 'Pilote H-250', valor: 18, color: '#ec4899' },
    { label: 'Pilote H-300', valor: 12, color: '#f472b6' },
    { label: 'Pilote H-400', valor: 10, color: '#f9a8d4' }
];

const distribucionReal = [
    { label: 'Portante P-100', valor: 28, color: '#3b82f6' },
    { label: 'Portante P-200', valor: 18, color: '#60a5fa' },
    { label: 'Portante P-150', valor: 12, color: '#93c5fd' },
    { label: 'Pilote H-250', valor: 20, color: '#ec4899' },
    { label: 'Pilote H-300', valor: 10, color: '#f472b6' },
    { label: 'Pilote H-400', valor: 12, color: '#f9a8d4' }
];

// Datos para gráficos de barras diarios
const diasSemana = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

const datosInventario = {
    planeado: [150, 145, 160, 155, 170, 165, 180],
    real: [148, 152, 155, 158, 165, 160, 175]
};

const datosRendimiento = {
    planeado: [85, 88, 90, 87, 92, 89, 91],
    real: [82, 90, 88, 85, 94, 87, 89]
};

const datosCosto = {
    planeado: [120, 118, 115, 122, 119, 116, 121],
    real: [125, 115, 118, 120, 117, 119, 118]
};

const datosPeso = {
    planeado: [45, 48, 52, 50, 55, 53, 58],
    real: [43, 50, 49, 52, 53, 51, 56]
};

// ==========================================
// INICIALIZACIÓN
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    // Mostrar fecha actual
    mostrarFechaActual();

    // Renderizar tabla de productos
    renderizarTablaProductos();

    // Renderizar gráficos de pie
    renderizarGraficoPie('pie-planeado', distribucionPlaneada, 'legend-planeado');
    renderizarGraficoPie('pie-real', distribucionReal, 'legend-real');

    // Renderizar gráficos de barras
    renderizarGraficoBarras('chart-inventario', datosInventario, 'Unidades');
    renderizarGraficoBarras('chart-rendimiento', datosRendimiento, '%');
    renderizarGraficoBarras('chart-costo', datosCosto, '$');
    renderizarGraficoBarras('chart-peso', datosPeso, 'Ton');

    // Manejar redimensionamiento
    window.addEventListener('resize', debounce(function() {
        renderizarGraficoPie('pie-planeado', distribucionPlaneada, 'legend-planeado');
        renderizarGraficoPie('pie-real', distribucionReal, 'legend-real');
        renderizarGraficoBarras('chart-inventario', datosInventario, 'Unidades');
        renderizarGraficoBarras('chart-rendimiento', datosRendimiento, '%');
        renderizarGraficoBarras('chart-costo', datosCosto, '$');
        renderizarGraficoBarras('chart-peso', datosPeso, 'Ton');
    }, 250));
});

// ==========================================
// FUNCIONES AUXILIARES
// ==========================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function mostrarFechaActual() {
    const opciones = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    const fecha = new Date().toLocaleDateString('es-ES', opciones);
    document.getElementById('current-date').textContent = fecha.charAt(0).toUpperCase() + fecha.slice(1);
}

// ==========================================
// TABLA DE PRODUCTOS CON TIMELINE
// ==========================================

function renderizarTablaProductos() {
    const tbody = document.getElementById('products-tbody');
    tbody.innerHTML = '';

    productosData.forEach(producto => {
        const tr = document.createElement('tr');

        // Calcular posición y ancho de la barra del timeline
        const horaInicio = 6; // 6:00
        const horaFin = 18; // 18:00
        const duracionTotal = horaFin - horaInicio;

        const left = ((producto.inicio - horaInicio) / duracionTotal) * 100;
        const width = ((producto.fin - producto.inicio) / duracionTotal) * 100;

        const tipoClass = producto.tipo === 'portante' ? 'type-portante' : 'type-pilote';
        const estadoClass = `status-${producto.estado}`;
        const barClass = `bar-${producto.estado}`;

        const estadoTexto = {
            'completado': 'Completado',
            'en-proceso': 'En Proceso',
            'planificado': 'Planificado',
            'retrasado': 'Retrasado'
        };

        tr.innerHTML = `
            <td class="product-name">${producto.nombre}</td>
            <td><span class="product-type ${tipoClass}">${producto.tipo.charAt(0).toUpperCase() + producto.tipo.slice(1)}</span></td>
            <td><span class="status-badge ${estadoClass}">${estadoTexto[producto.estado]}</span></td>
            <td>
                <div class="timeline-cell">
                    <div class="timeline-bar ${barClass}" style="left: ${left}%; width: ${width}%;">
                        ${producto.inicio}:00 - ${producto.fin}:00
                    </div>
                </div>
            </td>
        `;

        tbody.appendChild(tr);
    });
}

// ==========================================
// GRÁFICOS DE PIE
// ==========================================

function renderizarGraficoPie(canvasId, datos, legendId) {
    const canvas = document.getElementById(canvasId);
    const ctx = canvas.getContext('2d');

    // Configurar tamaño del canvas
    const container = canvas.parentElement;
    const size = Math.min(container.offsetWidth, container.offsetHeight) || 280;
    canvas.width = size;
    canvas.height = size;

    const centerX = size / 2;
    const centerY = size / 2;
    const radius = (size / 2) - 20;

    // Limpiar canvas
    ctx.clearRect(0, 0, size, size);

    // Calcular total
    const total = datos.reduce((sum, item) => sum + item.valor, 0);

    // Dibujar segmentos
    let startAngle = -Math.PI / 2; // Empezar desde arriba

    datos.forEach(item => {
        const sliceAngle = (item.valor / total) * 2 * Math.PI;
        const endAngle = startAngle + sliceAngle;

        // Dibujar segmento
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = item.color;
        ctx.fill();

        // Borde blanco
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Dibujar porcentaje en el segmento
        if (item.valor / total > 0.08) {
            const middleAngle = startAngle + sliceAngle / 2;
            const textRadius = radius * 0.65;
            const textX = centerX + Math.cos(middleAngle) * textRadius;
            const textY = centerY + Math.sin(middleAngle) * textRadius;

            ctx.fillStyle = 'white';
            ctx.font = 'bold 12px Segoe UI';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(`${Math.round(item.valor / total * 100)}%`, textX, textY);
        }

        startAngle = endAngle;
    });

    // Círculo central (donut)
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.5, 0, 2 * Math.PI);
    ctx.fillStyle = '#f1f5f9';
    ctx.fill();

    // Texto central
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 18px Segoe UI';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${total}%`, centerX, centerY - 8);
    ctx.font = '12px Segoe UI';
    ctx.fillStyle = '#64748b';
    ctx.fillText('Total', centerX, centerY + 12);

    // Renderizar leyenda
    renderizarLeyendaPie(legendId, datos, total);
}

function renderizarLeyendaPie(legendId, datos, total) {
    const legend = document.getElementById(legendId);
    legend.innerHTML = '';

    datos.forEach(item => {
        const porcentaje = Math.round(item.valor / total * 100);
        const div = document.createElement('div');
        div.className = 'pie-legend-item';
        div.innerHTML = `
            <div class="pie-legend-left">
                <span class="pie-legend-color" style="background: ${item.color}"></span>
                <span class="pie-legend-label">${item.label}</span>
            </div>
            <span class="pie-legend-value">${porcentaje}%</span>
        `;
        legend.appendChild(div);
    });
}

// ==========================================
// GRÁFICOS DE BARRAS
// ==========================================

function renderizarGraficoBarras(canvasId, datos, unidad) {
    const canvas = document.getElementById(canvasId);
    const ctx = canvas.getContext('2d');

    // Configurar tamaño del canvas
    const container = canvas.parentElement;
    canvas.width = container.offsetWidth || 300;
    canvas.height = container.offsetHeight || 250;

    const width = canvas.width;
    const height = canvas.height;
    const padding = { top: 30, right: 20, bottom: 50, left: 50 };

    // Limpiar canvas
    ctx.clearRect(0, 0, width, height);

    // Calcular valores máximos
    const allValues = [...datos.planeado, ...datos.real];
    const maxValue = Math.ceil(Math.max(...allValues) * 1.1);
    const minValue = Math.floor(Math.min(...allValues) * 0.9);

    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    // Dibujar líneas de cuadrícula
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;

    const numLines = 5;
    for (let i = 0; i <= numLines; i++) {
        const y = padding.top + (chartHeight / numLines) * i;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(width - padding.right, y);
        ctx.stroke();

        // Etiquetas del eje Y
        const value = maxValue - ((maxValue - minValue) / numLines) * i;
        ctx.fillStyle = '#64748b';
        ctx.font = '11px Segoe UI';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(Math.round(value).toString(), padding.left - 8, y);
    }

    // Configuración de barras
    const numBars = diasSemana.length;
    const groupWidth = chartWidth / numBars;
    const barWidth = groupWidth * 0.35;
    const gap = groupWidth * 0.1;

    // Dibujar barras
    diasSemana.forEach((dia, i) => {
        const x = padding.left + groupWidth * i + groupWidth / 2;

        // Barra planeado
        const planeadoHeight = ((datos.planeado[i] - minValue) / (maxValue - minValue)) * chartHeight;
        const planeadoY = padding.top + chartHeight - planeadoHeight;

        // Gradiente para barra planeado
        const gradPlaneado = ctx.createLinearGradient(0, planeadoY, 0, planeadoY + planeadoHeight);
        gradPlaneado.addColorStop(0, '#60a5fa');
        gradPlaneado.addColorStop(1, '#3b82f6');

        ctx.fillStyle = gradPlaneado;
        ctx.beginPath();
        ctx.roundRect(x - barWidth - gap/2, planeadoY, barWidth, planeadoHeight, 4);
        ctx.fill();

        // Barra real
        const realHeight = ((datos.real[i] - minValue) / (maxValue - minValue)) * chartHeight;
        const realY = padding.top + chartHeight - realHeight;

        // Gradiente para barra real
        const gradReal = ctx.createLinearGradient(0, realY, 0, realY + realHeight);
        gradReal.addColorStop(0, '#34d399');
        gradReal.addColorStop(1, '#10b981');

        ctx.fillStyle = gradReal;
        ctx.beginPath();
        ctx.roundRect(x + gap/2, realY, barWidth, realHeight, 4);
        ctx.fill();

        // Etiquetas del eje X
        ctx.fillStyle = '#64748b';
        ctx.font = '12px Segoe UI';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(dia, x, height - padding.bottom + 10);
    });

    // Título de unidad
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px Segoe UI';
    ctx.textAlign = 'left';
    ctx.fillText(unidad, padding.left, padding.top - 12);
}

// Polyfill para roundRect si no existe
if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function(x, y, width, height, radius) {
        if (width < 2 * radius) radius = width / 2;
        if (height < 2 * radius) radius = height / 2;
        this.moveTo(x + radius, y);
        this.arcTo(x + width, y, x + width, y + height, radius);
        this.arcTo(x + width, y + height, x, y + height, radius);
        this.arcTo(x, y + height, x, y, radius);
        this.arcTo(x, y, x + width, y, radius);
        this.closePath();
        return this;
    };
}
