
/* ===== safe storage (works on hosted file; falls back in-memory) ===== */
const Store={mem:Object.create(null),get(k){return this.mem[k]??null},set(k,v){this.mem[k]=v},del(k){delete this.mem[k]}};const state={curP:null};

/* ===== navigation ===== */
const screens=document.querySelectorAll('.screen');
const navBtns=document.querySelectorAll('.botnav button');
function go(id){
  screens.forEach(s=>s.classList.toggle('active',s.id===id));
  navBtns.forEach(b=>b.classList.toggle('on',b.dataset.go===id));
  window.scrollTo({top:0,behavior:'instant'});
  if(id==='seek'){ if(seekStep===0) startSeek(); else renderSeek(); }
  if(id==='meals'){
    const fav=Store.get('wish')||'';
    if(/ちゃんぽん|うどん|ラーメン|麺|そば/.test(fav))drawMeals(1,'eatout');
    else if(/焼き魚|唐揚げ|カレー|肉|卵焼き/.test(fav))drawMeals(3,'appetite');
    else if(/パン|サンド/.test(fav))drawMeals(0,'pan');
    else drawMeals();
  }
  if(id==='quiz') startQuiz();
  if(id==='signal') renderSignal();
  if(id==='goal') renderGoalPage();
  if(id==='staff') renderStaff();
}
document.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',()=>go(el.dataset.go)));
document.querySelectorAll('[data-back]').forEach(el=>el.addEventListener('click',()=>go('home')));
document.getElementById('seekBackBtn').addEventListener('click',()=>{
  if(seekStep>1){ seekStep--; renderSeek(); } else { go('home'); }
});

/* 治療区分を選ばない限り、個別の目標内・外は決めない。 */
let care='';
const careNames={ckd:'保存期の治療',hd:'血液透析',pd:'腹膜透析'};
const selectCare=document.querySelectorAll('[data-care]');
function modeView(notes,lo,hi,min,max){
 const together=document.getElementById('together');
 if(care==='hd'||care==='pd')together.innerHTML='<strong>しっかり食べて、しっかり透析。</strong>食べ方や透析の状況を確認しても、カリウムやリンが高いときは、必要に応じて医師が薬で調整します。'+(care==='pd'?'腹膜透析ではカリウムが低くなることもあります。':'');
 else together.innerHTML='<strong>食べる楽しみを大切に</strong>好きな料理や普段の量を伝え、いまの治療に合う食べ方を相談しましょう。';
 const band=document.querySelector('.ng-range'),a=(lo-min)/(max-min)*100,b=(hi-min)/(max-min)*100;
 band.style.setProperty('--track',lo!=null?'linear-gradient(90deg,#bad6e8 0 '+a+'%,#57ad91 '+a+'% '+b+'%,#f2c178 '+b+'% 100%)':'#d9e5e1');
 document.getElementById('targetNote').textContent=notes[care]||'治療を選ぶと目安が表示されます。';
 selectCare.forEach(b=>b.setAttribute('aria-pressed',String(care===b.dataset.care)))
}
function paint(out){
 const el=document.getElementById('verdict');el.replaceChildren();el.hidden=!out;
 if(!out)return;
 const h=document.createElement('strong');h.textContent=out[1];
 el.dataset.state=out[0];el.append(h,document.createTextNode(out[2]))
}
function labNumber(raw){
 const t=raw.trim().replace(/[０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).replace('．','.');
 return /^\d{1,2}(?:\.\d{1,2})?$/.test(t)&&Number(t)>0?Number(t):NaN
}
function fmtLab(v){return v.toFixed(2).replace(/(\.\d)0$/,'$1')}
function bindLab(letter,commit,clear,update){
 const box=document.getElementById(letter+'Input'),btn=document.getElementById(letter+'Set');
 const slider=document.querySelector('.ng-range input');
 const enter=()=>{let v=labNumber(box.value);if(Number.isFinite(v)){commit(v);return}
 clear();paint(['warn','数値を確認してください','検査結果にある数値を、単位を付けずに入力してください。例 4.8']);box.focus()};
 btn.onclick=enter;
 box.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&!ev.isComposing){ev.preventDefault();enter();box.blur()}});
 box.addEventListener('input',()=>{clear();if(box.value)paint(['wait','入力中','「確認する」を押すと表示が更新されます。'])});
 selectCare.forEach(b=>b.addEventListener('click',()=>{care=b.dataset.care;update()}));
 update()
}
let touched=false, valueCommittedThisSession=false;
const slider=document.getElementById('pSlider');
function zoneOf(v){
 if(!care)return {cls:'zone-none',mode:'wait',label:'治療を選んでください',msg:'透析をしているかどうかで目安が変わります。'};
 const hd=care!=='ckd', low=hd?3.5:2.5;
 const high=hd?v>=5.5:v>4.5;
 if(v<low)return {cls:'zone-warn',mode:'low',label:'目安より低め',msg:'食事をさらに減らさず、食欲や食事量、薬について医療者に相談しましょう。'};
 if(high)return {cls:'zone-high',mode:'high',label:'目安より高め',msg:'食事を減らす前に、栄養状態や治療について一緒に見直しましょう。'};
 return {cls:'zone-good',mode:'good',label:'目安の範囲内',msg:care==='pd'?'腹膜透析での個別目標や尿量について、主治医と確認しましょう。':'いつもの食事を大切に。次の検査でも変化を見ましょう。'};
}
function pUpdate(){
 const hd=care&&care!=='ckd';
 modeView({ckd:'外来レポートの目安は2.5～4.5 mg/dLです。',hd:'透析前の目安は3.5以上、5.5未満 mg/dLです。',pd:'3.5以上、5.5未満 mg/dLを参考に、範囲内の低めを意識します。個別の目標は主治医に確認しましょう。'},care?(hd?3.5:2.5):null,hd?5.5:4.5,2,10);
 if(!touched)return;
 const v=state.curP,z=zoneOf(v);if(z.mode==='low')document.getElementById('together').innerHTML='<strong>食事を減らす前に</strong>食べられている量と今のお薬について、医療者に相談してください。';
 paint([z.mode,fmtLab(v)+' mg/dL　'+z.label,z.msg]);
}
function clearP(){
 state.curP=null;touched=false;paint(null);
 document.getElementById('gCompare').textContent='';
 slider.value='4';slider.setAttribute('aria-valuetext','未入力');
}
function applyValue(v,save=true){
 touched=true;state.curP=v;
 document.getElementById('pInput').value=fmtLab(v);
 slider.value=Math.max(2,Math.min(10,v));slider.setAttribute('aria-valuetext',fmtLab(v)+' mg/dL');
 pUpdate();
 if(save)commitValue();
}
function commitValue(){
 if(!touched)return;
 const prev=Store.get('sumCur');
 if(!valueCommittedThisSession&&prev)Store.set('prevP',prev);
 Store.set('sumCur',String(state.curP));Store.set('sumDate',new Date().toLocaleDateString('ja-JP'));valueCommittedThisSession=true;
 const n=parseFloat(Store.get('prevP'));
 document.getElementById('gCompare').textContent=Number.isFinite(n)?'前回の保存値 '+fmtLab(n)+' → 今回 '+fmtLab(state.curP)+' mg/dL':'';
}
slider.oninput=()=>applyValue(Number(slider.value),false);
slider.onchange=commitValue;
bindLab('p',applyValue,clearP,pUpdate);

/* 全データのリセット（誤操作防止：2回タップ） */
(function(){
  const rb=document.getElementById('resetAll');
  if(!rb) return;
  const LABEL='🗑 さいしょから（保存データを消す）';
  let armed=false, timer=null;
  rb.addEventListener('click',()=>{
    if(!armed){
      armed=true; rb.textContent='⚠️ もう一度タップで全部消します'; rb.style.color='var(--high)';
      timer=setTimeout(()=>{armed=false;rb.textContent=LABEL;rb.style.color='';},3000);
      return;
    }
    clearTimeout(timer); armed=false;
    ['wish','goal','goalDate','goalBaseP','causes','sumCur','sumDate','prevP','goalDone','goalTrouble','pctInorg','staffDetails'].forEach(k=>Store.del(k));
    valueCommittedThisSession=false;parent.postMessage({act:'wish',wish:''},'*');
    document.getElementById('pInput').value='';clearP();care='';pUpdate();seekStep=0;medPick.clear();foodPick.clear();foodFreq={};Store.del('quizProgress');
    rb.textContent='✓ 消しました。はじめからです'; rb.style.color='var(--good)';
    setTimeout(()=>{rb.textContent=LABEL;rb.style.color='';},2500);
  });
})();

