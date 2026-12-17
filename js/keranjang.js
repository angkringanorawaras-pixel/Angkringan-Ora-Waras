/* ===== KERANJANG → FORM → PEMBAYARAN (kasir / QRIS) ===== */
const CART_KEY='wt_cart',ORDER_KEY='wt_orders';
let cart={};
try{cart=JSON.parse(localStorage.getItem(CART_KEY))||{}}catch(e){cart={}}
const saveCart=()=>{try{localStorage.setItem(CART_KEY,JSON.stringify(cart))}catch(e){}};
const cartItems=()=>Object.keys(cart).map(id=>({it:MENU.find(m=>m.id===id),q:cart[id]})).filter(x=>x.it&&x.q>0);
const cartTotal=()=>cartItems().reduce((s,x)=>s+x.it.p*x.q,0);
const cartCount=()=>cartItems().reduce((s,x)=>s+x.q,0);

function addCart(it){cart[it.id]=(cart[it.id]||0)+1;saveCart();renderCart();toast(it.n+' ditambahkan ke keranjang')}
function setQty(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];saveCart();renderCart()}

function renderCart(){
  const list=cartItems();
  $('#cnt').textContent=cartCount();
  $('#cartTotal').textContent=rp(cartTotal());
  $('#toCheckout').disabled=!list.length;$('#toCheckout').style.opacity=list.length?1:.45;
  $('#cartList').innerHTML=list.length?list.map(({it,q})=>`
   <div class="ci">${dishOf(it).replace('data-src','data-x')}<div><h4>${it.n}</h4><small>${rp(it.p)} × ${q} = ${rp(it.p*q)}</small></div>
   <div class="qty"><button type="button" data-d="-1" data-id="${it.id}" aria-label="Kurangi">−</button><span>${q}</span><button type="button" data-d="1" data-id="${it.id}" aria-label="Tambah">+</button></div></div>`).join('')
   :'<div class="empty">🛒<br>Keranjang masih kosong.<br>Yuk pilih menu favoritmu!</div>';
  $('#formSum').innerHTML=list.map(({it,q})=>`<div><span>${it.n} ×${q}</span><span>${rp(it.p*q)}</span></div>`).join('')+`<div class="t"><span>Total</span><span>${rp(cartTotal())}</span></div>`;
}
$('#cartList').addEventListener('click',e=>{const b=e.target.closest('button[data-id]');if(b)setQty(b.dataset.id,+b.dataset.d)});

/* buka / tutup panel */
function showStep(s){
  $('#stepCart').hidden=s!=='cart';$('#stepCart').style.display=s==='cart'?'flex':'none';
  $('#stepForm').hidden=s!=='form';$('#stepForm').style.display=s==='form'?'flex':'none';
  $('#drTitle').textContent=s==='cart'?'Keranjang':'Data Pesanan';
}
function openDrawer(step='cart'){showStep(step);$('#drawer').classList.add('on');$('#scrim').classList.add('on')}
function closeDrawer(){$('#drawer').classList.remove('on');$('#scrim').classList.remove('on')}
$('#cartBtn').onclick=()=>openDrawer('cart');
$('#pesanBtn').onclick=()=>openDrawer('cart');
$('#drClose').onclick=closeDrawer;$('#scrim').onclick=closeDrawer;
$('#toCheckout').onclick=()=>{if(!cartCount()){toast('Keranjang masih kosong');return}renderCart();showStep('form')};
$('#backCart').onclick=()=>showStep('cart');

/* modal */
function openModal(html){$('#mbox').innerHTML=html;$('#modal').hidden=false}
function closeModal(){$('#modal').hidden=true;$('#mbox').innerHTML=''}

