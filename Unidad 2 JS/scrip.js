document.addEventListener("DOMContentLoaded", () => {
  function promedio(a, b, c) {
    return (a + b + c) / 3;
  }

  let form = document.getElementById("promedio");

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    let nota1 = Number(document.getElementById("nota1").value);
    let nota2 = Number(document.getElementById("nota2").value);
    let nota3 = Number(document.getElementById("nota3").value);

    let resultadoPro = promedio(nota1, nota2, nota3);
    document.getElementById("resultadoPro").textContent = resultadoPro;
   
    let mensaje= "";

    if(resultadoPro >= 90){
      mensaje= "Exelente";
    }
    else if(resultadoPro >= 70){
      mensaje= "bueno ";
    }
    else{
      mensaje="necesita estudiar mas ";
    }
    document.getElementById("prome").innerText= mensaje;

  });

});

document.addEventListener("DOMContentLoaded",() =>{
  function multi(a){

    let resultado=a;
      for (let i =1; i < a; i++){
          resultado= resultado * i;
      }
      return resultado;
  }
  
  let form = document.getElementById("fort");
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    let num1 =Number(document.getElementById("num1").value);


    let resu = multi(num1);
    document.getElementById("resu").textContent= resu;


  })


})


