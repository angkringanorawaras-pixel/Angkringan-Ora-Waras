/* ===== BAGIAN: GALERI ===== */
$('#gal').innerHTML=GALERI.map(s=>`<div class="g" data-src="${s}"><img src="${s}" alt="Galeri" loading="lazy"></div>`).join('');
$('#gal').addEventListener('click',e=>{const g=e.target.closest('.g');if(!g||document.body.classList.contains('edit'))return;
  $('#lightbox img').src=g.querySelector('img').src;$('#lightbox').hidden=false});
$('#lightbox').onclick=()=>{$('#lightbox').hidden=true};
