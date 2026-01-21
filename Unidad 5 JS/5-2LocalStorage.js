// cargar datos  LOCALSTORAGE:
localStorage.setItem("usuario","juanPerez");
//obtener datos
let usuario= localStorage.getItem("usuario");
console.log(usuario);
//eliminar datos 
localStorage.removeItem('usuario'); 
//localStorage.removeItem();

//////////sessionStorage:
//Se recomienda par acuando cerrar la sesion se borren los datos 

//guardar datos->>
sessionStorage.setItem('detalleCompra','libro de javaScript');
//obtener datos ->> 
let detalle= sessionStorage.getItem('detalleCompra');
console.log(detalle); // aca toma lo que pasamos por parametro
//Eliminar datos al cerrar la pestaña
sessionStorage.removeItem('detalleCompra');

/// Almasenamiento de numero 
 localStorage.setItem('numero', '10');
 let numero=parseInt(localStorage.getItem('numero'));
 console.log(numero);

//Almacenar datos complejos(objetos o arrays)
//Para guardar objetos o arrays, primero debes convertirlos a una cadena JSON:
let usuarioJson={
    nombre: "ana",
    edad:25
};
localStorage.setItem("usuarioJson",JSON.stringify(usuarioJson));

/// PARA RECUPARAR USAS JSON.PARSE;

let usuarioRecupero =JSON.parse(localStorage.getItem("usuarioJson"));
console.log(usuarioRecupero.nombre);

///Ejercico del video 
const saludo=document.getElementById("saludo");
const botonGuardar=document.getElementById("guardarNombre");
const botonEliminar=document.getElementById("eliminarNombre");

///minuto 1:41

botonGuardar.addEventListener("click",()=>{
    const nombre=prompt("ingrese su nombre: ")
    if(nombre){
        localStorage.setItem("nombreUsuario",nombre)
        saludo.textContent=`hola ${nombre}`
    }
})
botonEliminar.addEventListener("click",()=>{
    
    
        localStorage.removeItem("nombreUsuario")
        saludo.textContent=`hola`
    
})

const nombreGuardado = localStorage.getItem("nombreUsuario")
if(nombreGuardado){
    saludo.textContent= `Hola ${nombreGuardado}!!`
}
