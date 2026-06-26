let balance = 0;
let income = 0;
let expense = 0;

const addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", function(){

    const description = document.getElementById("description").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    if(description === "" || amount <= 0){
        alert("Please enter valid details");
        return;
    }

    const li = document.createElement("li");

    if(type === "income"){
        income += amount;
        balance += amount;
        li.textContent = description + " : +₹" + amount;
    }
    else{
        expense += amount;
        balance -= amount;
        li.textContent = description + " : -₹" + amount;
    }

    document.getElementById("history").appendChild(li);

    document.getElementById("balance").textContent = balance;
    document.getElementById("income").textContent = income;
    document.getElementById("expense").textContent = expense;

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";
});