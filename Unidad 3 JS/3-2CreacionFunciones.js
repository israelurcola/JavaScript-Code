function saludar(){
    let nombre=document.getElementById("nombre").value;
    let resultado =document.getElementById("resultado");

    if(nombre.trim()===""){
        resultado.textContent="por favor escribe un nombre ";

    }
    else{
        resultado.textContent= "hola "+ nombre+ " !!!";
    }

}

function calcularMulta(){
    const multaPorDia=20;
    const resultado=document.getElementById("multaResultado");
    
    let dias=Number(document.getElementById("dias").value);
    let multa=dias*multaPorDia;

    resultado.textContent= "la multa es de $ "+ multa;

}