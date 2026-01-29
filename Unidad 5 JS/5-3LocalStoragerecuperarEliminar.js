let nombre ="ACHE";
let edad =40;

localStorage.setItem("nombreDelaPersona",nombre);
localStorage.setItem("edadDeLaPersona",edad);

let nombreRecuperado=localStorage.getItem("nombreDelaPersona");
console.log(nombreRecuperado);

let recuperarEdad= parseInt(localStorage.getItem("edadDeLaPersona"));
console.log(recuperarEdad);

///ejemplo de uso 
//para eliminar  un  usuario guardado en localStorage:
localStorage.removeItem("nombreRecuperado");
