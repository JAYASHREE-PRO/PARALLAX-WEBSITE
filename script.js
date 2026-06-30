const layers=document.querySelectorAll(".layer");

const reveal=document.querySelectorAll(".reveal");

const progress=document.getElementById("progress");

let mouseX=0;
let mouseY=0;

window.addEventListener("mousemove",(e)=>{

mouseX=(e.clientX/window.innerWidth)-0.5;
mouseY=(e.clientY/window.innerHeight)-0.5;

});

function animate(){

const scroll=window.pageYOffset;

layers.forEach(layer=>{

const speed=parseFloat(layer.dataset.speed)||0;

const x=mouseX*speed*120;

const y=scroll*speed+mouseY*speed*120;

layer.style.transform=
`translate3d(${x}px,${y}px,0)`;

});

requestAnimationFrame(animate);

}

animate();

window.addEventListener("scroll",()=>{

const scrollTop=window.scrollY;

const height=

document.documentElement.scrollHeight-window.innerHeight;

progress.style.width=(scrollTop/height)*100+"%";

reveal.forEach(sec=>{

const top=sec.getBoundingClientRect().top;

if(top<window.innerHeight-120){

sec.classList.add("active");

}

});

});