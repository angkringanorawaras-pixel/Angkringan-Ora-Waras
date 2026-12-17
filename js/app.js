/* ===== NAVIGASI AKTIF + MODE TANDA GANTI GAMBAR ===== */
const links=[...document.querySelectorAll('#nav a')];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}),{threshold:.5});
document.querySelectorAll('main section').forEach(s=>io.observe(s));