/* submit form */
$('#stepForm').addEventListener('submit',e=>{
  e.preventDefault();
  const nama=$('#inNama').value.trim(),catatan=$('#inCatatan').value.trim();
  const metode=document.querySelector('input[name=bayar]:checked').value;
  const antar=document.querySelector('input[name=terima]:checked').value==='antar';
  const mejaN=parseInt($('#inMeja').value,10),areaEl=document.querySelector('input[name=area]:checked'),alamat=$('#inAlamat').value.trim();
  const okNama=nama.length>=2,okMeja=antar||(mejaN>=1&&mejaN<=99),okArea=!antar||!!areaEl,okAlamat=!antar||alamat.length>=8;
  $('#fNama').classList.toggle('bad',!okNama);$('#fMeja').classList.toggle('bad',!okMeja);
  $('#fArea').classList.toggle('bad',!okArea);$('#fAlamat').classList.toggle('bad',!okAlamat);
  if(!(okNama&&okMeja&&okArea&&okAlamat)){toast('Lengkapi data yang bertanda merah');return}
  if(!cartCount()){toast('Keranjang masih kosong');showStep('cart');return}
  const order={no:'WT-'+String(Date.now()).slice(-6),nama,terima:antar?'antar':'ambil',meja:antar?null:mejaN,area:antar?areaEl.value:'',alamat:antar?alamat:'',catatan,metode,
    items:cartItems().map(({it,q})=>({n:it.n,q,p:it.p})),total:cartTotal(),waktu:new Date().toLocaleString('id-ID')};
  if(metode==='qris')showQris(order);else finishOrder(order,antar?'Bayar tunai saat pesanan tiba':'Bayar di kasir');
});
function showQris(o){
  openModal(`<h3>Bayar dengan QRIS</h3><p>Scan kode di bawah, bayar <b>${rp(o.total)}</b>, lalu tekan tombol konfirmasi.</p>
   <div class="qr" data-src="${CONFIG.qris}"><img src="${CONFIG.qris}" alt="QRIS"></div>
   <div class="bigno">${rp(o.total)}</div>
   <button class="btn-d red full" id="qOk">Saya Sudah Bayar ✓</button>
   <button class="btn-l" id="qBack" style="margin-top:10px;width:100%">Batal</button>`);
  $('#qOk').onclick=()=>{closeModal();finishOrder(o,'QRIS — menunggu verifikasi kasir')};
  $('#qBack').onclick=closeModal;
}
function finishOrder(o,status){
  o.status=status;
  try{const all=JSON.parse(localStorage.getItem(ORDER_KEY)||'[]');all.push(o);localStorage.setItem(ORDER_KEY,JSON.stringify(all))}catch(e){}
  cart={};saveCart();renderCart();closeDrawer();
  $('#stepForm').reset();showStep('cart');
  const lines=o.items.map(i=>`• ${i.n} x${i.q} = ${rp(i.p*i.q)}`).join('\n');
    const tujuan=o.terima==='antar'?`Diantar ke: ${o.area}\nAlamat: ${o.alamat}`:`Meja: ${o.meja}`;
  const msg=`Halo, saya pesan di Angkringan Ora Waras\nNo. Pesanan: ${o.no}\nNama: ${o.nama}\n${tujuan}\n${lines}\nTotal: ${rp(o.total)}\nPembayaran: ${status}${o.catatan?'\nCatatan: '+o.catatan:''}`;
  openModal(`<div class="ok">✓</div><h3>Pesanan Diterima!</h3><p>Terima kasih, ${o.nama.replace(/</g,'&lt;')}. Pesananmu sedang disiapkan.</p>
   <div class="bigno">${o.no}</div>
      <div class="sum"><div><span>${o.terima==='antar'?'Diantar ke':'Meja'}</span><span style="text-align:right">${o.terima==='antar'?o.area+'<br>'+o.alamat.replace(/</g,'&lt;'):o.meja}</span></div>
   ${o.items.map(i=>`<div><span>${i.n} ×${i.q}</span><span>${rp(i.p*i.q)}</span></div>`).join('')}
   <div class="t"><span>Total</span><span>${rp(o.total)}</span></div>
   <div><span>Pembayaran</span><span style="text-align:right">${status}</span></div>
   ${o.catatan?`<div><span>Catatan</span><span style="text-align:right">${o.catatan.replace(/</g,'&lt;')}</span></div>`:''}</div>
   <a class="btn-d full" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.wa}?text=${encodeURIComponent(msg)}">Kirim ke WhatsApp</a>
   <button class="btn-l" id="mClose" style="margin-top:10px;width:100%">Tutup</button>`);
  $('#mClose').onclick=closeModal;
}
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal'&&!$('#qOk'))closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('#modal').hidden)closeModal();else closeDrawer()}});
['inNama','inMeja'].forEach(id=>$('#'+id).addEventListener('input',e=>e.target.closest('.fld').classList.remove('bad')));
function syncTerima(){
  const antar=document.querySelector('input[name=terima]:checked').value==='antar';
  $('#boxMeja').hidden=antar;$('#boxAntar').hidden=!antar;
  document.querySelector('label[for=payKasir]').innerHTML=antar?'💵 Bayar Tunai<small>Bayar saat pesanan tiba</small>':'💵 Bayar di Kasir<small>Bayar setelah makan</small>';
}
document.querySelectorAll('input[name=terima]').forEach(r=>r.addEventListener('change',syncTerima));
$('#stepForm').addEventListener('reset',()=>setTimeout(syncTerima));
document.querySelectorAll('input[name=area]').forEach(r=>r.addEventListener('change',()=>$('#fArea').classList.remove('bad')));
$('#inAlamat').addEventListener('input',()=>$('#fAlamat').classList.remove('bad'));
renderCart();showStep('cart');
