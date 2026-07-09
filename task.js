let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


function addTask(){

let title =
document.getElementById("title").value;


let deadline =
document.getElementById("deadline").value;


let priority =
document.getElementById("priority").value;



let task = {

title:title,
deadline:deadline,
priority:priority,
done:false

};



tasks.push(task);


save();


display();


}



function save(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}



function display(){

let list =
document.getElementById("taskList");


list.innerHTML="";


tasks.forEach((task,index)=>{


let li=document.createElement("li");



let today=new Date();

let due=new Date(task.deadline);


let diff=
Math.ceil(
(due-today)/(1000*60*60*24)
);



let warning = "";

let priorityClass = "";

if(task.priority === "高"){

    priorityClass = "high";

}

else if(task.priority === "中"){

    priorityClass = "middle";

}

else{

    priorityClass = "low";

}

if(diff < 0){

    warning = "🚨 期限切れ！";

}

else if(diff <= 3){

    warning = "⚠️ あと" + diff + "日！急いで！";

}

else{

    warning = "残り：" + diff + "日";

}


li.innerHTML =

`
<input type="checkbox"
${task.done?"checked":""}
onclick="completeTask(${index})">

${task.title}

<br>

締切：${task.deadline}

<br>

${warning}

<br>

<div class="${priorityClass}">
優先度：${task.priority}
</div>

<button onclick="deleteTask(${index})">
🗑 削除
</button>

<hr>

`;


list.appendChild(li);


});


}



function completeTask(index){

tasks[index].done =
!tasks[index].done;


save();

display();

}


display();

function deleteTask(index){

    tasks.splice(index,1);

    save();

    display();

}