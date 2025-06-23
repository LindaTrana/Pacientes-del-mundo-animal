let inputMascota = document.querySelector('#mascota');
let inputPropietario = document.querySelector('#propietario');
let inputTelefono = document.querySelector('#telefono');
let inputFecha = document.querySelector('#fecha');
let inputHora = document.querySelector('#hora');
let inputSintomas = document.querySelector('#sintomas');

let formulario = document.querySelector('#nueva-cita');
let contenedorCitas = document.querySelector('.mostrar-citas');

console.log(contenedorCitas)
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

        formulario.parentElement.insertBefore(alerta,formulario)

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
        console.log(this.citas);
    }

    mostrar(){
        this.citas.forEach((c) =>{
            let divCita = document.createElement('DIV');
            divCita.classList.add('mx-3',
                            'my-4',
                            'bg-white',
                            'shadow-sm',       
                            'py-4',
                            'px-3',
                            'rounded',
        );

        let divMascota = document.createElement('P');
        divMascota.classList.add('fw-normal',
                            'mb-3',
                            'text-scondary',
                            'text-capitalize',
        );
        divMascota.innerHTML = `<span class ="font-bold uppercase">${c.mascota}</span>`

        divCita.appendChild(divMascota)
        contenedorCitas.appendChild(divCita);
        })
    }
}

function datosCitas(e){
    datosPaciente[e.target.name] = e.target.value;
}

let citas = new AdminCita(datosPaciente);

function enviarCita(e){
    e.preventDefault();

    if(Object.values(datosPaciente).some(valor => valor.trim() === '')){
        new Notificacion({
            tipo:'error',
            texto:'Todos los campos deben llenarse.'
        })

        return;

    }else{
       citas.agregar(datosPaciente);
       citas.mostrar()
    }
}
