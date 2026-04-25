// Problema: Sistema de registro de clientes en una zapatería
class Padre {
    #nombrePersona;
    constructor(nombrePersona){
        this.#nombrePersona = nombrePersona;
    }

    get MostrarNombre(){
        return this.#nombrePersona;
    }

    set ModificarNombre(NuevoNombre){
        try {
            console.log(`Iniciando su registro en la zapatería`);
            if(!NuevoNombre || NuevoNombre.trim() === ""){
                throw new Error("Error: el nombre no puede estar vacío");
            }
            if(NuevoNombre.startsWith(" ")){
                throw new Error("Error: el nombre no puede empezar con un espacio");
            }
            if(NuevoNombre.endsWith(" ")){
                throw new Error("Error: el nombre no puede terminar con un espacio");
            }
            this.#nombrePersona = NuevoNombre;
        } catch(error){
            console.error(error.message);
        }
    }
}

class ClienteZapateria extends Padre {
    #email;
    _talla;
    _tipoDePago;
    _entregaAdomicilio;

    constructor(nombre, email, talla, tipoDePago, entregaAdomicilio){
        super(nombre); // inicializa la clase padre
        this.#email = email;
        this._talla = talla;
        this._tipoDePago = tipoDePago;
        this._entregaAdomicilio = entregaAdomicilio ? "sí" : "no";
    }

    entrega(nuevaEntrega){
        this._entregaAdomicilio = nuevaEntrega ? "sí" : "no";
        return this._entregaAdomicilio;
    }

    get mostarEmail(){
        return this.#email;
    }

    set modificarEmail(NuevoEmail){
        try {
            console.log(`Validando email: ${NuevoEmail}`);
            NuevoEmail = NuevoEmail.trim();

            if(!NuevoEmail){
                throw new Error("Error: el email no puede ir vacío");
            }
            //if (!NuevoEmail.trim()) {
           // throw new Error("Error: el email no puede ir vacío");
           // }


            // regex para caracteres permitidos
            const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if(!regex.test(NuevoEmail)){
                throw new Error("Error: el email contiene caracteres inválidos");
            }

            if(!NuevoEmail.includes("@")){
                throw new Error("Error: el email debe contener @");
            }

            if(NuevoEmail.startsWith("@")){
                throw new Error("Error: el email no puede empezar con @");
            }

            if(NuevoEmail.endsWith("@")){
                throw new Error("Error: el email no puede terminar con @");
            }

            if(!NuevoEmail.includes(".")){
                throw new Error("Error: el email debe contener un punto");
            }

            this.#email = NuevoEmail; // si pasa todas las validaciones
        } catch(error){
            console.error(error.message);
        } finally {
            console.log("Validación de email terminada");
        }
    }
}

// Objeto de padre
let atiende = new Padre("Pedro");
console.log(atiende.MostrarNombre);

atiende.ModificarNombre = "Samir";   // modifico el nombre del personal
console.log(atiende.MostrarNombre);

// Objeto de cliente
let clientesito = new ClienteZapateria("Evelin", "evelin23@gmail.com", "23", "con tarjeta", true);

console.log(clientesito.mostarEmail); // getter
clientesito.entrega(true);
clientesito.modificarEmail = "evelin@gmail.|||°°com"; // inválido
console.log(clientesito.mostarEmail); // sigue siendo el anterior
clientesito.modificarEmail = "maria23@zapateria.com"; // válido
console.log(clientesito.mostarEmail); // nuevo email válido
