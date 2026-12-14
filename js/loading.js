/* ===== LOADING PAGE ===== */
(function(){
  $('#ldStage').innerHTML=LOADING.map((l,i)=>`<div class="ld-item${i?'':' on'}">${dish(l.img,{bg:l.bg,fit:l.fit})}</div>`).join('');
  const items=[...document.querySelectorAll('.ld-item')];
  let n=0,pct=0,words=LOADING.flatMap(l=>l.w);
  const wt=setInterval(()=>{n++;const el=$('#ldWord');el.style.opacity=0;
    setTimeout(()=>{el.textContent=words[n%words.length];el.style.opacity=1},200);
    items.forEach((s,i)=>s.classList.toggle('on',i===n%items.length))},650);
  $('#ldWord').textContent=words[0];
  const pt=setInterval(()=>{pct=Math.min(100,pct+Math.ceil(Math.random()*6));
    $('#ldBar').style.width=pct+'%';$('#ldPct').textContent=pct+'%';
    if(pct>=100){clearInterval(pt);clearInterval(wt);
      setTimeout(()=>{$('#loader').classList.add('done');document.body.classList.remove('lock');restartHero()},350)}},90);
})();
