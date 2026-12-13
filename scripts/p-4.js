(()=>{let initializing=false;
 window.addEventListener('message',evt=>{
   if(evt.source!==parent||!evt.data)return;
   const m=evt.data;
   if(m.act==='stopGuide'){return}
   if(m.act!=='startGuide')return;initializing=true;
   document.documentElement.classList.toggle('ng-big',m.big);care=m.mode;clearP();document.getElementById('pInput').value='';Store.set('wish',String(m.wish||'').slice(0,48));pUpdate();if(m.v!==null)applyValue(m.v,true);else{Store.del('sumCur');Store.del('sumDate')};go(m.view==='meals'?'meals':'home');
   document.querySelector('.ng-large')?.setAttribute('aria-pressed',String(m.big));initializing=false
 });
   function send(){
    if(initializing)return;
    const v=touched?state.curP:null;
    parent.postMessage({act:'result',v,mode:care},'*')
   }
   document.querySelectorAll('[data-care],.ng-fields button').forEach(b=>b.addEventListener('click',send));
   document.querySelector('.ng-range input').addEventListener('change',send);
   document.querySelector('.ng-fields input').addEventListener('keydown',evt=>{if(evt.key==='Enter'&&!evt.isComposing)send()});
   document.querySelector('.ng-fields input').addEventListener('change',ev=>{let val=labNumber(ev.target.value);if(Number.isFinite(val))document.querySelector('.ng-fields button').click();else if(!ev.target.value)send()});
   document.getElementById('resetAll')?.addEventListener('click',()=>{if(!touched)send()});
   })();