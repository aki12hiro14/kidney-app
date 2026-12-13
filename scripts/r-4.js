(()=>{let initializing=false;
 window.addEventListener('message',evt=>{
   if(evt.source!==parent||!evt.data)return;
   const m=evt.data;
   if(m.act==='stopGuide'){return}
   if(m.act!=='startGuide')return;initializing=true;
   document.documentElement.classList.toggle('large',m.big);fabHome();
   document.querySelector('.ng-large')?.setAttribute('aria-pressed',String(m.big));initializing=false
 });})();