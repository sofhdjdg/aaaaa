let classes =
JSON.parse(localStorage.getItem("classes")) || [];


function addClass(){

let data={

day:document.getElementById("day").value,

period:document.getElementById("period").value,

subject:document.getElementById("subject").value,

room:document.getElementById("room").value

};


classes.push(data);


localStorage.setItem(
"classes",
JSON.stringify(classes)
);


display();


}



function display(){

let list =
document.getElementById("classList");


list.innerHTML="";


classes.forEach((c)=>{


let li=document.createElement("li");


li.innerHTML=

`
📖 ${c.subject}

<br>

${c.day}${c.period}

<br>

🏫 ${c.room}

<hr>

`;


list.appendChild(li);


});


}


display();