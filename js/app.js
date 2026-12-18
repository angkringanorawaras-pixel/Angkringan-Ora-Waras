/* ===== NAVIGASI AKTIF + TITIK GESER + ANIMASI SCROLL ===== */
const links=[...document.querySelectorAll('#nav a')],ind=$('#navInd');
const sections=[...document.querySelectorAll('main section')];
function moveInd(){const a=document.querySelector('#nav a.active');if(!a||!ind)return;ind.style.transform='translateX('+(a.offsetLeft+a.offsetWidth/2-3)+'px)'}
function setActive(){
  const y=scrollY+innerHeight*.35;let cur=sections[0];
  sections.forEach(s=>{if(s.offsetTop<=y)cur=s});
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-6)cur=sections[sections.length-1];
  links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur.id));
  moveInd();
}
let _tk=false;
window.addEventListener('scroll',()=>{if(_tk)return;_tk=true;requestAnimationFrame(()=>{setActive();_tk=false})},{passive:true});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(setActive);
window.addEventListener("resize",setActive);window.addEventListener('load',setActive);setTimeout(setActive,300);setActive();
/* elemen yang muncul/hilang saat scroll */
if(typeof observeRv==='function')document.querySelectorAll('.pg .eyebrow,.pg h2,.filters,#tentang .cols>div,.stats>div,.loc,.kcard').forEach((el,i)=>observeRv(el,(el.matches('.stats>div,.kcard')?(i%4)*90:0)));
