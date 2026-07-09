let shifts =
JSON.parse(localStorage.getItem("shifts")) || [];



function addShift(){


let data={

date:
document.getElementById("date").value,


time:
Number(document.getElementById("time").value),


wage:
Number(document.getElementById("wage").value)

};



shifts.push(data);



localStorage.setItem(
"shifts",
JSON.stringify(shifts)
);



display();


}



function display(){


let list =
document.getElementById("shiftList");


let salary =
document.getElementById("salary");


list.innerHTML="";


let total=0;



shifts.forEach((s)=>{


let money =
s.time * s.wage;


total += money;



let li=document.createElement("li");


li.innerHTML=

`
📅 ${s.date}

<br>

${s.time}時間 × ${s.wage}円

<br>

💰 ${money}円

<hr>

`;



list.appendChild(li);


});



salary.textContent =
total+"円";

}



display();