/* ===== cause-finder data ===== */
const MEDQ=[
  {id:'untimed',t:'薬袋に書かれたタイミング（食直前・食直後）で飲めていない',pts:2},
  {id:'late',t:'食事から時間が空いてから飲むことがある（寝る前など）',pts:2},
  {id:'forget',t:'飲み忘れることがある',pts:3},
  {id:'lunch',t:'昼だけ忘れやすい',pts:3},
  {id:'out',t:'外食の時は持っていかない',pts:3},
  {id:'snack',t:'間食の時の飲み方を確認したい',pts:2},
  {id:'left',t:'薬が余っている',pts:3},
  {id:'hard',t:'多い・大きいなどで飲みにくい',pts:2},
  {id:'which',t:'どれがリンの薬か分からない',pts:3}
];
const FOODQ=[
  {id:'ham',t:'ハム・ウインナー',e:'🍖',cat:'proc',pts:3,r:3,inorg:1,g:'朝ごはん'},
  {id:'bacon',t:'ベーコン',e:'🥓',cat:'proc',pts:3,r:3,inorg:1,g:'朝ごはん'},
  {id:'cheese',t:'プロセスチーズ',e:'🧀',cat:'dairy',pts:3,r:3,inorg:1,g:'朝ごはん'},
  {id:'milk',t:'牛乳を毎日',e:'🥛',cat:'dairy',pts:2,r:2,g:'朝ごはん'},
  {id:'yogurt',t:'ヨーグルトを毎日',e:'🍨',cat:'dairy',pts:2,r:2,g:'朝ごはん'},
  {id:'cup',t:'カップ麺・インスタント',e:'🍜',cat:'proc',pts:3,r:3,inorg:1,g:'昼・コンビニ・外食'},
  {id:'conbini',t:'コンビニ弁当・惣菜',e:'🍱',cat:'proc',pts:2,r:3,inorg:1,g:'昼・コンビニ・外食'},
  {id:'frozen',t:'冷凍食品',e:'🧊',cat:'proc',pts:2,r:2,inorg:1,g:'昼・コンビニ・外食'},
  {id:'fast',t:'ファストフード',e:'🍔',cat:'proc',pts:2,r:3,inorg:1,g:'昼・コンビニ・外食'},
  {id:'eatout',t:'外食が増えた',e:'🍽️',cat:'event',pts:2,r:2,g:'昼・コンビニ・外食'},
  {id:'cola',t:'コーラ系の飲料',e:'🥤',cat:'drink',pts:3,r:3,inorg:1,g:'飲み物'},
  {id:'soda',t:'サイダーなど甘い透明炭酸',e:'🧋',cat:'drink',pts:1,r:1,inorg:0,g:'飲み物'},
  {id:'sports',t:'スポーツドリンク',e:'🧃',cat:'drink',pts:1,r:1,g:'飲み物'},
  {id:'energy',t:'栄養ドリンク',e:'⚡',cat:'drink',pts:2,r:2,inorg:1,g:'飲み物'},
  {id:'lacto',t:'乳酸菌飲料',e:'🍶',cat:'drink',pts:1,r:2,g:'飲み物'},
  {id:'cocoa',t:'ミルクココア・カフェオレ',e:'☕',cat:'drink',pts:1,r:2,g:'飲み物'},
  {id:'protein',t:'飲むヨーグルト・プロテイン飲料',e:'🥛',cat:'drink',pts:2,r:3,inorg:1,g:'飲み物'},
  {id:'pan',t:'菓子パン・デニッシュ',e:'🍩',cat:'snack',pts:2,r:3,inorg:1,g:'おやつ・間食'},
  {id:'donut',t:'ドーナツ・ケーキ',e:'🍰',cat:'snack',pts:2,r:2,inorg:1,g:'おやつ・間食'},
  {id:'choco',t:'チョコ・スナック菓子',e:'🍫',cat:'snack',pts:1,r:2,g:'おやつ・間食'},
  {id:'pudding',t:'プリン・洋菓子',e:'🍮',cat:'snack',pts:1,r:2,g:'おやつ・間食'},
  {id:'icecream',t:'アイスクリーム',e:'🍦',cat:'snack',pts:1,r:2,g:'おやつ・間食'},
  {id:'nuts',t:'ナッツ',e:'🥜',cat:'snack',pts:2,r:2,g:'おやつ・間食'},
  {id:'senbei',t:'せんべい・和菓子',e:'🍘',cat:'snack',pts:1,r:1,g:'おやつ・間食'},
  {id:'chikuwa',t:'ちくわ・かまぼこ',e:'🍢',cat:'proc',pts:3,r:3,inorg:1,g:'夕ごはん・おでん・煮物'},
  {id:'satsuma',t:'さつま揚げ・はんぺん',e:'🍥',cat:'proc',pts:3,r:3,inorg:1,g:'夕ごはん・おでん・煮物'},
  {id:'kanikama',t:'カニカマ・魚肉ソーセージ',e:'🦀',cat:'proc',pts:2,r:3,inorg:1,g:'夕ごはん・おでん・煮物'},
  {id:'pizza',t:'ピザ・グラタン',e:'🍕',cat:'dairy',pts:2,r:3,inorg:1,g:'夕ごはん・おでん・煮物'},
  {id:'roe',t:'たらこ・明太子・いくら',e:'🍣',cat:'fish',pts:2,r:2,g:'夕ごはん・おでん・煮物'},
  {id:'small',t:'ししゃも・小魚・じゃこ',e:'🐟',cat:'fish',pts:2,r:2,g:'夕ごはん・おでん・煮物'},
  {id:'liver',t:'レバー・もつ・白子',e:'🍖',cat:'fish',pts:2,r:2,g:'夕ごはん・おでん・煮物'},
  {id:'travel',t:'旅行に行った',e:'✈️',cat:'event',pts:2,r:1,g:'行事・旅行・もらい物'},
  {id:'gather',t:'法事・集まり・お祝い',e:'🎎',cat:'event',pts:2,r:1,g:'行事・旅行・もらい物'},
  {id:'gift',t:'もらい物を食べた',e:'🎁',cat:'event',pts:1,r:1,g:'行事・旅行・もらい物'},
  {id:'appetite',t:'食欲が出て量が増えた',e:'🍚',cat:'appetite',pts:1,r:1,g:'行事・旅行・もらい物'}
];
const FOODINFO={
 "ham": {
  "why": "加工肉は商品によってリン酸塩や塩分を含みます。",
  "goals": [
   "朝のハムを目玉焼きとトーストに替える",
   "ウインナーの代わりに鶏肉とキャベツを炒める",
   "好きなハムは原材料の「リン酸塩」を見比べて選ぶ"
  ]
 },
 "bacon": {
  "why": "ベーコンの風味を楽しむ日と、ほかの朝食を交互にできます。",
  "goals": [
   "朝のパンに蒸し鶏とレタスをはさむ",
   "ベーコン炒めを豚薄切り肉のしょうが焼きにする",
   "ベーコンを使う日は、チーズの代わりに玉ねぎを合わせる"
  ]
 },
 "cheese": {
  "why": "プロセスチーズには乳由来のリンがあり、リン酸塩を使う製品もあります。",
  "goals": [
   "チーズトーストの日を卵サンドの日と交互にする",
   "トーストの具に焼いた鶏肉と玉ねぎをのせる",
   "チーズを味のアクセントにし、加工肉との重なりを見直す"
  ]
 },
 "milk": {
  "why": "牛乳は栄養源です。食事全体とのバランスを一緒に考えましょう。",
  "goals": [
   "いつものコップに入る量を一度計ってみる",
   "牛乳を楽しむ朝はハムチーズパンを卵のトーストに替える",
   "牛乳を飲む時間と量を栄養士に相談する"
  ]
 },
 "yogurt": {
  "why": "ヨーグルトに含まれる栄養も大切です。種類や量を確かめましょう。",
  "goals": [
   "よく食べるヨーグルトの容器を写真で残す",
   "ヨーグルトとチーズを同じ朝に重ねるか見直す",
   "いつもの朝食を栄養士に見せて相談する"
  ]
 },
 "cup": {
  "why": "麺・かやく・スープにリン酸塩が使われる製品があります。麺を楽しむ方法もあります。",
  "goals": [
   "ゆでうどんに鶏肉とねぎを合わせ、つゆは残す",
   "卵とキャベツの焼きうどんを薄味で作る",
   "カップ麺を食べたい日は、商品の原材料でリン酸塩の表示を見比べ、汁は残す"
  ]
 },
 "conbini": {
  "why": "手軽さはそのままに、弁当の主菜や原材料を見比べましょう。",
  "goals": [
   "焼き魚が主菜のお弁当にして、別添えのたれは控えめにする",
   "卵サンドと野菜の小鉢を組み合わせる",
   "鶏の照り焼き弁当とハム入り弁当の原材料を比べる"
  ]
 },
 "frozen": {
  "why": "同じ冷凍食品でも、素材だけの商品と調理済みの商品があります。",
  "goals": [
   "冷凍した魚の切り身をレモンと焼く",
   "冷凍うどんを使って卵とねぎの炒めうどんにする",
   "味付けなしの冷凍野菜と豚肉を炒める"
  ]
 },
 "fast": {
  "why": "セットの組み合わせを一つだけ工夫できます。",
  "goals": [
   "バーガーを楽しみ、飲み物は同じ量の無糖茶に替える",
   "ベーコンとチーズの追加はどちらか一つにする",
   "いつもの店で具材や添加物の表示を見てみる"
  ]
 },
 "eatout": {
  "why": "外食では、どんな料理をよく選ぶか思い出してみましょう。",
  "goals": [
   "外食で焼き魚と小鉢の定食を選ぶ",
   "しょうが焼き定食でたれを別添えにしてもらう",
   "麺を食べる日は鶏肉を具にして、つゆを残す"
  ]
 },
 "cola": {
  "why": "リン酸を使うコーラがあります。炭酸の楽しみは残せます。",
  "goals": [
   "炭酸を楽しみたい日は同じ量の無糖炭酸水を試す",
   "コーラの代わりに冷たい麦茶を選ぶ日を作る",
   "よく飲む商品の原材料に「リン酸」があるか見る"
  ]
 },
 "soda": {
  "why": "色だけでリンの量は決まりません。糖分や水分量も確認しましょう。",
  "goals": [
   "香りのある無糖炭酸水を同じ量で試す",
   "好きな炭酸飲料の原材料を見比べる",
   "飲んでいる量をコップで確認する"
  ]
 },
 "sports": {
  "why": "スポーツ飲料は商品により糖質・カリウム・塩分が違います。",
  "goals": [
   "スポーツ飲料の成分表示を写真に撮る",
   "いつどれだけ飲んでいるか記録する",
   "運動した日に適した水分の種類と量を相談する"
  ]
 },
 "energy": {
  "why": "栄養ドリンクは製品ごとに原材料が異なります。",
  "goals": [
   "栄養ドリンクのラベルを薬剤師に見せる",
   "栄養ドリンクを飲んだ回数と体調を記録する",
   "疲れが続くときは体調を医療者に相談する"
  ]
 },
 "lacto": {
  "why": "乳酸菌飲料は乳成分や糖分、容器の大きさがさまざまです。",
  "goals": [
   "1本あたりの量を確認する",
   "牛乳やヨーグルトもとる日は一緒に記録する",
   "好きな飲み物を続ける量を相談する"
  ]
 },
 "cocoa": {
  "why": "牛乳や乳成分の量でリンの量が変わります。",
  "goals": [
   "温かい飲み物にストレートの紅茶も試す",
   "同じ量で、ミルクを別添えにしてみる",
   "お気に入りのカフェオレのサイズを記録する"
  ]
 },
 "protein": {
  "why": "栄養補助の目的で飲む場合もあります。処方されたものは自己判断で変えません。",
  "goals": [
   "栄養補助飲料のラベルを栄養士に見せる",
   "食事と飲料を合わせたたんぱく質量を相談する",
   "勧められた量と実際に飲めている量を確認する"
  ]
 },
 "pan": {
  "why": "パンが好きなら、具を選んで楽しみましょう。パンの原材料も製品で違います。",
  "goals": [
   "菓子パンの日に、ゆで卵ときゅうりのサンドを試す",
   "食パンに蒸し鶏とレタスをはさむ",
   "甘いパンを楽しむ日は大きさと一緒に飲む物を見直す"
  ]
 },
 "donut": {
  "why": "乳製品や膨張剤などの原材料はお菓子ごとに違います。",
  "goals": [
   "ケーキを楽しむ日はミルク入りの飲み物を無糖の紅茶に替える",
   "クリーム菓子と小さなカステラの原材料を比べる",
   "好きなドーナツをどのくらい楽しめるか相談する"
  ]
 },
 "choco": {
  "why": "チョコやスナックは種類や食べる量によって変わります。",
  "goals": [
   "いつものお菓子を小皿に出して量を確かめる",
   "個包装のおやつを選び個数を記録する",
   "お気に入りのお菓子の袋を栄養士に見せる"
  ]
 },
 "pudding": {
  "why": "プリンや洋菓子の乳成分・卵の量は製品で違います。",
  "goals": [
   "プリンを楽しむ日は、飲み物を無糖の紅茶にする",
   "違うおやつの日に寒天のデザートも試す",
   "いつものプリンのサイズを確認する"
  ]
 },
 "icecream": {
  "why": "乳成分に加え、糖分と水分量も一緒に考えましょう。",
  "goals": [
   "アイスの容器で1回分の量を確認する",
   "乳成分の少ない氷菓と原材料を見比べる",
   "好きなアイスの量を栄養士に相談する"
  ]
 },
 "nuts": {
  "why": "ナッツはリンやカリウムを含み、種類や量で変わります。",
  "goals": [
   "ナッツは袋から小皿に取り分けて量を確かめる",
   "おつまみに無塩の小袋を選ぶ",
   "小魚ミックスとナッツ単品の違いを確認する"
  ]
 },
 "senbei": {
  "why": "せんべいや和菓子にも糖分・塩分があります。",
  "goals": [
   "せんべいの食塩相当量を見比べる",
   "おやつを小皿に盛り、食べた数を記録する",
   "和菓子を楽しむときの量を相談する"
  ]
 },
 "chikuwa": {
  "why": "練り物は製品によってリン酸塩を含みます。おでんの具も工夫できます。",
  "goals": [
   "おでんのちくわをゆで卵に替えて、汁は残す",
   "かまぼこの代わりに白身魚のしょうが蒸しを試す",
   "ちくわの製品を「リン酸塩」の表示で比べる"
  ]
 },
 "satsuma": {
  "why": "魚のすり身を使う製品は、つなぎや味付けに違いがあります。",
  "goals": [
   "さつま揚げの代わりに鶏肉と大根の煮物を作る",
   "はんぺんの代わりにたらのホイル焼きを試す",
   "好みの練り物の原材料を比べる"
  ]
 },
 "kanikama": {
  "why": "魚肉加工品の原材料を確認してみましょう。",
  "goals": [
   "サラダのカニカマをほぐした蒸し鶏に替える",
   "魚肉ソーセージを卵焼きに替える",
   "カニカマを使う日は他の練り物と重なるか確認する"
  ]
 },
 "pizza": {
  "why": "乳製品とハムなどの加工肉が重なることがあります。",
  "goals": [
   "ピザはベーコンを鶏肉と玉ねぎに替える",
   "グラタンは表面のチーズを香り付けに使う",
   "チーズを楽しむ日はコーラを無糖茶にする"
  ]
 },
 "roe": {
  "why": "魚卵はリンと塩分を含みます。好みの風味を生かしましょう。",
  "goals": [
   "明太子パスタを鶏肉としその和風パスタに替える",
   "魚卵の代わりに生鮭を焼いてほぐす",
   "たらこは風味付けに使い、おかずを残す"
  ]
 },
 "small": {
  "why": "骨ごと食べる小魚と、切り身の魚を使い分けてみましょう。",
  "goals": [
   "ししゃもの代わりにたらのムニエルを作る",
   "じゃこの代わりに焼いた生鮭をほぐして使う",
   "小魚を楽しむ量と頻度を相談する"
  ]
 },
 "liver": {
  "why": "内臓や白子はリンが多めです。ほかの部位も選べます。",
  "goals": [
   "レバー炒めを豚もも肉の野菜炒めに替える",
   "もつ鍋の代わりに鶏の水炊きを試し、汁は残す",
   "白子をたらの切り身に替えて蒸す"
  ]
 },
 "travel": {
  "why": "旅行中は食事や服薬のリズムが変わります。",
  "goals": [
   "旅行先で地魚の焼き魚定食を選ぶ",
   "旅先の朝食でハムの代わりに卵料理を試す",
   "旅行中の食事や困ったことを写真で伝える"
  ]
 },
 "gather": {
  "why": "集まりの食事も大切な楽しみです。",
  "goals": [
   "大皿から好きな料理を取り分ける",
   "練り物と焼き魚が並んだら焼き魚を選んでみる",
   "集まりで楽しみたい料理を前もって相談する"
  ]
 },
 "gift": {
  "why": "いただき物は食べ方を選べます。",
  "goals": [
   "いただいたお菓子を家族と分けて楽しむ",
   "食品の箱やラベルを残しておく",
   "贈り物のハムを食べる日はチーズの重なりを見直す"
  ]
 },
 "appetite": {
  "why": "食べられるようになったことも大切な情報です。",
  "goals": [
   "食欲が戻ったことをスタッフに伝える",
   "食べた量がわかるように1食だけ写真を撮る",
   "体重の変化と今の食事量を相談する"
  ]
 }
};
/* 食品ごとにヒントを共有。数値の有無を問わず、献立だけでも見られます。 */
const mealScenes=[
 ['朝食','ham','pan','cheese','milk','yogurt','bacon'],
 ['麺・外食','cup','eatout','fast','pizza','travel','gather'],
 ['買うとき','conbini','frozen','chikuwa','kanikama','satsuma'],
 ['おかず','roe','small','liver','appetite'],
 ['おやつ','donut','choco','pudding','icecream','nuts','senbei','gift'],
 ['飲み物','cola','cocoa','soda','sports','energy','lacto','protein']
];
const menuExamples=[
 [['卵ときゅうりのサンド','ゆで卵と薄切りきゅうりをパンにはさみます。辛子を少し使うと、薄味でも香りが立ちます。'],['焼き鮭の朝定食','生鮭を焼き、しそで香りを加えます。いつもの主食と、ゆでキャベツの小鉢を添えます。']],
 [['豚肉と魚介のちゃんぽん','麺に豚肉、えび、キャベツを合わせます。かまぼこの一部を生のいかに替える工夫も。スープは残して、量はご自身の目安に。'],['鶏とねぎのうどん','ゆでた麺に鶏肉とねぎを合わせます。しょうがを添えて、つゆは残します。'],['キャベツと卵の焼きうどん','ちくわを卵に替え、ゆでたキャベツと麺を炒めます。香り付けにごま油を少し。']],
 [['焼き魚のお弁当','魚の切り身が主役の弁当を選んで、別添えのしょうゆは必要な分だけ。原材料表示も確認できます。'],['パンとおかずの組み合わせ','パン、ゆで卵、野菜の小鉢を組み合わせます。ドレッシングは少しずつ使います。']],
 [['たらのレモン蒸し','たらと薄切り玉ねぎを包んで蒸し、レモンで香りをつけます。主食とキャベツの小鉢を添えて。'],['豚肉のしょうが焼き','薄切りの豚肉におろししょうがをきかせ、たれは少量に。主食とゆでたもやしを合わせます。']],
 [['お茶の時間にカステラ','乳製品の多い洋菓子と原材料を比べてみましょう。食べる量は糖分も考えて決めます。'],['涼しいおやつに寒天','好みの味で寒天を作ります。水分や糖分の目安がある方は、その範囲で楽しみます。']],
 [['炭酸の楽しみを残す','コーラの代わりに、原材料が水と炭酸だけのものを同じ量で試します。'],['温かい一杯に','ミルク入りの飲み物の代わりに、香りのよい無糖の紅茶やほうじ茶を試せます。']]
];
function foodById(id){return FOODQ.find(x=>x.id===id)}
const pEsc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
function wishBox(place='meal'){
 return '<div class="ng-wish"><label for="favorite-'+place+'" >これからも食べたいもの</label><p>一緒に食べ方を考えましょう。好きな料理を、診察のまとめに残せます。</p><input type="text" id="favorite-'+place+'" value="'+pEsc(Store.get('wish')||'')+'" maxlength="48" placeholder="例　日曜のお昼のちゃんぽん" autocomplete="off"><div class="ng-note">料理名だけで大丈夫です。氏名は入れないでください。</div><button class="ng-line" id="saveWish-'+place+'">料理名を保存して、まとめを見る</button></div>';
}
function bindWish(place='meal'){
 const input=document.getElementById('favorite-'+place),btn=document.getElementById('saveWish-'+place);
 if(!input||!btn)return;
 const update=()=>{const clear=!input.value.trim();btn.disabled=clear&&!Store.get('wish');btn.textContent=clear&&Store.get('wish')?'料理名を消して、まとめを見る':'料理名を保存して、まとめを見る'};
 btn.onclick=()=>{if(input.value.trim())Store.set('wish',input.value.trim());else Store.del('wish');parent.postMessage({act:'wish',wish:input.value.trim()},'*');go('staff')};
 input.addEventListener('input',update);update();
}
const guard='<div class="ng-info ng-safe"><strong>量はあなたの目安に合わせて</strong>主食・主菜・副菜をそろえ、魚・肉・卵などを一度に抜かないようにしましょう。たんぱく質・カリウム・塩分・水分・糖質の指示やアレルギーに合わせて選んでください。</div>';
function ideas(id,choice=true){
 const f=foodById(id),d=FOODINFO[id];if(!d)return '';
 return '<div class="ng-ideas"><p class="ng-reason">'+d.why+'</p>'+d.goals.map((g,i)=>choice?
 '<button class="ng-item" data-plan="'+id+'" data-opt="'+i+'"><span>'+(i+1)+'</span><b>'+g+'</b><i>›</i></button>':
 '<div class="ng-row"><b>'+(i+1)+'</b>　'+g+'</div>').join('')+'</div>';
}
function drawMeals(idx=0,id=''){
 const scene=mealScenes[idx],picked=scene.includes(id)?id:scene[1];
 const box=document.getElementById('mealBody');
 box.innerHTML='<p class="ng-lead">好きな食べものを選んで、今日の一皿を考えましょう。</p><div class="ng-tabs">'+mealScenes.map((x,i)=>'<button data-scene="'+i+'" aria-pressed="'+(idx===i)+'">'+x[0]+'</button>').join('')+'</div>'+
 '<div class="ng-examples">'+menuExamples[idx].map((x,i)=>'<div class="ng-row"><small>例 '+(i+1)+'</small><b class="ng-mealtitle">'+x[0]+'</b><p>'+x[1]+'</p></div>').join('')+'</div>'+
 '<h3 class="ng-h">よく選ぶものはありますか？</h3><div class="ng-pills">'+scene.slice(1).map(x=>'<button data-dish="'+x+'" aria-pressed="'+(x===picked)+'">'+foodById(x).t+'</button>').join('')+'</div>'+
 '<div id="mealIdeas"><h3 class="ng-h">'+foodById(picked).t+'の工夫</h3><p class="ng-note">気に入った案を押すと、目標にできます。</p>'+ideas(picked)+'</div>'+guard+wishBox()+'<button class="ng-line" onclick="go(\'home\')">ホームに戻る</button>';
 bindWish();
 function replaceScene(i,id=''){
   const prior=document.getElementById('favorite-meal').value;
   drawMeals(i,id);
   const el=document.getElementById('favorite-meal');el.value=prior;el.dispatchEvent(new Event('input'));
 }
 box.querySelectorAll('[data-scene]').forEach(b=>b.onclick=()=>{replaceScene(+b.dataset.scene);window.scrollTo(0,0)});
 box.querySelectorAll('[data-dish]').forEach(b=>b.onclick=()=>{replaceScene(idx,b.dataset.dish);document.querySelector('.ng-pills').scrollIntoView({block:'start'})});
}
document.addEventListener('click',e=>{
 const plan=e.target.closest('[data-plan]');if(!plan)return;
 const d=FOODINFO[plan.dataset.plan];if(d)openGoalSelect(plan.dataset.plan,+plan.dataset.opt)
});

