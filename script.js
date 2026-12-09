const $ = (id) => document.getElementById(id);
const screens = ["welcome","things","heart","promise","letter"];
let current = 0, photoData = "";
const defaults = {
  recipient:" 𝗠𝗬 𝗦𝗪𝗘𝗘𝗧 𝗟𝗜𝗧𝗧𝗟𝗘 𝗖𝗨𝗧𝗜𝗘 𝗣𝗜𝗘𝗘 🫠🤭💐", sender:"", scratch:"I'm Sorry, my love ♥",
  promise1:"𝓘'𝓵𝓵 𝓷𝓮𝓿𝓮𝓻 𝓭𝓸 𝓽𝓱𝓪𝓽 𝓪𝓰𝓪𝓲𝓷, 𝓶𝓾𝓽𝓱𝓶𝓪𝓷𝓲𝓲 🥺🤌🥀💗",
  promise2:"𝕀 𝕎𝕀𝕃𝕃 𝔹𝕌𝕐 𝕐𝕆𝕌 𝕐𝕆𝕌ℝ 𝔽𝔸𝕍𝕆ℝ𝕀𝕋𝔼 ℂℍ𝕆ℂ𝔸𝕃𝔸𝕋𝔼  ☺️💐",
  letter:" ♡ 𝑰'𝒎 𝒕𝒓𝒖𝒍𝒚 𝒔𝒐𝒓𝒓𝒚. 𝑰 𝒌𝒏𝒐𝒘 𝑰 𝒉𝒖𝒓𝒕 𝒚𝒐𝒖, 𝒂𝒏𝒅 𝑰'𝒗𝒆 𝒇𝒆𝒍𝒕 𝒃𝒂𝒅 𝒂𝒃𝒐𝒖𝒕 𝒊𝒕 𝒆𝒗𝒆𝒓 𝒔𝒊𝒏𝒄𝒆. 🥺🌷\n\n 𝒀𝒐𝒖 𝒎𝒆𝒂𝒏 𝒕𝒉𝒆 𝒘𝒐𝒓𝒍𝒅 𝒕𝒐 𝒎𝒆. 𝑰 𝒏𝒆𝒗𝒆𝒓 𝒘𝒂𝒏𝒕𝒆𝒅 𝒕𝒐 𝒎𝒂𝒌𝒆 𝒚𝒐𝒖 𝒇𝒆𝒆𝒍 𝒕𝒉𝒊𝒔 𝒘𝒂𝒚. 🧸💗\n\n ♡ 𝑻𝒉𝒂𝒏𝒌 𝒚𝒐𝒖 𝒇𝒐𝒓 𝒉𝒆𝒂𝒓𝒊𝒏𝒈 𝒎𝒆 𝒐𝒖𝒕. 𝑰 𝒑𝒓𝒐𝒎𝒊𝒔𝒆 𝒕𝒐 𝒌𝒆𝒆𝒑 𝒍𝒆𝒂𝒓𝒏𝒊𝒏𝒈, 𝒄𝒐𝒎𝒎𝒖𝒏𝒊𝒄𝒂𝒕𝒊𝒏𝒈 𝒃𝒆𝒕𝒕𝒆𝒓, 𝒂𝒏𝒅 𝒔𝒉𝒐𝒘𝒊𝒏𝒈 𝒚𝒐𝒖 𝒉𝒐𝒘 𝒎𝒖𝒄𝒉 𝒚𝒐𝒖 𝒎𝒂𝒕𝒕𝒆𝒓 𝒕𝒐 𝒎𝒆. 🥹🎀♡"
};
let settings = {...defaults};

function showScreen(index){
  current = index;
  screens.forEach((name,i)=>$("screen-"+name).classList.toggle("hidden",i!==index));
  if(index===4) typeLetter();
  window.scrollTo({top:0,behavior:"smooth"});
}
function goNext(){showScreen(Math.min(current+1,4))}
function safeText(el,value){el.textContent=value}
let letterTimer = null;
function typeLetter(){
  const target=$("letter-body"), text=settings.letter;
  if(letterTimer) clearTimeout(letterTimer);
  target.textContent="";
  let i=0;
  const tick=()=>{
    if(i>=text.length){letterTimer=null;return;}
    target.textContent+=text[i++];
    letterTimer=setTimeout(tick,14);
  };
  tick();
}

