/* ===== SUARA: klik & ketik (file di assets/audio/) — jalan juga di HP ===== */
const SND={click:'assets/audio/click.mp3',ketik:'assets/audio/ketik.mp3'};
const _pool={},_buf={};let muted=false,_ctx=null;
try{muted=localStorage.getItem('wt_mute')==='1'}catch(e){}
Object.keys(SND).forEach(k=>{_pool[k]=new Audio(SND[k]);_pool[k].preload='auto'});
const _AC=window.AudioContext||window.webkitAudioContext;
/* HP (terutama iPhone) baru boleh bunyi setelah disentuh → "buka kunci" di sentuhan pertama */
function unlockAudio(){
  if(_AC&&!_ctx){
    try{_ctx=new _AC();Object.keys(SND).forEach(k=>fetch(SND[k]).then(r=>r.arrayBuffer())
      .then(b=>new Promise((ok,no)=>_ctx.decodeAudioData(b,ok,no))).then(d=>_buf[k]=d).catch(()=>{}))}catch(e){_ctx=null}
  }
  if(_ctx&&_ctx.state==='suspended')_ctx.resume();
}
['touchstart','pointerdown','click'].forEach(ev=>document.addEventListener(ev,unlockAudio,{passive:true,capture:true}));
function play(name){
  if(muted)return;const vol=name==='ketik'?.5:.7;
  try{
    if(_ctx&&_buf[name]){const s=_ctx.createBufferSource(),g=_ctx.createGain();s.buffer=_buf[name];g.gain.value=vol;s.connect(g);g.connect(_ctx.destination);s.start(0);return}
    const a=_pool[name].cloneNode();a.volume=vol;const p=a.play();if(p&&p.catch)p.catch(()=>{});
  }catch(e){}
}
document.addEventListener('click',e=>{
  if(e.target.closest('button,a,label,.card,.g,.kcard,[data-click]'))play('click');
},true);
/* pakai event "input" (bukan keydown) supaya keyboard HP juga berbunyi */
document.addEventListener('input',e=>{
  const t=e.target;
  if(t&&t.matches&&t.matches('input:not([type=radio]):not([type=checkbox]),textarea'))play('ketik');
},true);
function renderMute(){$('#muteBtn').textContent=muted?'🔇':'🔊'}
$('#muteBtn').addEventListener('click',()=>{muted=!muted;try{localStorage.setItem('wt_mute',muted?'1':'0')}catch(e){}renderMute();if(!muted)play('click')});
renderMute();
