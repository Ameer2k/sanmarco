(function(){var root=document.documentElement,key="sanmarco-lang";
function set(l){root.lang=l;root.dir=l==="ar"?"rtl":"ltr";try{localStorage.setItem(key,l)}catch(e){}}
var s="en";try{s=localStorage.getItem(key)||"en"}catch(e){}set(s==="ar"?"ar":"en");
document.getElementById("langBtn").addEventListener("click",function(){set(root.lang==="ar"?"en":"ar")});
var gn=document.querySelector(".gn"),b=document.getElementById("burger");
b.addEventListener("click",function(){var o=gn.classList.toggle("open");b.setAttribute("aria-expanded",o);document.body.style.overflow=o?"hidden":""});
document.getElementById("yr").textContent=new Date().getFullYear();
var els=document.querySelectorAll(".rv");
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add("in")});
var h=document.getElementById("heroimg");
if(h&&!matchMedia("(prefers-reduced-motion:reduce)").matches){var t=false;function f(){t=false;var r=h.getBoundingClientRect(),p=Math.min(1,Math.max(0,1-(r.top-innerHeight*.35)/(innerHeight*.65)));h.style.transform="scale("+(0.88+0.12*p)+")"}
addEventListener("scroll",function(){if(!t){t=true;requestAnimationFrame(f)}},{passive:true});f()}
var so=document.getElementById("so"),sq=document.getElementById("sq"),sr=document.getElementById("sr"),root0=document.body.dataset.root||"";
function ph(){sq.placeholder=sq.dataset[root.lang==="ar"?"ar":"en"]}ph();
function norm(x){return x.toLowerCase().replace(/[^a-z0-9؀-ۿ]/g,"")}
function run(){var q=norm(sq.value),ar=root.lang==="ar",o="";sr.innerHTML="";if(!q)return;var n=0;
(window.SM_INDEX||[]).forEach(function(p){var hit=null;if(norm(p.n).indexOf(q)>-1)hit="";else{for(var i=0;i<p.d.length;i++){if(norm(p.d[i]).indexOf(q)>-1){hit=p.d[i];break}}if(hit===null&&norm(p.ge+p.ga+p.s).indexOf(q)>-1)hit=""}
if(hit===null)return;n++;o+='<li><a href="'+root0+p.u+'"><b>'+p.n+'</b><span>'+(ar?p.ga:p.ge)+(hit?' · '+hit:'')+'</span></a></li>'});
sr.innerHTML=o||'<li class="none">'+(ar?"لا توجد نتائج":"No results")+'</li>'}
function openS(){so.hidden=false;document.body.style.overflow="hidden";ph();sq.value="";sr.innerHTML="";setTimeout(function(){sq.focus()},30)}
function closeS(){so.hidden=true;document.body.style.overflow=""}
document.getElementById("sbtn").addEventListener("click",openS);document.getElementById("sx").addEventListener("click",closeS);sq.addEventListener("input",run);
addEventListener("keydown",function(e){if(e.key==="Escape")closeS();if(e.key==="/"&&so.hidden&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();openS()}});
var fb=document.querySelectorAll("#filters button");fb.forEach(function(x){x.addEventListener("click",function(){fb.forEach(function(o){o.classList.remove("on")});x.classList.add("on");var f=x.dataset.f,any=0;
document.querySelectorAll(".pc").forEach(function(c){var ok=!f||(" "+c.dataset.t+" ").indexOf(" "+f+" ")>-1;c.style.display=ok?"":"none";if(ok)any++});
document.querySelectorAll("[data-grp]").forEach(function(g){var v=[].some.call(g.querySelectorAll(".pc"),function(c){return c.style.display!=="none"});g.style.display=v?"":"none"});
var e=document.getElementById("empty");if(e)e.hidden=any>0})});})();