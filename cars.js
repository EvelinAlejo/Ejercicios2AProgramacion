class ErrorPedidoVacio extends Error{
    constructor(aviso){
        super(aviso)
        this.name="EROR PEDIDO VACIO"
    }
}

class Restaurante{
    #precio
    #nombreR // nopmbre del res
    #nombrePlatillo
    #ubicacion
    #horarioA
    #horarioC
    constructor(precio, nombreR, nombrePlatillo, ubicacion, horarioA, horarioC){

        if (!nombreR || nombreR.trim() ===""){
            throw ("Eror el nombre del restaurante no puede ir vacío")
        } //si el nombre esta vacio o el usuario solo puso espacios en balco entonces error 
        this.#precio=precio
        this.#nombreR=nombreR
        this.#nombrePlatillo=nombrePlatillo
        this.#ubicacion=ubicacion
        this.#horarioA=horarioA
        this.#horarioC=horarioC

    }

    get MostrarInfo(){
        return  `\n precio: ${this.#precio} , \n Nombre del restaurante ${this.#nombreR}, \n Nombre platillo selecionado ${this.#nombrePlatillo}, \n Ubicación ${this.#ubicacion}, Horario de apertura ${this.#horarioA} , \n Horario de cierre ${this.#horarioC} `
        
    }

    agregarPlatillo(NombrePlatillo, Precio){
        console.log("escriba el nombre  y el precio del platillo que desea ordenar ")
        if(!NombrePlatillo || NombrePlatillo.trim() === ""){
            throw new Error("Eror el nombre del platillo que se desea ordenar esta vacío")
        }

        if(Precio<0){
            throw new Error("Eror el precio del platillono puede ser menor que cero ")
        }

        // objeto de platillo 
        const PedidoPlatillo={
            nombreR: NombrePlatillo,// aqui voy a poner los parametros de mi metodo agregar platillo 
            precio:Precio,
            disponible:true,
        }
    }

    
}

class Reserva extends Restaurante{
    constructor(numeroP, tipoDeReserva, ){
        this.numeroP=numeroP
        this.tipoDeReserva=tipoDeReserva

    }


    // funcion con try cacht
    
    hacerReserva(reservita){

        try{
            console.long("reserva en proceso")

            if(numeroP<0){
                throw new Error(`Error no se puede hacer una reserrva con cero personas`)
            }

            if(!tipoDeReserva || tipoDeReserva.trim() === ""){
                throw new Error(`error no se selecino el tipo de reserva `)
            }
        }catch(error){
            this.manejarError(error)
            return null

        }

    }
}

