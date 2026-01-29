//funcion constructora 

function Persona(nombre, edad, calle){
    this.nombre= nombre;
    this.edad= edad;
    this.calle= calle;
    this.describir=function(){
        return `nombre: ${this.nombre}, edad: ${this.edad}, calle: ${this.calle}`;
    }
}

//Crear un nuevo Objeto persona
let persona1 = new Persona("ana",25,"Calle falsa 123");
console.log(persona1.describir());


///Comparación con Clases en ES6

class persona {
    constructor(nombre,edad,calle){
        this.nombre=nombre;
        this.edad=edad;
        this.calle=calle;
        
    }
    describir(){
        return `nombre: ${this.nombre}, edad: ${this.edad}, calle: ${this.calle}`;
    }
    saludar(){
        return `hola buenas tardes: ${this.nombre}, como te fue ? donde vivis: ${this.calle}  `;
    }
   

}

//crear un nuevo objeto llamado persona

const persona2 =new persona("ELE",24,"fuerte la proxima");
console.log(persona2.describir());

const saluda = new persona("di",32,"lerolero");
console.log(saluda.saludar());