/* ===== seasonal pitfalls ===== */
const SEASONS={
  spring:{name:'春',emoji:'🌸',msg:'お花見・お弁当・外食が増えやすい時期。練り物や惣菜、もらい物のお菓子に注意。',ids:['eatout','conbini','chikuwa','satsuma','pan','travel','gift']},
  summer:{name:'夏',emoji:'🌞',msg:'暑くて冷たい飲み物・アイスが増えやすい時期。コーラや、そうめん・冷やし中華の練り物に注意。',ids:['cola','soda','yogurt','chikuwa','kanikama','conbini','cup']},
  autumn:{name:'秋',emoji:'🍂',msg:'食欲の秋。旅行・外食、さんまや小魚・魚卵が増えやすい時期。食べられるのは良いこと、選び方を工夫。',ids:['eatout','travel','small','roe','conbini','appetite']},
  winter:{name:'冬',emoji:'⛄',msg:'おでん・鍋・正月料理の時期。練り物・かまぼこ・数の子・ハム・もちが増えやすい。',ids:['chikuwa','satsuma','kanikama','cup','ham','cheese','gather']}
};
function curSeason(){const m=new Date().getMonth();return (m>=2&&m<=4)?'spring':(m>=5&&m<=7)?'summer':(m>=8&&m<=10)?'autumn':'winter';}

