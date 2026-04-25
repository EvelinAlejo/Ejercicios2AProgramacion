//try catch basico
function DividirNumeros(a,b){

    try{
        console.log(`vamos a dividir ${a} entre ${b}`)

        if(b ===0){
            throw new Error(`no se puede dividir entre cero`)
        }
        const resultado= a/b
        console.log(`el resultado es ${resultado}`)
        return resultado
    }catch(error){
        console.error(`eror: ${error.message}`)
    }
}

//pruebas

DividirNumeros(5,10)
DividirNumeros(8,0)
DividirNumeros(123.90, 34)