let inputMascota = document.querySelector('#mascota');
let inputPropietario = document.querySelector('#propietario');
let inputTelefono = document.querySelector('#telefono');
let inputFecha = document.querySelector('#fecha');
let inputHora = document.querySelector('#hora');
let inputSintomas = document.querySelector('#sintomas');

let formulario = document.querySelector('#nueva-cita')

let datosPaciente ={
    mascota:'',
    propietario:'',
    telefono:'',
    fecha:'',
    hora:'',
    sintomas:''
}

inputMascota.addEventListener('change',datosCitas);
inputPropietario.addEventListener('change',datosCitas);
inputTelefono.addEventListener('change',datosCitas);
inputFecha.addEventListener('change',datosCitas);
inputHora.addEventListener('change',datosCitas);
inputSintomas.addEventListener('change',datosCitas);

formulario.addEventListener('submit', enviarCita)

function datosCitas(e){
    datosPaciente[e.target.name] = e.target.value;
}

function enviarCita(e){
    e.preventDefault();

    if(Object.values(datosPaciente).some(valor => valor.trim() === '')){
        new Notificacion({
            tipo:'error',
            texto:'Todos los campos deben llenarse.'
        })

        return;

    }else{
       console.log(datosPaciente);
    }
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

        this.tipo === 'error' ? alerta.classList.add('alert-danger') : alerta.classList.add('alert-success');

        alerta.textContent = this.texto;

        formulario.parentElement.insertBefore(alerta,formulario)
    }
}