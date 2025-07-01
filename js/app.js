let inputMascota = document.querySelector('#mascota');
let inputPropietario = document.querySelector('#propietario');
let inputTelefono = document.querySelector('#telefono');
let inputFecha = document.querySelector('#fecha');
let inputHora = document.querySelector('#hora');
let inputSintomas = document.querySelector('#sintomas');

let formulario = document.querySelector('#nueva-cita');
let formularioInput = document.querySelector('#nueva-cita input[type="submit"]');
let contenedorCitas = document.querySelector('.mostrar-citas');

inputMascota.addEventListener('change',datosCitas);
inputPropietario.addEventListener('change',datosCitas);
inputTelefono.addEventListener('change',datosCitas);
inputFecha.addEventListener('change',datosCitas);
inputHora.addEventListener('change',datosCitas);
inputSintomas.addEventListener('change',datosCitas);

formulario.addEventListener('submit', enviarCita);

let editado = false;

let datosPaciente ={
    id:generarId(),
    mascota:'',
    propietario:'',
    telefono:'',
    fecha:'',
    hora:'',
    sintomas:''
}

class Notificacion{
    constructor({tipo, texto}){
        this.texto = texto;
        this.tipo = tipo;
        this.mostrar();
    }

    mostrar(){
        const alerta = document.createElement('DIV');
        alerta.classList.add('alert',
                            'text-center',
                            'w-100',       
                            'p-3',
                            'my-3',
                            'fw-bold',
                            'text-uppercase',
                            'small'
        );

        // comprueba si ya existe alerta y eliminarla si exista.
        let alertaDuplicada = document.querySelector('.alert');
        alertaDuplicada?.remove();

        this.tipo === 'error' ? alerta.classList.add('alert-danger') : alerta.classList.add('alert-success');

        alerta.textContent = this.texto;

        formulario.parentElement.insertBefore(alerta,formulario);

        //eliminar la alerta transcurridos 3 segundos.
        setTimeout(()=>{
            alerta.remove();
        },3000);
    }


}

class AdminCita{
    constructor(){
        this.citas = [];
    }

    agregar(cita){
        this.citas = [...this.citas, cita];
        this.mostrar();
    }

    editar(citaActualizada){
        this.citas = this.citas.map(cita => cita.id == citaActualizada.id ? citaActualizada : cita)
        this.mostrar();
    }

    eliminar(id){
        this.citas = this.citas.filter(cita => cita.id != id);
        this.mostrar();
        new Notificacion({
            tipo:'error',
            texto:'Se elimino el paciente.'
        })
    }

    mostrar(){

        while(contenedorCitas.firstChild){
            contenedorCitas.removeChild(contenedorCitas.firstChild);
        }

        if(this.citas.length === 0){
            contenedorCitas.innerHTML = `
                <h2 id="administra" class="mb-4">Administra tus Citas</h2>
                <p id="citas" class="list-group lista-citas">No hay pacientes</p>
            `;
            return;
        }

        this.citas.forEach(cita => {
            const divCita = document.createElement('div');
            divCita.classList.add('container', 'my-4', 'p-4', 'bg-white', 'shadow', 'rounded');

            const paciente = document.createElement('p');
            paciente.classList.add('mb-3', 'text-secondary');
            paciente.innerHTML = `<strong class="text-uppercase">Paciente:</strong> ${cita.mascota}`;

            const propietario = document.createElement('p');
            propietario.classList.add('mb-3', 'text-secondary');
            propietario.innerHTML = `<strong class="text-uppercase">Propietario:</strong> ${cita.propietario}`;

            const telefono = document.createElement('p');
            telefono.classList.add('mb-3', 'text-secondary');
            telefono.innerHTML = `<strong class="text-uppercase">E-mail:</strong> ${cita.telefono}`;

            const fecha = document.createElement('p');
            fecha.classList.add('mb-3', 'text-secondary');
            fecha.innerHTML = `<strong class="text-uppercase">Fecha:</strong> ${cita.fecha}`;

            const sintomas = document.createElement('p');
            sintomas.classList.add('mb-3', 'text-secondary');
            sintomas.innerHTML = `<strong class="text-uppercase">Síntomas:</strong> ${cita.sintomas}`;

            // botones eliminar y editar
            const btnEditar = document.createElement('button');
            btnEditar.classList.add('py-2', 'px-5', 'bg-primary', 'text-white', 'fw-bold', 'text-uppercase', 'rounded', 'd-flex', 'aling-items-center', 'gap-2', 'boton-editar');
            btnEditar.innerHTML = 'Editar <svg fill="none" class="h-5 w-5" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" stroke="currentColor"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>'
            const clone = {...cita}
            btnEditar.onclick = () => editarPaciente(clone);

            const btnEliminar = document.createElement('button');
            btnEliminar.classList.add('py-2', 'px-5', 'bg-danger', 'text-white', 'fw-bold', 'text-uppercase', 'rounded', 'd-flex', 'aling-items-center', 'gap-2');
            btnEliminar.innerHTML = 'Eliminar <svg fill="none" class="h-5 w-5" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" stroke="currentColor"><path d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>'
            btnEliminar.onclick = () => this.eliminar(cita.id);

            const contenedorBotones = document.createElement('DIV');
            contenedorBotones.classList.add('d-flex','justify-content-between','mt-5');

            contenedorBotones.appendChild(btnEditar);
            contenedorBotones.appendChild(btnEliminar);
            // Agregar al HTML
            divCita.appendChild(paciente);
            divCita.appendChild(propietario);
            divCita.appendChild(telefono);
            divCita.appendChild(fecha);
            divCita.appendChild(sintomas);
            divCita.appendChild(contenedorBotones);
            contenedorCitas.appendChild(divCita);
        });
    }
}

function datosCitas(e){
    datosPaciente[e.target.name] = e.target.value;
}

//?INSTANCIA DE ADMINCITA
let citas = new AdminCita();

function enviarCita(e){
    e.preventDefault();

    if(Object.values(datosPaciente).some(valor => valor.trim() === '')){
        new Notificacion({
            tipo:'error',
            texto:'Todos los campos deben llenarse.'
        })
        return;
    } 

    if (editado){
        citas.editar({...datosPaciente});
        new Notificacion({
            tipo:'exito',
            texto:'registro guardado con exito.'
        })
    } else {
        citas.agregar({...datosPaciente});
        new Notificacion({
            tipo:'exito',
            texto:'Paciente registrado.'
        })
    }

    formulario.reset();
    reiniciarObjeto();
    formularioInput.value = 'Registrar paciente'
    editado = false
}

function reiniciarObjeto(){

    Object.assign(datosPaciente,{
        id:generarId(),
        mascota:'',
        propietario:'',
        telefono:'',
        fecha:'',
        hora:'',
        sintomas:''
    })
}

function generarId(){
    return Math.random().toString(36).substring(2) + Date.now();
}

function editarPaciente(cita){
    Object.assign(datosPaciente,cita);

    inputMascota.value =cita.mascota;
    inputPropietario.value =cita.propietario;
    inputFecha.value =cita.fecha;
    inputHora.value =cita.hora;
    inputTelefono.value =cita.telefono;
    inputSintomas.value =cita.sintomas;

    editado = true

    formularioInput.value = 'Guardar cambios'
}
