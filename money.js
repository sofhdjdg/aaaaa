let moneyData =
JSON.parse(localStorage.getItem("money")) || [];


function addMoney(){

let amount =
document.getElementById("amount").value;


let memo =
document.getElementById("memo").value;



let data={

amount:Number(amount),

memo:memo,

date:new Date().toLocaleDateString()

};


moneyData.push(data);



localStorage.setItem(
"money",
JSON.stringify(moneyData)
);



display();


}



function display(){

let list =
document.getElementById("moneyList");


let total =
document.getElementById("total");


list.innerHTML="";


let sum=0;


moneyData.forEach((m)=>{


sum += m.amount;


let li=document.createElement("li");


li.innerHTML=

`
${m.date}

<br>

${m.memo}

${m.amount}円

<hr>
`;


list.appendChild(li);


});


total.textContent=
sum+"円";


}


display();