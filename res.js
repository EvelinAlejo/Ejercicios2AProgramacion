class  ErrorPedidoVacio extends Error{
    constructor(aviso){
        super(aviso)
        this.name= "error pedido vacio"
    }

}

class ErrorReservaInvalida extends Error{
    constructor(aviso){
        super(aviso)
        this.name="error  reserva inavalida "
    }
}

class Restaurante{
    _precio // variables protegidas 
    _nombreR
    _nombreP
    _ubicacion
    _horarioA
    _horarioC

    cosntructor( precio ,nombreR , nombreP , ubicacion , horarioA , horarioC){
        try{
            if(!nombreP || nombreP.trim()=== ""){
                throw new Error(" error el nombre del restaurante no puede ir vacio ")
            }

            if(precio<0){
                throw new Error ("el precio no puede ser menor que cero , sino voy a quebar, aqui no la diconsa paar que regatees tu despensa ")
            }


            this._precio=precio
            this._nombreR=nombreR
            this._nombreP=nombreP
            this._ubicacion=ubicacion
            this._horarioA=horarioA
            this._horarioC=horarioC
        }catch(error){
            console.error(`error en el constructor ${error.message}`)
            throw error // relanza el error 
        }
    }

    // metodo get para mostrar la info de las variables protegidas 
    get mostrarInfo(){
        return `precio ${this._precio} \n nombre del restauarnte ${this._nombreR} \n nombre platillo ${this._nombreP} , 
        \n ubicación ${this._ubicacion}, \n hoarario de apertura ${this._horarioA}, \n hoaraio de cierre ${this._horarioC}, `
    }

    // metodo set para modificar info 
    set modificarPrecio(nuevoPrecio){
        if(nuevoPrecio<0){ // si nuevo precio es menor que cero 
            throw new Error (` error el precio no puede ser menor que cero ya te lo habia dicho gorgojo de maiz prieto `)

        }
        this._precio=nuevoPrecio
        console.log(`precio actualizadoa : ${nuevoPrecio}`)
    }
}