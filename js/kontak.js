/* ===== BAGIAN: KONTAK ===== */
const _alamatFull=CONFIG.nama+', '+CONFIG.alamat1+' '+CONFIG.alamat2;
$('#kNama').textContent=CONFIG.nama;
$('#kAlamat').innerHTML=CONFIG.alamat1+'<br><em>'+CONFIG.alamat2+'</em>';
$('#kPhoneNama').textContent=CONFIG.nama;
$('#kPhoneAddr').textContent=CONFIG.alamat1+' '+CONFIG.alamat2;
$('#kMaps').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(_alamatFull);
$('#kWa').href='https://wa.me/'+CONFIG.wa;
$('#kWaNo').textContent='+'+CONFIG.wa;
$('#kBuka').textContent=CONFIG.buka;
$('#kTutup').textContent=CONFIG.tutup;
$('#kCopy').onclick=()=>{
  const ok=()=>toast('Alamat disalin ✓');
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(_alamatFull).then(ok,fallback)}else fallback();
  function fallback(){const t=document.createElement('textarea');t.value=_alamatFull;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy');ok()}catch(e){toast(_alamatFull)}t.remove()}
};
