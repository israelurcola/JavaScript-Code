//Ejemplo Basico 
//Iteracion simple sobre  un array 
const numeros =[1,2,3,4,5];

numeros.forEach(function(numero){
    console.log(numero);
})

// 1 uso del indice en la iteracion:

const frutas=["manzana","pera","cereza"];

frutas.forEach(function(fruta, indice){
    console.log(`indice ${indice+1}: ${fruta}`)
})

/// ejemplo video 

const cursos =[
    {
    nombre:"JavaScript",
    duracion : 8,
    precio : 150000
    },
     {
    nombre:"React",
    durracion:7,
    precio : 165000
    },
     {
    nombre:"Angular",
    duracion : 9,
    precio : 172000
    },
     {
    nombre:"Vue",
    duracion : 6,
    precio : 16000
    },
     {
    nombre:"Angular",
    duracion : 6,
    precio : 14000
    },
];

const resultado= cursos.find(curso=>curso.nombre === "Vue")
console.log(resultado)
//aplicamos una condicion 
const resultado2=  cursos.find(cursos=>cursos.precio > 17000);
console.log(resultado2);

//curso que no se encuentra 
const noExiste = cursos.find(curso => curso.nombre=== "Python");
console.log(noExiste);

//comparamos 2 metodos  find te devuelte el primer elementoq ue encuentra
// y Filter te devuelve todos los elementoq ue encuentra 

const todosAngular= cursos.filter(curso =>curso.nombre==="Angular");
console.log(todosAngular);