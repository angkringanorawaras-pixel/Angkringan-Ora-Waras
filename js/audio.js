/* ===== SUARA: klik & ketik (file di assets/audio/) ===== */
const SND={click:'assets/audio/click.mp3',ketik:'assets/audio/ketik.mp3'};
const _pool={};let muted=false;
try{muted=localStorage.getItem('wt_mute')==='1'}catch(e){}
Object.keys(SND).forEach(k=>{_pool[k]=new Audio(SND[k]);_pool[k].preload='auto'});
function play(name){
  if(muted||!_pool[name])return;
  try{const a=_pool[name].cloneNode();a.volume=name==='ketik'?.5:.7;const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}
}
document.addEventListener('click',e=>{
  if(e.target.closest('button,a,label,.card,.g,[data-click]'))play('click');
},true);
document.addEventListener('keydown',e=>{
  const t=e.target;
  if(!t||!t.matches||!t.matches('input:not([type=radio]):not([type=checkbox]),textarea'))return;
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key.length===1||e.key==='Backspace'||e.key==='Enter'||e.key==='Delete')play('ketik');
},true);
function renderMute(){$('#muteBtn').textContent=muted?'🔇':'🔊'}
$('#muteBtn').addEventListener('click',()=>{muted=!muted;try{localStorage.setItem('wt_mute',muted?'1':'0')}catch(e){}renderMute();if(!muted)play('click')});
renderMute();
