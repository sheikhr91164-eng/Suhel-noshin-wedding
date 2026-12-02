const weddingDate = new Date("2027-01-05T00:00:00+05:30");
const envelope = document.getElementById("openEnvelope");
envelope.addEventListener("click", () => {
  envelope.classList.add("open");
  setTimeout(() => {
    document.getElementById("envelopeScreen").style.transition="opacity .9s";
    document.getElementById("envelopeScreen").style.opacity="0";
    setTimeout(() => {
      document.getElementById("envelopeScreen").style.display="none";
      const main=document.getElementById("invitation");
      main.classList.remove("hidden");
      window.scrollTo({top:0,behavior:"instant"});
      main.querySelector(".hero").classList.add("visible");
    },850);
  },900);
});

function tick(){
 const ms=weddingDate-new Date();
 const vals={days:Math.max(0,Math.floor(ms/86400000)),hours:Math.max(0,Math.floor(ms%86400000/3600000)),minutes:Math.max(0,Math.floor(ms%3600000/60000)),seconds:Math.max(0,Math.floor(ms%60000/1000))};
 Object.entries(vals).forEach(([k,v])=>document.getElementById(k).textContent=String(v).padStart(2,"0"));
}
tick();setInterval(tick,1000);

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

const canvas=document.getElementById("scratchCanvas"),ctx=canvas.getContext("2d");
function setupScratch(){
 const r=canvas.getBoundingClientRect(),dpr=window.devicePixelRatio||1;
 canvas.width=r.width*dpr;canvas.height=r.height*dpr;ctx.scale(dpr,dpr);
 ctx.fillStyle="#bd7e8c";ctx.beginPath();ctx.arc(r.width/2,r.height/2,r.width*.48,0,Math.PI*2);ctx.fill();
 ctx.fillStyle="#f8e9eb";ctx.font="italic 22px Georgia";ctx.textAlign="center";ctx.fillText("♥",r.width/2,r.height/2+8);
 ctx.globalCompositeOperation="destination-out";
}
setupScratch();let scratching=false;
function erase(e){if(!scratching)return;const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;ctx.beginPath();ctx.arc(x,y,22,0,Math.PI*2);ctx.fill();}
canvas.addEventListener("pointerdown",e=>{scratching=true;canvas.setPointerCapture(e.pointerId);erase(e)});
canvas.addEventListener("pointermove",erase);canvas.addEventListener("pointerup",()=>scratching=false);canvas.addEventListener("pointercancel",()=>scratching=false);

const music=document.getElementById("music"),musicBtn=document.getElementById("musicBtn");
musicBtn.addEventListener("click",async()=>{if(music.paused){try{await music.play();musicBtn.textContent="Ⅱ"}catch(e){alert("Add your chosen audio file as music.mp3 in this folder first.")}}else{music.pause();musicBtn.textContent="♫"}});
document.getElementById("messageForm").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.target);const body=encodeURIComponent("From: "+d.get("guest")+"\n\n"+d.get("wish"));window.location.href="mailto:?subject="+encodeURIComponent("Wedding wishes for Suhel & Noshin")+"&body="+body;});