/* ===== cause-finder flow ===== */
let seekStep=0, medPick=new Set(), foodPick=new Set(), foodFreq={};
function setSteps(n){[1,2,3].forEach(i=>document.getElementById('st'+i).classList.toggle('on',i<=n));}
function startSeek(){ seekStep=1; medPick=new Set(); foodPick=new Set(); foodFreq={}; renderSeek(); }
function continuingNote(){
  return (medPick.size>0||foodPick.size>0)
    ? `<div class="continue-note">↩️ 選んだ項目は、戻って修正できます。</div>`
    : '';
}
function renderSeek(){
  setSteps(seekStep);
  const body=document.getElementById('seekBody');
  if(seekStep===1) body.innerHTML=stepFood();
  else if(seekStep===2) body.innerHTML=stepMed();
  else body.innerHTML=stepResult();
  if(seekStep===1){
    body.querySelectorAll('[data-fid]').forEach(ch=>{if(foodPick.has(ch.dataset.fid)){
      ch.classList.add('on');ch.closest('.acc').classList.add('open')
    }});
    updateAccCounts()
  }
  if(seekStep===2)body.querySelectorAll('[data-mid]').forEach(row=>{row.classList.toggle('on',medPick.has(row.dataset.mid));row.role='button';row.tabIndex=0;row.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();row.click()}}});
  bindSeek();
  window.scrollTo({top:0,behavior:'instant'});
}
function stepMed(){
  let rows=MEDQ.map(m=>`<div class="mrow" data-mid="${m.id}"><div class="mb">✓</div><div class="mt">${m.t}</div></div>`).join('');
  return `${continuingNote()}<div class="panel" style="margin-bottom:14px;">
    <div class="ce">💊</div>
    <h3>お薬で気になることは？</h3>
    <p class="pt">リンを下げる薬を使っている方は、当てはまるものを選びましょう。処方がない方はそのまま進めます。</p>
  </div>
  ${rows}
  <div class="mrow good" data-mid="none"><div class="mb">✓</div><div class="mt">困っていない・処方がない</div></div>
  <button class="next-btn" id="medNext" style="margin-top:14px;">自分に合う工夫を見る</button>`;
}
function riskDots(r){
  let s='';
  for(let i=1;i<=3;i++) s+=`<span class="rd${i<=r?' l'+r:''}"></span>`;
  return `<span class="risk">${s}</span>`;
}
function stepFood(){
  const s=SEASONS[curSeason()];
  const groups=[...new Set(FOODQ.map(f=>f.g))];
  let html=`${continuingNote()}<div class="panel" style="margin-bottom:14px;">
    <div class="ce">🍽️</div><h3>よく食べる物や、最近の変化は？</h3>
    <p class="pt">場面を開き、気になるものを選んでください。もう一度押すと頻度を選んだり、取り消したりできます。</p>
    <p class="pt" style="margin-top:7px;display:flex;align-items:center;gap:7px;flex-wrap:wrap;">${riskDots(3)} は見直す時の参考です。製品や量で変わります。</p></div>
    <div class="season-banner">${s.emoji} <b>今は「${s.name}」。</b>${s.msg}<br>🔥は、この季節に増えやすいものです。</div>`;
  groups.forEach((g,gi)=>{
    const items=FOODQ.filter(f=>f.g===g);
    html+=`<div class="acc">
      <button class="acc-head"><span class="acc-t">${g}</span><span class="acc-meta"><span class="acc-count"></span><span class="acc-arr">▾</span></span></button>
      <div class="acc-body"><div class="chips">`+
      items.map(f=>`<button class="chip${s.ids.includes(f.id)?' season-hot':''}" data-fid="${f.id}"><span class="che">${pEsc(f.e)}</span>${f.t}${riskDots(f.r)}</button>`).join('')+
      `</div></div>
    </div>`;
  });
  html+=`<div class="grp" style="margin-top:14px;"><div class="chips"><button class="chip none-chip" id="foodNone"><span class="che">🙆</span>特に思い当たらない</button></div></div>`;
  html+=`<button class="next-btn" id="foodNext">つぎへ（薬の確認）</button>`;
  return html;
}
function updateAccCounts(){
  document.querySelectorAll('#seekBody [data-fid]').forEach(b=>{
   b.setAttribute('aria-pressed',String(b.classList.contains('on')));
   const f=foodFreq[b.dataset.fid];const note=b.querySelector('.frq')||document.createElement('small');
   note.className='frq';note.textContent=f===2?'毎日':f===1.5?'週3〜4回':f===1?'週1〜2回':'';b.appendChild(note)
  });
  document.querySelectorAll('#seekBody .acc').forEach(acc=>{
    const n=acc.querySelectorAll('.chip.on').length;
    const badge=acc.querySelector('.acc-count');
    if(n>0){badge.textContent=n+'個';badge.classList.add('show');}else{badge.classList.remove('show');}
  });
}
const medPlans={
 untimed:'薬の袋にある飲み方を薬剤師と確認する',late:'食事から時間がたった時の対応を薬剤師に聞く',forget:'薬袋の指示に合わせて、スマホのアラームを試す',lunch:'昼の薬を外で飲むときの持ち歩き方を相談する',out:'外食の前に、持参する薬を確認する',snack:'間食の時も薬が必要か、主治医に確認する',left:'余った薬の数を診察で伝える',hard:'飲みにくい薬を持参して、形や飲み方を相談する',which:'お薬手帳を見せて、リンの薬を確認する'
};
function stepResult(){
 const meds=MEDQ.filter(m=>medPick.has(m.id));
 const foods=[...foodPick].map(foodById).filter(Boolean).sort((a,b)=>b.pts*(foodFreq[b.id]||1)-a.pts*(foodFreq[a.id]||1));
 const data={meds:meds.map(m=>m.t),foods:foods.map(f=>({e:f.e,name:f.t,freq:foodFreq[f.id]===2?'ほぼ毎日':foodFreq[f.id]===1.5?'週3〜4回':foodFreq[f.id]===1?'週1〜2回':'頻度未記入',inorg:f.inorg})),ids:foods.map(f=>f.id),mid:meds.map(m=>m.id),mode:care,date:new Date().toLocaleDateString('ja-JP'),v:touched?state.curP:null};
 Store.set('staffDetails',JSON.stringify(data));Store.del('pctInorg');
 const z=touched?zoneOf(state.curP).mode:'wait';
 let out='<div class="ng-result"><h3>次の食事にできること</h3><p>'+(
 z==='low'?'今回は低めです。食事量を減らさず、食欲やお薬について相談しましょう。':
 z==='good'?'今回は目安の範囲内です。気に入った食べ方を続けるのも立派な目標です。':
 '選んだ内容から、暮らしに合う工夫を探しましょう。食事だけで原因は決められません。')+'</p></div>';
 if((care==='hd'||care==='pd')&&(z==='high'||z==='wait'))out+='<div class="ng-info"><strong>食事を楽しみながら、透析や薬を相談</strong>自分に必要な栄養をとりましょう。透析が十分にできているか確認し、それでもリンが高ければ薬で調整できることがあります。<button class="ng-line" onclick="parent.postMessage({act:&quot;clinic&quot;,where:&quot;dial&quot;},&quot;*&quot;)">透析とお薬の相談へ</button></div>';
 if(meds.length)out+='<div class="ng-info"><strong>お薬について確認</strong>'+meds.map(m=>'<div class="ng-row">'+medPlans[m.id]+'</div>').join('')+'<p>自己判断で薬を追加したり、中止したりせず、薬袋の指示に従いましょう。</p></div>';
 if(foods.length&&z==='low'){
 out+='<p class="ng-info">選んだ食品は診察用に記録しました。食事を減らす前に、食べられた量や体重の変化を相談しましょう。</p>';
 }else if(foods.length){
 out+='<h3 class="ng-h">選んだものごとの工夫</h3><p class="ng-note">項目を開くと、３つの案が出ます。気に入った案を押して目標にできます。</p>';
 out+=foods.map((f,i)=>'<details class="ng-swap" '+(i===0?'open':'')+'><summary>'+f.t+'</summary>'+ideas(f.id)+'</details>').join('');
 }else if(!meds.length){
 out+='<p class="ng-info">思い当たるものがなくても大丈夫です。食欲や体調、最近の検査結果を一緒に確認しましょう。</p>';
 }
 return out+'<button class="ng-go" id="pickGoal">自分に合う目標を選ぶ</button><button class="ng-line" data-go="meals">ほかの献立例も見る</button>'+guard+wishBox('seek')+'<button class="next-btn" id="toReport">スタッフに見せるまとめ</button><button class="ghost-btn" id="seekAgain">最初から振り返る</button>';
}

function bindSeek(){
  if(seekStep===1){
    document.querySelectorAll('#seekBody .acc-head').forEach(h=>{
      h.addEventListener('click',()=>{h.closest('.acc').classList.toggle('open');});
    });
    document.querySelectorAll('#seekBody .chip[data-fid]').forEach(ch=>{
      ch.addEventListener('click',()=>{
        const id=ch.dataset.fid;
        if (ch.classList.contains('on')) {
          // 2回目のタップ：頻度を変更する（取り消しはモーダル内の「選択をやめる」から）
          const fData = FOODQ.find(x=>x.id===id);
          document.getElementById('modalTitle').innerHTML = fData.e + ' ' + fData.t;
          window.currentFid = id;
          openFreqModal(foodFreq[id]||0);
        } else {
          // 1回目のタップ：頻度は未記入で選択。モーダルは出さない。
          foodPick.add(id);
          delete foodFreq[id];
          ch.classList.add('on');
          document.getElementById('foodNone').classList.remove('on');
          updateAccCounts();
        }
      });
    });
    document.getElementById('foodNone').addEventListener('click',e=>{
      foodPick.clear(); foodFreq={};
      document.querySelectorAll('#seekBody .chip[data-fid]').forEach(c=>c.classList.remove('on'));
      e.currentTarget.classList.toggle('on'); updateAccCounts();
    });
    document.getElementById('foodNext').addEventListener('click',()=>{seekStep=2;renderSeek();});
  } else if(seekStep===2){
    document.querySelectorAll('#seekBody .mrow').forEach(row=>{
      row.addEventListener('click',()=>{
        const id=row.dataset.mid;
        if(id==='none'){const was=row.classList.contains('on');medPick.clear();document.querySelectorAll('#seekBody .mrow').forEach(r=>r.classList.remove('on'));if(!was){row.classList.add('on');medPick.add(id)}return} medPick.delete('none');
        document.querySelector('#seekBody .mrow[data-mid="none"]').classList.remove('on');
        row.classList.toggle('on'); row.classList.contains('on')?medPick.add(id):medPick.delete(id);
      });
    });
    document.getElementById('medNext').addEventListener('click',()=>{seekStep=3;renderSeek();});
  } else {
    bindWish('seek');document.getElementById('pickGoal').onclick=()=>openGoalSelect();
    const sa=document.getElementById('seekAgain'); if(sa) sa.addEventListener('click',startSeek);
    const tg=document.getElementById('toReport'); if(tg) tg.addEventListener('click',()=>go('staff'));
    document.querySelectorAll('#seekBody [data-go]').forEach(el=>el.addEventListener('click',()=>go(el.dataset.go)));
  }
}

// モーダルのイベント設定
function openFreqModal(currentFreq){
  document.querySelectorAll('.modal-opts button[data-freq]').forEach(b=>{
    b.classList.toggle('on', parseFloat(b.dataset.freq)===currentFreq);
  });
  document.getElementById('freqModal').classList.add('active');
}
function closeFreqModal(){
  document.getElementById('freqModal').classList.remove('active');
}
document.querySelectorAll('.modal-opts button[data-freq]').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = window.currentFid;
    const freq = parseFloat(btn.dataset.freq);
    foodPick.add(id);
    foodFreq[id] = freq;
    const chipEl=document.querySelector(`.chip[data-fid="${id}"]`);
    if(chipEl) chipEl.classList.add('on');
    document.getElementById('foodNone').classList.remove('on');
    closeFreqModal();
    updateAccCounts();
  });
});
document.getElementById('modalRemove').addEventListener('click', () => {
  const id = window.currentFid;
  foodPick.delete(id);
  delete foodFreq[id];
  const chipEl=document.querySelector(`.chip[data-fid="${id}"]`);
  if(chipEl) chipEl.classList.remove('on');
  closeFreqModal();
  updateAccCounts();
});
document.getElementById('modalCancel').addEventListener('click', closeFreqModal);
document.getElementById('modalX').addEventListener('click', closeFreqModal);
document.getElementById('freqModal').addEventListener('click', (e)=>{
  if(e.target.id==='freqModal') closeFreqModal();  // 背景タップで閉じる
});
document.addEventListener('keydown', (e)=>{
  if(e.key==='Escape' && document.getElementById('freqModal').classList.contains('active')) closeFreqModal();
});

