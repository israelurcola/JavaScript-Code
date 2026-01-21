const mensaje = document.getElementById('mensaje');
const boton = document.getElementById('cambairDescuento');


let descuentoInicial;
// una cierta logica que puede modificar el descuentoINICIAL

const descuentoPredeterminado= 10;
let descuentoActual = descuentoInicial || descuentoPredeterminado
mensaje.textContent= ' el descuento es del '+ descuentoActual+'%'; 
boton.addEventListener('click',()=>{
    let descuento
    Ingresado = prompt("ingrese el descuento en porcentaje..")

    descuentoIngresado = Number(descuentoIngresado)

    descuentoActual= descuentoIngresado || descuentoPredeterminado
})