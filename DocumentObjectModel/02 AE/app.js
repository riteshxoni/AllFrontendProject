//(1) getElementsByTagName
/*
console.log(document.getElementsByTagName("h1"));
console.log(document.getElementsByTagName("h1").length);
document.getElementsByTagName("h1")[0].innerText = "Hello Ritesh";
*/

//(2) getElementsById
/*
console.log(document.getElementById("main"));
document.getElementById("main").align="center";
*/

//(3) getElementsByClassName
/*
console.log(document.getElementsByClassName("cls"));
document.getElementsByClassName("cls")[0].align="center";
console.log(document.getElementsByClassName("cls")[0].textContent);
*/

//(4) querySelector
/*
console.log(document.querySelector("h1"));
console.log(document.querySelector("#main"));
console.log(document.querySelector(".cls"));
console.log(document.querySelector("li"));
*****query selector selects top element*****
*/

//(5) querySelectorAll
/*
console.log(document.querySelectorAll(".cls"));
console.log(document.querySelectorAll(".cls").length);
document.querySelectorAll(".cls")[0].align="center";

console.log(document.querySelectorAll("li"));

const a=document.querySelectorAll("li");
a[0].innerText = "Anisha";
a[1].innerText = "Anisha";
a[2].innerText = "Anisha";
a[3].innerText = "Anisha";
*/