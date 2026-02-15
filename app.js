let budget = 0;
let expenses = [];

// SET BUDGET
function setbudget() {
    budget = Number(document.getElementById("budget-s").value);
    if (budget <= 0) return;

    document.getElementById("totalBudget").innerText = budget;
    updateSummary();
}

// ADD EXPENSE
function addexpense() {
    let name = document.getElementById("expense-name").value.trim();
    let amount = Number(document.getElementById("expense-price").value);

    if (name === "" || amount <= 0) return;

    expenses.push({ name, amount });
    document.getElementById("expense-name").value = "";
    document.getElementById("expense-price").value = "";

    renderExpenses();
    updateSummary();
}

// RENDER EXPENSE LIST
function renderExpenses() {
    const list = document.getElementById("expense-list");
    const noRecord = document.getElementById("no-record");
    let totalExpenses = document.getElementById("total-expense12");

    list.innerHTML = "";
    if (expenses.length === 0) {
        noRecord.style.display = "block";
        totalExpenses.style.display = "hidden";
        return;
    }
    totalExpenses.style.display="block";
    noRecord.style.display = "none";

    expenses.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "expense-item";

        div.innerHTML = `
            <h3>${item.name}</h3>
            <div><span>${item.amount}</span></div>
            <div class="actions">
                <button class="edit" onclick="editExpense(${index})"><i class="fa-solid fa-pen-to-square"></i></button>
                <button class="delete" onclick="deleteExpense(${index})"><i class="fa-solid fa-trash-can"></i></button>
            </div>
        `;

        list.appendChild(div);
    });
}

// EDIT EXPENSE
function editExpense(index) {
    let newName = prompt("Edit expense name:", expenses[index].name);
    let newAmount = Number(prompt("Edit amount:", expenses[index].amount));

    if (newName && newAmount > 0) {
        expenses[index] = { name: newName, amount: newAmount };
        renderExpenses();
        updateSummary();
    }
}

// DELETE EXPENSE
function deleteExpense(index) {
    expenses.splice(index, 1);
    renderExpenses();
    updateSummary();
}

// UPDATE TOTALS
function updateSummary() {
    let totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

    document.getElementById("totalExpenses").innerText = totalExpenses;
    document.getElementById("balance").innerText = budget - totalExpenses;
}
