/* ===== NAVIGASI AKTIF + INDIKATOR GESER + ANIMASI SCROLL ===== */
const links=[...document.querySelectorAll('#nav a')],ind=$('#navInd');
function moveInd(){const a=document.querySelector('#nav a.active');if(!a)return;ind.style.width=a.offsetWidth+'px';ind.style.transform='translateX('+a.offsetLeft+'px)'}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id));moveInd()}}),{threshold:.5});
document.querySelectorAll('main section').forEach(s=>io.observe(s));
window.addEventListener('resize',moveInd);window.addEventListener('load',moveInd);setTimeout(moveInd,300);
/* elemen yang muncul/hilang saat scroll */
document.querySelectorAll('.pg .eyebrow,.pg h2,.filters,#tentang .cols>div,.stats>div,.loc,.kcard').forEach((el,i)=>observeRv(el,(el.matches('.stats>div,.kcard')?(i%4)*90:0)));
/* tombol mengambang */
const toTop=$('#toTop'),fabWa=$('#fabWa');fabWa.href='https://wa.me/'+CONFIG.wa;
toTop.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
let _tk=false;window.addEventListener('scroll',()=>{if(_tk)return;_tk=true;requestAnimationFrame(()=>{const on=scrollY>500;toTop.classList.toggle('show',on);fabWa.classList.toggle('show',on);_tk=false})},{passive:true});
