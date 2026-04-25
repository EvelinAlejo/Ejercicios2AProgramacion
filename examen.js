class ValidarDatos extends Error{
    constructor(){
        super(aviso)
        this.name="ErrorDatosinvalidos"
    }
}

class Persona{ // esta es la clase padre
    #nombre
    #years
    #sexo

    constructor(nombre, years, sexo){
        this.#nombre=nombre
        this.#years=years
        this.#sexo=sexo
    }
    get leerNombre(){
        return this.#nombre
    }

    set modificarNombre(nuevoNombre){
        this.#nombre=nuevoNombre
    }

    get leerYears(){
        return this.#years
    }

    set modificarYears(nuevoYears){
        this.#years=nuevoYears
    }

    get leerSexo(){
        return this.#sexo
    }

    set modificarSexo(nuevoSexo){
        this.#sexo=nuevoSexo
    }
}

//sub de persona
class Medico extends Persona{

    #nombre
    #years
    #sexo

    constructor(nombre, years, sexo, especialidad, area){ // datos del doctor
        this.#nombre=nombre
        this.#years=years
        this.#sexo=sexo
        this.especialidad=especialidad
        this.area=area
    }

    get leerNombre(){
        return this.#nombre
    }

    set modificarNombre(nuevoNombre){
        this.#nombre=nuevoNombre
    }


}

class Psicologo extends Persona{

}

class Administrador extends Persona{

}

class Paciente extends Persona{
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
        console.log(` el paciente es : ${this.modificarNombre} , edad: ${this.years} , sexo: ${this.sexo} tratamiento a tomar : ${this.tratamiento} fecha: ${this.fecha}`)

    }
}

let nuevoPaciente=new Paciente("evelin", 23,  "femenino","revición general", "23 de agosto" )
nuevoPaciente.leerNombre
nuevoPaciente.modificarNombre("ma")
console.log(nuevoPaciente.modificarNombre)