// 今日の日付表示

const today = new Date();

document.getElementById("today").textContent =
today.getFullYear()
+"年"
+(today.getMonth()+1)
+"月"
+today.getDate()
+"日";



// 課題表示

let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];


if(tasks.length > 0){

    let taskText = "";


    tasks.slice(0,3).forEach((task)=>{

        let deadline = new Date(task.deadline);

        let now = new Date();


        let diff =
        Math.ceil(
        (deadline-now)/(1000*60*60*24)
        );


        let warning = "";


        if(diff <= 3){

            warning = "⚠️ ";

        }


        taskText +=
        `
        ${warning}${task.title}<br>
        締切：${task.deadline}<br>
        残り：${diff}日<br>
        優先度：${task.priority}
        <br><br>
        `;

    });


    document.getElementById("nearTask").innerHTML =
    taskText;

}


document.getElementById("nearTask").innerHTML =

`
${task.title}<br>
あと${diff}日<br>
優先度：${task.priority}
`;





// 時間割表示

let classes =
JSON.parse(localStorage.getItem("classes")) || [];


if(classes.length > 0){

let c = classes[0];


document.getElementById("nextClass").innerHTML =

`
${c.subject}<br>
${c.day}${c.period}<br>
🏫 ${c.room}
`;

}



// 家計簿表示

let money =
JSON.parse(localStorage.getItem("money")) || [];


let total = 0;


let todayText =
new Date().toLocaleDateString();


money.forEach((m)=>{

if(m.date === todayText){

total += m.amount;

}

});


document.getElementById("todayMoney").textContent =
total+"円";