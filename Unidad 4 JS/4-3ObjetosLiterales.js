// objeto literario
const persona ={
    nombre:"juan",
    edad:30,
    ciudad: "neuquen"
};
console.log(persona);

// array 
const colores=["rojo","verde","azul"];
console.log(colores[1]);

//objeto Literario
const semaforo ={
    rojo:"detenerse",
    verde:"Avanzar",
    azul:"cuidado"
};

console.log(semaforo.rojo);

//Array de objetos
let arrayObjetos =[];

arrayObjetos.push({
    id:1, nombre:"producto 1"   
})
arrayObjetos.push({
    id:2, nombre:"producto 2"   
})
arrayObjetos.push({
    id:3, nombre:"producto 3"  
})

console.log(arrayObjetos);

for(let objeto of arrayObjetos){
    console.log(objeto.nombre);
}

//ejemplos practos

const usuario=[];
usuario.push({nombre:"K2",edad:45});
usuario.push({nombre:"H", edad: 20});
console.log(usuario);