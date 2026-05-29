document.body.style.background ="pink";

document.body.style.textAlign ="center";

let hello = document.getElementById("hello");

console.log(hello);

let h2 = document.querySelector("h2");

console.dir(h2.innerText);

h2.innerText = h2.innerText+" form ankit kumar";



let divs = document.querySelectorAll(".box");


divs[0].innerText ="new unique value 1";

divs[1].innerText ="new unique value 2";

divs[2].innerText ="new unique value 3";