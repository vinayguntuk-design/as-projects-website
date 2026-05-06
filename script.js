const qs=(s,p=document)=>p.querySelector(s);const qsa=(s,p=document)=>[...p.querySelectorAll(s)];

qsa(".menu-toggle").forEach(btn=>btn.addEventListener("click",()=>qs(".nav-links")?.classList.toggle("open")));

const observer=new IntersectionObserver(entries=>{entries.forEach((entry,i)=>{if(entry.isIntersecting){setTimeout(()=>entry.target.classList.add("in-view"),i*55);observer.unobserve(entry.target)}})},{threshold:.14});
qsa(".reveal").forEach(el=>observer.observe(el));

const dot=qs(".cursor-dot"),ring=qs(".cursor-ring"),ringText=ring?.querySelector("span");
let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my;
if(dot&&ring){
  addEventListener("mousemove",e=>{mx=e.clientX;my=e.clientY;dot.style.left=mx+"px";dot.style.top=my+"px"});
  const loop=()=>{rx+=(mx-rx)*.16;ry+=(my-ry)*.16;ring.style.left=rx+"px";ring.style.top=ry+"px";requestAnimationFrame(loop)};loop();
  qsa("a,button,.project-card,[data-cursor]").forEach(el=>{
    el.addEventListener("mouseenter",()=>{ring.classList.add("active");ringText.textContent=el.dataset.cursor||"View"});
    el.addEventListener("mouseleave",()=>{ring.classList.remove("active");ringText.textContent=""});
  });
}

