document.addEventListener('DOMContentLoaded', function () {

    // --- BASE DE DATOS SIMULADA ---
    // Usamos los datos de tu archivo para que se vea realista
    const db_movimientos = [
        { fecha: "2025-11-13 23:10:35", almacen: "Vallecas", tipo: "Ingreso", producto: "Champiñón", formato: "Bolsa (1 kg)", cantidad: 14, usuario: "user1@email.com" },
        { fecha: "2025-11-13 23:09:58", almacen: "Vallecas", tipo: "Ingreso", producto: "Cochinita", formato: "Bolsa (1.5 kg)", cantidad: 21, usuario: "user2@email.com" },
        { fecha: "2025-11-11 20:43:16", almacen: "Vallecas", tipo: "Ingreso", producto: "Tinga", formato: "Bolsa (1 kg)", cantidad: 47, usuario: "user1@email.com" },
        { fecha: "2025-11-08 11:11:04", almacen: "Vallecas", tipo: "Salida", producto: "Birria", formato: "Bolsa (1.5 kg)", cantidad: -31, usuario: "user2@email.com" },
        { fecha: "2025-11-08 11:11:25", almacen: "Palencia", tipo: "Ingreso", producto: "Birria", formato: "Bolsa (1.5 kg)", cantidad: 31, usuario: "user1@email.com" },
        { fecha: "2025-10-28 14:18:26", almacen: "Vallecas", tipo: "Ingreso", producto: "Pastor", formato: "Bolsa (1.5 kg)", cantidad: 28, usuario: "user2@email.com" },
        { fecha: "2025-10-25 12:10:15", almacen: "Palencia", tipo: "Ingreso", producto: "Pastor", formato: "Bolsa (1.5 kg)", cantidad: 19, usuario: "user1@email.com" },
        { fecha: "2025-10-24 13:52:08", almacen: "Palencia", tipo: "Ingreso", producto: "Carnitas", formato: "Bolsa (1.5 kg)", cantidad: 21, usuario: "user2@email.com" },
        { fecha: "2025-10-23 21:26:55", almacen: "Vallecas", tipo: "Salida", producto: "Res", formato: "Bolsa (1.5 kg)", cantidad: -27, usuario: "user1@email.com" },
        { fecha: "2025-10-20 15:44:00", almacen: "Palencia", tipo: "Ingreso", producto: "Queso 1Kg", formato: "Bolsa (1 kg)", cantidad: 37, usuario: "user2@email.com" }
    ];

    // --- ELEMENTOS DEL DOM ---
    const navLinks = document.querySelectorAll('.navbar-menu a, .navbar-logo');
    const pages = document.querySelectorAll('main');
    const modal = document.getElementById('registro-modal');
    const openModalBtn = document.getElementById('open-modal-btn');
    const closeButtons = document.querySelectorAll('.close-button');
    const btnGuardar = document.getElementById('btn-guardar');

    // --- RENDERIZADO DE TABLAS ---
    function renderTablaMovimientos(data) {
        const tbody = document.getElementById('tabla-movimientos').querySelector('tbody');
        tbody.innerHTML = '';
        data.forEach(item => {
            tbody.innerHTML += `
                <tr>
                    <td>${item.fecha}</td>
                    <td>${item.usuario}</td>
                    <td>${item.tipo}</td>
                    <td>${item.producto}</td>
                    <td>${item.almacen}</td>
                    <td>${item.cantidad}</td>
                </tr>`;
        });
    }
    
    function renderTablaProduccion(data) {
        const tbody = document.getElementById('tabla-produccion').querySelector('tbody');
        tbody.innerHTML = '';
        const ingresos = data.filter(item => item.tipo === 'Ingreso');
        ingresos.forEach(item => {
            tbody.innerHTML += `
                <tr>
                    <td>${item.fecha}</td>
                    <td>${item.producto}</td>
                    <td>${item.formato}</td>
                    <td>${item.cantidad}</td>
                    <td>${item.usuario}</td>
                </tr>`;
        });
    }
    
    // --- NAVEGACIÓN ---
    function showPage(targetId) {
        pages.forEach(page => page.classList.remove('active'));
        document.getElementById(targetId).classList.add('active');
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.target === targetId) link.classList.add('active');
        });
        // Actualizar tablas al cambiar de página
        if (targetId === 'mockup-movimientos') renderTablaMovimientos(db_movimientos);
        if (targetId === 'mockup-produccion') renderTablaProduccion(db_movimientos);
    }

    navLinks.forEach(link => link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.dataset.target;
        if (targetId) showPage(targetId);
    }));

    // --- LÓGICA DEL MODAL ---
    openModalBtn.addEventListener('click', () => modal.style.display = 'block');
    closeButtons.forEach(btn => btn.addEventListener('click', () => modal.style.display = 'none'));

    btnGuardar.addEventListener('click', () => {
        alert('¡Movimiento registrado! (Simulación). La tabla de movimientos se actualizará.');
        // Aquí iría el código para tomar los datos del form y añadirlos a db_movimientos
        modal.style.display = 'none';
        document.getElementById('form-movimiento').reset();
    });

    // --- LÓGICA PARA "CREAR NUEVO" ---
    function setupCrearNuevo(selectId) {
        const select = document.getElementById(selectId);
        select.addEventListener('change', () => {
            if (select.value === 'crear_nuevo') {
                const nuevoValor = prompt(`Ingrese el nuevo valor para ${select.previousElementSibling.textContent}`);
                if (nuevoValor) {
                    const newOption = new Option(nuevoValor, nuevoValor);
                    select.insertBefore(newOption, select.options[select.options.length - 1]);
                    newOption.selected = true;
                } else {
                    select.selectedIndex = 0;
                }
            }
        });
    }
    setupCrearNuevo('modal-producto');
    setupCrearNuevo('modal-formato');
    setupCrearNuevo('modal-presentacion');

    // --- LÓGICA DE FILTROS ---
    document.getElementById('btn-filtrar-produccion').addEventListener('click', () => {
        alert('Filtrando reporte de producción... (Simulación)');
        // Aquí iría el código para filtrar db_movimientos y llamar a renderTablaProduccion con los datos filtrados.
    });
    
    document.getElementById('btn-filtrar-movimientos').addEventListener('click', () => {
        alert('Buscando movimientos... (Simulación)');
        // Aquí iría el código para filtrar db_movimientos y llamar a renderTablaMovimientos con los datos filtrados.
    });
    
    const userFilterSelect = document.getElementById('filtro-mov-usuario');
    if (userFilterSelect) {
        userFilterSelect.addEventListener('change', () => {
            const selectedOption = userFilterSelect.options[userFilterSelect.selectedIndex];
            document.getElementById('selected-user-display').textContent = selectedOption.text;
        });
    }

    // --- INICIALIZACIÓN DE LA APP ---
    function init() {
        // Poblar selects de filtros dinámicamente
        const usuarios = [...new Set(db_movimientos.map(item => item.usuario))];
        const productos = [...new Set(db_movimientos.map(item => item.producto))];
        const formatos = [...new Set(db_movimientos.map(item => item.formato))];
        
        const userSelect = document.getElementById('filtro-mov-usuario');
        usuarios.forEach(u => userSelect.innerHTML += `<option value="${u}">${u}</option>`);
        
        const prodSelect = document.getElementById('filtro-prod-producto');
        productos.forEach(p => prodSelect.innerHTML += `<option value="${p}">${p}</option>`);

        const formatoSelect = document.getElementById('filtro-prod-formato');
        formatos.forEach(f => formatoSelect.innerHTML += `<option value="${f}">${f}</option>`);

        // Poblar selects del modal
        const modalProd = document.getElementById('modal-producto');
        productos.forEach(p => modalProd.insertBefore(new Option(p, p), modalProd.options[0]));
        
        const modalForm = document.getElementById('modal-formato');
        formatos.forEach(f => modalForm.insertBefore(new Option(f, f), modalForm.options[0]));
        
        // Iniciar en la página de Inicio
        showPage('mockup-inicio');
    }

    init();
});