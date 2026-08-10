const descriptionInput = document.getElementById("description"); //Rescato los elementos HTML
const amountInput = document.getElementById("amount");
const categorySelect = document.getElementById("category");
const expenseBtn = document.getElementById("addExpense");
const expenseList = document.getElementById("expenseList");

const gastos = []; //crea un array gastos

expenseBtn.addEventListener("click", function (){ //Evento que indica que hara cuando da clic en el boton
    
    // aquí irá lo que queremos hacer
    // Guardo lo ingresado en los contenedores
    const description = descriptionInput.value;
    const amount = amountInput.value;
    const category = categorySelect.value;

    //Muestra los resultados por consola
    console.log(description);
    console.log(amount);
    console.log(category);

    //lleno un objeto Gasto con lo ingresado
    const gasto = {
    description,
    amount,
    category
    };

    //inserta en el array
    gastos.push(gasto);

    console.log(gastos);


});


