/* ===== BAGIAN: GALERI ===== */
$('#gal').innerHTML=GALERI.map(g=>`<div class="g"><div class="gimg" data-src="${g.src}"><img src="${g.src}" alt="${g.t}" loading="lazy"></div><h3>${g.t}</h3><p>${g.d}</p></div>`).join('');
document.querySelectorAll('#gal .g').forEach((el,i)=>observeRv(el,(i%4)*80));
$('#gal').addEventListener('click',e=>{const im=e.target.closest('.gimg');if(!im)return;
  $('#lightbox img').src=im.querySelector('img').src;$('#lightbox').hidden=false});
$('#lightbox').onclick=()=>{$('#lightbox').hidden=true};
