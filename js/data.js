/* =====================================================================
   DATA UTAMA — semua gambar & menu diatur di sini
   ===================================================================== */
const CONFIG={
  wa:'6280000000000',                       // ganti nomor WhatsApp (format 62…)
   nama:'Angkringan Ora Waras',
  alamat1:'Mansion Tsukuyomi,',
  alamat2:'Penthouse Suite A',
  buka:'Setiap hari 15.00',
  tutup:'23.00 WIB',
  qris:'assets/images/qris/qris.jpg'        // >>> GANTI GAMBAR [QRIS]: taruh foto QRIS asli (png/jpg) lalu ubah path ini
};

/* >>> GANTI GAMBAR [BERANDA + MENU KAMI]: file ada di assets/images/menu/
   bg = warna latar bulatan, fit = cover/contain, zoom/pos = atur posisi foto */
const MENU=[
 {id:'kentang',n:'Kentang Goreng',cat:'Camilan',p:12000,t:'light',img:'assets/images/menu/kentang.png',bg:'#f3f1ee',fit:'cover',zoom:1.05,pos:'50% 65%',d:'Kentang goreng renyah emas, disajikan dengan saus sambal. Cocok teman ngopi.'},
 {id:'roti',n:'Croissant',cat:'Camilan',p:15000,t:'light',img:'assets/images/menu/roti.png',bg:'#fff',fit:'cover',zoom:1.1,pos:'50% 50%',d:'Croissant berlapis, garing di luar dan lembut mentega di dalam.'},
 {id:'geprek',n:'Ayam Geprek',cat:'Makanan',p:15000,t:'dark',img:'assets/images/menu/ayam geprek.png',bg:'#fff',fit:'contain',zoom:1,pos:'center',d:'Ayam crispy digeprek dengan sambal bawang pedas segar plus nasi dan lalapan.'},
 {id:'bebek',n:'Bebek Bumbu Hitam',cat:'Makanan',p:28000,t:'dark',img:'assets/images/menu/bebek.png',bg:'#fff',fit:'contain',zoom:1,pos:'center',d:'Bebek empuk berbumbu hitam khas, disajikan dengan nasi, sambal mangga, dan jeruk nipis.'},
 {id:'nasgor',n:'Nasi Goreng',cat:'Makanan',p:13000,t:'light',img:'assets/images/menu/nasgor.png',bg:'#fff',fit:'cover',zoom:1,pos:'center',d:'Nasi goreng wangi dengan telur mata sapi, acar, dan kerupuk renyah.'},
 {id:'esteh',n:'Es Teh',cat:'Minuman',p:4000,t:'light',img:'assets/images/menu/es.png',bg:'#e6e6e6',fit:'cover',zoom:1,pos:'50% 48%',d:'Es teh dingin menyegarkan, manisnya pas.'},
 {id:'kopisusu',n:'Kopi Susu',cat:'Minuman',p:12000,t:'dark',img:'assets/images/menu/kopi susu.png',bg:'#f2eee9',fit:'contain',zoom:1,pos:'center',d:'Kopi susu dingin dengan perpaduan espresso dan susu creamy.'},
 {id:'kopi',n:'Kopi Latte',cat:'Minuman',p:14000,t:'dark',img:'assets/images/menu/kopi.png',bg:'#fbfaf6',fit:'contain',zoom:1,pos:'center',d:'Latte dingin berlapis susu dan kopi pekat, manis lembut.'},
 {id:'matcha',n:'Matcha Latte',cat:'Minuman',p:16000,t:'light',img:'assets/images/menu/matcha.png',bg:'#fff',fit:'contain',zoom:1,pos:'center',d:'Matcha hijau segar berpadu susu dingin yang lembut.'}
];

/* >>> GANTI GAMBAR [LOADING]: file di assets/images/loading/ */
const LOADING=[
 {img:'assets/images/loading/kopi.png',bg:'#fbfaf6',fit:'contain',w:['Espresso','kentang goreng','roti']},
 {img:'assets/images/loading/kentang.png',bg:'#f3f1ee',fit:'cover',w:['nasi Goreng','French Fries']},
 {img:'assets/images/loading/roti.png',bg:'#fff',fit:'cover',w:['Croissant','Roti Hangat']},
 {img:'assets/images/loading/kopi susu.png',bg:'#f2eee9',fit:'contain',w:['Kopi Susu','Americano']}
];

/* >>> GANTI GAMBAR [TENTANG]: */
const TENTANG='assets/images/logo/angkringan.jpg';

/* >>> GANTI GAMBAR [GALERI]: tambah/kurangi baris sesuai kebutuhan */
const GALERI=[
  {src:'assets/images/galeri/g1.jpg',t:'Nasi Goreng Spesial',d:'Nasi goreng wangi lengkap dengan telur, acar, dan kerupuk.'},
  {src:'assets/images/galeri/g2.jpg',t:'Kopi Susu Dingin',d:'Kopi susu creamy yang cocok menemani sore di teras.'},
  {src:'assets/images/galeri/g3.jpg',t:'Ayam Geprek Pedas',d:'Ayam crispy dengan sambal bawang segar yang menggigit.'},
  {src:'assets/images/galeri/g4.jpg',t:'Kentang Goreng Emas',d:'Renyah di luar, lembut di dalam, plus saus sambal.'},
  {src:'assets/images/galeri/g5.jpg',t:'Matcha Latte',d:'Matcha hijau segar berpadu susu dingin yang lembut.'},
  {src:'assets/images/galeri/g6.jpg',t:'Bebek Bumbu Hitam',d:'Bebek empuk berbumbu hitam khas dengan sambal mangga.'},
  {src:'assets/images/galeri/g7.jpg',t:'Croissant Hangat',d:'Berlapis-lapis, harum mentega, enak untuk teman kopi.'},
  {src:'assets/images/galeri/g8.jpg',t:'Kopi Latte',d:'Latte dingin berlapis susu dan kopi pekat yang manis.'}
];
/* ===== helper umum ===== */
const $=s=>document.querySelector(s);
const rp=n=>'Rp'+n.toLocaleString('id-ID');
function dish(src,o={}){
  return `<div class="dish" data-src="${src}" style="background:${o.bg||'#fff'}"><img src="${src}" alt="${o.alt||''}" style="object-fit:${o.fit||'cover'};object-position:${o.pos||'center'};transform:scale(${o.zoom||1})"></div>`;
}
const dishOf=it=>dish(it.img,{bg:it.bg,fit:it.fit,pos:it.pos,zoom:it.zoom,alt:it.n});
let _tt;
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(_tt);_tt=setTimeout(()=>t.classList.remove('show'),1800)}

/* ===== animasi muncul saat scroll (masuk & keluar, naik & turun) ===== */
const _rvIO=new IntersectionObserver(es=>es.forEach(e=>{
  const el=e.target;
  if(e.isIntersecting){el.classList.remove('rv-top');el.classList.add('rv-in');setTimeout(()=>el.style.removeProperty('--d'),1000)}
  else{el.classList.remove('rv-in');el.classList.toggle('rv-top',e.boundingClientRect.top<0)}
}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
function observeRv(el,delay){el.classList.add('rv');if(delay)el.style.setProperty('--d',delay+'ms');_rvIO.observe(el)}
