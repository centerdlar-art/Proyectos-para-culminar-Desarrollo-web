let empleados = [];
let empleadoEditando = null;

function agregarEmpleado() {
    let nombre = document.getElementById('nombre').value;
    let apellido = document.getElementById('apellido').value;
    let email = document.getElementById('email').value;
    let telefono = document.getElementById('telefono').value;
    let departamento = document.getElementById('departamento').value;
    
    if (nombre === ''  apellido === ''  email === '') {
        alert('Por favor completa los campos obligatorios (nombre, apellido, email)');
        return;
    }
    
    if (empleadoEditando) {
        for (let i = 0; i < empleados.length; i++) {
            if (empleados[i].id === empleadoEditando) {
                empleados[i].nombre = nombre;
                empleados[i].apellido = apellido;
                empleados[i].email = email;
                empleados[i].telefono = telefono;
                empleados[i].departamento = departamento;
                break;
            }
        }
        empleadoEditando = null;
        document.querySelector('button').innerHTML = 'Agregar Empleado';
    } else {
        let nuevoEmpleado = {
            id: Date.now(),
            nombre: nombre,
            apellido: apellido,
            email: email,
            telefono: telefono,
            departamento: departamento
        };
        
        empleados.push(nuevoEmpleado);
    }
    
    limpiarFormulario();
    mostrarEmpleados();
}

function mostrarEmpleados() {
    let html = '';
    
    for (let i = 0; i < empleados.length; i++) {
        let emp = empleados[i];
        
        html = html + `
            <div class="empleado">
                <div class="empleado-info">
                    <p><strong>${emp.nombre} ${emp.apellido}</strong></p>
                    <p>📧 ${emp.email}</p>
                    <p>📞 ${emp.telefono || 'No disponible'}</p>
                    <p>🏢 ${emp.departamento || 'No especificado'}</p>
                </div>
                <div class="empleado-acciones">
                    <button class="editar" onclick="editarEmpleado(${emp.id})">✏️</button>
                    <button onclick="eliminarEmpleado(${emp.id})">❌</button>
                </div>
            </div>
        `;
    }
    
    if (empleados.length === 0) {
        html = '<p style="text-align:center; color:gray;">No hay empleados</p>';
    }
    
    document.getElementById('listaEmpleados').innerHTML = html;
}

function buscarEmpleados() {
    let texto = document.getElementById('buscador').value.toLowerCase();
    
    if (texto === '') {
        mostrarEmpleados();
        return;
    }
    
    let html = '';
    
    for (let i = 0; i < empleados.length; i++) {
        let emp = empleados[i];
        let nombreCompleto = (emp.nombre + ' ' + emp.apellido).toLowerCase();
        let email = emp.email.toLowerCase();
        let departamento = (emp.departamento || '').toLowerCase();
        
        if (nombreCompleto.includes(texto)  email.includes(texto)  departamento.includes(texto)) {
            html = html + `
                <div class="empleado">
                    <div class="empleado-info">
                        <p><strong>${emp.nombre} ${emp.apellido}</strong></p>
                        <p>📧 ${emp.email}</p>
                        <p>📞 ${emp.telefono || 'No disponible'}</p>
                        <p>🏢 ${emp.departamento || 'No especificado'}</p>
                    </div>
                    <div class="empleado-acciones">
                        <button class="editar" onclick="editarEmpleado(${emp.id})">✏️</button>
                        <button onclick="eliminarEmpleado(${emp.id})">❌</button>
                    </div>
                </div>
            `;
        }
    }
    
    if (html === '') {
        html = '<p style="text-align:center; color:gray;">No se encontraron empleados</p>';
    }
    
    document.getElementById('listaEmpleados').innerHTML = html;
}

function editarEmpleado(id) {
    for (let i = 0; i < empleados.length; i++) {
        if (empleados[i].id === id) {
            document.