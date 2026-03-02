/* ============================= */
/* BOTÓN FLOTANTE (FAB) */
/* ============================= */

function toggleFabMenu() {
    const menu = document.getElementById("fabMenu");
    menu.style.display = menu.style.display === "flex" ? "none" : "flex";
}

/* ============================= */
/* CARGAR FACTURA */
/* ============================= */

function cargarFactura() {
    const contenido = document.getElementById("contenido");

    contenido.innerHTML = `
        <div class="vista-factura">

            <div class="factura-barra-superior">
                <button class="btn-volver" onclick="cargarVista('facturacion')">
                    <i class="fa-solid fa-arrow-left"></i> Volver
                </button>
            </div>

            <iframe 
                src="/index.html"
                class="iframe-factura">
            </iframe>

        </div>
    `;

    toggleFabMenu();
}


/* ============================= */
/* CAMBIO DE VISTAS (SIDEBAR) */
/* ============================= */

function cargarVista(vista, elemento = null) {

    // Manejo del active en sidebar
    if (elemento) {
        document.querySelectorAll(".sidebar li").forEach(li => {
            li.classList.remove("active");
        });
        elemento.classList.add("active");
    }

    const contenido = document.getElementById("contenido");

    /* ===== DASHBOARD ===== */
    if (vista === "dashboard") {
    contenido.innerHTML = `
        <div class="dashboard">

            <!-- KPIs -->
            <div class="kpis">

                <div class="kpi-card">
                    <i class="fa-solid fa-dollar-sign"></i>
                    <div>
                        <h4>Ventas Hoy</h4>
                        <p>$ 0</p>
                    </div>
                </div>

                <div class="kpi-card">
                    <i class="fa-solid fa-chart-line"></i>
                    <div>
                        <h4>Ventas del Mes</h4>
                        <p>$ 0</p>
                    </div>
                </div>

                <div class="kpi-card">
                    <i class="fa-solid fa-file-invoice"></i>
                    <div>
                        <h4>Facturas Emitidas</h4>
                        <p>0</p>
                    </div>
                </div>

                <div class="kpi-card">
                    <i class="fa-solid fa-users"></i>
                    <div>
                        <h4>Clientes Registrados</h4>
                        <p>0</p>
                    </div>
                </div>

            </div>

            <!-- GRÁFICO -->
            <div class="card grande">
                <h3>Ventas Mensuales</h3>
                <div class="grafico-placeholder">
                    Aquí irá el gráfico (Chart.js más adelante)
                </div>
            </div>

            <!-- SECCIÓN INFERIOR -->
            <div style="display:grid; grid-template-columns: 2fr 1fr; gap:20px;">

                <!-- Últimas Facturas -->
                <div class="card">
                    <h3>Últimas Facturas</h3>
                    <table class="tabla">
                        <tr>
                            <th>#</th>
                            <th>Cliente</th>
                            <th>Total</th>
                            <th>Estado</th>
                        </tr>
                        <tr>
                            <td>001</td>
                            <td>Juan Pérez</td>
                            <td>$ 850.000</td>
                            <td>Pagada</td>
                        </tr>
                        <tr>
                            <td>002</td>
                            <td>María Gómez</td>
                            <td>$ 1.200.000</td>
                            <td>Pendiente</td>
                        </tr>
                    </table>
                </div>

                <!-- Alertas -->
                <div class="card alertas">
                    <h3>Alertas</h3>
                    <ul>
                        <li>⚠ Producto "Samsung A15" bajo en stock</li>
                        <li>⚠ 3 facturas pendientes de pago</li>
                        <li>⚠ Cliente con deuda activa</li>
                    </ul>
                </div>

            </div>

        </div>
    `;
}



    /* ===== CLIENTES ===== */
    if (vista === "clientes") {
    contenido.innerHTML = `
        <h2>Gestión de Clientes</h2>

        <div class="filtro-clientes">
            <input type="text" id="buscarCedula" placeholder="Buscar por cédula">
            <input type="text" id="buscarTelefono" placeholder="Buscar por teléfono">
            <button onclick="filtrarClientes()">Buscar</button>
        </div>

        <table class="tabla-clientes">
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Cédula / NIT</th>
                    <th>Teléfono</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody id="listaClientes">
                <tr>
                    <td>Juan Pérez</td>
                    <td>123456789</td>
                    <td>3001234567</td>
                    <td>
                        <button>Facturar</button>
                        <button>Editar</button>
                    </td>
                </tr>
            </tbody>
        </table>
    `;
}


/* ===== FACTURACION ===== */
if (vista === "facturacion") {
    contenido.innerHTML = `
        <div class="facturacion">

            <!-- ENCABEZADO -->
            <div class="facturacion-header">
                <h2><i class="fa-solid fa-file-invoice"></i> Facturación</h2>
                <button class="btn-primario" onclick="cargarFactura()">
                    <i class="fa-solid fa-plus"></i> Nueva Factura
                </button>
            </div>

            <!-- FILTROS -->
            <div class="card filtros-facturas">
                <input type="text" placeholder="Buscar por número de factura">
                <input type="text" placeholder="Buscar por cliente">
                <input type="date">
                <select>
                    <option>Todos los estados</option>
                    <option>Pagada</option>
                    <option>Pendiente</option>
                    <option>Anulada</option>
                </select>
                <button class="btn-secundario">
                    <i class="fa-solid fa-magnifying-glass"></i> Buscar
                </button>
            </div>

            <!-- TABLA FACTURAS -->
            <div class="card">
                <table class="tabla">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Cliente</th>
                            <th>Empresa</th>
                            <th>Fecha</th>
                            <th>Total</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>F-001</td>
                            <td>Juan Pérez</td>
                            <td>Soluciones Móviles</td>
                            <td>2026-02-18</td>
                            <td>$ 1.200.000</td>
                            <td><span class="estado pagada">Pagada</span></td>
                            <td class="acciones">
                                <button title="Ver"><i class="fa-solid fa-eye"></i></button>
                                <button title="Imprimir"><i class="fa-solid fa-print"></i></button>
                                <button title="Enviar"><i class="fa-solid fa-paper-plane"></i></button>
                            </td>
                        </tr>

                        <tr>
                            <td>F-002</td>
                            <td>María Gómez</td>
                            <td>Tecnosolar</td>
                            <td>2026-02-17</td>
                            <td>$ 850.000</td>
                            <td><span class="estado pendiente">Pendiente</span></td>
                            <td class="acciones">
                                <button><i class="fa-solid fa-eye"></i></button>
                                <button><i class="fa-solid fa-print"></i></button>
                                <button><i class="fa-solid fa-paper-plane"></i></button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- RESUMEN -->
            <div class="resumen-facturacion">

                <div class="card resumen-item">
                    <h4>Total Facturado</h4>
                    <p>$ 2.050.000</p>
                </div>

                <div class="card resumen-item">
                    <h4>Facturas Pagadas</h4>
                    <p>1</p>
                </div>

                <div class="card resumen-item">
                    <h4>Facturas Pendientes</h4>
                    <p>1</p>
                </div>

                <div class="card resumen-item">
                    <h4>IVA Generado</h4>
                    <p>$ 327.975</p>
                </div>

            </div>

        </div>
    `;
}



    /* ===== PRODUCTOS ===== */
    if (vista === "productos") {
    contenido.innerHTML = `
        <div class="productos">

            <!-- ENCABEZADO -->
            <div class="productos-header">
                <h2><i class="fa-solid fa-boxes-stacked"></i> Inventario de Productos</h2>
                <button class="btn-primario" onclick="abrirModalProducto()">
                    <i class="fa-solid fa-plus"></i> Nuevo Producto
                </button>
            </div>

            <!-- FILTROS -->
            <div class="card filtros-productos">

                <!-- ESCÁNER -->
                <input 
                    type="text"
                    id="scannerProducto"
                    placeholder="Escanear código de barras..."
                    autocomplete="off"
                >

                <input type="text" placeholder="Buscar por nombre o código">

                <select>
                    <option value="">Todas las categorías</option>
                    <option>Telefonía</option>
                    <option>Parlantes</option>
                    <option>Electrodomésticos</option>
                    <option>Hogar</option>
                    <option>Herramientas</option>
                    <option>Energía Solar</option>
                    <option>Accesorios</option>
                </select>

                <select>
                    <option>Todos</option>
                    <option>Stock bajo</option>
                    <option>Sin stock</option>
                </select>

                <button class="btn-secundario">
                    <i class="fa-solid fa-magnifying-glass"></i> Filtrar
                </button>
            </div>

            <!-- TABLA -->
            <div class="card">
                <table class="tabla">
                    <thead>
                        <tr>
                            <th>Código</th>
                            <th>Producto</th>
                            <th>Categoría</th>
                            <th>Stock</th>
                            <th>Precio</th>
                            <th>IVA</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody id="tablaProductos">
                        <tr>
                            <td>P-001</td>
                            <td>Panel Solar 550W</td>
                            <td>Energía Solar</td>
                            <td><span class="stock bajo">2</span></td>
                            <td>$ 1.200.000</td>
                            <td>19%</td>
                            <td class="acciones">
                                <button><i class="fa-solid fa-pen"></i></button>
                                <button><i class="fa-solid fa-trash"></i></button>
                            </td>
                        </tr>

                        <tr>
                            <td>P-002</td>
                            <td>Samsung Galaxy A15</td>
                            <td>Telefonía</td>
                            <td><span class="stock ok">10</span></td>
                            <td>$ 850.000</td>
                            <td>19%</td>
                            <td class="acciones">
                                <button><i class="fa-solid fa-pen"></i></button>
                                <button><i class="fa-solid fa-trash"></i></button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- RESUMEN -->
            <div class="resumen-productos">
                <div class="card resumen-item">
                    <h4>Total Productos</h4>
                    <p>2</p>
                </div>

                <div class="card resumen-item">
                    <h4>Stock Bajo</h4>
                    <p>1</p>
                </div>

                <div class="card resumen-item">
                    <h4>Sin Stock</h4>
                    <p>0</p>
                </div>
            </div>

        </div>
    `;
}




    /* ===== REPORTES ===== */
    if (vista === "reportes") {
    contenido.innerHTML = `
        <h2>Reportes</h2>

        <div class="kpis">
            <div class="kpi-card">
                <i class="fa-solid fa-chart-line"></i>
                <div>
                    <h4>Ventas Mensuales</h4>
                    <p>$ 0</p>
                </div>
            </div>

            <div class="kpi-card">
                <i class="fa-solid fa-percent"></i>
                <div>
                    <h4>IVA Generado</h4>
                    <p>$ 0</p>
                </div>
            </div>
        </div>

        <div class="card">
            <div class="grafico-placeholder">
                Gráfico de reportes
            </div>
        </div>
    `;
}


    /* ===== CONFIGURACIÓN ===== */
    if (vista === "configuracion") {
    contenido.innerHTML = `
        <h2>Configuración del Sistema</h2>

        <div class="card">
            <h3>Datos de la Empresa</h3>

            <input type="text" placeholder="Nombre de la empresa"><br><br>
            <input type="text" placeholder="NIT"><br><br>
            <input type="text" placeholder="Teléfono"><br><br>
            <input type="text" placeholder="Dirección"><br><br>

            <button>Guardar cambios</button>
        </div>
    `;
}

}

/* ============================= */
/* FILTRO DE CLIENTES */
/* ============================= */

function filtrarClientes() {
    const cedula = document.getElementById("buscarCedula").value.toLowerCase();
    const telefono = document.getElementById("buscarTelefono").value.toLowerCase();
    const filas = document.querySelectorAll("#listaClientes tr");

    filas.forEach(fila => {
        const colCedula = fila.children[1].textContent.toLowerCase();
        const colTelefono = fila.children[2].textContent.toLowerCase();

        if (
            colCedula.includes(cedula) &&
            colTelefono.includes(telefono)
        ) {
            fila.style.display = "";
        } else {
            fila.style.display = "none";
        }
    });
}

/* ============================= */
/* FECHA ACTUAL EN HEADER */
/* ============================= */

document.addEventListener("DOMContentLoaded", () => {
    const fecha = new Date().toLocaleDateString("es-CO", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    const fechaEl = document.getElementById("fechaHoy");
    if (fechaEl) fechaEl.textContent = fecha;
});
