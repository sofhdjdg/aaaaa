function createMail(){


let teacher =
document.getElementById("teacher").value;


let className =
document.getElementById("className").value;


let reason =
document.getElementById("reason").value;



let text =

`${teacher}先生

お世話になっております。

${className}を履修しております。

本日の授業ですが、${reason}のため欠席させていただきます。

ご迷惑をおかけいたしますが、よろしくお願いいたします。

`;



document.getElementById("result").value = text;


}



function copyMail(){

let text =
document.getElementById("result");


text.select();


document.execCommand("copy");


alert("コピーしました！");

}