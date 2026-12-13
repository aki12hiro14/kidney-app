
// Audio files contain only the guide's fixed, patient-facing explanations.
function createGuideNarrator(bank, updateButton, notify) {
  const player = document.createElement('audio');
  player.setAttribute('playsinline','');player.setAttribute('webkit-playsinline','');
  const nativePanel=document.createElement('div');
  nativePanel.className='tapAudioFallback';nativePanel.hidden=true;
  nativePanel.appendChild(document.createTextNode('再生ボタンをタップすると音声が流れます。'));
  nativePanel.appendChild(player);document.body.appendChild(nativePanel);
  player.preload = 'none';
  let synth;try{synth=window.speechSynthesis;}catch(ignored){}
  let generation = 0;
  let isPlaying = false;
  let utterance = null;
  let timer = 0;
  let pendingVoice = null;
  let speed = 1;

  function stop() {
    generation++;
    nativePanel.hidden=true;player.controls=false;
    clearTimeout(timer);
    if(pendingVoice && synth) synth.removeEventListener("voiceschanged",pendingVoice);
    pendingVoice=null;
    player.onended = null;
    player.onerror = null;
    player.pause();
    if (utterance && synth) synth.cancel();
    utterance = null;
    isPlaying = false;
    updateButton(false);
  }
  function japaneseVoice() {
    const score = voice => /premium|enhanced|natural|neural|プレミアム|拡張/i.test(voice.name) ? 3 :
      /kyoko|o-ren|nanami|ichiro|haruka|ayumi/i.test(voice.name) ? 2 : 1;
    return synth?.getVoices().filter(v => v.localService && /^ja\b/i.test(v.lang.replace('_','-')))
      .sort((a,b) => score(b)-score(a))[0];
  }
  function normalize(text) {
    return String(text).replace(/mEq\/L/gi,'ミリ当量毎リットル').replace(/mg\/dL/gi,'ミリグラム毎デシリットル')
      .replace(/カリウム（K）/g,'カリウム').replace(/リン（P）/g,'リン').replace(/今日中/g,'きょうじゅう').replace(/鶏肉/g,'とりにく').replace(/CKM/g,'シーケーエム').replace(/\bK\b/g,'カリウム').replace(/\bP\b/g,'リン')
      .replace(/119番/g,'ひゃくじゅうきゅうばん').replace(/排液/g,'はいえき').replace(/穿刺/g,'せんし')
      .replace(/([0-9])(\s*)[〜～](\s*)([0-9])/g,'$1から$4').replace(/[›▶★✓🔊]/gu,'').replace(/[ \t]+/g,' ').trim();
  }
  function setSpeed(value) {
    speed = value;
    player.playbackRate = value;
  }
  function start(entries, playbackSpeed=1) {
    stop();
    notify('');
    const run = generation;
    const queue = entries.filter(Boolean).flatMap(entry => typeof entry === 'string' ? [entry] :
      normalize(entry.text).replace(/([。！？!?])/g,'$1\n').split(/\n+/).filter(Boolean).map(text => ({text})));
    isPlaying = true;
    updateButton(true);
    setSpeed(playbackSpeed);
    const stillActive = () => run === generation && isPlaying;
    function next() {
      if (!stillActive()) return;
      if (!queue.length) { stop(); return; }
      const part = queue.shift();
      if (typeof part !== 'string') { speakText(part.text); return; }
      const clip = bank[part];
      if (!clip) { notify('この案内の音声を開けませんでした。'); next(); return; }
      let failed = false;
      const fallback = () => {
        if (failed || !stillActive()) return;
        failed = true;
        player.onended = null;
        player.onerror = null;
        speakText(normalize(clip.text));
      };
      player.onended = () => { if (!failed && stillActive()) next(); };
      player.onerror = fallback;
      player.src = clip.url;
      player.playbackRate = speed;
      function handlePlaybackError(error) {
        if(!stillActive())return;
        if(error && error.name==='NotAllowedError'){
          player.controls=true;nativePanel.hidden=false;
          return;
        }
        fallback();
      }
      try{const playing=player.play();if(playing)playing.catch(handlePlaybackError);}
      catch(error){handlePlaybackError(error);}
    }
    function speakText(text, mayWait=true) {
      if (!stillActive()) return;
      const voice = japaneseVoice();
      if (!voice && mayWait && synth && !synth.getVoices().length) {
        const retry=()=>{
          if(!stillActive()||pendingVoice!==retry)return;
          clearTimeout(timer);
          synth.removeEventListener('voiceschanged',retry);
          pendingVoice=null;
          speakText(text,false);
        };
        pendingVoice=retry;
        synth.addEventListener('voiceschanged',retry);
        timer=setTimeout(retry,1000);
        return;
      }
      if (!voice || !window.SpeechSynthesisUtterance) {
        notify('個別の内容を読み上げるには、端末に日本語音声を追加してください。内容は画面でも確認できます。');
        while (queue.length && typeof queue[0] !== 'string') queue.shift();
        next();
        return;
      }
      utterance = new SpeechSynthesisUtterance(text);
      utterance.voice = voice;
      utterance.lang = 'ja-JP';
      utterance.rate = .99 * speed;
      utterance.onend = () => {
        if (stillActive()) {utterance=null;timer=setTimeout(next,180);}
      };
      utterance.onerror = () => {
        if (stillActive()) {notify('端末の読み上げを再生できませんでした。');stop();}
      };
      synth.speak(utterance);
    }
    next();
  }
  try{if(synth)synth.getVoices();}catch(ignored){synth=null;}
  window.addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', () => { if(document.hidden) stop(); });
  return {start, stop, setSpeed, get active(){return isPlaying;}};
}
function potassiumTrack(result,care) {
  if (!result) return '';
  if (result[0] === 'danger') return result[1].includes('救急受診') ? 'urgent-er' : 'urgent-call';
  if (result[0] === 'wait') return care === 'pd' ? 'k-pd' : 'choose-care';
  return 'k-' + result[0];
}
function phosphorusTrack(result) {
  if (!result) return '';
  return result.mode === 'wait' ? 'choose-care' : 'p-' + result.mode;
}


