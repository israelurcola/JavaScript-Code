const numero = [1,2,3,4];

function porCadaUno(Array,fn){
    for(let i=0; i< Array.length; i++){
        fn(Array[i]);
    }
}
porCadaUno(numero, console.log);

//ejemplo  retornar funciones 

function mayorQue(n){
    return function(m){
        return m > n;
    }
}

let mayorQueDiez = mayorQue(10);

console.log(mayorQueDiez(12));
console.log(mayorQueDiez(8));

//ejemplo del video 

function porCadaNnumero(array,fn){
    for(let i=0; i < array.length; i++){
        fn(array[i])
    }
}

porCadaNnumero(numero,console.log);

let total=0;
 function acumular(numeros){
    total += numeros
 };

porCadaNnumero(numero,acumular)

console.log("total acumuldo es de : ",total);

const duplicado=[];

porCadaNnumero(numero,numeros=>{
    duplicado.push(numeros*2)
});

console.log("Array duplicado : ",duplicado);


