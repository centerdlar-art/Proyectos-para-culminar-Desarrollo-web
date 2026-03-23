let tareas = [];

function agregarTarea() {
    let texto = document.getElementById('nuevaTarea').value;
    
    if (texto === '') {
        alert('Escribe una tarea');
        return;
    }
    
    let tarea = {
        id: Date.now(),
        texto: texto,
        completada: false
    };
    
    tareas.push(tarea);
    document.getElementById('nuevaTarea').value = '';
    mostrarTodas();
}

function mostrarTodas() {
    let html = '';
    
    for (let i = 0; i < tareas.length; i++) {
        let tarea = tareas[i];
        let clase = tarea.completada ? 'tarea completada' : 'tarea';
        let checked = tarea.completada ? 'checked' : '';
        
        html = html + `
            <div class="${clase}" id="tarea-${tarea.id}">
                <input type="checkbox" ${checked} onclick="cambiarEstado(${tarea.id})">
                <span class="texto">${tarea.texto}</span>
                <button onclick="eliminarTarea(${tarea.id})">✖</button>
            </div>
        `;
    }
    
    if (tareas.length === 0) {
        html = '<p style="text-align:center; color:gray;">No hay tareas</p>';
    }
    
    document.getElementById('listaTareas').innerHTML = html;
}

function mostrarPendientes() {
    let html = '';
    
    for (let i = 0; i < tareas.length; i++) {
        let tarea = tareas[i];
        
        if (!tarea.completada) {
            html = html + `
                <div class="tarea" id="tarea-${tarea.id}">
                    <input type="checkbox" onclick="cambiarEstado(${tarea.id})">
                    <span class="texto">${tarea.texto}</span>
                    <button onclick="eliminarTarea(${tarea.id})">✖</button>
                </div>
            `;
        }
    }
    
    if (html === '') {
        html = '<p style="text-align:center; color:gray;">No hay tareas pendientes</p>';
    }
    
    document.getElementById('listaTareas').innerHTML = html;
}

function mostrarCompletadas() {
    let html = '';
    
    for (let i = 0; i < tareas.length; i++) {
        let tarea = tareas[i];
        
        if (tarea.completada) {
            html = html + `
                <div class="tarea completada" id="tarea-${tarea.id}">
                    <input type="checkbox" checked onclick="cambiarEstado(${tarea.id})">
                    <span class="texto">${tarea.texto}</span>
                    <button onclick="eliminarTarea(${tarea.id})">✖</button>
                </div>
            `;
        }
    }
    
    if (html === '') {
        html = '<p style="text-align:center; color:gray;">No hay tareas completadas</p>';
    }
    
    document.getElementById('listaTareas').innerHTML = html;
}

function cambiarEstado(id) {
    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i].id === id) {
            tareas[i].completada = !tareas[i].completada;
            break;
        }
    }
    mostrarTodas();
}

function eliminarTarea(id) {
    let nuevasTareas = [];
    
    for (let i = 0; i < tareas.length; i++) {
        if (tareas[i].id !== id) {
            nuevasTareas.push(tareas[i]);
        }
    }
    
    tareas = nuevasTareas;
    mostrarTodas();
}

agregarTareaEjemplo();

function agregarTareaEjemplo() {
    tareas.push({id: 1, texto: 'Aprender HTML', completada: true});
    tareas.push({id: 2, texto: 'Aprender CSS', completada: true});
    tareas.push({id: 3, texto: 'Aprender JavaScript', completada: false});
    tareas.push({id: 4, texto: 'Hacer proyectos', completada: false});
    
    mostrarTodas();
}
