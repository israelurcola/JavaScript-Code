let color = "azul"; 

function mostrarColor(){

    console.log(color);
}

function cambiarColor(){
    color="violeta";
}
cambiarColor();
console.log(color);

mostrarColor();

function establecerColor(){
    let color= "rojo";

}
console.log(color); // console.log(color); // Error: color no está definido

if(true){
    let color="verde";
    console.log(color);
}
