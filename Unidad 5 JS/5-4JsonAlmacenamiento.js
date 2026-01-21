///Ejemplo practico 
///objeto usuario 

const usuario={
    id: "1234",
    nombre: "alvert",
    correo: "algo@devicePixelRatio.com"
};
/// convertimo el objeto  usuario a una cadena de JSON

localStorage.setItem('usuario',JSON.stringify(usuario));

/// recuperar el objeto

const usuarioAlmacenado =JSON.parse(localStorage.getItem('usuario'));

console.log(usuarioAlmacenado);

///ejemplo del video 

///objeto simple ->>>>
let usuarioNinja={
    nombre: "Naruto",
    edad:15
}

console.log(usuarioNinja);

let usuarioJson= JSON.stringify(usuarioNinja);// dadena de caracteres 
console.log(usuarioJson);

localStorage.setItem('usuarioNinja',usuarioJson);

let usuarioRecuperado =localStorage.getItem("usuarioNinja");/// recuperar los datos 

console.log(usuarioRecuperado);
let usuarioObjeto=JSON.parse(usuarioRecuperado);// retorne  y vuelve hacer un objeto 
console.log(usuarioObjeto);

///carratio de compras EJEMPLO

const carraito={
    items:[
        {id:1, producto: "libro", cantidad: 2,precio:15.00},
        {id:2, producto: "lapiz",cantidad:10,precio:1.50}
    ]
};
//convertimo el objeto en cadena de caractes JSON
localStorage.setItem('carrito',JSON.stringify(carraito));

console.log(carraito);
//recuperamos la cadena JSON  del almacenamiento y la convertimos de nuevo a un objeto
const carritoAlmacenado = JSON.parse(localStorage.getItem('carrito'));

// ahora podemos acceder y manipular los datos 

console.log(`total del producto : ${carritoAlmacenado.items.length}`)

