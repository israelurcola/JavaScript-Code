function sumar (a,b){
    return a+b;
}


const btn= document.getElementById("btnSumar");
const res= document.getElementById("resultado");

btn.addEventListener("click",()=> {
    let n1=Number(document.getElementById("num1").value);
    let n2=Number(document.getElementById("num2").value);

    let resultado = sumar(n1, n2);

    res.textContent=resultado;
})

function areaTriangulo(a,b){
    let areaTriangulo =(a*b)/2;
    return areaTriangulo;
}

const boton=document.getElementById("btnAreaTriangulo");
const resultado=document.getElementById("resultadoTriangulo");

boton.addEventListener("click",()=> {
    let base=Number(document.getElementById("base").value);
    let altura=Number(document.getElementById("altura").value);

    let resultadoTriangulo = areaTriangulo(base, altura);

    resultado.textContent= resultadoTriangulo;
    
})

function carcularDescuento(precio,porcentajeDescuento){
    return precio-(precio*porcentajeDescuento/100);
}

const botonDescuento=document.getElementById("btnCalcularDescuento");
const resultadoDescuento=document.getElementById("resultadoDescuento");

botonDescuento.addEventListener("click",()=> {
    let precio=Number(document.getElementById("precio").value);
    let porcentajeDescuento=Number(document.getElementById("porcentajeDescuento").value);

    let resultadoDes = carcularDescuento(precio, porcentajeDescuento);

    resultadoDescuento.textContent= resultadoDes;
})
