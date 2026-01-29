// Filtrar numeros pares de un array:

const numeros=[1,2,3,4,5,6,7,8];
const numerosPares = numeros.filter(function(numero){
    return numero %2 ==0;
});
console.log(numerosPares);

// Filtrar objetos  en un array 

const cursos=[
    {nombre: 'JavaScript', duracion: 8},
    {nombre: 'React', duracion: 6},
    {nombre: 'Angular', duracion: 10}
];

const cursoslargos = cursos.filter(function(curso){
    return curso.duracion > 7;

});

console.log(cursoslargos);

// Filtrar  elementos que contiene una subcadena:

const palabras=["manzana","banana","cereza","damasco"];

const palabraConA = palabras.filter(function(palabra){
    return palabra.includes("o");
})

console.log(palabraConA);

const cursosProgramacion= [
    {
        nombre :"Javascript",
        duracion:5,
        precio: 15000

    },
        {
        nombre :"React",
        duracion:6,
        precio: 16000

    },
        {
        nombre :"Angular",
        duracion: 9,
        precio: 17200

    },
        {
        nombre :"Vue",
        duracion:4,
        precio: 14000

    }
];

const nombreCursos= cursosProgramacion.map(curso1 => curso1.nombre);
console.log(nombreCursos);

/// Generar un descuento :

const cursoConDescuento = cursosProgramacion.map(curso2=>{
    return {
            curso2,
            precio: curso2.precio *0.9
    }
});
console.log(cursoConDescuento);

const duracionHoras = cursosProgramacion.map(curso3 =>curso3.duracion*10);
console.log(duracionHoras);