/* ===== goal select & page (提案型・個別対応版) ===== */
function hasSavedOptions(){
 try{const d=JSON.parse(Store.get('staffDetails')||'{}');return (d.ids||[]).length>0||(d.mid||[]).length>0}catch(e){return false}
}
function openGoalSelect(focusId='',option=-1){
 go('goal');
 let details={};try{details=JSON.parse(Store.get('staffDetails')||'{}')||{}}catch(e){}
 const foods=(focusId?[focusId]:Array.isArray(details.ids)?details.ids:[]).filter(id=>foodById(id)&&FOODINFO[id]);
 const meds=(!focusId&&Array.isArray(details.mid)?details.mid:[]).filter(id=>MEDQ.some(m=>m.id===id));
 const opts=[];
 if(!focusId&&(care==='hd'||care==='pd')&&(!touched||zoneOf(state.curP).mode==='high'))opts.push({text:'普段の食事を伝え、透析量やリンの薬について相談する',cat:'栄養を守るために'});
 if(!focusId&&touched&&zoneOf(state.curP).mode==='low')opts.push({text:'食事を減らさず、食欲や最近の体重をスタッフに伝える',cat:'食事と体調'});
 meds.forEach(id=>opts.push({text:medPlans[id],cat:'お薬の相談'}));
 if(focusId||!touched||zoneOf(state.curP).mode!=='low')foods.forEach(id=>FOODINFO[id].goals.forEach((g,i)=>opts.push({text:g,cat:foodById(id).t,picked:id===focusId&&i===option})));
 opts.push({text:'好きな食事を続けるために、1食の写真を持って相談する',cat:'相談'},{text:'前回と今回の検査結果を一緒に確認する',cat:'続けること'});
 const body=document.getElementById('goalBody');
 body.innerHTML='<h3 class="ng-h">試してみたいことを１つ</h3><p class="ng-lead">選んだ目標を、次の診察で見せられます。あとから変更もできます。</p>'+
 '<div id="goalOpts">'+opts.map((g,i)=>'<button class="goal-opt" data-g="'+i+'" aria-pressed="false"><span class="gradio"></span><span style="flex:1"><span class="goal-source">'+g.cat+'</span>'+g.text+'</span></button>').join('')+'</div>'+
 '<div class="ng-choose"><button class="next-btn" id="saveGoal" disabled>この目標を保存する</button></div><button class="ghost-btn" onclick="go(\'meals\')">献立例を見に行く</button>';
 const save=body.querySelector('#saveGoal');
 let choice=null;
 body.querySelectorAll('.goal-opt').forEach(b=>b.onclick=()=>{
   body.querySelectorAll('.goal-opt').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',String(x===b))});
   choice=opts[+b.dataset.g];save.disabled=false;
 });
 const start=opts.findIndex(o=>o.picked);if(start>=0)body.querySelectorAll('.goal-opt')[start].click();
 save.onclick=()=>{
  if(!choice)return;
  Store.set('goal',choice.text);Store.set('goalDate',new Date().toLocaleDateString('ja-JP'));Store.set('goalBaseP',touched?String(state.curP):'');
  Store.del('goalDone');Store.del('goalTrouble');renderGoalPage();window.scrollTo(0,0)
 }
}

function renderGoalPage(){
  const g=Store.get('goal'), gd=Store.get('goalDate');
  const doneSaved=Store.get('goalDone'), troubleSaved=Store.get('goalTrouble');
  const body=document.getElementById('goalBody');
  if(!g){
    body.innerHTML='<div class="ng-info">目標はあとから変えられます。まずは気になる食事やお薬を選んでみましょう。</div><button class="ng-go" onclick="openGoalSelect()">'+(hasSavedOptions()?'前回の振り返りから目標を選ぶ':'記録や相談を目標にする')+'</button><button class="ng-line" onclick="go(\'meals\')">献立例から選ぶ</button><button class="ng-line" onclick="go(\'seek\')">食事とお薬を振り返る</button>';
    return;
  }
  const DONE=['ほぼ毎日できた','半分くらいできた','少しできた','これから試したい'];
  const TROUBLE=['外食・行事で薬を持っていけなかった','昼の薬を忘れた','好きなものを我慢しづらかった','薬が飲みにくかった','特になし'];
  body.innerHTML=`
    <button class="next-btn" data-go="staff" style="margin-bottom:14px;">📋 スタッフに見せる画面</button>
    <div class="share-card">
      <div class="gl">${gd?pEsc(gd)+' に決めた':''} 今月の目標</div>
      <div class="gv">「${pEsc(g)}」</div>
      <p>1か月だけ試してみましょう。完ぺきでなくて大丈夫。できた日が増えれば十分です。</p>
    </div>
    <div class="panel" style="margin-top:14px;">
      <h3>📋 ふりかえり（次の受診で）</h3>
      <p class="pt">この1か月、どれくらいできましたか？</p>
      <div style="margin-top:8px;">
        ${DONE.map(t=>`<div class="mrow good${doneSaved===t?' on':''}" data-done="${t}"><div class="mb">✓</div><div class="mt">${t}</div></div>`).join('')}
      </div>
      <p class="pt" style="margin-top:14px;">困ったことは？（あれば1つ）</p>
      <div class="chips" style="margin-top:6px;">
        ${TROUBLE.map(t=>`<button class="chip${troubleSaved===t?' on':''}" data-trouble="${t}">${t}</button>`).join('')}
      </div>
      <p class="pt" style="margin-top:12px;">※ 次の採血の値は、ホームで入力すると確認できます。</p>
    </div>
    <button class="ghost-btn" onclick="startSeek();go('seek')">食事とお薬をもう一度振り返る</button>
    <button class="ng-line" onclick="openGoalSelect()">別の目標を選ぶ</button><button class="ghost-btn" id="resetGoal" style="margin-top:8px;color:var(--muted);text-decoration:underline;">この目標をリセットする</button>`;
  body.querySelectorAll('[data-done]').forEach(r=>r.addEventListener('click',()=>{
    body.querySelectorAll('[data-done]').forEach(x=>x.classList.remove('on')); r.classList.add('on'); Store.set('goalDone',r.dataset.done);
  }));
  body.querySelectorAll('[data-trouble]').forEach(c=>c.addEventListener('click',()=>{
    body.querySelectorAll('[data-trouble]').forEach(x=>x.classList.remove('on')); c.classList.add('on'); Store.set('goalTrouble',c.dataset.trouble);
  }));
  const rg=document.getElementById('resetGoal'); if(rg) rg.addEventListener('click',()=>{['goal','goalDate','goalBaseP','goalDone','goalTrouble'].forEach(k=>Store.del(k));renderGoalPage();});
  body.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',()=>go(el.dataset.go)));
}

/* ===== staff summary ===== */
function renderStaff(){
  const cur=touched?state.curP:parseFloat(Store.get('sumCur'));
  const goal=Store.get('goal'), gd=Store.get('goalDate');
  
  // スタッフ向け詳細データを取得
  const detailsStr = Store.get('staffDetails');
  let details = { meds: [], foods: [] };
  if(detailsStr){
    try{
      const parsed = JSON.parse(detailsStr);
      if(parsed && Array.isArray(parsed.meds) && Array.isArray(parsed.foods)){details = parsed;details.foods=details.foods.filter(f=>f&&typeof f==='object')}
    }catch(e){
      Store.del('staffDetails');
    }
  }


  const body=document.getElementById('staffBody');
  const wish=Store.get('wish');
  if(!wish && isNaN(cur) && details.meds.length === 0 && details.foods.length === 0 && !goal){
    body.innerHTML=`<div class="empty">まだ見せる内容がありません。<br>「食事とお薬を振り返る」をすると、<br>ここに1枚のまとめが作られます。</div>
      <button class="next-btn" data-go="seek">食事とお薬を振り返る</button>`;
    body.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',()=>go(el.dataset.go)));
    return;
  }
  let pinfo='';
  if(Number.isFinite(cur)){
    const z=touched?zoneOf(cur):{cls:"zone-none"};
    pinfo=`<div class="ssrow"><div class="sslabel">リンの値　${pEsc(Store.get("sumDate"))}</div>
      <div class="ssval"><span class="cur ${z.cls}">${touched?"今回":"保存値"} ${fmtLab(cur)}</span><span class="u">mg/dL</span></div></div>`;
  }
  
  let clist = '';
  if (details.meds && details.meds.length > 0) {
      clist += `<div class="ssrow"><div class="sslabel" style="color:var(--high);">💊 お薬の相談</div>
        <ul class="ss-list">${details.meds.map(m => `<li>${pEsc(m)}</li>`).join('')}</ul>
      </div>`;
  }
  if (details.foods && details.foods.length > 0) {
      clist += `<div class="ssrow"><div class="sslabel">🍽️ 選んだ食品・生活の変化</div>
        <ul class="ss-list-food">
          ${details.foods.map(f => `<li><span class="fname">${pEsc(f.e)} ${pEsc(f.name)}</span><span class="fmeta">${f.inorg?'<span class="kt-small">添加リンの可能性</span>':''}<span class="freq">${pEsc(f.freq)}</span></span></li>`).join('')}
        </ul>
      </div>`;
  }
  if (!clist) {
      clist = `<div class="ssrow"><div class="sslabel">振り返り</div><p style="font-size:14px;color:var(--muted);margin:0;">今回は選択がありません。</p></div>`;
  }

  const gbox=goal?`<div class="ssrow"><div class="sslabel">今月の目標　${pEsc(gd)}</div><div class="ssgoal">${pEsc(goal)}</div></div>`:'';
  const done=Store.get('goalDone'), trouble=Store.get('goalTrouble');
  const dbox=done?`<div class="ssrow"><div class="sslabel">目標の実行度</div><div class="ssval" style="font-size:16px;">${pEsc(done)}</div></div>`:'';
  const tbox=(trouble && trouble!=='特になし')?`<div class="ssrow"><div class="sslabel">困ったこと</div><div class="ssval" style="font-size:15px;font-weight:500;">${pEsc(trouble)}</div></div>`:'';
  body.innerHTML=`
    <div class="staff-sheet">
      <div class="sheet-head"><span>リンのまとめ</span><span class="sheet-date">${new Date().toLocaleDateString('ja-JP')}</span></div>
      <div class="ssrow">${careNames[care]||'治療区分は未選択'}</div>
      ${pinfo}${wish?'<div class="ssrow"><div class="sslabel">これからも食べたいもの</div><div class="ssgoal">'+pEsc(wish)+'</div></div>':''}${gbox}${dbox}${tbox}
      ${details.date?'<p class="ng-note">振り返り日 '+pEsc(details.date)+'　'+(careNames[details.mode]||'')+'</p>':''}${clist}
      <div class="sheet-foot">この画面を見せて、いっしょに相談させてください。</div>
    </div>
    <div class="staff-actions"><button class="ng-line" onclick="go('meals');document.getElementById('favorite-meal').focus()">食べたい料理を記入・変更する</button>
      <p class="staff-share-callout">写真には検査値や目標も含まれます。保存先をご確認ください。</p>
      <button class="ng-line" onclick="openGoalSelect()">目標を選ぶ・変更する</button><button class="save-img-btn" id="staffSaveImg"><span>📷</span><span>写真に保存する</span></button>
      <button class="ghost-btn" onclick="window.print()">🖨️ 印刷する</button>
      <button class="ghost-btn" id="staffSeekAgain">もう一度振り返る</button>
    </div>`;
  body.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',()=>go(el.dataset.go)));
  const ssa=body.querySelector('#staffSeekAgain'); if(ssa) ssa.addEventListener('click',()=>{ startSeek(); go('seek'); });
  const ssi=body.querySelector('#staffSaveImg'); if(ssi) ssi.addEventListener('click',saveStaffImage);
}

