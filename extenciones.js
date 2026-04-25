function Divicion(a,b){
    try{
        if(b ===0){
            throw new  Error("no se puede dividir entre cero ")
        }
        const resultado=a/b
        console.log("el resultado es :" ,resultado)

    }catch(error){
        console.error(`eror : ${error.message}`)
    }finally{
        console.log("terminar y cerrar cada proceso")
    }

}

Divicion(10,89)//

Divicion(10,0)

function Usuario(){
    let usuario={nombre:"evelin "}
    console.log("accediendo al nombre")
    console.log(usuario.nombre)
}