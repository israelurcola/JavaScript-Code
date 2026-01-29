const suma = function (a , b) {
    return a + b;
};
console.log(suma(5,3));


document.getElementById("miBoton").addEventListener("click",()=>{
    alert("boton pulsado")
})

document.getElementById("calcular").addEventListener("click", calcular);

function calcular(){
    const a=Number(document.getElementById("num1").value);
    const b=Number(document.getElementById("num2").value);
    const option=(document.getElementById("option").value);

    let resultado;

    if(option==1){
        resultado= a+b;
    }else if (option ==2){
        resultado= a-b;
    }
    else if(option ==3){
        resultado=a*b;
    }
    else if(option ==4){
        if(b===0){
            resultado="no se puede dividir por 0";
        }
        else{
            resultado=a/b;
        }
    }
    else{
        resultado="option invelida";
    }
    document.getElementById("resultado").textContent="resultado:" + resultado;
}

function sumar (a,b){
    return a +b;
}
console.log(sumar(10,5));

//function flecha 
const sumarFlecha = (a,b)=>a+b

console.log(sumarFlecha(20,5));

//funcion mas resumida si tenes una constante se puede 
//resumir mas funcion flecha 

const sumrFlecharesu= a => a +45;
console.log(sumrFlecharesu(20));