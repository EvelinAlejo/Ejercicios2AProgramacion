class ValidarDatos extends Error{
    constructor(){
        super(aviso)
        this.name="ErrorDatosinvalidos"
    }
}


class Paciente {
    #nombre
        constructor(nombre, years, sexo, tratamiento, fecha){ // datos del doctor
        this.#nombre=nombre
        this.years=years
        this.sexo=sexo
        this.tratamiento=tratamiento
        this.fecha=fecha
    }

    set modificarNombre(nuevoNombre){
        try{
            console.log(`validando cita , del paciente: ${nuevoNombre} `)

            if(!nuevoNombre || nuevoNombre.trim()===""){
                throw new ValidarDatos("error el nombre del paciente esta vacío")
            }
            if(nuevoNombre.lenght<2){
                throw new ValidarDatos("error el nombre debe de tener mas de 2 caracteres ")
            }
            this.#nombre=nuevoNombre
        }catch(error){
            console.error("nombre invalido")
        }
    }

        get leerNombre(){
        return this.#nombre
    }

    

    mostrarInfo(){ 
        console.log(` el paciente es : ${this.#nombre} , edad: ${this.years} , sexo: ${this.sexo} tratamiento a tomar : ${this.tratamiento} fecha: ${this.fecha}`)

    }
}

let nuevoPaciente=new Paciente("e", 23,  "femenino","revición general", "23 de agosto" )
nuevoPaciente.leerNombre
nuevoPaciente.modificarNombre("m")
console.log(nuevoPaciente.modificarNombre)
nuevoPaciente.mostrarInfo()