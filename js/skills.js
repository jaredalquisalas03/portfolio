(function(){
var btns=[].slice.call(document.querySelectorAll(".sk-btn"));
function show(b){btns.forEach(function(x){var on=x===b;x.setAttribute("aria-expanded",String(on));document.getElementById(x.getAttribute("aria-controls")).hidden=!on})}
btns.forEach(function(b){b.addEventListener("click",function(){
 if(b.getAttribute("aria-expanded")==="true"&&matchMedia("(max-width:859px)").matches){b.setAttribute("aria-expanded","false");document.getElementById(b.getAttribute("aria-controls")).hidden=true;return}
 show(b)})});
var tabs=[].slice.call(document.querySelectorAll(".st-tabs button")),tiles=[].slice.call(document.querySelectorAll(".st-grid li"));
tabs.forEach(function(t){t.addEventListener("click",function(){var f=t.dataset.f;
 tabs.forEach(function(x){var on=x===t;x.classList.toggle("on",on);x.setAttribute("aria-pressed",String(on))});
 tiles.forEach(function(li){li.hidden=!(f==="all"||li.dataset.cat===f)})})});
})();
