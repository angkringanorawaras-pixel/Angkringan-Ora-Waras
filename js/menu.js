/* ===== BAGIAN: MENU KAMI ===== */
const CATS=['Semua',...new Set(MENU.map(i=>i.cat))];
const _rvSafe=(el,d)=>typeof observeRv==='function'?observeRv(el,d):el.classList.add('rv-in');
function renderMenu(f='Semua'){
  $('#grid').innerHTML='';
  MENU.filter(i=>f==='Semua'||i.cat===f).forEach((it,k)=>{
    const c=document.createElement('div');c.className='card';
    c.innerHTML=`${dishOf(it)}<h3>${it.n}</h3><p>${it.d}</p><div class="row"><b>${rp(it.p)}</b><button class="add" aria-label="Tambah ${it.n}">+</button></div>`;
    c.querySelector('.add').onclick=()=>addCart(it);
    $('#grid').appendChild(c);_rvSafe(c,(k%4)*80);
  });
}
$('#filters').innerHTML='';
CATS.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.textContent=c;if(!i)b.className='on';
  b.onclick=()=>{document.querySelectorAll('#filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');renderMenu(c)};
  $('#filters').appendChild(b)});
renderMenu();
