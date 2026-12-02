const base=[
    {user: 'Administrador', pass:'1209', rol:'Administrador', url:'index_ante.html', Paginas:['index_ante.html','personal.html','citas.html','transporte.html', 'agendar.html', 'expediente.html']},
    {user: 'Veterinario', pass:'1209', rol:'Veterinarios', url:'agendar.html', Paginas:['agendar.html', 'index_ante.html', 'citas.html', 'expediente.html']},
    {user: 'Recepcionista', pass:'1209', rol:'Recepcionistas', url:'citas.html', Paginas:['citas.html', 'index_ante.html']},
    {user: 'Auxiliar', pass:'1209', rol:'Auxiliares', url:'transporte.html', Paginas:['transporte.html']}
];

//iniciar sesion
function iniciarSesion(e){
    e.preventDefault();
    const inputUser = document.getElementById('inputUser').value.trim();
    const inputPass = document.getElementById('inputPass').value.trim();

    const usuarioAutenticado=base.find(
        u=> u.user=== inputUser && u.pass === inputPass
    );

    if(usuarioAutenticado){
        //almacenar datos sessionstorage
        sessionStorage.setItem('sesionActiva', JSON.stringify(usuarioAutenticado));
        registrarAcceso();
        //redirijo la pagina
        window.location.href=usuarioAutenticado.url; 
    }else{
        document.getElementById('errorMsg').classList.remove('d-none');
    
    }
}
    function cerrarSesion(){
        if(confirm("¿Quieres salir de la sesion?")){
        sessionStorage.removeItem('sesionActiva');
        window.location.href="index.html"
    }
}


    function verificarAcceso(rolRequerido){
        const sesion=JSON.parse(sessionStorage.getItem('sesionActiva'));
        if(!sesion){
            //no hay sesion
            window.location.href="index.html";
        }else if(sesion.rol !== rolRequerido){
            //si hay sesion pero no es de su rol
            window.location.href=sesion.url;
        }else{
            //all ok
            document.getElementById('infoUsuario').textContent=`😊 ${sesion.user}`;
        }

    }

    function ValidarPerfil(paginaAct){
        const sesion=JSON.parse(sessionStorage.getItem('sesionActiva'));
        if(!sesion){
            //no hay sesion
            window.location.href="index.html";
            return;
        }

        if(!sesion.Paginas.includes(paginaAct)){
            alert("No tienes permiso para acceder a esta página.");
            window.location.href=sesion.url;
            return;
        }

        const infoUsuario = document.getElementById('infoUsuario');
        if(infoUsuario){
            infoUsuario.textContent= "Usuario: " + sesion.user;
        }
    }

    function saltarLoginSiAutenticado(){
        const sesion=JSON.parse(sessionStorage.getItem('sesionActiva'));
        if(sesion){
            alert(`Ya hay una sesión iniciada como ${sesion.rol}.`);
            window.location.href=sesion.url;
        }
    }

    function registrarAcceso(){
        let accesos=JSON.parse(sessionStorage.getItem('accesos')) || [];
        let horaf= new Date();
        let fechaHora = horaf.toLocaleString();
        let nuevoAcceso = "Acceso"+(accesos.length+1)+": "+fechaHora;
        accesos.push(nuevoAcceso);
        sessionStorage.setItem('accesos', JSON.stringify(accesos));
    }
    
   // cargar datos de las API a mi web
async function cargarRazas(){

       const selEspecie = document.getElementById('especie');
    if(!selEspecie) return;
    const especie = selEspecie.value;

    if(especie == "perro"){

        const res = await fetch('https://dog.ceo/api/breeds/list/all');
        const data = await res.json();

        mostrarRazas(Object.keys(data.message));

    }else if(especie == "gato"){

        const res = await fetch('https://catfact.ninja/breeds?limit=100');
        const data = await res.json();

        mostrarRazas(data.data.map(gato => gato.breed));

    }

}

function mostrarRazas(razas){

    const contenedor = document.getElementById('razaMascota');

    let datos = '<option value="">Seleccionar raza</option>';

    razas.forEach(raza => {

        datos += `
            <option value="${raza}">
                ${raza}
            </option>
        `;

    });

    contenedor.innerHTML = datos;

}

// ================= CITAS (localStorage) =================
const CLAVE_CITAS = 'citasVeterinaria';

const CITAS_INICIALES = [
    {id: 1, fecha: '2026-10-23', hora: '12:00am', mascota: 'Candy', veterinario: 'Lucia M.',  estado: 'Confirmado'},
    {id: 2, fecha: '2026-10-23', hora: '1:00pm',  mascota: 'Max',   veterinario: 'Pablo H.',  estado: 'En espera'},
    {id: 3, fecha: '2026-10-23', hora: '2:00pm',  mascota: 'Zeus',  veterinario: 'Grecia J.', estado: 'En espera'},
    {id: 4, fecha: '2026-10-23', hora: '4:00pm',  mascota: 'Daisy', veterinario: 'Julian C.', estado: 'Atendida'}
];

