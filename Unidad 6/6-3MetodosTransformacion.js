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