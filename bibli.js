// Clase de error personalizada
class ErrorLibroNoEncontrado extends Error {
    constructor(mensaje) {
        super(mensaje);
        this.name = "ErrorLibroNoEncontrado";
    }
}

// Clase base Material
class Material {
    constructor(titulo, autor) {
        if (!titulo || titulo.trim() === "") throw new Error("El título no puede estar vacío");
        if (!autor || autor.length < 3) throw new Error("El autor debe tener al menos 3 caracteres");
        
        this.titulo = titulo;
        this.autor = autor;
        this.disponible = true;
    }

    prestar() { // este es método para prestar
        if (!this.disponible) throw new ErrorLibroNoEncontrado(`"${this.titulo}" ya está prestado`);
        this.disponible = false;
        console.log(` Prestado: ${this.titulo}`);
    }

    devolver() {
        this.disponible = true;
        console.log(` Devuelto: ${this.titulo}`);
    }
}

// Clases Libro y Revista
class Libro extends Material {
    constructor(titulo, autor, paginas) {
        super(titulo, autor);
        this.paginas = paginas;
    }
}

class Revista extends Material {
    constructor(titulo, autor, edicion) {
        super(titulo, autor);
        this.edicion = edicion;
    }
}

// Array y funciones
const biblioteca = [];

function prestarLibro(titulo) {
    try {
        const libro = biblioteca.find(l => l.titulo === titulo);
        if (!libro) throw new ErrorLibroNoEncontrado(`"${titulo}" no existe`);
        libro.prestar();
    } catch (error) {
        console.error(` ${error.message}`);
    }
}

// Prueba
try {
    biblioteca.push(new Libro("El Quijote", "Miguel de Cervantes", 863));
    biblioteca.push(new Revista("Time", "Time USA", "2024"));
    
    prestarLibro("El Quijote");  //  Prestado
    prestarLibro("El Quijote");  //  ya está prestado
    prestarLibro("Libro Falso"); //  no existe
} catch (error) {
    console.error(error.message);
}