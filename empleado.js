class EmpleadoError extends Error{
    constructor(Aviso){
        super(Aviso)
        this.name="ERROREMPLEADO"
    }
}
//empleado
class Empleado{
    #RFC
    #sueldoBase
    #pagoPorHoraExtra
    #horasExtrasRealizadasM
    static empleaditos=[]

    constructor(RFC, pagoPorHorasExtras, horasExtrasRealizadasM, nombre, Bonos){
        this.#RFC=RFC
        this.#sueldoBase=600
        this.#pagoPorHoraExtra=200
        this.#horasExtrasRealizadasM=horasExtrasRealizadasM
        this.nombre=nombre
        this.horasDadasPorElJefecito=8// estas son las horas  extras  fijas que se  pueden trabajar  en la oficina  si no lo demandan 
        this.Bonos=1500
    }

    get leerSueldo(){
        return this.#sueldoBase
    }

    set leerS(nuevosueldobase){
        this.#sueldoBase=nuevosueldobase
    }

    get leerRFC(){
        return this.#RFC
    }

    set sabersihayRFC(nuevoRFC){
        try{
            console.log(`VALIDANDO SI SE REQUIERE RFC: ${this.leerRFC}`) // aqui uso mi get para leer mi variable privada 

            if(!nuevoRFC || nuevoRFC.trim()===""){
                throw new   EmpleadoError(`ERROR EL EMPLEADO  ${this.nombre}SI REQUIERE RFC `)
            }
            //-------
            const regex=12
            if(!nuevoRFC.length !== regex){ // use !== para decir q no sea igual a regex 12
                throw new EmpleadoError(`ERRROR EL RFC DEBE DE CONTENER 12 CARACTERES EXACTAMENTE`)
            }

            if(!nuevoRFC.startsWith(".")){
                throw new EmpleadoError(`EL RFC NO PUEDE  EMPEZAR EN . `)
            }

            if(!nuevoRFC.endsWith(".")){
                throw new EmpleadoError(`EL RFC NO PUEDE TERMINAR EN . `)
            }

            this.#RFC=nuevoRFC

        }catch(error){
            console.error(messsge.error)
        }
    }

    get leerSueldoBase(){
        return this.#sueldoBase
    }

    set saberSueldoBase(nuevoSueldo){
        try{
            console.log(`VALIDANDO SUELDO DEL EMPLEADO ${this.nombre}`)

            if(nuevoSueldo<200){
                throw new EmpleadoError(` EL SUELDO BAS ES : ${nuevoSueldo} ERROR EL SUELDO BASE ESTA POR DEBAJO DE LO PERMITIDO: 200 ,  ES EXPLOTACIÓN LABORAL`) // este es mi sueldo actual sin modificar 
            }

            this.#sueldoBase = nuevoSueldo

        }catch(error){
            console.error(Message.error)
        }
    }

    get leerPagosPorHorasExtra(){
        return this.#pagoPorHoraExtra
    }

    set leerPagosPorHorasE(NuevasHoras){
        try{
            console.log(`VALIDANDO LA COTIZACIÓN DEL SUELDO DEL EMPLEADO ${this.nombre} , POR SUS HORAS TRABAJADAS:${this.leerPagosPorHorasExtra}`)
            if(NuevasHoras< this.horasDadasPorElJefecito ){
                throw new EmpleadoError(`LAS HORAS TRABAJADAS NO SON LAS SUFICIENTES PARA ALCANZAR EL BONO : ${this.Bonos}OTORGADO POR EL JEFECITO , CON SUELDO BASE DE ${this.#sueldoBase} `)
            }
            // este es para asignar pagos por las horas trabajadas de mi lacayo
            if(NuevasHoras == 0){
                throw new EmpleadoError(`EL EMPLEADO NO TRABAJO HORAS EXTRAS`)
            }

            if(NuevasHoras >0){ // ARRAY
                let  operacion= this.#horasExtrasRealizadasM * this.#pagoPorHoraExtra

                console.log(`TRABAJO  HORAS  EXTRAS Y SU PAGO ES EXTRA ES:  ${operacion}  `)

            }
            this.#pagoPorHoraExtra=NuevasHoras

        }catch(error){
            console.error(message.error)
        }
    }

    // metodos de mi obejto para mostrar información  RFC, pagoPorHorasExtras, horasExtrasRealizadasM, nombre, Bonos
    mostrarInfoBasica(){
        console.log(` LOS DATOS SON  : 
            \n   ANTIGUO RFC:${this.leerRFC} \n NUEVO RFC: ${this.sabersihayRFC}
            \n  PAGOS POR HORAS EXTRA : ${this.leerPagosPorHorasExtra} 
            \n HORAS EXTRAS REALIZADAS EN EL MES :  ${this.#horasExtrasRealizadasM}
            \n NOMBRE : ${this.nombre}
            \n  EL BONO ES DE : ${this.Bonos}` )
    }
}

let Hormiguitas = new Empleado("122mjq3444." , "1239cdncdn", 100, 6, "evelin", 1500 )
Hormiguitas.leerSueldo
Hormiguitas.leerS
Hormiguitas.leerRFC
Hormiguitas.sabersihayRFC
Hormiguitas.leerSueldoBase
Hormiguitas.saberSueldoBase
Hormiguitas.leerPagosPorHorasExtra
Hormiguitas.leerPagosPorHorasE
Hormiguitas.mostrarInfoBasica()