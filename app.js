//Imprimir mensaje de bienvenida en la consola 
console.log("Sistema EBAC de Registro de Alumnos");

//Se define un arreglo de registro con datos de alumnos de EBAC     
var registro = [
    //Se muestra lista de alumnos por medio de objetos 
    {nombre: "Salvador Mora", edad: "30", zonaResidencia: "CDMX", nombrePrograma: "Desarrollador Front End De Cero a Pro", email: "salvadormora@ebac.mx"},
    {nombre: "Christian Arcadio", edad: "22", zonaResidencia: "CD Guzman", nombrePrograma: "IT", email: "christiandta01@gmail.com"},
    {nombre: "Cynthia Nayeli", edad: "23", zonaResidencia: "Guadalajara", nombrePrograma: "Marketing", email: "cynthianayeli23@gmail.com"},
    {nombre: "Angelica Cerrillos", edad: "23", zonaResidencia: "CD guzman", nombrePrograma: "Desarrollo y Diseño de Videojuegos", email: "anguiecerr23@gmail.com"},
    {nombre: "Tristan Motta", edad: "22", zonaResidencia: "CD Guzman", nombrePrograma: "IT", email: "motta8a@gmail.com"},
];

function agregarAlumno(){ //Función que permitr agregar un nuevo alumno al arreglo de registro
    
    //Se les solicita información al usuario para el registro de un nuevo alumno 
    var nombre = prompt("Ingresa el nombre del nuevo alumno");  //Variable para Campo de entrada de texto para el nombre del alumno 
    var zonaResidencia = prompt("Ingresa la zona de residencia del alumno"); //Variable para Campo de entrada de texto para la zona de residencia del alumno
    var edad = prompt("Ingresa la edad del alumno"); //Variable para Campo de entrada de texto para la edad del alumno
    var nombrePrograma= prompt("Ingresa el programa a estudiar del alumno"); //Variable para Campo de entrada de texto para el programa a estudiar del alumno
    var email = prompt("Ingresa correo electronico del Alumno"); //Variable para Campo de entrada de texto para el email del alumno
    //Crea un objeto que se llama nuevoAlumno con los datos ingresados 
    var nuevoAlumno = {nombre: nombre, edad: edad, zonaResidencia: zonaResidencia, nombrePrograma: nombrePrograma, email: email}; //Variable para definir "nuevoAlumno" con todas las variables anteriores

    registro.push(nuevoAlumno); //Datos ingresados en nuevoAlumno sean guardados en el arreglo

}

function consultarRegistros(){ //Función de consultar todos los registros de los alumnos disponibles 
    //Este ciclo for itera sobre cada uno de los registros del arreglo 
    for(var i = 0; i < registro.length; i++){ //Inicio ciclo for
        //Esta lista de console.log permite ver al usuario los registros en la consola
        console.log("Nombre: " + registro[i].nombre); //Desplegar nombre de alumno
        console.log("Edad: " + registro[i].edad); //Desplegar edad de alumno
        console.log("Zona de residencia: " + registro[i].zonaResidencia); //Desplegar zona de residencia de alumno
        console.log("Nombre del programa: " + registro[i].nombrePrograma); //Desplegar programa a estudiar del alumno
        console.log("Correo electronico: " + registro[i].email); //Desplegar email del alumno 
        console.log("-------------------------"); //Separador de registros
    };
}

function eliminarAlumno(){ //Función permite generar un nuevo arreglo que no contenga la informacion del alumno deseado 

    //Solicita al usuario el nombre del alumno a eliminar 
    var nombreAeliminar = prompt("Ingresa el nombre del alumno a eliminar");
    
    //Utiliza el metodo filter para crear un nuevo arreglo sin el alumno a eliminar 
    registro = registro.filter(alumno => alumno.nombre != nombreAeliminar);


}

//Ciclo do while permite repetir el menú cuando es indicado hasta que no se cumpla la condición 
do{
//Variable que toma la elección del usuario para ejecutar la función indicada
var opcion = prompt("Seleccione una opción:   \n1. Agregar Alumno  \n2. Buscar Alumno \n3. Eliminar Alumno \n4. Salir")

//Se declara este if para dar a elegir al usuario la opción que quiera

if (opcion === "1"){
    agregarAlumno(); //Llamar función agregarAlumno y ejecutarla
} else if (opcion === "2"){
    consultarRegistros(); //Llamar función consultarRegistros y ejecutarla 
} else if (opcion === "3"){
    eliminarAlumno(); //Llamar función eliminarAlumno y ejecutarla 
} else if (opcion === "4" ){
    alert("Adios!");
} else {
    alert("Opción invalida, elige otra");
}
    //Esta variable nos permite elegir si hacemops otra acción o cerramos el ciclo 
    var continuar = prompt("¿Deseas hacer otra acción? (S/N)");
    
    //while que se encarga de cerrar el ciclo
} while(continuar === "s");




