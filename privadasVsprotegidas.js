class Persona{
    // variable privada
    #numeroSocial

    //variable protegida
    _nombre

    constructor( nombre){
        this.#numeroSocial="12AqW88W"
        this._nombre=nombre
    }

    //getter para mostrar variable priavada
    get MostrarSeguro(){
        return this.#numeroSocial
    }

    mostrarInfo(){
        //aqui solo puedo mostrara la varable privada con el metodo get  pero con this.
        console.log(`nombre: ${this._nombre} , numero de seguro social :${this.MostrarSeguro}`)
    }
}

class Hija extends Persona{
    constructor(nombre, edad, sexo){
        super(nombre)// nombre es la unica que viene de clase padre  ya no se escribe con this. 
        this.edad=edad
        this.sexo=sexo
    }
    mostrarDatos(){
        console.log(`sexo: ${this.sexo} edad: ${this.edad} , nombre que vien de la clase padre ${this._nombre}`)
    }
}

//objeto
let NuevaPersona= new Hija("evelin", 23, "femenino" )
NuevaPersona.mostrarInfo()
NuevaPersona.mostrarDatos()