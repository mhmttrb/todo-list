const description = document.querySelector("#description");
const amount = document.querySelector("#amount");
const category = document.querySelector("#category");
const date = document.querySelector("#date");
const form = document.querySelector(".form");
const expenses = [];
const expenseList = document.querySelector("#expenseList");



function renderExpenses() {
    expenseList.innerHTML = "";

    if (expenses.length === 0) {

        const li = document.createElement("li");
        li.textContent = "HARCAAMA YOK";
        expenseList.appendChild(li);

    }

    else {

        expenses.forEach(function (expense) {

            const li = document.createElement("li");
            li.textContent = expense.description + "-" + expense.amount + "TL";



            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Sil";
            li.appendChild(deleteButton);

            deleteButton.addEventListener("click", function () {

                const updatedExpenses = expenses.filter(function (item) {
                    return item.id !== expense.id;

                });
                expenses.length = 0;
                expenses.push(...updatedExpenses);

                renderExpenses();


            })
            expenseList.appendChild(li);
        })

    }



};


function addExpense(expense) {

    expenses.push(expense);

    renderExpenses();
}




form.addEventListener("submit", function (event) {

    event.preventDefault();

    const expense = {
        id: Date.now(),
        description: description.value,
        amount: amount.value,
        category: category.value,
        date: date.value
    };
    // expenses.push(expense);
    // expenseList.innerHTML = "";


    // expenses.forEach(function (expense) {
    //     const li = document.createElement("li");
    //     li.textContent = expense.description + "-" + expense.amount + "TL"
    //     expenseList.appendChild(li);

    // });

    addExpense(expense);

});



