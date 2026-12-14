/* ===== BAGIAN: BERANDA (slider hero) ===== */
let cur=0,timer=null,playing=true,busy=false;
const mod=n=>(n+MENU.length)%MENU.length;
function paintHero(){
  const it=MENU[cur];
  $('#pCur').innerHTML=dishOf(it);$('#pPrev').innerHTML=dishOf(MENU[mod(cur-1)]);$('#pNext').innerHTML=dishOf(MENU[mod(cur+1)]);
  $('#hTitle').textContent=it.n;$('#hDesc').textContent=it.d;$('#hPrice').textContent=rp(it.p);
  $('#beranda').dataset.t=it.t;
  $('#count').textContent=String(cur+1).padStart(2,'0')+' / '+String(MENU.length).padStart(2,'0');
  document.querySelectorAll('#dots i').forEach((d,i)=>d.classList.toggle('on',i===cur));
}
function goHero(i){
  if(busy)return;busy=true;
  const c=$('#pCur'),inf=$('#info');c.classList.add('swap');inf.classList.add('swap');
  setTimeout(()=>{cur=mod(i);paintHero();c.classList.remove('swap');inf.classList.remove('swap');setTimeout(()=>busy=false,500)},450);
  restartHero();
}
function restartHero(){clearInterval(timer);if(playing)timer=setInterval(()=>goHero(cur+1),5000)}
MENU.forEach((_,i)=>{const d=document.createElement('i');d.onclick=()=>goHero(i);$('#dots').appendChild(d)});
$('#prev').onclick=()=>goHero(cur-1);$('#next').onclick=()=>goHero(cur+1);
$('#pp').onclick=e=>{playing=!playing;e.target.textContent=playing?'❚❚':'▶';restartHero()};
$('#hOrder').onclick=()=>addCart(MENU[cur]);
document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='ArrowRight')goHero(cur+1);if(e.key==='ArrowLeft')goHero(cur-1)});
let sx=0;$('#beranda').addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
$('#beranda').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)goHero(cur+(dx<0?1:-1))});
paintHero();
