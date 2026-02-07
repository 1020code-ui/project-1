/* -------------------- DATA -------------------- */

const pages = [
{
image:"images/img1.jpg",
title:"Hi there! ❤️",
text:"I wanted to take a moment to tell you something special...",
btnText:"Start Story"
},
{
image:"images/img2.jpg",
title:"Thinking of You",
text:"Remember when we first met? I had no idea my life was about to change forever.",
btnText:"Tell me more"
},
{
image:"images/img3.jpg",
title:"My Favorite Person",
text:"You make the sunny days brighter and the rainy days cozy. You are my safe place.",
btnText:"Aww..."
},
{
image:"images/img4.jpg",
title:"Just so you know...",
text:"I love your smile, your kindness, and everything that makes you, YOU.",
btnText:"Continue"
},
{
image:"images/img5.jpg",
title:"I have a question...",
text:"Will you be my Valentine?",
isChoice:true
},
{
image:"images/img6.jpg",
title:"Yay! 🥰",
text:"You just made me the happiest person in the world. I love you!",
btnText:"Send Love Back",
isFinal:true
}
];

let currentPage = 0;
const contentDiv = document.getElementById("page-content");
const navDiv = document.getElementById("nav-buttons");
const progressBar = document.getElementById("progress-bar");
const bgMusic = document.getElementById("bg-music");
let musicStarted = false;

/* -------------------- RENDER -------------------- */

function renderPage(){
const page = pages[currentPage];
contentDiv.innerHTML="";
navDiv.innerHTML="";

progressBar.style.width = `${((currentPage+1)/pages.length)*100}%`;

const wrapper = document.createElement("div");
wrapper.className = "page-enter flex flex-col items-center";

const imgContainer = document.createElement("div");
imgContainer.className = "polaroid mb-6";
const img = document.createElement("img");
img.src = page.image;
img.className = "w-64 h-64 object-cover rounded";
img.onerror = ()=> alert("Image missing: "+page.image);
imgContainer.appendChild(img);
wrapper.appendChild(imgContainer);

const h2 = document.createElement("h2");
h2.className="text-3xl font-bold text-pink-600 mb-3 handwritten";
h2.innerText = page.title;
wrapper.appendChild(h2);

const p = document.createElement("p");
p.className="text-lg text-gray-700 max-w-xs text-center";
p.innerText = page.text;
wrapper.appendChild(p);

contentDiv.appendChild(wrapper);

/* Buttons Logic SAME */
if(page.isChoice){

const yesBtn=document.createElement("button");
yesBtn.className="btn-press bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-8 rounded-full shadow-lg";
yesBtn.innerText="YES! ❤️";
yesBtn.onclick=handleYesClick;
navDiv.appendChild(yesBtn);

const noBtn=document.createElement("button");
noBtn.id="no-btn";
noBtn.className="btn-press bg-gray-300 text-gray-600 font-bold py-3 px-8 rounded-full shadow-lg absolute";
noBtn.style.left="60%";
noBtn.innerText="No";
noBtn.onmouseover=moveNoButton;
noBtn.ontouchstart=moveNoButton;
navDiv.appendChild(noBtn);

navDiv.className += " relative h-20 w-full";

}
else if(page.isFinal){

const inputDiv=document.createElement("div");
inputDiv.className="mt-4 w-full max-w-xs page-enter";
inputDiv.innerHTML=`
<textarea id="reply-msg" placeholder="Write a sweet note back..." 
class="w-full p-3 rounded-xl border-2 border-pink-200 focus:border-pink-500 outline-none bg-pink-50 text-sm handwritten mb-2"></textarea>
<button onclick="sendReply()" 
class="w-full bg-pink-500 text-white rounded-xl py-2 font-bold shadow hover:bg-pink-600 transition">
Send Note 💌</button>
<p id="sent-feedback" class="text-green-500 text-sm mt-1 hidden font-bold text-center">
Message sent to my heart! 🥰</p>`;
contentDiv.appendChild(inputDiv);

}
else{

const btn=document.createElement("button");
btn.className="btn-press bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-10 rounded-full shadow-xl";
btn.innerHTML=page.btnText || "Next";
btn.onclick=nextPage;
navDiv.appendChild(btn);

}
}

/* -------------------- LOGIC -------------------- */

function nextPage(){
if(!musicStarted){
bgMusic.volume=0.3;
bgMusic.play().then(()=>{
musicStarted=true;
document.getElementById("music-bars").classList.remove("paused");
});
}
if(currentPage < pages.length-1){
currentPage++;
renderPage();
}
}

function handleYesClick(){
confetti({particleCount:120,spread:80});
nextPage();
}

function moveNoButton(){
const btn=document.getElementById("no-btn");
if(!btn) return;
const x=Math.random()*200-100;
const y=Math.random()*100-50;
btn.style.transform=`translate(${x}px,${y}px)`;
}

function sendReply(){
document.getElementById("sent-feedback").classList.remove("hidden");
document.getElementById("reply-msg").value="";
confetti({particleCount:40,spread:50});
}

function toggleMusic(){
const bars=document.getElementById("music-bars");
if(bgMusic.paused){
bgMusic.play();
bars.classList.remove("paused");
}else{
bgMusic.pause();
bars.classList.add("paused");
}
}

/* Floating hearts */
function createHearts(){
const container=document.getElementById("hearts-bg");
for(let i=0;i<14;i++){
const heart=document.createElement("div");
heart.className="bg-heart fas fa-heart";
heart.style.left=Math.random()*100+"%";
heart.style.fontSize=Math.random()*20+12+"px";
heart.style.animationDuration=Math.random()*12+10+"s";
container.appendChild(heart);
}
}

createHearts();
renderPage();