/* 画面のまとめを画像として保存（スマホなら共有シートから「写真に保存」できる） */
async function saveStaffImage(){
  const btn=document.getElementById('staffSaveImg');
  const target=document.querySelector('.staff-sheet');
  if(!target || typeof html2canvas==='undefined'){
    alert('画像の準備ができませんでした。少し待ってから、もう一度お試しください。');
    return;
  }
  const orig=btn.innerHTML;
  btn.disabled=true; btn.innerHTML='<span>📷</span><span>画像を作っています…</span>';
  try{
    const canvas=await html2canvas(target,{scale:2,backgroundColor:'#ffffff'});
    const fileName=`リンのまとめ_${new Date().toLocaleDateString('ja-JP').replace(/\//g,'-')}.png`;
    const blob=await new Promise(res=>canvas.toBlob(res,'image/png'));
    if(!blob) throw new Error('blob failed');
    // スマホ（共有シート対応）なら「写真に保存」を選べる共有メニューを開く
    if(navigator.canShare && navigator.canShare({files:[new File([blob],fileName,{type:'image/png'})]})){
      const file=new File([blob],fileName,{type:'image/png'});
      await navigator.share({files:[file],title:'リンのまとめ'});
    } else {
      // 共有シートが使えない場合は、そのままダウンロード（保存）する
      const url=URL.createObjectURL(blob);
      const a=document.createElement('a');
      a.href=url; a.download=fileName;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(()=>URL.revokeObjectURL(url),3000);
    }
  }catch(e){
    if(e && e.name!=='AbortError'){
      alert('画像の保存に失敗しました。お手数ですが、画面のスクリーンショットでも代用できます。');
    }
  }finally{
    btn.disabled=false; btn.innerHTML=orig;
  }
}

/* ===== food signal (tappable, with swaps) ===== */
const SIG={
  red:{head:'赤　原材料を確認',sub:'添加リンを含む商品があり、毎日だと上がりやすい',
    msg:'「リン酸塩」などの表示を、よく買う商品同士で比べてみましょう。',
    extra:'<div class="label-tip">🏷️ 「リン酸」「リン酸塩」「ポリリン酸」「ピロリン酸」などは添加リンの表示です。「pH調整剤・乳化剤・膨張剤」だけでは、リンを含むか判断できません。</div>',
    items:[
      {n:'ハム・ウインナー',e:'🍖',why:'商品によって添加リンを含み、塩分も多め',swap:'卵・焼き魚・鶏肉に'},
      {n:'ベーコン',e:'🥓',why:'商品によって添加リンを含む加工肉',swap:'卵・鶏肉に'},
      {n:'ちくわ・かまぼこ',e:'🍢',why:'商品によってつなぎなどに添加リンを含む',swap:'おでんの卵・白身魚のしょうが蒸しに'},
      {n:'さつま揚げ',e:'🍥',why:'商品によって添加リンを含む練り物',swap:'焼き魚・煮魚に'},
      {n:'カップ麺',e:'🍜',why:'商品によって麺・具・スープに添加リン。塩分も多め',swap:'鶏とねぎのうどんや、卵とキャベツの焼きうどんに'},
      {n:'コーラ',e:'🥤',why:'商品によってリン酸を含み、吸収されやすい',swap:'お茶・水に'},
      {n:'プロセスチーズ',e:'🧀',why:'商品によって乳化剤にリン酸塩を含む',swap:'量と回数を少し見直す'},
      {n:'コンビニ加工食品',e:'🍱',why:'ハム・練り物・チーズが多くなりがち',swap:'焼き魚のお弁当や、卵サンドと野菜の小鉢に'}
    ]},
  yellow:{head:'黄：量と回数に注意',sub:'いつも食べている量と頻度を確認',
    msg:'頻度や量が自分に合っているか、栄養士と確認しましょう。',
    items:[
      {n:'牛乳・ヨーグルト',e:'🥛',why:'リンが多め（体に良い面もある）',swap:'量・回数を少し減らす'},
      {n:'卵',e:'🥚',why:'良い栄養源。食べすぎだけ注意',swap:'ゆで卵や卵焼きに。量は個別の指示に沿って'},
      {n:'たらこ・魚卵',e:'🍣',why:'魚卵はリンが多め',swap:'毎日は避ける'},
      {n:'小魚',e:'🐟',why:'骨ごと＝リン・カルシウム多め',swap:'回数を減らす'},
      {n:'納豆・豆',e:'🫘',why:'植物リンは吸収されにくいが量に注意',swap:'自分の目安を確認'},
      {n:'ナッツ',e:'🥜',why:'リン・カリウム・脂質が多め',swap:'毎日は避ける'},
      {n:'菓子パン・お菓子',e:'🍩',why:'少しずつでも毎日だと積み重なる',swap:'朝食なら卵サンド、おやつなら小さなカステラなども候補'},
      {n:'外食',e:'🍽️',why:'加工食品が増え、薬も忘れやすい',swap:'薬を持参／汁を残す'}
    ]},
  blue:{head:'青：減らしすぎないで',sub:'体を作る、大切な食品',
    msg:'リンが気になっても、<b>自己判断で減らしすぎないこと</b>。加工食品・飲み物の選び方や薬の飲み方を確認しましょう。',
    items:[
      {n:'肉',e:'🥩',why:'体を作る大切なタンパク質',swap:null},
      {n:'魚',e:'🐟',why:'良いタンパク源。なるべく加工前のものを',swap:null},
      {n:'卵',e:'🥚',why:'手軽で良いタンパク源',swap:null},
      {n:'豆腐',e:'🍲',why:'植物リンは吸収されにくい',swap:null},
      {n:'主菜と副菜',e:'🍽️',why:'バランスよく食べるのが基本',swap:null}
    ]}
};
function sigCard(c){
  const s=SIG[c];
  return `<div class="signal ${c}">
    <div class="sh"><span class="dot"></span><h3>${s.head}</h3></div>
    <p class="sl">${s.sub}</p>
    <div class="foods">${s.items.map((it,i)=>`<button class="ftag tap" data-c="${c}" data-i="${i}"><span>${it.e}</span> ${it.n}</button>`).join('')}</div>
    <div class="sig-tip" data-tip></div>
    ${s.extra||''}
    <div class="msg">${s.msg}</div>
  </div>`;
}
function renderSignal(){
  const body=document.getElementById('signalBody');
  body.innerHTML=`
    <p class="lead">「全部だめ」ではありません。色は選ぶときの参考です。<b>食べものをタップ</b>すると「かわりに何を選ぶ？」が出ます。</p>
    <div class="sig-legend"><div class="tl"><i class="r"></i><i class="y"></i><i class="b"></i></div>
      <p>よく買うものを選んで、<b>できそうな工夫</b>を見つけましょう。</p></div>
    <button class="ng-line" onclick="go('meals')">場面別の献立を見る</button>${sigCard('red')}${sigCard('yellow')}${sigCard('blue')}`;
  body.querySelectorAll('.ftag.tap').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const c=btn.dataset.c, it=SIG[c].items[+btn.dataset.i];
      const parent=btn.closest('.signal');
      parent.querySelectorAll('.ftag.tap').forEach(b=>b.classList.remove('on'));
      btn.classList.add('on');
      const id=({red:['ham','bacon','chikuwa','satsuma','cup','cola','cheese','conbini'],yellow:['milk','','roe','small','','nuts','pan','eatout']})[c]?.[+btn.dataset.i];
      const sw=id?ideas(id):it.swap?`<span class="sw${c==='blue'?' blue':''}">→ かわりに ${it.swap}</span>`:`<span class="sw blue">決めた量を大切にしましょう</span>`;
      parent.querySelector('[data-tip]').innerHTML=`<div class="tipbox"><span class="tt">${it.e} ${it.n}</span><span>${it.why}</span>${sw}</div>`;parent.querySelector('[data-tip]').scrollIntoView({block:"nearest"});
    });
  });
}

