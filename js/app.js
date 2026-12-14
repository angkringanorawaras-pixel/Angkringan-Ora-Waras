/* ===== NAVIGASI AKTIF + MODE TANDA GANTI GAMBAR ===== */
const links=[...document.querySelectorAll('#nav a')];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}),{threshold:.5});
document.querySelectorAll('main section').forEach(s=>io.observe(s));
const eb=$('#editBtn');
function setEdit(on){document.body.classList.toggle('edit',on);eb.textContent=on?'✕ Matikan tanda':'✎ Tandai gambar'}
eb.onclick=()=>setEdit(!document.body.classList.contains('edit'));
if(/[?&]edit/.test(location.search))setEdit(true);
