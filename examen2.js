class Persona {
    static BaseDeDatosPersonas = []
    #sexo;
    #nombre;
    #edad
    constructor(nombre, sexo, edad, especialidad){
        this.#nombre = nombre
        this.#edad = edad;
        this.#sexo = sexo;
        this.especialidad = especialidad;

        if(!nombre || nombre.lenght < 3){
            throw new ErrorSistema("El nombre requiere al menos 3 caracteres");
        }
        if(!sexo){
            throw new ErrorSistema("Se requiere al menos una letra referente al genero (M/F o H/M)")
        }
        if(edad < 0){
            throw new ErrorSistema("La persona debe tener por lo menos 1 año")
        }

        
        let DatosPersonas = {
            nombre: this.#nombre,
            edad: this.#edad,
            sexo: this.#sexo,
            especialidad: this.especialidad
        }
        Persona.BaseDeDatosPersonas.push(DatosPersonas)

        
    }

    get leerN(){
        return this.#nombre
    }

    set modificarN(nuevoN){
        try{
            console.log("validando nombre ")
            if(!nuevoN || nuevoN.trim()===""){
                throw new Error("error nombre vacío")
            }
            if(nuevoN.length<2){
                throw new Error("error el nombre ingresado al menos debe de tener mas de 3 caracteres")
            }
            this.#nombre=nuevoN
            console.log(`nombre actualizado a : ${nuevoN}`)
        }catch(error){
            console.error(error.message)
        }
    }
}

//subclases de peronas
class Medico extends Persona {
    constructor(nombre, sexo, edad, especialidad){
        super(nombre, sexo, edad, especialidad)
        if (!especialidad){
            throw new ErrorSistema("La persona debe contar con una especialidad")
        }
    }
}

class Psicologo extends Persona {
    constructor(nombre, sexo, edad, especialidad){
        super(nombre, sexo, edad, especialidad)
        if (!especialidad){
            throw new ErrorSistema("La persona debe contar con una especialidad")
        }
    }
}

class Administrador extends Persona {
    constructor(nombre, sexo, edad, especialidad){
        super(nombre, sexo, edad, especialidad)
        if (!especialidad){
            throw new ErrorSistema("La persona debe contar con una especialidad")
        }
    }
}

class Paciente extends Persona {
    constructor(nombre, sexo, edad){
        super(nombre, sexo, edad)  
    }
}

//consultas -------------------------- consultas ----------------
class consulta {
    static ConsultasDatos = []
    #fechaConsulta
    constructor(PacientE,Profesional,DiagMotivo,TratObserv,fechaConsulta,  ){
        this.#fechaConsulta = fechaConsulta;
        this.PacientE = Paciente;
        this.Profesional = Medico || Psicologo;
        this.DiagMotivo = DiagMotivo;
        this. TratObserv = TratObserv;

        if (!fechaConsulta){
            throw new Error("Se requiere una fecha de consulta")
        }
        if (!Profesional || Profesional.length < 3){
            throw new Error("El nombre del profesional requiere 3 letras al menos")
        }
        if (!PacientE || PacientE.lenght < 3){
            throw new Error("Se requiere el nombre del paciente para la consulta")
        }

        let DatosDelaConsulta = {
            nombrePaciente: PacientE,
            atendio: Profesional,
            Motivos: this.DiagMotivo,
            Resultados: TratObserv,
            fecha: fechaConsulta
        }
        ConsultaMedica.ConsultasDatos.push(DatosDelaConsulta)
    }
}

class ConsultaMedica extends consulta{
    constructor(PacientE, Profesional, DiagMotivo, TratObserv, fechaConsulta){
        super(PacientE, Profesional, DiagMotivo, TratObserv, fechaConsulta)

        if (!DiagMotivo){
            throw new Error("Por favor ingrese el diagnostico del paciente")
        }
        if (!TratObserv){
            throw new Error("Se desconoce el tratamiento a dar, por favor ingreselo")
        }
        if (!fechaConsulta){
            throw new Error("Se requiere una fecha de consulta")
        }
    }
}

class ConsultaPsicologica extends consulta{

    constructor(PacientE, Profesional, DiagMotivo, TratObserv, fechaConsulta){
        super(PacientE, Profesional, DiagMotivo, TratObserv, fechaConsulta)

        if (!DiagMotivo){
            throw new Error("Por favor ingrese el diagnostico del paciente")
        }
        if (!TratObserv){
            throw new Error("Se desconoce el tratamiento a dar, por favor ingreselo")
        }
        if (!fechaConsulta){
            throw new Error("Se requiere una fecha de consulta")
        }
    }
}

class ErrorSistema extends Error {
    constructor(message){
        super(message);
        this.name = ErrorSistema;
        this.name = "Error"
    }
}
try {
    let Paciente1 = new Paciente("Miguel", "H", 18)
    let paciente2 = new Paciente("Ademir", "H", 19)
    let paciente3=new Paciente("mari" , "M", 18 ) // este es un objeto para usar los get y los set de la clase persona 
    // aqui mando a llamar a mi get paarq ue lea mi variable privada de persona 
    console.log(` nombre original del paciente  3: ${paciente3.leerN}`)
    console.log(` nombre original del paciente  1: ${Paciente1.leerN}`)
    // modifico los nombres de mis objetso con mi set 
    Paciente1.modificarN="santiago"
    paciente3.modificarN="evelin" // uso de mi set 
    // uso de mi get 
    console.log(` nuevo nombre de mi paciente1: ${Paciente1.leerN}`)
    console.log(` nuevo nombre de mi paciente3: ${paciente3.leerN}`)

    let Consulta1 = new ConsultaMedica ("Mi","Pepe","Gastritis" ,"Omperazol", "lunes")
    let Consulta2 = new ConsultaPsico ("Ad", Evelyn,)

    let ConsultaPsico = new ConsultaPsicologica("Ademir", "Farid dieck", "Depresión", "Triste, es muy negativo", "Martes")

    let medico1 = new Medico("Enrique", "H", 45, "Medico general")
    let Psicologa1 = new Psicologo("Anita", "F", 36, "Psicologa" )
} catch (error) {
    console.log("Algo anda mal:", error.message)
} finally {
    console.log("bye")
}

console.log(Persona.BaseDeDatosPersonas)
console.log(consulta.ConsultasDatos)


Consulta.ConsultasDatos.forEach((c) => {
    console.log(`el paciente ${c.nombrePaciente} acudió a una consulta con el profesional ${c.atendio}, con el motivo de ${c.Motivos}, obteniendo los resultados de: ${c.Resultados} con fecha al: ${c.fecha}`)
})