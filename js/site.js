(function(){
/* mobile menu */
var mb=document.querySelector(".menu-btn"),menu=document.getElementById("menu");
function closeMenu(){menu.classList.remove("open");mb.setAttribute("aria-expanded","false")}
mb.addEventListener("click",function(){mb.setAttribute("aria-expanded",String(menu.classList.toggle("open")))});
menu.addEventListener("click",function(e){if(e.target.tagName==="A")closeMenu()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeMenu()});

/* handover demo: example rules from my practice builds, not a live bot */
var S={
 price:{msg:"How much is the facial?",rule:"Limit hit: no prices.",why:"AI stays on topic and does not quote.",out:"ai",tag:"AI replies",reply:"I can't quote prices in chat. A free consult covers your options and costs. Want me to book one?",foot:"Stays in scope. No price given."},
 book:{msg:"Can I book Thursday afternoon?",rule:"In scope: booking.",why:"Allowed topic. No limit hit.",out:"ai",tag:"AI replies",reply:"Yes. Here is the booking page. Thursday 2:00 and 3:30 are open. Pick one and you get a confirmation by email and SMS.",foot:"Booking link sent. Reminders start."},
 medical:{msg:"Is this rash after the treatment normal? It hurts.",rule:"Stop: medical question.",why:"AI gives no medical advice.",out:"human",tag:"Handed to a person",reply:"Thanks for telling us. A member of our team will contact you today.",foot:"Named person alerted: clinic manager. AI stops replying."},
 angry:{msg:"This is the third time nobody called me back!",rule:"Stop: upset or urgent tone.",why:"Angry or urgent messages leave the AI.",out:"human",tag:"Handed to a person",reply:"I'm sorry about the wait. I'm passing this to our team now so a person can call you.",foot:"Named person alerted: clinic manager. AI stops replying."}
};
var demo=document.getElementById("demo");
if(demo){
 var picks=[].slice.call(demo.querySelectorAll(".pick")),
  nodes={a:demo.querySelector('[data-n="in"]'),b:demo.querySelector('[data-n="rule"]'),c:demo.querySelector('[data-n="out"]')},
  links=[].slice.call(demo.querySelectorAll(".link")),timers=[],
  reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
 function q(el,s){return el.querySelector(s)}
 function play(k){
  var d=S[k];timers.forEach(clearTimeout);timers=[];
  picks.forEach(function(p){p.setAttribute("aria-pressed",String(p.dataset.k===k))});
  [nodes.a,nodes.b,nodes.c].forEach(function(n){n.classList.remove("on")});links.forEach(function(l){l.classList.remove("on")});
  demo.dataset.out=d.out;
  q(nodes.a,"p").textContent="\u201C"+d.msg+"\u201D";
  q(nodes.b,"p").textContent=d.rule;q(nodes.b,".why").textContent=d.why;
  nodes.c.className="node out "+d.out;
  q(nodes.c,".node-tag").textContent=d.tag;q(nodes.c,"p").textContent=d.reply;q(nodes.c,".why").textContent=d.foot;
  var seq=[function(){nodes.a.classList.add("on")},function(){links[0].classList.add("on")},function(){nodes.b.classList.add("on")},function(){links[1].classList.add("on")},function(){nodes.c.classList.add("on")}];
  seq.forEach(function(f,i){if(reduce)f();else timers.push(setTimeout(f,i*380))});
 }
 picks.forEach(function(p){p.addEventListener("click",function(){play(p.dataset.k)})});
 play("price");
}

/* skills accordion */
var btns=[].slice.call(document.querySelectorAll(".sk-btn"));
function show(b){btns.forEach(function(x){var on=x===b;x.setAttribute("aria-expanded",String(on));document.getElementById(x.getAttribute("aria-controls")).hidden=!on})}
btns.forEach(function(b){b.addEventListener("click",function(){
 if(b.getAttribute("aria-expanded")==="true"&&matchMedia("(max-width:899px)").matches){b.setAttribute("aria-expanded","false");document.getElementById(b.getAttribute("aria-controls")).hidden=true;return}
 show(b)})});

/* stack filter */
var tabs=[].slice.call(document.querySelectorAll(".tabs button")),tiles=[].slice.call(document.querySelectorAll(".tools li"));
tabs.forEach(function(t){t.addEventListener("click",function(){var f=t.dataset.f;
 tabs.forEach(function(x){var on=x===t;x.classList.toggle("on",on);x.setAttribute("aria-pressed",String(on))});
 tiles.forEach(function(li){li.hidden=!(f==="all"||li.dataset.cat===f)})})});
})();