/* ===== quiz : 全5ステージ・各5問・合計25問 ===== */
const QUIZ_STAGES=[
{title:'まず見つけよう！かくれリン入門',
 summary:'肉・魚・卵を全部減らすのではなく、まず加工食品のかくれリンを探す。',
 questions:[
  {q:'添加リンが入っている可能性が高いのはどっち？',key:'可能性が高い',   a:{e:'🧀',label:'プロセスチーズ',reveal:'添加リンの可能性'},b:{e:'🥛',label:'牛乳',reveal:'自然のリン'},win:'a',
   cat:'乳化剤の罠',
   explain:'牛乳にも自然のリンは含まれています。一方、プロセスチーズには、チーズを均一になじませる目的で、商品によってリン酸塩を含む乳化剤が使われることがあります。食べてはいけないわけではありませんが、量や回数、原材料表示を確認しましょう。',
   note:{label:'ひとこと',text:'「チーズ＝全部ダメ」ではなく、種類と表示を見るのがコツ。'}},
  {q:'添加リンを避けやすいのはどっち？',key:'避けやすい',   a:{e:'🍖',label:'ハム',reveal:'添加リンの可能性'},b:{e:'🍗',label:'自宅で焼いた鶏むね肉',reveal:'自然のリン'},win:'b',
   cat:'加工肉の添加リン',
   explain:'鶏むね肉とハムは、どちらもたんぱく質を含みます。ただし、ハムには食感や保水性をよくするため、商品によってリン酸塩が使われています。加工されていない肉を自宅で調理すると、添加リンを避けやすくなります。',
   note:{label:'ひとこと',text:'ハムを選ぶときは、原材料欄の「リン酸塩」を確認。'}},
  {q:'リンの面で、より注意したい飲み物はどっち？',key:'より注意したい',   a:{e:'🥤',label:'コーラ',reveal:'リン酸入り'},b:{e:'🍵',label:'水・無糖のお茶',reveal:'リンなし'},win:'a',
   cat:'飲み物の罠',
   explain:'コーラなどの一部の清涼飲料には、酸味料としてリン酸が使われています。飲み物に含まれる添加リンは吸収されやすく、食事以外から毎日積み重なりやすいのが特徴です。水や無糖のお茶を基本にすると、添加リンを減らしやすくなります。',
   note:{label:'ひとこと',text:'飲み物は毎日のことなので、変更効果が大きい。'}},
  {q:'添加リンが重なりやすいのはどっち？',key:'重なりやすい',   a:{e:'🍜',label:'カップ麺',reveal:'添加リンの可能性'},b:{e:'🍜',label:'手作りの鶏うどん',reveal:'少なめ'},win:'a',
   cat:'手軽さの代償',
   explain:'カップ麺は、麺・具・調味料など複数の加工原料からできています。商品によっては、それぞれにリン酸塩などが使われる可能性があります。鶏肉とねぎ、原材料のシンプルなうどんなら具材を自分で選べます。汁は残しましょう。',
   note:{label:'ひとこと',text:'加工された材料が重なるほど、かくれリンも見えにくくなる。'}},
  {q:'魚を食べるなら、添加リンを避けやすいのはどっち？',key:'避けやすい',   a:{e:'🐟',label:'焼き魚',reveal:'自然のリン'},b:{e:'🍢',label:'ちくわ・かまぼこ',reveal:'添加リンの可能性'},win:'a',
   cat:'魚だから安心？',
   explain:'どちらも魚から作られますが、ちくわやかまぼこなどの練り物には、商品によってリン酸塩が使われます。魚の切り身を焼いたものは自然のリンを含みますが、良質なたんぱく源でもあります。リンが高いから魚そのものを減らすのではなく、まず加工度の高い食品を見直しましょう。'}
 ]},
{title:'朝ごはん・軽食のかくれリン',
 summary:'朝食は「何種類の加工食品が重なっているか」を見る。',
 questions:[
  {q:'添加リンを避けやすい朝食はどっち？',key:'避けやすい',   a:{e:'🍞',label:'食パンと目玉焼き',reveal:'少なめ'},b:{e:'🥐',label:'クリーム入りの菓子パン',reveal:'添加リンの可能性'},win:'a',
   cat:'朝食の見極め',
   explain:'菓子パンには、パン生地、クリーム、チョコ、加工油脂など、複数の加工原料が使われています。商品によっては膨張剤や乳化剤などにリン化合物を含む場合があります。食パンと卵のように、材料が比較的シンプルな方が添加リンを避けやすくなります。',
   note:{label:'注意',text:'食パンにも商品差があるため、必ずしもゼロではありません。'}},
  {q:'添加リンが重なりやすいのはどっち？',key:'重なりやすい',   a:{e:'🍚',label:'ご飯と納豆',reveal:'吸収されにくい'},b:{e:'🥪',label:'ハムチーズトースト',reveal:'添加リンの可能性'},win:'b',
   cat:'重なる添加リン',
   explain:'ハムとプロセスチーズには、それぞれ商品によってリン酸塩が使われることがあります。納豆にもリンは含まれますが、植物性リンはフィチン酸と結びついているため、添加リンや多くの動物性リンより吸収されにくい傾向があります。',
   note:{label:'注意',text:'納豆はカリウムを含みます。また、ワーファリン内服中の方は原則として避ける必要があります。'}},
  {q:'添加リンを避けやすいのはどっち？',key:'避けやすい',   a:{e:'🥚',label:'ゆで卵',reveal:'自然のリン'},b:{e:'🌭',label:'ウインナー',reveal:'添加リンの可能性'},win:'a',
   cat:'卵は優等生',
   explain:'卵には自然のリンが含まれますが、体を作る良質なたんぱく源です。ウインナーには、商品によって保水性や食感をよくするリン酸塩が使われています。リンを減らすために卵をやめるより、まず加工肉の種類や回数を見直しましょう。',
   note:{label:'ひとこと',text:'卵の中でも、特に卵白は高たんぱく・低リンです。'}},
  {q:'原材料表示をより確認したいのはどっち？',key:'より確認したい',   a:{e:'🥛',label:'普通の牛乳',reveal:'自然のリン'},b:{e:'☕',label:'乳飲料・加工されたコーヒー飲料',reveal:'確認が必要'},win:'b',
   cat:'飲料の見えにくさ',
   explain:'牛乳にも自然のリンは含まれます。一方、加工された乳飲料やコーヒー飲料では、商品によって乳化剤や安定剤などが使われ、リン化合物を含む可能性があります。商品名だけで判断せず、原材料表示を確認することが大切です。',
   note:{label:'注意',text:'「乳化剤」と書いてあるだけでは、必ずリンを含むとは断定できません。'}},
  {q:'添加リンが重なりやすいのはどっち？',key:'重なりやすい',   a:{e:'🥪',label:'手作りの卵サンド',reveal:'少なめ'},b:{e:'🥖',label:'ハム・チーズ入りの惣菜パン',reveal:'添加リンの可能性'},win:'b',
   cat:'重なる加工食品',
   explain:'惣菜パンでは、パン生地に加えて、ハム、チーズ、ソースなどの加工食品が重なります。それぞれの商品に添加リンが含まれる可能性があり、全体のリン負荷が見えにくくなります。手作りの卵サンドなら、パンや具の原材料を自分で選べます。'}
 ]},
{title:'コンビニ・外食で選んでみよう',
 summary:'外食やコンビニでは、「肉や魚の形が残っている料理」を選ぶと分かりやすい。',
 questions:[
  {q:'添加リンを避けやすい肉料理はどっち？',key:'避けやすい',   a:{e:'🐓',label:'塩味の焼き鳥',reveal:'少なめ'},b:{e:'🍗',label:'チキンナゲット',reveal:'添加リンの可能性'},win:'a',
   cat:'成形肉に注意',
   explain:'チキンナゲットは肉を細かく加工して成形した食品で、商品によってリン酸塩などが使われます。肉の形が残っている焼き鳥の方が、一般には添加リンを避けやすい選択です。',
   note:{label:'注意',text:'焼き鳥でも、加工肉や味付き加工品を使った商品では添加物が入る場合があります。'}},
  {q:'添加リンが重なりやすいのはどっち？',key:'重なりやすい',   a:{e:'🍙',label:'焼き鮭のおにぎり',reveal:'自然のリン'},b:{e:'🥪',label:'ハムチーズサンド',reveal:'添加リンの可能性'},win:'b',
   cat:'コンビニの定番対決',
   explain:'ハムとプロセスチーズは、どちらも商品によってリン酸塩が使われます。焼き鮭にも自然のリンはありますが、魚由来のたんぱく質も取れます。食品のリン含有量だけでなく、添加リンの有無と栄養価を一緒に考えましょう。'},
  {q:'添加リンを避けやすいのはどっち？',key:'避けやすい',   a:{e:'🥢',label:'ざるそば',reveal:'少なめ'},b:{e:'🥡',label:'カップ焼きそば',reveal:'添加リンの可能性'},win:'a',
   cat:'麺類対決',
   explain:'カップ焼きそばは、麺、ソース、具材など複数の加工原料で構成されています。商品によってリン酸塩が使われる可能性があります。ざるそばにも自然のリンは含まれますが、加工度は比較的低く、材料も把握しやすい食品です。',
   note:{label:'注意',text:'リン以外では、どちらも塩分や食べる量に注意が必要です。'}},
  {q:'魚料理として、添加リンを避けやすいのはどっち？',key:'避けやすい',   a:{e:'🍣',label:'刺身',reveal:'自然のリン'},b:{e:'🍢',label:'練り物中心のおでん',reveal:'添加リンの可能性'},win:'a',
   cat:'おでんの落とし穴',
   explain:'おでんのちくわ、はんぺん、さつま揚げなどは加工された練り物です。商品によってリン酸塩が使われています。刺身は自然のリンを含みますが、加工されていない魚のたんぱく源です。',
   note:{label:'注意',text:'おでんはリンだけでなく、塩分や水分摂取にも注意が必要です。'}},
  {q:'添加リンを避けやすいのはどっち？',key:'避けやすい',   a:{e:'🧑\u200d🍳',label:'ひき肉から自宅で作ったハンバーグ',reveal:'少なめ'},b:{e:'🛒',label:'市販の成形ハンバーグ',reveal:'添加リンの可能性'},win:'a',
   cat:'成形肉のからくり',
   explain:'市販の成形肉には、食感や保水性を整える目的で、商品によってリン酸塩が使われます。自宅で肉、玉ねぎ、卵などから作れば、何が入っているか把握できます。',
   note:{label:'ひとこと',text:'「手作りだから低リン」ではなく、添加物を把握しやすいのが利点。'}}
 ]},
{title:'原材料表示を見ぬけ！',
 summary:'確実なのは、「リン」「リン酸」「リン酸塩」という文字を探すこと。',
 questions:[
  {q:'添加リンが入っていると、より確実に判断できるのはどっち？',key:'より確実に判断できる',   a:{e:'🏷️',label:'原材料に「リン酸塩（Na）」と書かれている',reveal:'添加リン確定'},b:{e:'🏷️',label:'「調味料」とだけ書かれている',reveal:'断定できない'},win:'a',
   cat:'表示の基本',
   explain:'「リン酸」「リン酸塩」「ポリリン酸」「ピロリン酸」など、リンを示す名称が書かれていれば、添加リンが含まれていると判断できます。'},
  {q:'添加リンが入っていると、より確実に判断できるのはどっち？',key:'より確実に判断できる',   a:{e:'🏷️',label:'豚肉、食塩、香辛料',reveal:'添加リンなし'},b:{e:'🏷️',label:'豚肉、食塩、リン酸塩（Na）、香辛料',reveal:'添加リン確定'},win:'b',
   cat:'原材料を比べる',
   explain:'同じ肉製品でも、原材料欄に「リン酸塩」と書かれている商品には添加リンが含まれています。食品名やパッケージの印象より、裏面の原材料表示を確認しましょう。'},
  {q:'添加リンが入っていると、より確実に判断できるのはどっち？',key:'より確実に判断できる',   a:{e:'🏷️',label:'水、茶葉',reveal:'添加リンなし'},b:{e:'🏷️',label:'果糖ぶどう糖液糖、香料、リン酸',reveal:'添加リン確定'},win:'b',
   cat:'飲み物の原材料',
   explain:'飲み物でも、原材料に「リン酸」と書かれていれば添加リンを含みます。水や茶葉だけで作られた無糖茶は、添加リンを避けやすい飲み物です。'},
  {q:'添加リンが入っていると、より確実に判断できるのはどっち？',key:'より確実に判断できる',   a:{e:'🏷️',label:'pH調整剤',reveal:'断定できない'},b:{e:'🏷️',label:'リン酸塩（Na）',reveal:'添加リン確定'},win:'b',
   cat:'pH調整剤の正体',
   explain:'「リン酸塩」と書かれていれば、添加リンが入っていることが分かります。一方、「pH調整剤」にはリン化合物を使う場合もありますが、リンを含まないものもあり、表示だけでは断定できません。',
   note:{label:'大事なポイント',text:'「pH調整剤＝必ずリン」ではない。'}},
  {q:'添加リンを避けるために、より確実な確認方法はどっち？',key:'より確実な確認方法',   a:{e:'🏷️',label:'「無塩せき」と書いてあるかだけを見る',reveal:'保証にならない'},b:{e:'🏷️',label:'原材料欄に「リン酸塩」がないかを見る',reveal:'確実な確認方法'},win:'b',
   cat:'「無塩せき」の誤解',
   explain:'「無塩せき」は、主に発色剤を使わずに製造したことを示す言葉です。リン酸塩を使用していないことまで保証する表示ではありません。添加リンを避けたいときは、「無塩せき」という言葉だけで判断せず、原材料欄を確認しましょう。'}
 ]},
{title:'かくれリン実践マスター',
 summary:'たんぱく質を守りながら、添加リンだけを賢く減らす。',
 questions:[
  {q:'高たんぱくでも、原材料表示を確認したいのはどっち？',key:'確認したい',   a:{e:'🍗',label:'生の鶏むね肉を自宅で調理',reveal:'少なめ'},b:{e:'📦',label:'市販のサラダチキン',reveal:'確認が必要'},win:'b',
   cat:'高たんぱくの誤解',
   explain:'サラダチキンは手軽な高たんぱく食品ですが、商品によってリン酸塩などが使われる場合があります。「高たんぱく」と書かれていても、必ず低リンとは限りません。原材料が鶏肉、食塩、香辛料などのシンプルな商品を選びましょう。'},
  {q:'添加リンを避けやすい魚の食べ方はどっち？',key:'避けやすい',   a:{e:'🐟',label:'魚の切り身を焼く',reveal:'自然のリン'},b:{e:'🌭',label:'魚肉ソーセージ',reveal:'添加リンの可能性'},win:'a',
   cat:'魚の加工度',
   explain:'魚肉ソーセージは魚から作られますが、加工食品です。商品によってリン酸塩が使われます。魚そのものに近い切り身の方が、添加リンを避けやすくなります。'},
  {q:'リンを気にするとき、先に見直したいのはどっち？',key:'先に見直したい',   a:{e:'🥚',label:'普通の卵を1個食べること',reveal:'自然のリン'},b:{e:'🌭',label:'ハムやウインナーを毎日食べること',reveal:'積み重なる添加リン'},win:'b',
   cat:'優先順位を考える',
   explain:'卵にも自然のリンは含まれますが、良質なたんぱく質を取れます。一方、ハムやウインナーを毎日食べると、商品によっては吸収されやすい添加リンが積み重なります。卵をすぐ禁止するのではなく、まず加工肉の頻度と原材料を確認しましょう。'},
  {q:'添加リンの面で、より注意したいのはどっち？',key:'より注意したい',   a:{e:'🥜',label:'無塩ナッツを少量',reveal:'吸収されにくい'},b:{e:'🧀',label:'プロセスチーズを毎日',reveal:'添加リンの可能性'},win:'b',
   cat:'植物性リンの実力',
   explain:'ナッツにもリンは多く含まれますが、植物性リンはフィチン酸と結びついているため、比較的吸収されにくい特徴があります。プロセスチーズには自然のリンに加えて、商品によってリン酸塩が使われます。ただし、ナッツはカリウムやエネルギーも多いため、好きなだけ食べてよいという意味ではありません。',
   note:{label:'表現上のポイント',text:'「ナッツは低リン」ではなく、「表示されているリン量のすべてが同じように吸収されるわけではない」と伝えます。'}},
  {q:'リン対策として、やってはいけない間違いはどっち？',key:'やってはいけない',   a:{e:'🚫',label:'肉や魚をすべて減らす',reveal:'やってはいけない'},b:{e:'🔍',label:'加工食品や添加リンを見直す',reveal:'正しい見直し方'},win:'a',
   cat:'最後の心得',
   explain:'リンを気にして、肉、魚、卵などを必要以上に減らすと、たんぱく質不足や筋肉量の低下につながります。まず見直したいのは、リン酸塩を含む加工食品や飲み物、そしてリンの薬を決められたタイミングで飲めているかです。体を作る食品は必要な量を食べながら、吸収されやすい添加リンを減らしましょう。'}
 ]}
];
const QUIZ_TOTAL_STAGES=5, QUIZ_Q_PER_STAGE=5;
let curStageIdx=0, qIdx=0, stageScore=0, answered=false;

