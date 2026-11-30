const SAVE_KEY = "street-million-save-v2";
let story = {};
let state = null;
let installPrompt = null;

const $ = (id) => document.getElementById(id);
const statInfo = [
  ["money","💰","المال","ر.س"],
  ["reputation","⭐","السمعة",""],
  ["relationships","🤝","العلاقات",""],
  ["mentalHealth","🧠","الصحة النفسية","/100"]
];

function freshState() {
  return {
    node:"start",
    stats:{money:0,reputation:0,relationships:0,mentalHealth:35},
    history:[],
    startedAt:new Date().toISOString()
  };
}
function save() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); $("saveNote").textContent="تم حفظ تقدمك تلقائياً على هذا الجهاز"; }
  catch { $("saveNote").textContent="تعذر الحفظ على هذا المتصفح"; }
}
function load() {
  try {
    const raw=localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed=JSON.parse(raw);
    if (!parsed || !parsed.node || !parsed.stats || !Array.isArray(parsed.history)) return null;
    return parsed;
  } catch { return null; }
}
function clampStats() {
  state.stats.reputation=Math.max(-100,Math.min(100,state.stats.reputation));
  state.stats.relationships=Math.max(-100,Math.min(100,state.stats.relationships));
  state.stats.mentalHealth=Math.max(0,Math.min(100,state.stats.mentalHealth));
}
function applyEffects(effects={}) {
  for (const key of ["money","reputation","relationships","mentalHealth"]) {
    const value=Number(effects[key] || 0);
    if (Number.isFinite(value)) state.stats[key]+=value;
  }
  clampStats();
}
function moneyText(n) {
  return new Intl.NumberFormat("ar-SA",{maximumFractionDigits:0}).format(n);
}
function renderStats() {
  $("stats").innerHTML=statInfo.map(([key,icon,label,unit])=>{
    const value=key==="money"?moneyText(state.stats[key]):moneyText(state.stats[key]);
    return '<div class="stat"><span class="icon">'+icon+'</span><span><span class="label">'+label+'</span><strong>'+value+unit+'</strong></span></div>';
  }).join("");
  const progress=Math.max(0,Math.min(1,(state.stats.money+100)/1000000));
  const light= Math.round(20 + progress*16 + state.stats.mentalHealth*.12);
  document.body.style.background="radial-gradient(ellipse at 50% -10%, hsl("+Math.max(145,190-progress*45)+" 28% "+Math.min(38,light)+"%), #101b20 66%)";
}
function renderNode() {
  const node=story[state.node];
  if (!node) { showEnding("ending_simple"); return; }
  if (node.endingRouter) { routeEnding(); return; }
  if (node.ending) { showEnding(state.node); return; }
  $("game").classList.remove("hidden");
  $("ending").classList.add("hidden");
  $("stageMeta").innerHTML='<span>المرحلة '+(node.stage||"—")+' من 16</span><span>رحلتك مستمرة</span>';
  $("stageTitle").textContent=node.title;
  $("storyText").textContent=node.text;
  $("choices").innerHTML="";
  (node.choices||[]).forEach((choice,index)=>{
    const button=document.createElement("button");
    button.type="button"; button.className="choice";
    const number=document.createElement("span");number.className="number";number.textContent=index+1;
    const label=document.createElement("span");label.textContent=choice.text;
    button.append(number,label);
    button.addEventListener("click",()=>choose(choice,index));
    $("choices").append(button);
  });
  renderStats();
}
function choose(choice,index) {
  const current=story[state.node];
  if (!current) return;
  applyEffects(choice.effects);
  state.history.push({
    stage:current.stage||state.history.length+1,
    title:current.title,
    choice:choice.text,
    effects:choice.effects||{}
  });
  state.node=choice.next;
  save();
  renderNode();
}
function routeEnding() {
  const s=state.stats;
  let target="ending_simple";
  if (s.money>=1000000) target="ending_million";
  else if (s.reputation<=-15) target="ending_legal";
  else if (s.mentalHealth<=10 || s.money < -100) target="ending_street";
  else if (s.money>=250 || (s.reputation>=18 && s.relationships>=8 && s.mentalHealth>=35)) target="ending_stable";
  state.node=target;
  save();
  showEnding(target);
}
function showEnding(id) {
  const end=story[id] || story.ending_simple;
  $("game").classList.add("hidden");
  $("ending").classList.remove("hidden");
  $("ending").innerHTML="";
  const icon=document.createElement("div");icon.className="end-icon";icon.textContent=end.icon||"🌱";
  const title=document.createElement("h2");title.textContent=end.title;
  const label=document.createElement("p");label.textContent=end.label||"نتيجة رحلتك";
  const text=document.createElement("p");text.textContent=end.text;
  const summary=document.createElement("div");summary.className="summary";
  const items=[
    ["المال",moneyText(state.stats.money)+" ريال"],
    ["السمعة",moneyText(state.stats.reputation)],
    ["العلاقات",moneyText(state.stats.relationships)],
    ["الصحة النفسية",moneyText(state.stats.mentalHealth)+" / 100"]
  ];
  summary.innerHTML=items.map(([k,v])=>"<div><small>"+k+"</small><strong>"+v+"</strong></div>").join("");
  const history=document.createElement("div");history.className="history";
  const h=document.createElement("h3");h.textContent="محطات من قراراتك";
  const list=document.createElement("ol");
  state.history.forEach(item=>{const li=document.createElement("li");li.textContent=item.title+" — "+item.choice;list.append(li);});
  history.append(h,list);
  const restart=document.createElement("button");restart.className="primary-btn";restart.textContent="إعادة اللعب من البداية";
  restart.addEventListener("click",restartGame);
  $("ending").append(icon,title,label,text,summary,history,restart);
  renderStats();
}
function restartGame() {
  state=freshState();save();renderNode();
}
async function init() {
  try {
    const response=await fetch("./story.json");
    if (!response.ok) throw new Error("story.json");
    story=await response.json();
  } catch {
    $("stageTitle").textContent="تعذر تحميل القصة";
    $("storyText").textContent="افتح اللعبة مرة واحدة مع اتصال بالإنترنت حتى تُحفظ ملفاتها للعمل دون اتصال.";
    $("choices").innerHTML="";
    return;
  }
  state=load()||freshState();
  if (!story[state.node]) state=freshState();
  renderNode();
  if ("serviceWorker" in navigator) {
    window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
  }
}
window.addEventListener("beforeinstallprompt",event=>{
  event.preventDefault();installPrompt=event;$("installBtn").classList.remove("hidden");
});
$("installBtn").addEventListener("click",async()=>{
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt=null;$("installBtn").classList.add("hidden");
});
window.addEventListener("appinstalled",()=>{$("installBtn").classList.add("hidden");});
init();