const narrationBank = JSON.parse(document.getElementById('recordedAudio').textContent);
const largeButton = document.querySelector('.ng-large');
const listenButton = document.querySelector('.ng-audio');
const isTreatmentBook = document.body.classList.contains('ng-r');
function updateFontButton(){
  largeButton.setAttribute('aria-pressed',String(document.documentElement.classList.contains(isTreatmentBook?'large':'ng-big')));
}
largeButton.onclick=()=>{
  if (isTreatmentBook) toggleFont();
  else document.documentElement.classList.toggle('ng-big');
  updateFontButton();
};
updateFontButton();
function voiceStatus(message) {
  let el=document.querySelector('.ng-voice-note');
  if (!el && !message) return;
  if (!el) {el=document.createElement('div');el.className='ng-voice-note';el.setAttribute('role','status');}
  const bar=document.querySelector('#s-card-viewer.active .audio-bar')||listenButton.closest('.ng-head');
  bar.after(el);
  el.hidden=!message;
  el.textContent=message;
}
const childVoice=createGuideNarrator(narrationBank,on=>{
  listenButton.setAttribute('aria-label',on?'音声ガイドを止める':'音声ガイドを聞く');
  listenButton.setAttribute('aria-pressed',String(on));
  listenButton.querySelector('span').textContent=on?'停止':'聞く';
  if(!isTreatmentBook)return;
  _isSpeaking=on;
  const cardButton=document.getElementById('cv-speak-btn');
  cardButton.setAttribute('aria-pressed',String(on));
  cardButton.setAttribute('aria-label',on?'音声ガイドを止める':'音声ガイドを聞く');
  cardButton.classList.toggle('speaking',on);
  document.getElementById('cv-speak-label').textContent=on?'止める':'聞く';
},voiceStatus);
function descriptiveText(el) {
  const selected=[];
  for(const item of el.querySelectorAll('h1,h2,h3,p,li,summary,.ng-item,.ng-reason,.ng-row,.ng-mealtitle,.game-q,.game-opt,.ssrow,.mrow,.card-body,.ng-info,.label-tip,.mt,.quizOpt,.ng-verdict,.ng-go,.ng-line,.ng-read,.ng-read-btn,.gv,.ct,.recipe,.learn-card .pt,.fmeta,.cookCard,.rank,.tlItem')) {
    if(!item.getClientRects().length||item.closest('header,nav,.ng-head,.botnav,details:not([open])')||selected.some(p=>p.contains(item))) continue;
    if(item.innerText.trim())selected.push(item);
  }
  return selected.map(item=>item.innerText.trim()).join('。');
}
function childSpokenGuide() {
  const active=document.querySelector('.screen.active,.screen.on');
  if (!active) return [];
  if (isTreatmentBook) {
    if(active.id==='s-top')return ['r-home'];
    if(active.id==='s-card-viewer') {
      const key='card-'+CV.id+'-'+CV.idx;
      return narrationBank[key]?[key]:[{text:document.getElementById('cv-ctitle').innerText+'。'+document.getElementById('cv-cbody').innerText}];
    }
  }
  if (active.id==='home') {
    const isP=!!document.getElementById('pInput');
    const notice=document.getElementById('verdict');
    const box=document.getElementById(isP?'pInput':'kInput');
    const numeric=labNumber(box.value);
    if (!isP&&Number.isFinite(numeric)&&judge(numeric)[0]==='danger') return [potassiumTrack(judge(numeric),care)];
    if (!notice.hidden && notice.dataset.state==='warn' && /数値を確認/.test(notice.innerText)) return ['invalid'];
    if (isP && touched) return [phosphorusTrack(zoneOf(state.curP)),{text:'今回のリンは'+fmtLab(state.curP)+' mg/dLです。'}];
    if (!isP && st.kEntered) return [potassiumTrack(judge(st.k),care),{text:'今回のカリウムは'+fmtLab(st.k)+' mEq/Lです。'}];
    return [isP?'p-home':'k-home'];
  }
  if (active.id==='meals') {
    const scene=active.querySelector('[data-scene][aria-pressed="true"]');
    const dish=active.querySelector('[data-dish][aria-pressed="true"]')?.dataset.dish;
    return ['menu-'+(scene?.dataset.scene||'0'),dish?'food-'+dish:''];
  }
  const prefix=document.getElementById('pInput')?'p-':'k-';
  const topic=prefix+active.id;
  if(topic==='p-seek') {
    const opened=active.querySelector('details.ng-swap[open] [data-plan]');
    if(opened) {
      const medication=Array.from(active.querySelectorAll('.ng-info .ng-row')).map(n=>n.innerText).join('。');
      return ['food-'+opened.dataset.plan,medication?{text:medication}:null];
    }
  }
  if(narrationBank[topic]) {
    const variableContent=['quiz','goal','detect','seek','signal','timing'].includes(active.id);
    return [topic,variableContent?{text:descriptiveText(active)}:null];
  }
  return [{text:descriptiveText(active)||active.innerText}];
}
listenButton.onclick=()=>childVoice.active?childVoice.stop():childVoice.start(childSpokenGuide());
document.addEventListener('click',ev=>{
  if(!ev.target.closest('.ng-audio,#cv-speak-btn,#cv-speed-chip,.tapAudioFallback'))childVoice.stop();
  updateFontButton();
},true);
document.addEventListener('input',()=>childVoice.stop());
window.addEventListener('message',e=>{
  if(e.source===parent&&e.data?.act==='stopGuide')childVoice.stop();
});


