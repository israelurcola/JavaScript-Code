const fruta=["banana","manzana","durazno"];
console.log(fruta);

fruta.push("mango");
console.log(fruta);

fruta.pop();
console.log(fruta);

//objetos
const persona={
    nombre: "h",
    edad:32,
    ciudad:"fumala"
};
console.log(persona);
console.log(persona.nombre);

//agregar un objeto 
persona.profesion="ingeniera";
console.log(persona);

//eliminar una propiedad 

delete persona.edad;
console.log(persona);