const ESTADOS = ['En espera', 'Confirmado', 'Atendida'];
const COLOR_ESTADO = {'En espera': 'bg-warning', 'Confirmado': 'bg-success', 'Atendida': 'bg-primary'};

function obtenerCitas(){
    try{
        const guardado = localStorage.getItem(CLAVE_CITAS);
        if(guardado === null){
            // primera vez: cargar las citas de ejemplo
            localStorage.setItem(CLAVE_CITAS, JSON.stringify(CITAS_INICIALES));
            return CITAS_INICIALES.slice();
        }
        const citas = JSON.parse(guardado);
        return Array.isArray(citas) ? citas : [];
    }catch(e){
        console.error('No se pudo leer localStorage', e);
        return [];
    }
}

function guardarListaCitas(citas){
    try{
        localStorage.setItem(CLAVE_CITAS, JSON.stringify(citas));
        return true;
    }catch(e){
        console.error('No se pudo escribir en localStorage', e);
        return false;
    }
}

function guardarCita(){
    const v = id => document.getElementById(id).value.trim();
    const msg = document.getElementById('msgCita');

    const cita = {
        fecha: v('citaFecha'),
        hora: v('citaHora'),
        mascota: v('mascotaNombre'),
        veterinario: v('citaVeterinario'),
        estado: 'En espera',
        dueno: v('duenoNombre'),
        telefono: v('duenoTelefono'),
        direccion: v('duenoDireccion'),
        peso: v('mascotaPeso'),
        edad: v('mascotaEdad'),
        especie: v('especie'),
        raza: v('razaMascota'),
        alergias: (document.querySelector('input[name="alergias"]:checked') || {}).value || 'No',
        servicio: v('citaServicio'),
        motivo: v('citaMotivo'),
        consultorio: v('citaConsultorio')
    };

    const faltan = ['fecha','hora','mascota','veterinario','dueno','telefono','direccion','peso','edad','servicio','motivo','consultorio']
        .filter(k => !cita[k]);
    if(faltan.length){
        msg.textContent = 'Completa todos los campos.';
        msg.classList.remove('d-none');
        return;
    }
    if(!/^\d{10}$/.test(cita.telefono)){
        msg.textContent = 'El teléfono debe tener 10 dígitos.';
        msg.classList.remove('d-none');
        return;
    }

    const citas = obtenerCitas();
    cita.id = Date.now();
    citas.push(cita);
    if(!guardarListaCitas(citas)){
        msg.textContent = 'No se pudo guardar la cita';
        msg.classList.remove('d-none');
        return;
    }
    window.location.href = 'agendar.html';
}

function formatoFecha(iso){
    const [y, m, d] = iso.split('-');
    return (y && m && d) ? `${d}/${m}/${y}` : iso;
}

function minutosDeHora(h){
    const m = /^(\d{1,2}):(\d{2})\s*(am|pm)/i.exec(h);
    if(!m) return 0;
    let hr = parseInt(m[1], 10) % 12;
    if(m[3].toLowerCase() === 'pm') hr += 12;
    return hr * 60 + parseInt(m[2], 10);
}

function escaparHtml(t){
    return String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function mostrarCitas(){
    const tbody = document.getElementById('tablaCitas');
    if(!tbody) return;
    const citas = obtenerCitas().sort((a, b) =>
        a.fecha.localeCompare(b.fecha) || minutosDeHora(a.hora) - minutosDeHora(b.hora));

    if(!citas.length){
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">No hay citas registradas.</td></tr>';
        return;
    }
    tbody.innerHTML = citas.map(c => `
        <tr>
            <th scope="row">${formatoFecha(escaparHtml(c.fecha))}</th>
            <td>${escaparHtml(c.hora)}</td>
            <td>${escaparHtml(c.mascota)}</td>
            <td>${escaparHtml(c.veterinario)}</td>
            <td>
                <span class="estado ${COLOR_ESTADO[c.estado] || 'bg-secondary'}" style="cursor:pointer" title="Clic para cambiar el estado" onclick="cambiarEstado(${Number(c.id)})">${escaparHtml(c.estado)}</span>
            </td>
            <td>
                <button type="button" class="btn btn-sm btn-outline-danger" title="Eliminar cita" onclick="eliminarCita(${Number(c.id)})"><i class="bi bi-trash"></i></button>
            </td>
        </tr>`).join('');
}

function cambiarEstado(id){
    const citas = obtenerCitas();
    const c = citas.find(x => x.id === id);
    if(!c) return;
    c.estado = ESTADOS[(ESTADOS.indexOf(c.estado) + 1) % ESTADOS.length];
    guardarListaCitas(citas);
    mostrarCitas();
}

function eliminarCita(id){
    if(!confirm('¿Eliminar esta cita?')) return;
    guardarListaCitas(obtenerCitas().filter(x => x.id !== id));
    mostrarCitas();
}

cargarRazas();
