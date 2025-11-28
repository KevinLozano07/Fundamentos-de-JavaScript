console.log("Mi primer Hola Mundo en JavaScript")

let NumeroUno = 8;
let NumeroDos = 12;

let Suma = NumeroUno + NumeroDos;
let Resta = NumeroDos - NumeroUno;
let Multiplicación = NumeroUno * NumeroDos;
let División = NumeroUno / NumeroDos;

console.log(`El resuntado de la suma es ${Suma}`);
console.log(`El resultado de la resta es ${Resta}`);
console.log(`El resultado de la multiplicación es ${Multiplicación}`);
console.log(`El resultado de la división es ${División}`);

let umbral = 5;

let estado = umbral < 10 ? "Reprobado":"Aprobado"
console.log(estado);

let NumeroEscrito = "500.60"
let NumeroConvertido = parseFloat(NumeroEscrito);
console.log(NumeroConvertido);

let edad = 10;
console.log(typeof edad);
console.log(typeof edad.toString());

let promedio = 6;
let edadAlumno = 18;

if (promedio > 6)
{
    console.log("Aprobado");
    if (edadAlumno > 17)
    {
        console.log("El alumno es mayor de edad");
    }
    else
    {
        console.log("El alumno es menor de edad");
    }
}
else
{
    console.log("Reprobado");
    if (edadAlumno > 17)
    {
        console.log("El alumno es mayor de edad");
    }
    else
    {
        console.log("El alumno es menor de edad");
    }
}


let dia_semana = 2;

switch(dia_semana) {
   case 1: console.log("Lunes")
   break;
   case 2: console.log("Martes")
   break;
   case 3: console.log("Miercoles")
   break;
   case 4: console.log("Jueves")
   break;
   case 5: console.log("Viernes")
   break;
   case 6: console.log("Sábado")
   break;
   case 7: console.log("Domingo")
   break;
   default: console.log("No existe día de la semana")
   break;
}

let numeros = [1,2,3,4];
console.log(numeros);

numeros.forEach(num => {
  console.log(`El numero es ${num}`)
});

nombres = ["Carlos", "Santiago", "Kevin"]

nombres.forEach(nom => {
  console.log(`El estudiante ${nom} es aplicado`)
});
