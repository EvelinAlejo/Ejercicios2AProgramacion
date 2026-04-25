class SaberQueLleve {
    validar(email) {
        try {
            console.log(`Validando email: ${email}`);

            // regex para validar email básico (usuario@dominio)
            const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

            if (!regex.test(email)) {
                throw new Error("El email contiene caracteres inválidos o no tiene formato correcto");
            }

            return true;
        } catch (error) {
            console.error(error.message);
            return false;
        }
    }
}

let emeycito = new SaberQueLleve();

console.log(emeycito.validar("evelin@gmail.com"));   // true
console.log(emeycito.validar("evelin!@gmail.com"));  // false (carácter especial !)
console.log(emeycito.validar("evelin@com"));         // false (dominio sin punto válido)
