class Biblioteca {
    #materiales = [];  // Array privado para almacenar

    // Agregar material
    agregar(material) {
        this.#materiales.push(material);
        console.log(` "${material.titulo}" agregado`);
    }

    // Buscar por título
    buscar(titulo) {
        return this.#materiales.find(m => m.titulo === titulo);
    }

    // Ver todos (usando map)
    verTodos() {
        if (this.#materiales.length === 0) return []; 
        return this.#materiales.map(m => m.mostrarInfo());
    }

    // Prestar con try-catch
    prestar(titulo) {
        try {
            const material = this.buscar(titulo);
            if (!material) throw new ErrorLibroNoEncontrado(titulo);
            material.prestar();
        } catch (error) {
            if (error instanceof ErrorLibroNoEncontrado) {
                console.error(` ${error.message}`); 
            } else {
                console.error(` Error: ${error.message}`);
            }
        }
    }

    // Devolver
    devolver(titulo) {
        try {
            const material = this.buscar(titulo);
            if (!material) throw new ErrorLibroNoEncontrado(titulo);
            material.devolver();
        } catch (error) {
            console.error(` ${error.message}`);
        }
    }
}

class Material {
    #titulo;
    #autor;
    #disponible;

    constructor(titulo, autor) {
        // Validaciones
        if (!titulo || titulo.trim() === "") {
            throw new Error("El título no puede estar vacío");
        }
        if (!autor || autor.length < 3) {
            throw new Error("El autor debe tener al menos 3 caracteres");
        }
        
        this.#titulo = titulo;
        this.#autor = autor;
        this.#disponible = true;
    }

    // Getters
    get titulo() { return this.#titulo; }
    get autor() { return this.#autor; }
    get disponible() { return this.#disponible; }

    // Setters
    set titulo(nuevo) {
        if (!nuevo || nuevo.trim() === "") throw new Error("Título inválido");
        this.#titulo = nuevo;
    }

    mostrarInfo() {
        return `${this.#titulo} | ${this.#autor} | ${this.#disponible ? "Disponible" : "Prestado"}`;
    }

    prestar() {
        if (!this.#disponible) {
            throw new ErrorLibroNoEncontrado(this.#titulo);
        }
        this.#disponible = false;
        console.log(` "${this.#titulo}" prestado`);
    }

    devolver() {
        this.#disponible = true;
        console.log(` "${this.#titulo}" devuelto`);
    }
}


class ErrorLibroNoEncontrado extends Error {
    constructor(titulo) {
        super(`El libro "${titulo}" no está disponible o no existe`);
        this.name = "ErrorLibroNoEncontrado";
    }
}


class Libro extends Material {
    #paginas;
    constructor(titulo, autor, paginas) {
        super(titulo, autor);
        this.#paginas = paginas;
    }
    get paginas() { return this.#paginas; }
    mostrarInfo() {
        return `${super.mostrarInfo()} |  ${this.#paginas} págs`;
    }
}

class Revista extends Material {
    #edicion;
    constructor(titulo, autor, edicion) {
        super(titulo, autor);
        this.#edicion = edicion;
    }
    mostrarInfo() {
        return `${super.mostrarInfo()} |  Edición: ${this.#edicion}`;
    }
}


const miBiblioteca = new Biblioteca();

// Crear materiales
const libro1 = new Libro("El Quijote", "Miguel de Cervantes", 863);
const libro2 = new Libro("1984", "George Orwell", 328);
const revista1 = new Revista("Muy Interesante", "Grupo Zeta", "Marzo 2024");

// Agregar a la biblioteca
miBiblioteca.agregar(libro1);
miBiblioteca.agregar(libro2);
miBiblioteca.agregar(revista1);

// Ver todos
console.log("\n=== CATÁLOGO ===");
console.log(miBiblioteca.verTodos());

// Probar préstamos
console.log("\n=== PRÉSTAMOS ===");
miBiblioteca.prestar("El Quijote");      // Éxito
miBiblioteca.prestar("El Quijote");      // Error: ya prestado
miBiblioteca.prestar("Libro Falso");     // Error: no existe

// Ver después de préstamos
console.log("\n=== DESPUÉS DE PRÉSTAMOS ===");
console.log(miBiblioteca.verTodos());

// Devolver
console.log("\n=== DEVOLUCIONES ===");
miBiblioteca.devolver("El Quijote");     // Éxito

// Estado final
console.log("\n=== FINAL ===");
console.log(miBiblioteca.verTodos());