/* ===== 進捗の保存（ステージごとのクリア状況・スコア） ===== */
function getQuizProgress(){
  try{
    const raw=Store.get('quizProgress');
    if(raw){
      const p=JSON.parse(raw);
      if(p && Array.isArray(p.completed) && Array.isArray(p.scores) && p.completed.length===QUIZ_TOTAL_STAGES) return p;
    }
  }catch(e){}
  return {completed:Array(QUIZ_TOTAL_STAGES).fill(false), scores:Array(QUIZ_TOTAL_STAGES).fill(0)};
}
function saveQuizProgress(p){ Store.set('quizProgress', JSON.stringify(p)); }
function allStagesDone(p){ return p.completed.every(Boolean); }

/* 問題文の中の「避けやすい」「重なりやすい」などの方向を示す言葉を強調し、
   問いの意味（良い方を選ぶ／注意すべき方を選ぶ）を読み間違えにくくする */
function highlightKey(text,key){
  if(!key) return text;
  const i=text.indexOf(key);
  if(i<0) return text;
  return text.slice(0,i)+'<span class="qkey">'+key+'</span>'+text.slice(i+key.length);
}

/* くらべるクイズに入ったら、まずステージ一覧（マップ）を表示。
   一気に25問やらなくても、1ステージ（5問・約2分）だけで終えて、続きは後からでOKにする。 */
function startQuiz(){ renderQuizMap(); }

function renderQuizMap(){
  const prog=getQuizProgress();
  const doneCount=prog.completed.filter(Boolean).length;
  const totalScore=prog.scores.reduce((a,b)=>a+b,0);
  const body=document.getElementById('quizBody');
  body.innerHTML=`
    <p class="lead">5問ずつ、5つのステージに分かれています。<b>今日は1ステージだけでも大丈夫</b>。続きはいつでも、ここから始められます。</p>
    ${doneCount>0?`<div class="quiz-overall">これまでの正解：<b>${totalScore} / ${doneCount*QUIZ_Q_PER_STAGE}問</b>　（${doneCount} / ${QUIZ_TOTAL_STAGES} ステージ クリア）</div>`:''}
    <div class="quiz-map">
      ${QUIZ_STAGES.map((s,i)=>{
        const done=prog.completed[i];
        return `<button class="quiz-map-card${done?' done':''}" data-stage="${i}">
          <div class="qmc-num">${done?'✅':(i+1)}</div>
          <div class="qmc-body"><b>${s.title}</b><span>${done?`正解 ${prog.scores[i]} / ${QUIZ_Q_PER_STAGE}問・もう一度できます`:`${QUIZ_Q_PER_STAGE}問・約2分`}</span></div>
          <div class="qmc-arr">›</div>
        </button>`;
      }).join('')}
    </div>
    ${doneCount===QUIZ_TOTAL_STAGES?`<button class="next-btn" id="quizFinalBtn">🏆 最終まとめを見る</button>`:''}
    <button class="ghost-btn" data-go="why" style="margin-top:14px;">💡 なんで下げるの？を読む</button>`;
  body.querySelectorAll('.quiz-map-card').forEach(c=>c.addEventListener('click',()=>startStage(parseInt(c.dataset.stage,10))));
  const fb=body.querySelector('#quizFinalBtn'); if(fb) fb.addEventListener('click', renderQuizEnd);
  body.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',()=>go(el.dataset.go)));
}

function startStage(stageIdx){
  curStageIdx=stageIdx; qIdx=0; stageScore=0; answered=false;
  renderQuiz();
}
function curQ(){
  return {stage:QUIZ_STAGES[curStageIdx], q:QUIZ_STAGES[curStageIdx].questions[qIdx]};
}
function renderQuiz(){
  answered=false;
  const {stage,q}=curQ();
  const stageBanner=qIdx===0
    ?`<div class="quiz-stage-banner"><span class="qsb-num">ステージ${curStageIdx+1}</span><span class="qsb-title">${stage.title}</span></div>`
    :'';
  const scoreLine=qIdx===0?'はじめましょう！':`正解 ${stageScore} ／ このステージ ${qIdx} 問`;
  document.getElementById('quizBody').innerHTML=`
    ${stageBanner}
    <div class="quiz-progress"><span class="qp-stage">ステージ${curStageIdx+1}：${stage.title}</span><span class="qp-count">${qIdx+1} / ${QUIZ_Q_PER_STAGE}問</span></div>
    <div class="quiz-score">${scoreLine}</div>
    <div class="quiz-q">${highlightKey(q.q,q.key)}</div>
    <div class="versus">
      <button class="food" data-side="a"><div class="fe">${q.a.e}</div><div class="fn">${q.a.label}</div><div class="mg"></div></button>
      <div class="vs">VS</div>
      <button class="food" data-side="b"><div class="fe">${q.b.e}</div><div class="fn">${q.b.label}</div><div class="mg"></div></button>
    </div><div id="revealBox"></div>
    <button class="ghost-btn" id="quizPause" style="margin-top:14px;">🗺 ここで一度やめて、ステージ一覧へ</button>`;
  document.querySelectorAll('#quizBody .food').forEach(f=>f.addEventListener('click',()=>pickFood(f.dataset.side)));
  const pb=document.getElementById('quizPause'); if(pb) pb.addEventListener('click', renderQuizMap);
}
function pickFood(side){
  if(answered)return;answered=true;
  const {stage,q}=curQ();
  const correct=side===q.win;if(correct)stageScore++;
  document.querySelectorAll('#quizBody .food').forEach(f=>{
    const s=f.dataset.side;f.querySelector('.mg').textContent=q[s].reveal;
    if(s===q.win)f.classList.add('correct');else if(s===side)f.classList.add('wrong');
  });
  const isLastInStage=qIdx===QUIZ_Q_PER_STAGE-1;
  const noteHtml=q.note?`<div class="quiz-note"><b>${q.note.label}</b>${q.note.text}</div>`:'';
  let stageSummaryHtml='', btnLabel='つぎの問題 ›', btnAction='next';
  if(isLastInStage){
    const prog=getQuizProgress();
    prog.completed[curStageIdx]=true;
    prog.scores[curStageIdx]=stageScore;
    saveQuizProgress(prog);
    const finished=allStagesDone(prog);
    stageSummaryHtml=`<div class="quiz-stage-summary"><span class="qss-label">ステージ${curStageIdx+1}クリア！　正解 ${stageScore} / ${QUIZ_Q_PER_STAGE}問</span><p>${stage.summary}</p></div>`;
    btnLabel=finished?'🏆 最終まとめを見る':'🗺 ステージ一覧へ戻る';
    btnAction=finished?'end':'map';
  }
  document.getElementById('revealBox').innerHTML=`
    <div class="reveal">
      <span class="result-badge ${correct?'is-correct':'is-wrong'}">${correct?'🎉 正解！':'❌ おしい！'}</span>
      <span class="reveal-cat">${q.cat}</span>
      <p>${q.explain}</p>
    </div>
    ${noteHtml}
    ${stageSummaryHtml}
    <button class="next-btn" id="qNext">${btnLabel}</button>`;
  document.getElementById('quizPause')?.remove();
  document.getElementById('qNext').addEventListener('click',()=>{
    if(btnAction==='next'){ qIdx++; renderQuiz(); }
    else if(btnAction==='map'){ renderQuizMap(); }
    else { renderQuizEnd(); }
  });
}
function renderQuizEnd(){
  const prog=getQuizProgress();
  const totalScore=prog.scores.reduce((a,b)=>a+b,0);
  const totalQ=QUIZ_TOTAL_STAGES*QUIZ_Q_PER_STAGE;
  const emoji=totalScore>=20?'🏆':totalScore>=12?'👍':'🌱';
  const word=totalScore>=20?'リンの目、するどい！':totalScore>=12?'いい調子です':'これから一緒に覚えましょう';
  document.getElementById('quizBody').innerHTML=`
    <div class="result-hero"><div class="big">${emoji}</div><h3>5ステージ クリア！　${totalScore} / ${totalQ} 点</h3><p>${word}</p></div>
    <div class="learn-card">
      <p>リンは、全部が同じではありません。</p>
      <p class="pt"><b>植物性食品のリン</b>は比較的吸収されにくく、<b>肉・魚・卵のリン</b>は栄養と一緒に含まれ、<b>加工食品の添加リン</b>は体に入りやすい特徴があります。</p>
      <p class="pt" style="margin-top:8px;">リンを下げるために、体を作る食事まで減らしすぎないことが大切です。</p>
    </div>
    <div class="rank"><div class="rh"><span class="rt">🥷 覚えてほしい3つ</span></div>
      <p><b>① まず「リン酸塩」を探す</b><br>原材料欄の「リン」「リン酸」「リン酸塩」に注目。</p>
      <p style="margin-top:10px;"><b>② 肉・魚・卵を減らしすぎない</b><br>たんぱく質と筋肉を守りながらリンを管理する。</p>
      <p style="margin-top:10px;"><b>③ 加工食品を「禁止」ではなく「選び直す」</b><br>同じハムやサラダチキンでも、原材料がシンプルな商品があります。</p>
    </div>
    <div class="learn-card" style="border:2px solid #BFE3D0;background:linear-gradient(180deg,#EEF8F2,#fff);text-align:center;">
      <p style="font-family:'Hiragino Sans','Noto Sans CJK JP',Meiryo,sans-serif;font-weight:700;font-size:15.5px;margin:0;">リンを減らすだけでなく、栄養を守りながらリンを減らそう。</p>
    </div>
    <button class="next-btn" id="quizBackMap">🗺 ステージ一覧へ戻る</button>
    <button class="ghost-btn" data-go="why">💡 なんで下げるの？を読む</button>`;
  document.querySelectorAll('#quizBody [data-go]').forEach(el=>el.addEventListener('click',()=>go(el.dataset.go)));
  const bm=document.getElementById('quizBackMap'); if(bm) bm.addEventListener('click', renderQuizMap);
}

/* boot */