let scratchController = null;
function setupScratch(){
  const canvas=$("scratch-canvas"), wrap=canvas.parentElement, ctx=canvas.getContext("2d",{willReadFrequently:true});
  let drawing=false, cleared=false, lastCheck=0;
  function paint(){
    const rect=wrap.getBoundingClientRect();
    if(!rect.width || !rect.height) return;
    const dpr=Math.min(window.devicePixelRatio||1,2);
    canvas.width=Math.round(rect.width*dpr);canvas.height=Math.round(rect.height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const g=ctx.createLinearGradient(0,0,rect.width,rect.height);
    g.addColorStop(0,"#e8a9c1");g.addColorStop(.5,"#efc4d0");g.addColorStop(1,"#d9c6e9");
    ctx.globalCompositeOperation="source-over";ctx.fillStyle=g;ctx.fillRect(0,0,rect.width,rect.height);
    ctx.fillStyle="rgba(255,255,255,.72)";ctx.font="13px DM Sans";ctx.textAlign="center";ctx.fillText("scratch here ♡",rect.width/2,rect.height/2+5);
    ctx.globalCompositeOperation="destination-out";
    canvas.style.opacity="1";canvas.classList.remove("hidden");
    cleared=false;$("continue-btn").hidden=true;$("reveal-btn").hidden=false;
  }
  function point(e){const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
  function checkProgress(){
    const now=performance.now();if(now-lastCheck<180)return;lastCheck=now;
    const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;
    const stride=32;let clear=0,total=0;
    for(let i=3;i<data.length;i+=4*stride){total++;if(data[i]<40)clear++;}
    if(total && clear/total>.42) reveal();
  }
  function scratch(e){
    if(!drawing||cleared)return;
    const p=point(e);ctx.beginPath();ctx.arc(p.x,p.y,19,0,Math.PI*2);ctx.fill();checkProgress();
  }
  function reveal(){
    if(cleared)return;cleared=true;drawing=false;
    canvas.style.transition="opacity .45s";canvas.style.opacity="0";
    setTimeout(()=>{if(cleared)canvas.classList.add("hidden")},470);
    $("continue-btn").hidden=false;$("reveal-btn").hidden=true;
  }
  canvas.addEventListener("pointerdown",e=>{if(cleared)return;drawing=true;try{canvas.setPointerCapture(e.pointerId)}catch(_){}scratch(e)});
  canvas.addEventListener("pointermove",scratch);
  ["pointerup","pointercancel","lostpointercapture"].forEach(ev=>canvas.addEventListener(ev,()=>drawing=false));
  $("reveal-btn").addEventListener("click",reveal);
  $("continue-btn").addEventListener("click",goNext);
  const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(()=>{if(!cleared)paint()}) : null;
  if(resizeObserver)resizeObserver.observe(wrap);
  else window.addEventListener("resize",()=>{if(!cleared)paint()});
  scratchController={reset:paint,reveal};
  paint();
}

document.querySelectorAll(".message-pill").forEach(btn=>btn.addEventListener("click",()=>{
  $("tap-result").textContent=btn.dataset.message;
  document.querySelectorAll(".message-pill").forEach(b=>b.style.filter="");
  btn.style.filter="brightness(.94) saturate(1.2)";
}));
$("things-next").addEventListener("click",goNext);
$("forgive-one").addEventListener("click",()=>{heartBurst();goNext()});
$("forgive-two").addEventListener("click",()=>{heartBurst();goNext()});
$("not-yet-one").addEventListener("click",()=>$("gentle-one").textContent="That's okay. Take all the time you need. ♡");
$("not-yet-two").addEventListener("click",()=>$("gentle-two").textContent="No pressure. Your feelings matter. ♡");
$("replay-btn").addEventListener("click",()=>{showScreen(0);if(scratchController)scratchController.reset();});
function heartBurst(){
  for(let i=0;i<22;i++){const h=document.createElement("span");h.className="float-heart";h.textContent=["♥","♡","✿"][i%3];h.style.left=(35+Math.random()*30)+"%";h.style.bottom="35%";h.style.fontSize=(15+Math.random()*20)+"px";h.style.animationDuration=(1.3+Math.random()*1.2)+"s";$("floating-hearts").appendChild(h);setTimeout(()=>h.remove(),2700)}
}
function ambientHearts(){
  const h=document.createElement("span");h.className="float-heart";h.textContent=Math.random()>.5?"♡":"♥";h.style.left=Math.random()*100+"%";h.style.fontSize=(12+Math.random()*12)+"px";h.style.animationDuration=(9+Math.random()*8)+"s";$("floating-hearts").appendChild(h);setTimeout(()=>h.remove(),18000);
}
setInterval(ambientHearts,1700);

function applySettings(){
  $("scratch-message").textContent=settings.scratch;
  $("promise-one").textContent=settings.promise1;
  $("promise-two").textContent=settings.promise2;
  $("letter-greeting").textContent="Hey "+(settings.recipient||"Cutiepie")+",";
  $("letter-signoff").textContent="With love"+(settings.sender?", "+settings.sender:"")+" ♥";
  $("letter-body").textContent=settings.letter;
  if(photoData){$("memory-photo").src=photoData;$("memory-photo").classList.remove("hidden")}else{$("memory-photo").classList.add("hidden")}
}
function openEditor(){
  $("editor").setAttribute("aria-modal","true");
  $("recipient-input").value=settings.recipient;$("sender-input").value=settings.sender;
  $("scratch-input").value=settings.scratch;$("promise1-input").value=settings.promise1;
  $("promise2-input").value=settings.promise2;$("letter-input").value=settings.letter;
  $("editor").classList.remove("hidden");
}
function closeEditor(){$("editor").classList.add("hidden");$("secret-trigger").focus()}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("editor").classList.contains("hidden"))closeEditor()});
$("secret-trigger").addEventListener("click",openEditor);
$("close-editor").addEventListener("click",closeEditor);
$("editor").addEventListener("click",e=>{if(e.target===$("editor"))closeEditor()});
$("photo-input").addEventListener("change",e=>{
  const f=e.target.files[0];if(!f)return;
  if(f.size>3*1024*1024){$("save-status").textContent="Please choose a photo under 3 MB.";e.target.value="";return}
  const reader=new FileReader();reader.onload=()=>{photoData=reader.result;$("photo-preview").src=photoData;$("photo-preview").classList.remove("hidden")};reader.readAsDataURL(f);
});
$("save-settings").addEventListener("click",()=>{
  settings={recipient:$("recipient-input").value.trim()||defaults.recipient,sender:$("sender-input").value.trim(),scratch:$("scratch-input").value.trim()||defaults.scratch,promise1:$("promise1-input").value.trim()||defaults.promise1,promise2:$("promise2-input").value.trim()||defaults.promise2,letter:$("letter-input").value.trim()||defaults.letter};
  try{localStorage.setItem("littleApologySettings",JSON.stringify(settings));localStorage.setItem("littleApologyPhoto",photoData)}catch(e){$("save-status").textContent="Storage is full. Try a smaller photo.";return}
  applySettings();$("save-status").textContent="Saved on this device ♡";
});
$("reset-settings").addEventListener("click",()=>{
  settings={...defaults};photoData="";localStorage.removeItem("littleApologySettings");localStorage.removeItem("littleApologyPhoto");
  $("photo-preview").classList.add("hidden");applySettings();openEditor();$("save-status").textContent="Back to the original version.";
});
try{
  const saved=localStorage.getItem("littleApologySettings");if(saved)settings={...defaults,...JSON.parse(saved)};
  photoData=localStorage.getItem("littleApologyPhoto")||"";
}catch(e){}
applySettings();setupScratch();
if(new URLSearchParams(location.search).get("edit")==="1")openEditor();
