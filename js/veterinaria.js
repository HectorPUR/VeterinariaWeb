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

cargarRazas();
