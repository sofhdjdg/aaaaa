let credits =
JSON.parse(localStorage.getItem("credits")) || [];


function addCredit(){

let data={

subject:
document.getElementById("subject").value,


credit:
Number(document.getElementById("credit").value),


type:
document.getElementById("type").value

};


credits.push(data);


localStorage.setItem(
"credits",
JSON.stringify(credits)
);


display();

}



function display(){

let list =
document.getElementById("creditList");


let total =
document.getElementById("totalCredit");


list.innerHTML="";


let sum=0;


credits.forEach((c)=>{


sum += c.credit;


let li =
document.createElement("li");


li.innerHTML=

`
📚 ${c.subject}

<br>

${c.credit}単位

<br>

${c.type}

<hr>

`;



list.appendChild(li);


});


total.textContent =
sum+"単位";


}


display();