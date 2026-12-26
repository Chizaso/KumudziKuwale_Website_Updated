// Mobile menu
document.querySelector('.burger')?.addEventListener('click',()=>{
    document.getElementById('menu')?.classList.toggle('open');
});

// Dark mode, remembered on all pages
const darkBtn=document.getElementById('darkBtn');
function setDark(on){
    document.body.classList.toggle('dark',on);
    if(darkBtn) darkBtn.textContent=on?'☀️':'🌙';
    localStorage.setItem('kuwale-dark',on?'1':'0');
}
setDark(localStorage.getItem('kuwale-dark')==='1');
if(darkBtn) darkBtn.onclick=()=>setDark(!document.body.classList.contains('dark'));

// Scroll reveal animation
const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting) e.target.classList.add('show');
}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Gallery thumbnail swap: <img onclick="swap(this)">
function swap(el){
    const main=document.getElementById('mainImg');
    if(main) main.src=el.src;
}

// Project filters
document.querySelectorAll('.filters button').forEach(btn=>{
    btn.onclick=()=>{
        document.querySelectorAll('.filters button').forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        const f=btn.dataset.f;
        document.querySelectorAll('.project').forEach(p=>{
            p.classList.toggle('hide',f!=='all'&&!p.dataset.cat.includes(f));
            p.classList.add('show');
        });
    };
});

// Live stats from management system, change domain once here
const API='https://YOUR-SYSTEM-DOMAIN/api/public/stats';
fetch(API).then(r=>r.json()).then(d=>{
    const set=(id,val)=>{const el=document.getElementById(id); if(el&&val!=null) el.textContent=val;};
    set('stat-projects',d.totalProjects!=null?d.totalProjects+'+':null);
    set('stat-staff',d.staffMembers);
    set('stat-clients',d.clients);
}).catch(()=>{});
// WhatsApp + Call floating buttons
(function(){
    const style=document.createElement('style');
    style.textContent=`
.float-btns{position:fixed;right:18px;bottom:18px;z-index:9999;display:flex;flex-direction:column;gap:12px}
.float-btns a{width:62px;height:62px;border-radius:50%;display:grid;place-items:center;font-size:28px;box-shadow:0 10px 24px rgba(0,0,0,.35);transition:.3s;position:relative;border:2px solid #fff}
.float-btns a:hover{transform:translateY(-4px) scale(1.06)}
.float-wa{background:#25D366 !important;color:#fff !important;animation:pulse 2s infinite}
.float-call{background:#111111 !important;color:#ffcc00 !important}
.float-btns i{color:inherit !important;opacity:1 !important}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(37,211,102,.55)}70%{box-shadow:0 0 0 18px rgba(37,211,102,0)}100%{box-shadow:0 0 0 0 rgba(37,211,102,0)}}
.float-btns span{position:absolute;right:72px;background:#111;color:#fff;padding:7px 12px;border-radius:99px;font-size:14px;font-weight:700;white-space:nowrap;opacity:0;pointer-events:none;transition:.3s}
.float-btns a:hover span{opacity:1}
`;
    document.head.appendChild(style);

    const box=document.createElement('div');
    box.className='float-btns';
    box.innerHTML=`
    <a class="float-call" href="tel:+265990213006" title="Call us">
      <span>Call Us</span><i class="fa fa-phone"></i></a>
    <a class="float-wa" target="_blank"
       href="https://wa.me/265990213006?text=${encodeURIComponent('Hello Kumudzi Kuwale, I need a quote for: ')}"
       title="Chat on WhatsApp">
      <span>Chat on WhatsApp</span><i class="fab fa-whatsapp"></i></a>`;
    document.body.appendChild(box);
})();
// Home carousel
const slides=document.querySelectorAll('.slide');
if(slides.length){
    let cur=0,timer;
    const dots=document.getElementById('carDots');
    slides.forEach((_,i)=>{
        const b=document.createElement('button');
        b.onclick=()=>goSlide(i);
        dots.appendChild(b);
    });
    function show(){
        slides.forEach((s,i)=>s.classList.toggle('active',i===cur));
        dots.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('active',i===cur));
    }
    window.goSlide=i=>{cur=i;show();restart()};
    window.moveSlide=n=>{cur=(cur+n+slides.length)%slides.length;show();restart()};
    function restart(){clearInterval(timer);timer=setInterval(()=>moveSlide(1),5000)}
    show();restart();
    // swipe on mobile
    let x=0;const car=document.getElementById('carousel');
    car.addEventListener('touchstart',e=>x=e.touches[0].clientX);
    car.addEventListener('touchend',e=>{
        const dx=e.changedTouches[0].clientX-x;
        if(Math.abs(dx)>50)moveSlide(dx<0?1:-1);
    });
}