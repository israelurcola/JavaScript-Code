//Metodo Push

let fruta =['manzana','banana'];
fruta.push('naraja');
console.log(fruta);

// Metodo  Pop -> elimina el ultimo elemento 

let frutas=['manzana','higo','durazno'];
let frutaEliminada =frutas.pop();
console.log(frutaEliminada);
console.log(frutas);

// Metodo shift -> elimina el primer elemento 

let verdura=['lechuga','tomate','acelga'];
console.log(verdura);
let primerVerdura =verdura.shift();
console.log(primerVerdura);
console.log(verdura);

//Metodo UnShift -> añade uno o mas elemento el principio
let legumbres=['lentejas','porotos','arvejas'];
console.log(legumbres);
legumbres.unshift('lentajas rojas');
console.log(legumbres);

//Metodo indexof-> busca y te dice en que posicion esta 
let nombre=['l','H','K','W','Q'];
console.log(nombre);
let indice =nombre.indexOf('H');
console.log(indice);

//Metodo Includes -> verifica si el elemento que estas por ingresar no este repetido 
let corredor=['zapati','remera','letes'];
console.log(corredor);
let contiene =corredor.includes('remera');
console.log(contiene);