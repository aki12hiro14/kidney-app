
'use strict';
const $=id=>document.getElementById(id), all=(s,el=document)=>[...el.querySelectorAll(s)];
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let care='',page='home',trail=[],speaking=false,readSeq=0;
const careNames={'':'治療区分は未選択',hd:'血液透析',pd:'腹膜透析',ckd:'保存期の治療'};
const labels={home:'食事と治療',meal:'食べる楽しみ',dial:'透析のこと',labs:'検査とお薬',memo:'相談メモ'};
const st={appetite:[],dial:[],meds:[]};
const dishes={
 'ちゃんぽん':'具の豚肉や魚介も楽しめます。スープは残して、麺や具の量はいつものお店の一杯を例に相談しましょう。',
 '焼き魚':'生の切り身を焼き、レモンやしそを添えると、しょうゆが少なくても香りを楽しめます。主食と小鉢も一緒に。',
 '唐揚げ':'鶏肉にしょうがやにんにくをきかせて、下味は薄めに。主食と付け合わせも一緒に楽しみましょう。',
 '卵サンド':'ゆで卵ときゅうりでサンドイッチに。いつものパンを使い、ハムやチーズを重ねる日と具を変えて楽しめます。',
 'うどん':'鶏肉とねぎを添えたうどんや、卵とキャベツの焼きうどんはいかがですか。つゆは残しても具を楽しめます。',
 'カレー':'肉や玉ねぎにスパイスをきかせると、ルウが少なくても香りが出ます。具の種類や量は検査値に合わせて相談しましょう。'
};
const questions={
 appetite:['普段どおり食べられる','検査値が心配で、おかずを減らした','食欲が落ちた・食べきれない','食事の量がわからない'],
 hd:['予定どおり透析を受けている','透析を休んだ・早く終わった','透析中に足がつる・血圧が下がる','透析後の疲れがつらい','今の透析で十分か聞きたい'],
 pd:['予定どおり交換できている','交換ができなかった・排液がうまくいかない','お腹が張って食べにくい','尿量が変わった','今の透析で十分か聞きたい'],
 ckd:['食事量やたんぱく質の目安を知りたい','腎臓の働きの変化が気になる','薬のことを相談したい','透析を始める時期について知りたい','透析以外の選択肢についても聞きたい'],
 meds:['カリウムを下げる薬について聞きたい','リンを下げる薬について聞きたい','薬が多い・大きくて飲みにくい','飲み忘れやすい・飲む時間に迷う','薬やサプリが変わった','便秘が続いている']
};
const numText=v=>v.toFixed(2).replace(/(\.\d)0$/,'$1');
function labNumber(raw){
 const t=raw.trim().replace(/[０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).replace('．','.');
 return /^\d{1,2}(?:\.\d{1,2})?$/.test(t)&&Number(t)>0?Number(t):NaN
}
function judge(k){
 const warn='院内ではすぐにスタッフにお知らせください。';
 if(k>=6.5||k<2.5)return ['danger','今すぐ救急受診を','症状がなくてもすぐに医療機関に連絡し、救急受診してください。'+warn+' 強い脱力、激しい動悸、胸痛、息苦しさがあれば119番へ。'];
 if(k>=6||k<3)return ['danger','今すぐ医療機関に連絡を','今日中に診察や再検査が必要か確認してください。連絡がとれない場合は救急外来へ。'+warn];
 if(k<3.5)return ['low','低めです','食事のカリウムをさらに減らさず、早めに医療者へご相談ください。薬や食事を自分で調整しないでください。'];
 if(k>=5.5)return ['high','高めです','早めに医療者に連絡し、再検査の時期やお薬を確認してください。体調が悪ければ今すぐ相談しましょう。'];
 if(!care)return ['wait','いまの治療を選んでください','治療によって、目安や確認することが変わります。'];
 if(care==='pd')return ['wait','個別の目標を確認しましょう','腹膜透析では低くなることもあります。食事の制限が必要か、尿量やこれまでの検査をもとに相談しましょう。'];
 if(k>(care==='ckd'?5:5.3))return ['warn','目安より少し高め','薬や便通、食べる量の変化を振り返ってみましょう。'];
 if(k<4)return ['low','目安よりやや低め','さらに制限する前に、最近の食欲やお薬について相談しましょう。'];
 return ['good','この画面の目安の範囲内','食事を一律に減らす必要はありません。診察で決めた目標と比べてみましょう。']
}
function zoneOf(v){
 if(!care)return {cls:'zone-none',mode:'wait',label:'治療を選んでください',msg:'透析をしているかどうかで目安が変わります。'};
 const hd=care!=='ckd', low=hd?3.5:2.5;
 const high=hd?v>=5.5:v>4.5;
 if(v<low)return {cls:'zone-warn',mode:'low',label:'目安より低め',msg:'食事をさらに減らさず、食欲や食事量、薬について医療者に相談しましょう。'};
 if(high)return {cls:'zone-high',mode:'high',label:'目安より高め',msg:'食事を減らす前に、栄養状態や治療について一緒に見直しましょう。'};
 return {cls:'zone-good',mode:'good',label:'目安の範囲内',msg:care==='pd'?'腹膜透析での個別目標や尿量について、主治医と確認しましょう。':'いつもの食事を大切に。次の検査でも変化を見ましょう。'};
}

function value(id){const raw=$(id).value.trim();return !raw?null:labNumber(raw)}
function block(title,lines){
 const rows=lines.filter(Boolean);return rows.length?'<div class="block"><h2>'+e(title)+'</h2>'+rows.map(l=>'<p>'+e(l)+'</p>').join('')+'</div>':''
}
function callout(title,body,cls=''){return '<div class="message '+cls+'"><b>'+e(title)+'</b>'+e(body)+'</div>'}
function setOptions(id,source=id){
 const target=$(id==='dial'?'dialOptions':id);
 target.innerHTML=questions[source].map((t,i)=>'<button type="button" data-option="'+i+'" aria-pressed="'+st[id].includes(i)+'">'+e(t)+'</button>').join('');
 target.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{
   let picked=st[id].slice();
   if(picked.includes(i))picked=picked.filter(n=>n!==i);
   else{
     if(id==='appetite'||(id==='dial'&&care!=='ckd'&&i<=1))picked=picked.filter(n=>n>1&&id!=='appetite');
     picked.push(i);
   }
   st[id]=picked;
   target.querySelectorAll('button').forEach((b,n)=>b.setAttribute('aria-pressed',String(picked.includes(n))));
   if(id==='dial')dialAlert();
   if(id==='appetite')appetiteAlert();
 });
}
function switchCare(m){
 if(!Object.prototype.hasOwnProperty.call(careNames,m))return;
 if(care!==m){st.dial=[];care=m}
 document.body.dataset.care=m;
 all('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===care)));
 const pres=care==='ckd',pd=care==='pd';
 $('tag').textContent=pres?'透析を受けていない方へ':pd?'腹膜透析の方へ':care==='hd'?'血液透析の方へ':'透析を受けている方へ';
 $('head').innerHTML=pres?'今の腎臓に合う<br>食べ方を。':'しっかり食べて、<br>しっかり透析。';
 $('promise').innerHTML=pres?'食事の量やお薬は、<b>腎臓の働きと栄養状態に合わせて</b>一緒に決めましょう。':'それでもカリウムやリンが高いときは、<b>医師が必要に応じて薬で調整します。</b>';
 $('intro').textContent=pres?'気になる検査値や、これからの治療について、診察で聞きたいことを整理できます。':pd?'腹膜透析ではカリウムが低くなることもあります。食事を減らす前に、検査結果を一緒に確認しましょう。':'好きな料理を教えてください。おいしく食べ続ける方法を一緒に考えましょう。';
 $('dQuestion').textContent=pres?'今の腎臓の状態を知りたい':'透析は十分か、一緒に確認';
 $('dNote').textContent=pres?'食事の目安と、これからの治療を考える':pd?'バッグ交換や排液、体調を確認する':'透析の時間や体調をスタッフに伝える';
 $('dTag').textContent=pres?'02　今後の治療':'02　透析';
 $('navD').textContent=pres?'治療':'透析';
 labels.dial=pres?'治療のこと':'透析のこと';
 $('pageTitle').textContent=labels[page];
 $('mode').querySelector('.modePrompt').textContent=care?'いまの治療':'いまの治療を選んでください';
 $('mealGuide').textContent=(!care||pres)?'腎臓の働きや体格によって必要な量は変わります。主治医や管理栄養士と決めた範囲で楽しみましょう。':'主食でエネルギーを、魚・肉・卵などのおかずでたんぱく質をとりましょう。食事の量や塩分・水分は、ご自身の目安に合わせましょう。';
 $('toDial').innerHTML=(pres?'治療のことを相談する':'透析のことを確認する')+' <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="m9 5 7 7-7 7" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/></svg>';
 $('libraryHere').append($('more'));
 if(pres)$('intro').after($('more'));
 $('labHint').textContent=care==='hd'?'透析前の検査結果を入力してください。透析後の値には使えません。':'検査結果をそのまま入力してください。空欄のままでも進めます。';
 renderDial();updateLabs();appetiteAlert();updateDish();
 if(page==='memo')showSheet();
}
function appetiteAlert(){
 const item=st.appetite[0],flag=$('appetiteNote');
 flag.hidden=item==null||item===0;
 flag.textContent=item===1?'減らしたおかずを教えてください。必要な栄養をとれているか、透析やお薬で調整できるか、一緒に考えます。':item===2?'どのくらい食べられるか、早めにスタッフに教えてください。食べにくい原因と栄養のとり方を一緒に考えます。':'普段の食事の写真が一枚あると、量について相談しやすくなります。'
}
function updateDish(){
 const name=$('foodName').value.trim();
 all('#favorites button').forEach(b=>b.setAttribute('aria-pressed',String(name===b.textContent)));
 const tip=$('foodHint');
 tip.hidden=!name;
 if(!name)return;
 const known=Object.prototype.hasOwnProperty.call(dishes,name);
 tip.innerHTML='<strong>'+e(name)+'を楽しむ工夫</strong>'+e(known?dishes[name]:'普段の一皿の写真や、よく食べる量を教えてください。具材や味付けをどう工夫できるか一緒に考えましょう。');
}
function renderDial(){
 const c=$('dialContent');
 $('dialLabel').textContent=care==='ckd'?'02　今後の治療':'02　透析';
 $('dialTitle').textContent=care==='ckd'?'今の腎臓に合う治療を相談':care?'透析で困ることはありますか？':'どの治療を受けていますか？';
 if(!care){c.innerHTML='<p>治療を選ぶと、ご自身に合った確認項目が出ます。わからないときは、そのまま次に進めます。</p>';return}
 const pd=care==='pd',ckd=care==='ckd';
 let text=ckd?'今の腎臓の働きと、これまでの変化を一緒に確認しましょう。今の段階でどんな準備が必要か、相談できます。':pd?'いつもの交換回数や排液の様子、尿の量を教えてください。透析でどれだけ余分なものが取り除けているか、医療チームが確認します。':'透析でカリウムやリンなどを取り除きます。予定どおり受けていても、どれだけ取り除けたかは人それぞれ。検査結果や透析の記録を医療チームが確認します。';
 c.innerHTML='<p>'+text+'</p><div class="panel"><h2>'+(ckd?'聞いてみたいこと':'最近の透析はいかがですか？')+'</h2><p class="hint">当てはまるものを選んでください。</p><div id="dialOptions" class="options"></div><div class="message" id="dialAlert" role="status"></div></div>';
 if(ckd)c.insertAdjacentHTML('beforeend','<button class="plainBtn" data-link="r">５つの治療法を知る・比べる <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="m9 5 7 7-7 7" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/></svg></button>');
 else c.insertAdjacentHTML('beforeend','<p class="hint">'+(pd?'交換の回数や透析液は自分で変えず、透析施設に相談してください。':'つらいときは我慢せず、その場でお伝えください。時間や回数は自分で変えず、スタッフと一緒に考えましょう。')+'</p>');
 setOptions('dial',care);dialAlert()
}
function dialAlert(){
 if(!$('dialAlert'))return;
 const urgent=care!=='ckd'&&st.dial.includes(1);
 $('dialAlert').className=urgent?'message high':'message';
 $('dialAlert').textContent=urgent?'まだ相談していない場合は、今すぐ透析施設へ連絡してください。食事や薬だけで調整しようとせず、いつ何があったか伝えましょう。':care==='ckd'?'気になることは何度でも相談できます。':'「今の透析で十分に取れていますか？」と、スタッフに聞いてみてください。';
}
function evaluateLabs(){
 const k=value('kLab'),p=value('pLab'),kr=Number.isFinite(k)?judge(k):null,pr=Number.isFinite(p)?zoneOf(p):null;
 const urgent=kr?.[0]==='danger';
 const highK=['high','warn'].includes(kr?.[0]),highP=pr?.mode==='high',lowK=kr?.[0]==='low',lowP=pr?.mode==='low';
 return {k,p,kr,pr,urgent,highK,highP,lowK,lowP}
}
function updateLabs(){
 const {k,p,kr,pr,urgent,highK,highP,lowK,lowP}=evaluateLabs();
 let rows='';
 if(kr)rows+=callout('K '+numText(k)+'　'+kr[1],kr[2],kr[0]);
 if(Number.isNaN(k))rows+=callout('カリウムの値を確認','数値だけを入力してください。例 4.8','warn');
 if(urgent)rows+='<p class="hint">すでに対応を受けた過去の結果は医療者の指示に従ってください。ご自身で薬を追加しないでください。</p>';
 else if(pr)rows+=callout('リン '+numText(p)+'　'+pr.label,pr.msg,pr.mode);
 else if(Number.isNaN(p))rows+=callout('リンの値を確認','数値だけを入力してください。例 4.5','warn');
 $('labFeedback').innerHTML=rows;
 $('fixK').hidden=!urgent;$('nonUrgent').hidden=urgent;$('urgentMemo').hidden=!urgent;$('targets').hidden=urgent;
 $('targets').textContent=({hd:'この画面の参考範囲は透析前のK 4.0〜5.3、リン 3.5以上5.5未満です。',pd:'リンは3.5以上5.5未満を参考にし、カリウムは個人の目標を確認します。',ckd:'外来レポートの目安はK 4.0〜5.0、リン 2.5〜4.5です。'})[care]||'治療を選ぶと参考範囲が表示されます。';
 if(care)$('targets').textContent+=' 主治医と決めた目標を優先してください。';
 const hi=[highK?'カリウム':'',highP?'リン':''].filter(Boolean).join('・');
 const low=[lowK?'カリウム':'',lowP?'リン':''].filter(Boolean).join('・');
 const onDial=care==='hd'||care==='pd';
 let intro=low?'<b>'+low+'は低めです</b>さらに制限せず、食欲や服薬状況を医療者に伝えましょう。':'';
 if(!hi&&!low&&kr?.[0]==='wait'&&care==='pd')intro='<b>カリウムは個人の目標を確認</b>腹膜透析では低くなることもあります。食事を減らす前に、検査の推移とお薬を一緒に確認しましょう。';
 else if(!hi&&!low&&(kr?.[0]==='good'||pr?.mode==='good'))intro='<b>今の食事を大切に</b>目安の範囲にある項目を理由に、おかずを減らす必要はありません。ご自身の目標を確認しながら続けましょう。';
 else if(hi||!low){
  const need=hi||'カリウムやリン';
  intro+=(low?'<br>':'')+'<b>'+need+'が高いとき</b>'+(onDial?'必要な栄養をとりながら、透析が十分かを確かめます。それでも高いときは、医師が薬の種類や量を調整します。':'体調・食べ方・今の薬を一緒に見直し、必要なときは医師が薬を調整します。');
  if(!hi||highK)intro+='<p>カリウムの薬には、腸からカリウムを便と一緒に出すものがあります。</p>';
  if(!hi||highP)intro+='<p>リンの薬には、食事のリンが腸から吸収されるのを抑えるものがあります。</p>';
 }
 $('medicineIntro').innerHTML=intro+'<p><strong>処方された薬は指示どおりに。</strong>量や回数を変えたり、追加で飲んだりする前に医師・薬剤師に相談してください。</p>';
 $('nav').hidden=urgent&&page==='labs';if(page==='labs'){$('backTop').hidden=urgent;$('brand').hidden=!urgent;}
}


function showSheet(){
 const {k,p,kr,pr,urgent,highK,highP,lowK,lowP}=evaluateLabs();
 const wish=$('foodName').value.trim();
 const dt=new Date().toLocaleDateString('ja-JP');
 const lines=['カリウム（K）','リン（P）'].map((label,i)=>{
   const v=i?p:k;if(v===null)return '';
   return label+'　'+(Number.isFinite(v)?numText(v)+(i?' mg/dL':' mEq/L'):'入力を確認してください');
 });
 let h='<div class="visit">'+dt+' 記入　／　'+careNames[care]+'</div>';
 $('noteMessage').hidden=urgent||!$('extra').value.trim();$('freeBox').hidden=urgent;
 if(urgent)h+=callout('カリウム '+numText(k)+' mEq/L　'+kr[1],kr[2]+' 自己判断で薬を追加しないでください。','danger');
 if(!urgent){
   const ask=[];
   if(care!=='ckd'&&care&&st.dial.includes(1))h+=callout('透析施設へ連絡を','透析を予定どおり行えず、まだ相談していない場合は、今すぐ施設に連絡してください。','high');
   if(kr?.[0]==='high')h+=callout('カリウムが高めです',kr[2],'high');
   if(wish)ask.push('「'+wish+'」をこれからも食べたいです。私に合う量や食べ方を教えてください。');
   if(st.appetite.includes(1)||st.appetite.includes(2))ask.push('今の食事で栄養が足りているか、確認したいです。');
   if(care==='hd'||care==='pd')ask.push('今の透析で十分に取り除けていますか？');
   if(care==='ckd')ask.push('今の腎臓の働きに合う食事や治療を教えてください。');
   if(lowK||lowP)ask.push([lowK?'カリウム':'',lowP?'リン':''].filter(Boolean).join('・')+'が低めです。食事や薬をどうしたらいいですか？');
   if(highK||highP)ask.push([highK?'カリウム':'',highP?'リン':''].filter(Boolean).join('・')+'が高めです。おかずを減らしすぎず、薬で調整できるか相談したいです。');
   if(!ask.length)ask.push('食事や薬のことで、私に合う方法を一緒に考えてください。');
   h+='<div class="message"><b>診察で相談したいこと</b>'+ask.map(t=>'<p>'+e(t)+'</p>').join('')+'</div>';
   if(st.appetite.length)h+=block('最近の食欲・食事量',st.appetite.map(i=>questions.appetite[i]));
   if(care&&st.dial.length)h+=block(care==='ckd'?'これからの治療':'最近の透析',st.dial.map(i=>questions[care][i]));
 }
 h+=block('検査値（本人入力）',lines);
 h+=block('お薬と体調で気になること',st.meds.map(i=>questions.meds[i]));
 $('sheetBody').innerHTML=h;
 $('noteMessage').textContent=$('extra').value.trim();
 $('imageNotice').textContent='';
 $('nav').hidden=urgent;
}
function jump(target,prev=false){
 if(!Object.prototype.hasOwnProperty.call(labels,target))return;
 if(evaluateLabs().urgent&&target!=='memo')target='labs';
 if(!prev&&page!==target){if(target==='home')trail=[];else trail.push(page)}
 page=target;
 all('.page').forEach(t=>t.hidden=t.id!==page);
 $('pageTitle').textContent=labels[page];$('brand').hidden=page!=='home';$('backTop').hidden=page==='home';
 all('#nav button').forEach(b=>{if(b.dataset.go===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 const places={home:'modeHere',meal:'mealMode',dial:'dialMode',labs:'labMode'};
 if(places[page])$(places[page]).append($('mode'));
 if(page==='dial')renderDial();
 if(page==='meal')updateDish();
 updateLabs();
 if(page==='memo')showSheet();
 window.scrollTo(0,0);$('main').focus({preventScroll:true});
}
function back(){
 if(evaluateLabs().urgent&&page==='labs'){$('kLab').focus();$('kLab').select();return}
 jump(trail.pop()||'home',true)
}
function clearGuide(){
 if(!confirm('この相談メモの入力を消して最初の画面へ戻りますか？'))return;
 for(let key in st)st[key]=[];
 ['foodName','kLab','pLab','extra'].forEach(id=>$(id).value='');
 $('sheetBody').replaceChildren();$('noteMessage').replaceChildren();
 $('frames').replaceChildren();
 setOptions('appetite');setOptions('meds');switchCare('');jump('home')
}
let book=null,scrollYBefore=0;
const books=JSON.parse($('docs').textContent);
const bookNames={p:'リンと、なかよく',k:'カリウム探偵',r:'これからの治療'};
function openBook(id,view){
 if(!books[id])return;
 if(evaluateLabs().urgent){jump('labs');return}
 stopRead();scrollYBefore=window.scrollY;
 $('readerName').textContent=bookNames[id];$('reader').hidden=false;$('shell').hidden=true;document.body.classList.add('reading');
 all('iframe').forEach(f=>f.hidden=true);
 book=$(id+'Guide');
 function launchBook(f){
   if(f!==book||!f.contentWindow)return;
   const v=id==='r'?null:value(id+'Lab');
   const msg={act:'startGuide',mode:care,wish:id==='p'?$('foodName').value.trim():'',view:view||'home',big:document.documentElement.classList.contains('big'),v:Number.isFinite(v)?v:null};
   f.contentWindow.postMessage(msg,'*')
 }
 if(!book){
  const f=document.createElement('iframe');book=f;f.id=id+'Guide';f.title=bookNames[id];f.addEventListener('load',()=>launchBook(f));
  f.src=books[id];$('frames').append(f)
 }else{book.hidden=false;launchBook(book)}
 $('closeReader').focus({preventScroll:true})
}
function closeBook(){
 if(!book)return;
 book.contentWindow.postMessage({act:'stopGuide'},'*');book.hidden=true;
 
 $('reader').hidden=true;$('shell').hidden=false;document.body.classList.remove('reading');
 book=null;window.scrollTo(0,scrollYBefore)
}
window.addEventListener('message',evt=>{
 if(!book||evt.source!==book.contentWindow||!evt.data)return;
 const m=evt.data;
 if(m.act==='wish'&&book.id==='pGuide'&&typeof m.wish==='string'){
  $('foodName').value=m.wish.slice(0,48);updateDish();if(page==='memo')showSheet()
 }else if(m.act==='clinic'){
  closeBook();jump(m.where==='meal'?'meal':m.where==='dial'?'dial':'labs')
 }else if(m.act==='result'){
  const id=book.id==='pGuide'?'p':book.id==='kGuide'?'k':null;
  if(!id)return;
  if(Number.isFinite(m.v)&&m.v>0&&m.v<100)$(id+'Lab').value=numText(m.v);
  if(m.v===null)$(id+'Lab').value='';
  if(['ckd','pd','hd'].includes(m.mode)&&m.mode!==care)switchCare(m.mode);
  if(id==='k'&&evaluateLabs().urgent){closeBook();jump('labs')}
  else updateLabs()
 }
});
async function saveImage(){
 const btn=$('png');btn.disabled=true;btn.textContent='画像を作成中…';
 const status=$('imageNotice');
 try{
  const canvas=await html2canvas($('printArea'),{scale:2,backgroundColor:'#ffffff',logging:false});
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
  if(!blob)throw new Error();
  const url=URL.createObjectURL(blob);const a=document.createElement('a');a.download='食事と治療の相談メモ.png';a.href=url;document.body.append(a);a.click();a.remove();
  const img=document.createElement('img');img.alt='食事と治療の相談メモ';img.style.width='100%';img.src=url;
  status.textContent='画像を作成しました。下の画像を長押しして保存することもできます。';status.append(img);
  setTimeout(()=>URL.revokeObjectURL(url),180000)
 }catch(err){status.textContent='画像にできませんでした。「印刷・PDF保存」をお試しください。'}
 finally{btn.disabled=false;btn.textContent='相談メモを画像にする'}
}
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


const recordedAudio = JSON.parse(document.getElementById('recordedAudio').textContent);
const guideVoice = createGuideNarrator(recordedAudio, on => {
  const button = $('speak');
  button.setAttribute('aria-pressed',String(on));
  button.setAttribute('aria-label',on ? '音声ガイドを止める' : '音声ガイドを聞く');
  button.querySelector('span').textContent = on ? '停止' : '聞く';
}, message => {
  $('speechInfo').textContent=message;
  $('speechInfo').hidden=!message;
});
function stopRead(){ guideVoice.stop(); }
function mainSpokenGuide() {
  const labs=evaluateLabs();
  if (labs.urgent) return [potassiumTrack(labs.kr,care), {text:'入力されたカリウムは、'+numText(labs.k)+' mEq/Lです。'}];
  if (page==='home') return [care?'welcome-'+care:'welcome'];
  if (page==='meal') {
    const dish = Object.keys(dishes).indexOf($('foodName').value.trim());
    return [dish<0?'meal':'dish-'+dish,st.appetite.includes(1)?'appetite-less':st.appetite.includes(2)?'appetite-low':''];
  }
  if (page==='dial') {
    if ((care==='hd'||care==='pd')&&st.dial.includes(1)) return ['dial-call'];
    return ['dial-'+(care||'unsure')];
  }
  if (page==='memo') return ['memo',{text:$('sheetBody').innerText}, {text:$('noteMessage').hidden?'':$('noteMessage').innerText}];
  const snippets=[];
  if (Number.isNaN(labs.k)||Number.isNaN(labs.p)) snippets.push('invalid');
  const k=potassiumTrack(labs.kr,care),p=phosphorusTrack(labs.pr);
  if(k)snippets.push(k);
  if(p&&p!==k)snippets.push(p);
  if (labs.highK || labs.highP) snippets.push('meds');
  if (labs.kr) snippets.push({text:'入力されたカリウムは、'+numText(labs.k)+' mEq/Lです。'});
  if (labs.pr) snippets.push({text:'入力されたリンは、'+numText(labs.p)+' mg/dLです。'});
  return snippets.length ? snippets : [care==='hd'?'labs-hd':'labs'];
}
$('speak').onclick=()=>guideVoice.active ? stopRead() : guideVoice.start(mainSpokenGuide());

$('font').onclick=()=>{$('font').setAttribute('aria-pressed',String(document.documentElement.classList.toggle('big')))};
$('favorites').innerHTML=Object.keys(dishes).map(t=>'<button type="button" aria-pressed="false">'+e(t)+'</button>').join('');
all('#favorites button').forEach(b=>b.onclick=()=>{$('foodName').value=b.getAttribute('aria-pressed')==='true'?'':b.textContent;updateDish()});
$('foodName').oninput=updateDish;
$('kLab').oninput=updateLabs;$('pLab').oninput=updateLabs;
$('extra').oninput=showSheet;$('reset').onclick=clearGuide;
$('print').onclick=()=>window.print();$('png').onclick=saveImage;
$('fixK').onclick=()=>{$('kLab').focus();$('kLab').select()};
$('backTop').onclick=back;$('closeReader').onclick=closeBook;
document.addEventListener('click',ev=>{
 if(!ev.target.closest('#speak,.tapAudioFallback')){stopRead();$('speechInfo').hidden=true}
 const btn=ev.target.closest('button');if(!btn)return;
 const {go,mode,link,view}=btn.dataset;
 if(go)jump(go);if(mode)switchCare(mode);if(link)openBook(link,view)
},true);
document.addEventListener('input',stopRead);
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&book)closeBook()});
window.addEventListener('pagehide',stopRead);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopRead()});
setOptions('appetite');setOptions('meds');switchCare('');jump('home');
if(location.hash==='#treatment'||(location.protocol==='https:'&&location.hostname==='aki12hiro14.github.io'&&!location.hash))openBook('r');
else if(location.hash==='#potassium')openBook('k');
else if(location.hash==='#phosphorus')openBook('p');

