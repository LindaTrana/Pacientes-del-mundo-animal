let inputMascota = document.querySelector('#mascota');
let inputPropietario = document.querySelector('#propietario');
let inputTelefono = document.querySelector('#telefono');
let inputFecha = document.querySelector('#fecha');
let inputHora = document.querySelector('#hora');
let inputSintomas = document.querySelector('#sintomas');

let formulario = document.querySelector('#nueva-cita');
let contenedorCitas = document.querySelector('.mostrar-citas');

inputMascota.addEventListener('change',datosCitas);
inputPropietario.addEventListener('change',datosCitas);
inputTelefono.addEventListener('change',datosCitas);
inputFecha.addEventListener('change',datosCitas);
inputHora.addEventListener('change',datosCitas);
inputSintomas.addEventListener('change',datosCitas);

formulario.addEventListener('submit', enviarCita)

let datosPaciente ={
    mascota:'',
    propietario:'',
    telefono:'',
    fecha:'',
    hora:'',
    sintomas:''
}

class Notificacion{
    constructor({tipo, texto}){
        this.texto = texto
        this.tipo = tipo
        this.mostrar()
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
        alertaDuplicada?.remove()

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
        this.citas = []
    }

    agregar(cita){
        this.citas = [...this.citas, cita]
        this.mostrar()
    }

    mostrar(){

        while(contenedorCitas.firstChild){
            contenedorCitas.removeChild(contenedorCitas.firstChild);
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

            const email = document.createElement('p');
            email.classList.add('mb-3', 'text-secondary');
            email.innerHTML = `<strong class="text-uppercase">E-mail:</strong> ${cita.telefono}`;

            const fecha = document.createElement('p');
            fecha.classList.add('mb-3', 'text-secondary');
            fecha.innerHTML = `<strong class="text-uppercase">Fecha:</strong> ${cita.fecha}`;

            const sintomas = document.createElement('p');
            sintomas.classList.add('mb-3', 'text-secondary');
            sintomas.innerHTML = `<strong class="text-uppercase">Síntomas:</strong> ${cita.sintomas}`;

            // Agregar al HTML
            divCita.appendChild(paciente);
            divCita.appendChild(propietario);
            divCita.appendChild(email);
            divCita.appendChild(fecha);
            divCita.appendChild(sintomas);
            contenedorCitas.appendChild(divCita);
        });
    }
}

function datosCitas(e){
    datosPaciente[e.target.name] = e.target.value;
}

let citas = new AdminCita();

function enviarCita(e){
    e.preventDefault();

    if(Object.values(datosPaciente).some(valor => valor.trim() === '')){
        new Notificacion({
            tipo:'error',
            texto:'Todos los campos deben llenarse.'
        })

        return;

    } else {
       citas.agregar({...datosPaciente});
       formulario.reset();
       reiniciarObjeto();
       new Notificacion({
        tipo:'exito',
        texto:'registro guardado con exito.'
       })
    }
}

function reiniciarObjeto(){

    Object.assign(datosPaciente,{
        mascota:'',
        propietario:'',
        telefono:'',
        fecha:'',
        hora:'',
        sintomas:''
    })
}
