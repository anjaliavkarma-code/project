let questions=[

{
q:"HTML is used for?",
o:["Design","Structure","Database","AI"],
a:"Structure"
},

{
q:"CSS controls?",
o:["Logic","Style","Server","Database"],
a:"Style"
},

{
q:"JavaScript provides?",
o:["Interactivity","Storage","Hardware","OS"],
a:"Interactivity"
},

{
q:"Python is a?",
o:["Language","Browser","Game","Database"],
a:"Language"
},

{
q:"React is a?",
o:["Library","OS","Tool","Game"],
a:"Library"
}

];


let index=0;
let score=0;
let time=15;
let timer;



function startQuiz(){

let n=document.getElementById("name").value;

if(n==""){
alert("Enter name");
return;
}


player.innerHTML="👤 "+n;


start.classList.add("hide");

quiz.classList.remove("hide");


timer=setInterval(()=>{

time--;

timer.innerHTML="⏱ "+time;


if(time==0)
nextQuestion();


},1000);



load();

}




function load(){


let q=questions[index];


question.innerHTML=q.q;


options.innerHTML="";


q.o.forEach(x=>{


let btn=document.createElement("div");


btn.className="option";

btn.innerHTML=x;


btn.onclick=()=>check(btn,x);


options.appendChild(btn);


});


bar.style.width=
(index/questions.length)*100+"%";


}



function check(btn,ans){


let correct=questions[index].a;


if(ans==correct){

btn.classList.add("correct");
score++;

}

else{

btn.classList.add("wrong");

}


document.querySelectorAll(".option")
.forEach(x=>x.onclick=null);


}



function nextQuestion(){


index++;


if(index<questions.length){

load();

}

else{


clearInterval(timer);


quiz.classList.add("hide");


result.classList.remove("hide");


let percent=
(score/questions.length)*100;


result.innerHTML=

`
<h1>🏆 Completed</h1>

<h2>Score ${score}/${questions.length}</h2>

<h3>${percent}%</h3>

<button onclick="location.reload()">
Play Again 🔄
</button>
`;

}


}