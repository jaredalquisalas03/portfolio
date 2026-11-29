(function(){var b=document.querySelector(".menu-btn"),m=document.getElementById("menu");
function c(){m.classList.remove("open");b.setAttribute("aria-expanded","false")}
b.addEventListener("click",function(){b.setAttribute("aria-expanded",String(m.classList.toggle("open")))});
m.addEventListener("click",function(e){if(e.target.tagName==="A")c()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")c()})})();
