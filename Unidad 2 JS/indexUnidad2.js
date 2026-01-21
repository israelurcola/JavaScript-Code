//Ciclos por repeticion FOR
let ingreseRepe= prompt("ingrese la cantidad de saludos!!")

for(let i =0; i < ingreseRepe; i++){
    alert("hola mundo!!!!");
    
}

const pass ="1234";

let passIngresado= prompt("Ingrese su contraseña");

while(passIngresado != pass){
    passIngresado=prompt("Ingrese su contraseña");

}

////Validacion de usuaruio por array

const usuario =[
    {nombre: "ana", edad: 20, aceptoTerminos: false},
    {nombre: "luis", edad:18, aceptoTerminos: true },
    {nombre: "carlos", edad:17, aceptoTerminos: false},
    {nombre: "lero", edad: 15, aceptoTerminos: true},
    {nombre: "juan", edad: 25, aceptoTerminos: true},
]

for(let i=0; i< usuario.length; i++){
    if(usuario[i].edad >= 18 && usuario[i].aceptoTerminos){
        console.log(usuario[i].nombre);
        alert (usuario[i].nombre);
    }
}