qsa(".magnetic").forEach(el=>{
  el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.08}px,${(e.clientY-r.top-r.height/2)*.08}px)`});
  el.addEventListener("mouseleave",()=>{el.style.transform=""});
});

addEventListener("scroll",()=>{const y=scrollY;qsa(".parallax").forEach(el=>el.style.transform=`translateY(${y*.08}px)`);},{passive:true});

qsa(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  qsa(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");
  const f=btn.dataset.filter;
  qsa(".project-card").forEach((card,i)=>{const show=f==="all"||card.dataset.category===f;setTimeout(()=>card.classList.toggle("hide",!show),i*25)});
}));

const details={
  "Dr. Agarwal Eye Clinic":{cat:"Healthcare Interior",img:"assets/images/project-agarwal.jpg",text:"A refined healthcare interior completed with clinical planning, bright finishes, coordinated services and a calm patient-facing experience.",scope:["Turnkey interior fit-out","Electrical and HVAC coordination","Ceiling, partitions and finishing works"]},
  "Ramraj Cotton":{cat:"Retail Interior",img:"assets/images/project-ramraj.jpg",text:"Retail execution for a premium textile brand, focused on display clarity, lighting, cabinetry and durable customer circulation.",scope:["Retail fit-out","Display and carpentry works","Lighting and service coordination"]},
  "Rasyumm Restaurant":{cat:"Restaurant Fit-out",img:"assets/images/project-rasyumm.jpg",text:"Hospitality project delivery with dining area finishes, ceiling systems, lighting and site coordination for a finished restaurant environment.",scope:["Restaurant interior works","False ceiling and finishes","Electrical and HVAC support"]},
  "Minister White":{cat:"Retail Fit-out",img:"assets/images/project-minister.jpg",text:"Brand-led retail interior with clean display zones, polished finishes and coordinated execution for daily retail operations.",scope:["Retail interior execution","Flooring and glazing","Electrical coordination"]},
  "Airtel":{cat:"Electrical & HVAC",img:"assets/images/project-airtel.jpg",text:"Commercial support works covering electrical infrastructure and service coordination for an operational brand environment.",scope:["Commercial electrification","Panel and wiring works","HVAC support"]},
  "Celebrity Club Resort":{cat:"Hospitality Interior",img:"assets/images/project-celebrity.jpg",text:"Hospitality interior execution with premium finishes, lighting, ceiling details and coordinated handover for a resort setting.",scope:["Interior fit-out","Decorative lighting coordination","Finishing and handover"]},
  "Bodycraft":{cat:"Salon Interior",img:"assets/images/project-bodycraft.jpg",text:"Salon interior works focused on practical zoning, service integration, lighting comfort and high-finish customer areas.",scope:["Interior and furniture works","Electrical and lighting","Plumbing and services"]},
  "Nazz Mandi":{cat:"Restaurant Interior",img:"assets/images/project-nazz.jpg",text:"Restaurant interior project with atmospheric lighting, custom details and coordinated execution for hospitality operations.",scope:["Dining area fit-out","Ceiling and wall finishes","Electrical and HVAC coordination"]},
  "Domus Villas":{cat:"Villa Interior",img:"assets/images/project-domus.jpg",text:"Residential villa execution with interior coordination, finishing details and service integration across premium living spaces.",scope:["Villa interiors","Carpentry and finishing","Electrical support"]},
  "Sip Latte Cafe":{cat:"Cafe Interior",img:"assets/images/project-siplatte.jpg",text:"Cafe interior delivery combining warm materials, compact planning and coordinated services for a welcoming customer experience.",scope:["Cafe fit-out","Furniture and finishes","Lighting and services"]},
  "FabIndia":{cat:"Retail Interior",img:"assets/images/project-fabindia.jpg",text:"Retail project support for FabIndia with store fit-out coordination, display planning and finishing works.",scope:["Retail interior works","Display zones","Electrical coordination"]},
  "Prakruthi Farmhouse":{cat:"Farmhouse",img:"assets/images/project-prakruthi.jpg",text:"Farmhouse project works delivered with site-specific planning, structural support and finishing coordination.",scope:["Civil and interior works","Landscaping support","Finishing and handover"]},
  "Ankapur Hotel":{cat:"Hospitality",img:"assets/images/project-farmhouse.jpg",text:"Hospitality fit-out project with restaurant planning, interior finishes and coordinated services for guest-facing spaces.",scope:["Interior fit-out","Ceiling and lighting","Service coordination"]},
  "PVP Villas":{cat:"Electrical Works",img:"assets/images/project-pvp.jpg",text:"Villa electrical works completed with panel, wiring and service coordination across residential infrastructure.",scope:["Residential electrification","Panel works","Testing and handover"]},
  "Fire Safety Installations":{cat:"Fire Systems",img:"assets/images/gallery-4.jpg",text:"Fire detection and suppression installations supporting safe, compliant project environments.",scope:["Fire alarm systems","Hydrants and sprinklers","Gas flooding support"]}
};
const title=qs("#detailTitle");
if(title){
  const name=new URLSearchParams(location.search).get("project")||"AS Projects";
  const d=details[name]||details["Dr. Agarwal Eye Clinic"];
  qs("#detailTitle").textContent=name;qs("#detailName").textContent=name;qs("#detailCategory").textContent=d.cat;qs("#detailText").textContent=d.text;qs("#galleryImage").src=d.img;
  qs("#detailScope").innerHTML=d.scope.map(x=>`<li>${x}</li>`).join("");
  const gallery=[d.img,"assets/images/gallery-1.jpg","assets/images/gallery-2.jpg","assets/images/gallery-3.jpg","assets/images/gallery-4.jpg"];let idx=0;
  qsa(".gallery-btn").forEach(btn=>btn.addEventListener("click",()=>{idx=(idx+(btn.classList.contains("next")?1:-1)+gallery.length)%gallery.length;qs("#galleryImage").animate([{opacity:.5,transform:"scale(1.02)"},{opacity:1,transform:"scale(1)"}],{duration:280});qs("#galleryImage").src=gallery[idx]}));
}

qsa(".contact-form").forEach(form=>form.addEventListener("submit",e=>{e.preventDefault();alert("Thank you. AS Projects will contact you shortly.")}));
