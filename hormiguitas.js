class EmpleadoError extends Error{
    constructor(aviso){
        super(aviso)
        this.name="EROREMPLEADO"
    }
}

class Base{
    //datos de mis empleados 
    #RFC
    #SUELDOBASE
    #HORASEXTRASREALIZADAS
    #PAGOSPORHORASEXTRAS
    constructor(RFC=null, SUELDOBASE=0, HORASEXTRAREALIZADAS=0, PAGOSPORHORASEXTRA=100, ){
        this.#RFC=RFC
        this.#SUELDOBASE=SUELDOBASE
        this.#HORASEXTRASREALIZADAS=HORASEXTRAREALIZADAS
        this.#PAGOSPORHORASEXTRAS=PAGOSPORHORASEXTRA
    }

    get leerRFC(){
        return this.#RFC
    }

    set modificarRFC(nuevorfc){
        try{
            console.log(`VALIDANDO EL INGRESO DEL RFC: ${this.leerRFC}`)
            if(!nuevorfc || nuevorfc.trim()===""){
                throw new EmpleadoError(`ERROR EL RFC NO PUEDE IR VACÍO`)
            }

            if(nuevorfc.length !== 12){
                throw new EmpleadoError(`ERROR EL RFC DEBE DE TENER  12 CARACTERES EXACTAMENTE `)
            }
            if(nuevorfc.startsWith(".") || nuevorfc.endsWith(".")){
                throw new EmpleadoError(`ERROR EL RFC NO PUEDE EMPEZAR NI TERMINAR CON UN . PUNTO `)
            }
            this.#RFC=nuevorfc
        }catch(error){
            console.error(error.message)
        }
    }

    get leerSueldoBase(){
        return this.#SUELDOBASE
    }

    set modificarSueldoBase(baseSueldo){
        try{
            console.log(`VALIDANDO EL SUELDO BASE `)
            if(baseSueldo<200){
                throw new EmpleadoError(`ERROR EL SUELDO BASE ES MENOR A LO PERMITIDO `)
            }
            this.#SUELDOBASE=baseSueldo
        }catch(error){
            console.error(error.message)
        }
    }

    get leerHorasExtra(){
        return this.#HORASEXTRASREALIZADAS
    }

    set modificarHoras(nuevasHoras){
        if(nuevasHoras<0){
            console.log(`ERROR EL EMPLEADO NO TRABAJO HORAS EXTRAS `)
        }else{
            console.log(` EL EMPLEADO SI TRABAJO HORAS EXTRAS SUS HORAS FUERON: ${this.leerHorasExtra} `)
        }
        this.#HORASEXTRASREALIZADAS=nuevasHoras
}

get leerPagosPorHorasExtras(){
    return this.#PAGOSPORHORASEXTRAS
}

set modificarPagosPorHorasExtra(horitas){
        console.log(`VALIDANDO LOS PAGOS POR HORAS EXTRAS TRABAJADAS `)
        if(horitas>0){
            let operacion=this.leerSueldoBase* this.leerHorasExtra
            console.log(`EL PAGO POR LAS HORAS TRABAJADAS ES: ${operacion} `)
        }else{
            console.log(`EL EMPLEADO NO TRABAJO HORAS EXTRAS `)
        }
        this.#PAGOSPORHORASEXTRAS=horitas
    }

}

class Empleado extends Base{
    static arrayVacio=[]

    constructor(RFC, SUELDOBASE, HORASEXTRAREALIZADAS, PAGOSPORHORASEXTRA, nombre,edad, area){
        super(RFC, SUELDOBASE, HORASEXTRAREALIZADAS, PAGOSPORHORASEXTRA,)
        this.nombre=nombre
        this.edad=edad
        this.area=area
    }

    VisualizacionBasica(){
        console.log(`MOSTRANDO INFORMACIÓN BASICA: `)
        console.log(`NOMBRE: ${this.nombre},  EDAD: ${this.edad},  AREA DE TRABAJO:${this.area} ` )
    }

    mostrarInfo(){
        console.log(`MOSTRANDO INFORMACIÓN GENERAL:`)

        console.log(`EL RFC:${this.leerRFC}, \n SUELDO BASE: ${this.leerSueldoBase},
            \nHORAS EXTRAS REALIZADAS: ${this.leerHorasExtra} \n PAGOS POR HORAS EXTRAS REALIZADAS:${this.leerPagosPorHorasExtras}`)
    }
}
let Hormiguitas=new Empleado("2hbdbdey.",800, 5, 100, "EVELIN ", 23, "AREA DE MANTENIMIENTO" )//RFC=null, SUELDOBASE=800, HORASEXTRAREALIZADAS=0, PAGOSPORHORASEXTRA=100, 
Hormiguitas.leerRFC
Hormiguitas.modificarRFC="aabche12228ej"
Hormiguitas.leerSueldoBase
Hormiguitas.modificarSueldoBase=1500
Hormiguitas.leerHorasExtra
Hormiguitas.modificarHoras=4
Hormiguitas.leerPagosPorHOrasExtras
Hormiguitas.modificarPagosPorHorasExtra=450

// este es para mi clase 2 
Hormiguitas.VisualizacionBasica()
Hormiguitas.mostrarInfo()