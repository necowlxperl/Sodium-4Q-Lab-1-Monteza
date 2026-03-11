const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);


function processData() {
    let buyer = PARAMS.get("buyer");
    document.getElementById("greetings").innerText = `Hello, ${buyer}`;

    // TOTAL CHANGE 
    let firstItem = Number(PARAMS.get("firstItem"));
    document.getElementById("firstItem").innerText = `The total cost of your fistItem is ${firstItem}`;

    let secondItem = Number(PARAMS.get("secondItem"));
    document.getElementById("secondItem").innerText = `The total cost of your secondItem is ${secondItem}`;

    let result = firstItem + secondItem;
    document.getElementById("result").innerText = `Your total is ${result}`;


    // PAYMENT & CHANGE 
    let payment = PARAMS.get("payment")
    document.getElementById("payment").innerText = `You paid ${payment}`;

    let change = payment - result;
    document.getElementById("change").innerText = `Your change ${change}`;

    if (change < 0){
        document.getElementById("message").innerText = `Your money is not enough.`;
    }
}