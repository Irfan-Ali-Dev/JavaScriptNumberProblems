console.log("JavaScript Number Problems");

console.log("Solution # 1");
    console.log(Math.round(4.7));

console.log("Solution # 2");
    console.log(Math.ceil(5.3));
    
// console.log("Solution # 3");
    console.log(Math.floor(8.9));

// console.log("Solution # 4");
    function getRanNumber() {
        return Math.round(Math.random());
    }
    console.log(getRanNumber());

console.log("Solution # 5");
console.log(Math.floor(Math.random()*9));

console.log("Solution # 6");
console.log(Math.floor(Math.random()*(100 - (-100) + 1) - 100));

console.log("Solution # 7");
let pInt = "42";
console.log(parseInt(pInt));

console.log("Solution # 8");
let pFloat = "3.14159";
console.log(parseFloat(pFloat));

console.log("Solution # 9");
const roundInput = document.querySelector("#roundInput")
const showRoundInput = document.querySelector("#showRoundInput")

function takeNum() {
    showRoundInput.innerHTML = Math.round(roundInput.value);    
} 

console.log("Solution # 10");
    console.log(Math.round(Math.random()*6));
    
console.log("Solution # 11");
    console.log(Math.round(36.6));

console.log("Solution # 12");
let productPrice = 9.25;
console.log(Math.ceil(productPrice));

console.log("Solution # 13");
let num1 = "10";
let num2 = "5.5";
parseInt(num1);
parseInt(num2);
console.log(Math.round(parseFloat(num1) + parseFloat(num2)));

console.log("Solution # 14");
let randomNum = Math.round(Math.random()*10);
let evenNum = randomNum * 2;
console.log(evenNum);

console.log("Solution # 15");
function parsedValue(input) {
    const pValue = parseInt(input);

    if (!isNaN(pValue)) {
        console.log("Valid Number");
    } else {
        console.log("Invalid Number");
    }
}
parsedValue(10)
parsedValue("10")
parsedValue("Irfan")

console.log("Solution # 16");

let price = [20.20, 25.5, 22.4, 26.5, 26.4, 27.2, 13.5];
// for (let i = 0; i < price.length; i++) {
//     console.log(price[i]);    
// }
for (let i = 0; i < price.length; i++) {
    console.log(Math.round(price[i]));
}

console.log("Solution # 17");
let toss = Math.round(Math.random());
console.log(toss);


for (let i = 0; i < 1; i++) {
    if (toss === 1) {
        console.log("Head");
    } else {console.log("Tail");
    }
}

console.log("Solution # 18");
    function randomInt(min, max) {
        min = Math.round(min);
        max = Math.round(max);
        
    }


// console.log("Solution # 19");
// console.log("Solution # 20");



// console.log("Solution # 1");
// console.log("Solution # 2");
// console.log("Solution # 3");
// console.log("Solution # 4");
// console.log("Solution # 5");
// console.log("Solution # 6");
// console.log("Solution # 7");
// console.log("Solution # 8");
// console.log("Solution # 9");
// console.log("Solution # 10");
// console.log("Solution # 11");
// console.log("Solution # 12");
// console.log("Solution # 13");
// console.log("Solution # 14");
// console.log("Solution # 15");
// console.log("Solution # 16");
// console.log("Solution # 16");
// console.log("Solution # 17");
// console.log("Solution # 18");
// console.log("Solution # 19");
// console.log("Solution # 20");
