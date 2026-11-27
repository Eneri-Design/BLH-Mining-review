const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
// header + menu
const hd=$(".hd"),sc=()=>hd.classList.toggle("s",scrollY>40);sc();addEventListener("scroll",sc,{passive:true});
const mt=$("#mt");mt.onclick=()=>{const o=$(".nv").classList.toggle("open");mt.setAttribute("aria-expanded",o)};
$$(".nv a").forEach(a=>a.addEventListener("click",()=>$(".nv").classList.remove("open")));
// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
$$(".rv,.rl").forEach(e=>io.observe(e));
// counters
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,end=+el.dataset.c,t0=performance.now(),d=RM?1:1800;
(function f(t){const p=Math.min((t-t0)/d,1),v=Math.round(end*(1-Math.pow(1-p,4)));el.firstChild.nodeValue=v;if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.5});
$$("[data-c]").forEach(e=>{e.textContent="0";const s=document.createElement("small");s.textContent=e.dataset.s||"";e.appendChild(s);co.observe(e)});
// hero slider
const H=$(".hero");
if(H){const sl=$$(".sl",H),tx=$$(".ht",H),bt=$$(".hp button",H);let cur=-1,tm;
tx.forEach(t=>{const h=$("h1",t);h.innerHTML=h.textContent.trim().split(/\s+/).map((w,i)=>`<span class="wd"><i style="--i:${i}">${w}</i></span>`).join("")});
const go=n=>{clearTimeout(tm);cur=(n+sl.length)%sl.length;sl.forEach((s,i)=>s.classList.toggle("on",i==cur));
tx.forEach((t,i)=>{t.classList.remove("on");if(i==cur){void t.offsetWidth;t.classList.add("on")}});
bt.forEach((b,i)=>{b.classList.remove("on");if(i==cur){void b.offsetWidth;b.classList.add("on")}});
if(!RM)tm=setTimeout(()=>go(cur+1),7000)};
bt.forEach((b,i)=>b.onclick=()=>go(i));go(0)}
// particles
const cv=$("#pt");
if(cv&&!RM){const c=cv.getContext("2d");let W,Hh,ps=[];const rs=()=>{W=cv.width=cv.offsetWidth;Hh=cv.height=cv.offsetHeight};rs();addEventListener("resize",rs);
for(let i=0;i<55;i++)ps.push({x:Math.random()*2e3,y:Math.random()*1200,r:Math.random()*2+.5,v:Math.random()*.5+.15,a:Math.random()*.6+.2,l:Math.random()>.5});
(function f(){c.clearRect(0,0,W,Hh);ps.forEach(p=>{p.y-=p.v;p.x+=Math.sin(p.y/60)*.3;if(p.y<-10){p.y=Hh+10;p.x=Math.random()*W}c.fillStyle=(p.l?"rgba(223,224,58,":"rgba(80,190,220,")+p.a+")";c.beginPath();c.arc(p.x%W,p.y,p.r,0,7);c.fill()});requestAnimationFrame(f)})()}
// service panels
const pls=$$(".pnl");
if(pls.length){const on=p=>pls.forEach(x=>x.classList.toggle("on",x==p));
pls.forEach(p=>{p.addEventListener("mouseenter",()=>matchMedia("(min-width:981px)").matches&&on(p));p.addEventListener("focus",()=>on(p));
p.addEventListener("click",e=>{if(!p.classList.contains("on")){e.preventDefault();on(p)}})})}
// parallax
const pr=$$("[data-par]");
if(pr.length&&!RM){const f=()=>pr.forEach(e=>{const r=e.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)e.style.transform=`translateY(${(r.top+r.height/2-innerHeight/2)*-.12}px)`});addEventListener("scroll",f,{passive:true});f()}
// contact form
const cf=$("#cf");
if(cf){const st=$("#st");cf.onsubmit=async e=>{e.preventDefault();const b=e.submitter;b.disabled=true;st.textContent="Sending…";
try{const r=await fetch("https://formsubmit.co/ajax/info@blhmining.co.za",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:"Website enquiry: "+$("#sb").value,_template:"table",_captcha:"false",Name:$("#n").value,Email:$("#e").value,Phone:$("#p").value,Subject:$("#sb").value,Message:$("#m").value,_honey:$("#hp").value})});
const d=await r.json();if(!r.ok||d.success==="false")throw 0;st.textContent="Thank you. Your message has been sent and we will be in touch shortly.";cf.reset()}
catch(_){st.innerHTML='We couldn’t send that just now. Please email <a href="mailto:info@blhmining.co.za">info@blhmining.co.za</a> or call us directly.'}b.disabled=false}}
// chatbot
const KB=[
["Who is BLH Mining? About the company","BLH Mining is a 100% black owned contract mining company with majority women shareholding. For almost a decade BLH has provided core mining services to the industry, including stoping and development on shafts."],
["ownership black owned women shareholding BEE empowerment","BLH Mining is a 100% black owned company with majority women shareholding."],
["What services do you offer? services","We offer three core services: underground mining services (stoping and development), engineering services (repair, refurbishments and supply), and scaffolding (supply, install and dismantle)."],
["underground mining stoping development drilling blasting roofbolting support reclamation drop raising grizzly boxfront haulage rail","Underground mining covers stoping and development. Development includes drilling, blasting, instope roofbolting, secondary support, reclamation, drop raising, grizzly and boxfront construction, haulage maintenance and rail construction."],
["engineering repair refurbishment refurbishments supply winches pumps pump gearboxes gear boxes hoppers","Our engineering services cover repair, plus refurbishments and supply of winches, pumps, gearboxes and hoppers."],
["scaffolding scaffold erect install dismantle","We supply, install and dismantle scaffolding for mining and industrial projects."],
["clients customers anglo american impala platinum work with mines","We work with major mining houses, with Anglo American and Impala Platinum among our clients."],
["safety record health legal compliance audited mine health and safety act","Safety comes first. We have an outstanding underground safety record, including reclamation and installation of winches at panels. We uphold the standards of the Department of Mineral Resources and the Mine Health and Safety Act of 1996, and our safety file is regularly reviewed by mine management and has consistently been audited and approved."],
["team directors management who leads keorapetse tshepo bosielo experience","BLH is led by directors Keorapetse (KB) Bosielo and Tshepo Bosielo, with 20 years of leadership experience in the mining industry. Our core project managers are graduate civil, mechanical and industrial engineers, supported by in-house cost management, quality control and administration."],
["where located office address rustenburg northam location","We have two offices: Unit 3118 Caley Street, Northam 0360, and Shop 4A Rustenburg Lifestyle Centre, Beyers Naude, Rustenburg 0300."],
["contact phone call email number reach quote","You can email info@blhmining.co.za or call Keorapetse on +27 61 310 3661 or Tshepo on +27 67 417 0002."],
["values mission vision culture integrity","Our values are entrepreneurship, commitment, integrity, sustainability, passion and transparency. Our mission is to reach targets and satisfy the client through excellence and passion for the mining industry."],
["fraud theft misconduct ethics compliance legislation zero tolerance","We comply with all prescribed legislation, by-laws and regulations of South Africa and have zero tolerance for fraud, theft, misconduct, safety violations or any other unethical behaviour."],
["geography flexible projects where work areas operate","Our team is flexible and adjusts to each client’s needs in terms of geography, internal processes and systems, and availability of resources."]];
const stop=new Set("the a an and or to of for in on is are do you your can i me my we it with from how what does this that be at by have has".split(" "));
const tok=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(w=>w.length>2&&!stop.has(w)).map(w=>w.replace(/ies$/,"y").replace(/(ing|es|s)$/,""));
const DF={};KB.forEach(e=>new Set(tok(e[0])).forEach(w=>DF[w]=(DF[w]||0)+1));
const wt=w=>Math.log(KB.length/(DF[w]||1))+.3;
function answer(q){const t=[...new Set(tok(q))];if(!t.length)return null;let best=0,hit=null;
KB.forEach(e=>{const k=new Set(tok(e[0]));let sc=0;t.forEach(w=>{if(k.has(w))sc+=wt(w)});if(sc>best){best=sc;hit=e}});return best>=1.4?hit[1]:null}
const M=$("#cbm");let started=0;
function say(h,u){const d=document.createElement("div");d.className="m"+(u?" u":"");d[u?"textContent":"innerHTML"]=h;M.appendChild(d);M.scrollTop=M.scrollHeight}
const QUICK=["What services do you offer?","Underground mining scope","Who owns BLH?","Safety record","Where are you based?","Contact details"];
$("#cbq").innerHTML=QUICK.map(q=>`<button type="button">${q}</button>`).join("");
function ask(q){say(q,1);const a=answer(q);setTimeout(()=>say(a?a+'<br><br><a href="contact.html">Request a quote</a>':'I couldn’t find that. Please email <a href="mailto:info@blhmining.co.za">info@blhmining.co.za</a> or call +27 61 310 3661 and the team will help.'),350)}
$("#cbq").onclick=e=>{if(e.target.tagName=="BUTTON")ask(e.target.textContent)};
$("#cbf").onsubmit=e=>{e.preventDefault();const v=$("#cbi").value.trim();if(v){$("#cbi").value="";ask(v)}};
$("#cbt").onclick=()=>{const o=$("#cbp").classList.toggle("on");$("#cbt").setAttribute("aria-expanded",o);if(o&&!started){started=1;say("Hello 👋 I’m the BLH Mining assistant. Ask me about our services, safety, team or how to reach us.")}};
document.addEventListener("keydown",e=>{if(e.key=="Escape")$("#cbp").classList.remove("on")});
