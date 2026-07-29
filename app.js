


/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------*/
let num1
let num2
let operator


/*------------------------ Cached Element References ------------------------*/

const numberElements = document.querySelectorAll('.number')

const operatorElements = document.querySelectorAll('.operator')

const equalsElement = document.querySelector('.equals')

const displayElement = document.querySelector('.display')

console.log(numberElements)
console.log(equalsElement)
console.log(operatorElements)
console.log(displayElement)


function handleClickNumber(event){

    if(!num1 && !num2 && !operator){

        num1 = event.target.textContent

    }

    else if(num1 && !num2 && !operator){

        num1 += event.target.textContent

    }

    else if(num1 && operator && !num2){

        num2 = event.target.textContent

    }

    else if(num1 && operator && num2){

        num2 += event.target.textContent

    }

    displayElement.textContent = (num1 || "") + (operator || "") + (num2 || "")

    console.log("num1:", num1)
    console.log("operator:", operator)
    console.log("num2:", num2)
}


function handleClickOperator(event){

    if (event.target.textContent === "C") {
        num1 = undefined
        num2 = undefined
        operator = undefined
        displayElement.textContent = 0
    } else {
        operator = event.target.textContent
        displayElement.textContent = operator
        console.log("operator:", operator)
    }

}

function handleClickEquals(){
    
    if (operator === "+") {
        let result = Number(num1) + Number(num2)
        displayElement.textContent= result
    }

    if (operator === "-") {
        let result = Number(num1) - Number(num2)
        displayElement.textContent = result
    }

    if (operator === "*") {
        let result = Number(num1) * Number(num2)
        displayElement.textContent = result
    }

    if (operator === "/") {
        let result = Number(num1) / Number(num2)
        displayElement.textContent = result
    }

}

/*----------------------------- Event Listeners -----------------------------*/
equalsElement.addEventListener('click',handleClickEquals)


for(let oneNumberElement of numberElements){
oneNumberElement.addEventListener('click',handleClickNumber)
}

for(let oneOperatorElement of operatorElements){
oneOperatorElement.addEventListener('click',handleClickOperator)
}


