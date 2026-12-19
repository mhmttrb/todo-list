const description = document.querySelector("#description");
const amount = document.querySelector("#amount");
const category = document.querySelector("#category");
const date = document.querySelector("#date");
const form = document.querySelector(".form");
const expenses = [];
const expenseList = document.querySelector("#expenseList");
const errorMessage = document.querySelector("#errorMessage");
const totalAmount = document.querySelector("#totalAmount");



function saveExpenses() {

    localStorage.setItem("expenses", JSON.stringify(expenses))


};

function loadExpenses() {

    const savedExpenses = localStorage.getItem("expenses");

    if (savedExpenses !== null) {

        expenses.push(...JSON.parse(savedExpenses));


    }

};

function calculateTotal() {

    const total = expenses.reduce(function (accumulator, currentValue) {

        return accumulator + Number(currentValue.amount);



    }, 0);
    totalAmount.textContent = total + "  TRY";
};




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
                saveExpenses();
                renderExpenses();


            })
            expenseList.appendChild(li);

        })

    }

    calculateTotal();

};


function addExpense(expense) {

    expenses.push(expense);

    saveExpenses();

    renderExpenses();
}




form.addEventListener("submit", function (event) {

    event.preventDefault();
    const amountValue = Number(amount.value);

    if (

        description.value.trim() === "" ||
        amount.value.trim() === "" ||
        category.value === "" ||
        date.value === ""


    ) {

        errorMessage.textContent = "Lütfen Tüm Alanları doldurun."
        return;

    }

    if (!Number.isFinite(amountValue)) {

        errorMessage.textContent = "Lütfen geçerli bir sayı giriniz.";
        return;
    }



    if (amountValue <= 0) {

        errorMessage.textContent = "Lütfen Daha Yüksek Tutar Giriniz.";
        return;
    }
    errorMessage.textContent = "";




    const expense = {
        id: Date.now(),
        description: description.value,
        amount: amount.value,
        category: category.value,
        date: date.value
    };

    addExpense(expense);
    form.reset();

});


loadExpenses();
renderExpenses();



