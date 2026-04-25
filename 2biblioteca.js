class Material{
    #biblioteca=[]
    #cantidad
    #precio
    #titulo
    #autor
    constructor(cantidad, precio,titulo,autor){
        this.#cantidad=cantidad
        this.#precio=precio
        this.#titulo=titulo
        this.#autor=autor
        this.disponible=true

    }

    get DevolverCantidad(){
        return this.#cantidad

    }
    get DevolverPrecio(){
        return this.#precio
        
    }

    get DevolverNombre(){
        return this.#titulo
        
    }

    get DevolverAutor(){
        return this.#autor
        
    }

    set modificarPrecio(NPrecio){
        if(NPrecio>0){
            this.#precio=NPrecio
        }

    }

    mostrarInfo(){
        return `titulo: ${this.titulo} autor: ${this.autor} disponible: ${this.disponible? "si ": "no"}`
    }

    prestar(){
        this.disponible=false
        console.log(`${this.titulo} ha sido prestado`)
    }

    devolver(){
        this.disponible=true
        console.log(`${this.titulo} ha sido devuelto`)
    }


    //método para agregar libros al array vacío
    agregarLibros(nuevoLibro){
        this.#biblioteca.push(nuevoLibro)
    }

    verLibros(){
        this.#biblioteca.map(librito=>({
            nombre:nuevoLibro.nombre,
            precio:nuevoLibro.precio,
            cantidad:nuevoLibro.cantidad,
            disponible:nuevoLibro.disponible
        }))
    }

    agregarLibros(libros){
        try{
            const existe =this.#libro.some(1=>1.titulo====libro.titulo)
            if (existe){
                throw new Error(`el libroya existe en la biblioteca `)
            }
        }
    }
}



//objetos de libros
let libro1=new  Material("la flor ", "don eliaz suarez ", true)
let libro2=new  Material("la sandia de verano ", "tadeo florez ", false)

libro1.mostrarInfo()
libro1.prestar()
libro1.devolver()
libro1.agregarLibros()
libro1.DevolverAutor
libro1.DevolverCantidad
libro1.DevolverPrecio
libro1.DevolverNombre
libro1.verLibros()
console.log(libro1.modificarPrecio(234))


class ErrorLibroNoEncontrado extends Error{
    constructor(titulo){
        super(`el libro  ${titulo}no se encuentra en la biblioteca digital`)
        this.titulo=titulo


    }
}


class ErorLibroPrestado extends Error{
    constructor(campo, valor){
        super(`el campo  ${campo } ${valor}debe de tener al menos 3 caracteres `)
        this.campo=campo
        this.name="ErrorValidacionLibro"
        this.codigo=400


    }

}