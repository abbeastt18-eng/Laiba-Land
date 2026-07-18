let hearts = 0;
let butterflies = 0;


/* Start Adventure */

function startAdventure(){

document.getElementById("adventure")
.style.display="block";


document.getElementById("welcome")
.innerHTML=
"Welcome Laiba 🌸<br>Adventure Started ✨";


window.scrollTo({

top:window.innerHeight,

behavior:"smooth"

});

}



/* Butterfly Game */

function butterfly(){

butterflies++;

let messages=[

"🦋 Beautiful Butterfly Found!",

"🌸 You unlocked a cute surprise!",

"✨ Butterfly says: Keep smiling!",

"💖 Achievement Unlocked!"

];


document.getElementById("butterflyText")
.innerHTML=
messages[Math.floor(Math.random()*messages.length)];


}



/* Heart Game */

function heart(){

hearts++;


if(hearts>=5){

document.getElementById("heartText")
.innerHTML=
"🏆 Heart Collector Complete!<br>Unlimited Happiness Unlocked ❤️";

}

else{

document.getElementById("heartText")
.innerHTML=
"❤️ Hearts Collected: "+hearts+"/5";

}

}



/* Gift Box */

function gift(){

document.getElementById("giftText")
.innerHTML=
`
✨ Gift Opened ✨<br><br>

🏆 Official Cute Person Award<br><br>

🤗 Unlimited Hugs Activated<br><br>

🌸 Mission: Make Laiba Smile Completed

`;

}



/* Moon */

function moon(){

let lines=[

"🌙 The moon says: Keep shining!",

"✨ A little magic for your day",

"🌸 You deserve smiles and happiness",

"❤️ Favourite person detected"

];


document.getElementById("moonText")
.innerHTML=
lines[Math.floor(Math.random()*lines.length)];

}



/* Floating Hearts Effect */

function createHeart(){

let heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=
Math.random()*100+"vw";


heart.style.bottom="-20px";

heart.style.fontSize=
(15+Math.random()*30)+"px";


heart.style.animation=
"heartFloat 5s linear";


document.body.appendChild(heart);


setTimeout(()=>{

heart.remove();

},5000);


}


setInterval(createHeart,700);



/* Add animation dynamically */

let style=document.createElement("style");

style.innerHTML=`

@keyframes heartFloat{

0%{

transform:translateY(0);

opacity:1;

}

100%{

transform:translateY(-110vh);

opacity:0;

}

}

`;

document.head.appendChild(style);
