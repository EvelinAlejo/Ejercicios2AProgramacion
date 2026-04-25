class ValidarEmail extends Error {
    constructor(aviso) {
        super(aviso);
        this.name = "ValidarEmailError";
    }
}


class Persona{
    constructor(nombre, edad){
        this.nombre=nombre
        this.edad=edad
}
class Paciente  extends Persona{
    #nombre
    constructor(nombre, years, sexo){
        this.#nombre=nombre
        this.years=years
        this.sexo=sexo
    }
    validar(email) {
        try {
            console.log(`Validando email: ${email} del paciente ${this.#nombre} edad: ${this.years}, sexo:${this.sexo}`);

            // validar no vacío
            if (!email || email.trim() === "") {
                throw new ValidarEmail("El email no puede ir vacío");
            }

            // validar que incluya el @
            if (!email.includes("@")) {
                throw new ValidarEmail("El email debe contener @");
            }

            // separar usuario y dominio
            const [usuario, dominio] = email.split("@"); // dominio .com

            // validar que el usuario no esté vacío
            if (!usuario || usuario.trim() === "") {
                throw new ValidarEmail("El nombre de usuario no puede estar vacío");
            }

            // validar que no empiece con @
            if (email.startsWith("@")) {
                throw new ValidarEmail("El email no puede empezar con @");
            }

            // validar que no termine con @
            if (email.endsWith("@")) {
                throw new ValidarEmail("El email no puede terminar con @");
            }

            // validar que el dominio tenga al menos un punto
            if (!dominio.includes(".")) {
                throw new ValidarEmail("El dominio debe contener al menos un punto");
            }

            return true; // si pasa todas las validaciones
        } catch (error) {
            console.error(error.message);
            return false;
        }
    }




}

// objeto
let emeycito = new Paciente("angel  del carmen ", 23, "masculino");
let pas=new Paciente("evelin",34,  "femenino")
// pruebas
console.log(pas.validar("evelin.@gmail"));      // false
console.log(pas.validar(""));                   // false
console.log(pas.validar("evelin.23@"));         // false
console.log(pas.validar("@enepiesa.evelin"));   // false
console.log(pas.validar("evelin@com"));         // false
console.log(pas.validar("evelin@gmail.com"));   // true

console.log(emeycito.validar("angel.@gmail"));      // false
console.log(emeycito.validar(""));                   // false
console.log(emeycito.validar("angel.23@"));         // false
console.log(emeycito.validar("@enepiesa.evelin"));   // false
console.log(emeycito.validar("angel@com"));         // false
console.log(emeycito.validar("angel@gmail.com"))

class Doctor extends Persona{
    #nombre
    constructor(nombre, especialidad, disponible){
        this.#nombre=nombre
        this.especialidad=especialidad
        this.disponible=false
    }

    get leer(){
        return this.#nombre
    }

    set cambiarN(nuevoNombre){
        this.#nombre=nuevoNombre
    }

    saberdisponible(){
        this.disponible=true
        return this.disponible
    }

    mostrar(){
        console.log(`el doctor:  ${this.#nombre} , especialidad: ${this.especialidad}  disponible ${this.disponible}: `)
    }
}

let doctorcito =new Doctor("manuel", "doctor general ", false)
doctorcito.leer
doctorcito.cambiarN="celio"
doctorcito.saberdisponible(false)
doctorcito.mostrar()


class Psicologo extends Persona{
    constructor(nombre, especialidad, area){
        super(nombre, edad)
        this.area=area
    }

    get nom(){
        return this.#nombre
    }

    set n(nuevoNombre){
        this.#nombre=nuevoNombre
    }

    saberdisponibleX(){
        this.disponible=true
        return this.disponible
    }

    mostrarX(){
        console.log(`el Psicologo:  ${this.nombre} , especialidad: ${this.especialidad}  disponible ${this.disponible}, area: ${this.area} `)
    }
}

let Xsicologo =new Psicologo("santiago", "psicologo general ", false)
Xsicologo.nom
Xsicologo.n="celio"
Xsicologo.saberdisponibleX(false)
Xsicologo.mostrarX()



