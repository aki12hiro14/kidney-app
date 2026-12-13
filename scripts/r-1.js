
// ======================================================
// NAVIGATION
// ======================================================
let navStack = [];
function go(id) {
  if (id === 's-therapy-top') setTimeout(updateTherapyBadges, 50);
  const cur = document.querySelector('.screen.active');
  if (cur && cur.id !== id) navStack.push(cur.id);
  _act(id);
}
function goBack() { if (navStack.length > 0) _act(navStack.pop()); else _act('s-top'); }
function _act(id) {
  if(id!=='s-card-viewer' && _isSpeaking)stopSpeak();
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
  const fab = document.getElementById('fab-home');
  if (['s-top','s-game','s-doctor','s-card-viewer'].includes(id)) fab.classList.add('hidden'); else fab.classList.remove('hidden');
}
function fabHome() { navStack = []; _act('s-top'); }
// ======================================================
// THERAPY DATA
// ======================================================
const T = {
  hd: {
    name:'病院での透析（HD）', icon:'🏥', color:'#2874a6', bg:'#eff6ff', type:'therapy',
    cards:[
      {e:'🩸', t:'どんな治療？',              b:'血液透析は、「血液を一度体の外へ出し、人工腎臓できれいにしてから体へ戻す治療」です。腎臓が十分に働けなくなった代わりに、機械が老廃物や余分な水分を取り除いてくれます。'},
      {e:'👩‍⚕️', t:'スタッフに任せられる',   b:'機械の操作や管理を自分でする必要がありません。医療スタッフが常にそばにいるので、安心して治療を受けられます。'},
      {e:'🗾', t:'全国に施設が多い',          b:'全国に約4,500の透析施設があります。旅行先でも事前に予約すれば透析を受けやすいです。'},
      {e:'📅', t:'治療スケジュール',          b:'一般的に週3回、1回4〜5時間です。夜間透析のクリニックを選べば、日中は今まで通り仕事ができます。'},
      {e:'🍽️', t:'しっかり食べて、しっかり透析。', b:'体力を守るために、主食やおかずで必要な栄養をとります。医療チームは透析で十分に取り除けているかを確認します。カリウムやリンがそれでも高いときは、食べ方も一緒に考えながら、必要に応じて医師が薬で調整します。塩分や水分は個別の目安を守りましょう。'},
      {e:'💉', t:'1日の流れ（イメージ）',    b:'① 来院：体重・血圧を測定\n② シャントへ2本の針を刺して透析開始\n③ 約4時間：読書・テレビ・映画鑑賞・休息など自由に過ごす\n④ 終了：針を抜いて止血し、体重や体調を確認して帰宅'},
      {e:'💪', t:'シャントとは？',           b:'腕の動脈と静脈をつなぎ合わせる小さな手術で、十分な量の血液を流せる「専用の血管（シャント）」を作ります。毎回ここに2本の針を刺します。\n\nQ. シャントは一生使えますか？\nA. 一生そのまま使えるとは限りません。狭くなったり詰まったりすることがありますが、定期的な検査と治療（血管拡張術など）で長く使える場合が多くあります。'},
      {e:'👤', t:'こんな方に向いているかも', b:'スタッフに安心して任せたい方。通院手段がある方。全国どこでも同じように治療を受けたい方。'},
    ]
  },
  hhd: {
    name:'在宅血液透析（HHD）', icon:'🏡', color:'#1a8c78', bg:'#ecfdf5', type:'therapy',
    cards:[
      {e:'🏡', t:'どんな治療？', b:'透析機器を自宅に設置し、ご本人が中心となって血液透析を行う治療です。当院では原則として、訓練を受けた介助者の協力・同席が必要です。'},
      {e:'🕐', t:'生活に合わせて計画しやすい', b:'施設の時間枠に合わせるのではなく、医療チームと相談した範囲で治療日や時間を組み立てます。仕事、家庭、趣味との両立を考えやすい方法です。'},
      {e:'💧', t:'頻回・長時間透析という特徴', b:'施設透析より回数を増やしたり、1回の時間を長くしたりできる場合があります。ゆっくり除水できるため、体液量や血圧、透析後の疲労が安定する方もいます。効果には個人差があります。'},
      {e:'📅', t:'通院は定期的に必要です', b:'自宅で治療していても、診察、採血、機器確認、処方調整のために定期通院が必要です。回数は施設や病状によって異なります。'},
      {e:'📚', t:'十分なトレーニングを行います', b:'機械操作、自己穿刺、清潔管理、記録、緊急時対応を繰り返し練習します。当院では習得まで数か月を要することがあり、無理に急がず安全を確認して導入します。'},
      {e:'💉', t:'自己穿刺が基本です', b:'シャントへ自分で針を刺す技術を習得します。手の動き、視力、理解力、恐怖感などを確認しながら、実際に継続できるかをチームで評価します。'},
      {e:'👥', t:'介助者と一緒に考える治療です', b:'介助者には見守りや緊急時対応が求められます。患者さんの自由だけでなく、介助者の負担、休息、体調不良時の代替方法も事前に話し合います。'},
      {e:'🏠', t:'住環境の確認', b:'機器と物品のスペース、水道・電気設備、搬入経路などを確認します。費用負担や災害・停電時の対応も施設と相談します。'},
      {e:'📊', t:'生命予後について', b:'頻回・長時間HHDを受ける選択された患者さんでは、良好な生命予後が報告されています。ただし、若く自立した方が選ばれやすい影響もあり、腎移植と同じ効果をすべての方に保証するものではありません。'},
      {e:'⚠️', t:'自宅だからこその安全管理', b:'出血、血圧低下、機械アラーム、感染などへの対応が必要です。手順を守り、異常時には自己判断で続けず、施設へ連絡します。'},
      {e:'👤', t:'話し合いで確認すること', b:'自己管理に取り組めるか、自己穿刺を継続できるか、介助者が無理なく協力できるか、住環境が整えられるかを確認します。向き不向きは意欲だけで決まりません。'},
    ]
  },
  capd: {
    name:'腹膜透析・昼タイプ（CAPD）', icon:'🌅', color:'#8e44ad', bg:'#f5f3ff', type:'therapy',
    cards:[
      {e:'🌅', t:'どんな治療？',              b:'自分のお腹の中にある「腹膜」という薄い膜をフィルターとして利用し、24時間ゆっくり血液をきれいにする治療です。お腹に留置したカテーテルから透析液を入れ、数時間体内にためた後、老廃物を含んだ液を外へ出します。この「バッグ交換」を繰り返します。'},
      {e:'📦', t:'バッグ交換は難しい？',      b:'最初は看護師が丁寧に指導します。清潔な操作の方法を身につければ、多くの方が自宅で安全に行えるようになります。1回の交換は約30分。慣れれば生活の一部として行えます。'},
      {e:'🤝', t:'PD＋HD 併用療法という選択肢', b:'PDを中心に続けながら、週1回程度だけ血液透析を追加して不足分を補う方法です。日本では広く行われており、PDのメリットを生かしながら治療を長く続けやすくなります。'},
      {e:'🔌', t:'機械なしで治療できる',      b:'電源や機械が不要です。バッグと消耗品さえあれば、旅行先やどこでも治療を続けられます。停電時も安心です。'},
      {e:'✈️', t:'旅行・外出がしやすい',      b:'透析液を旅行先に配送してもらう手配ができます。多くの患者さんが国内外への旅行を楽しんでいます。'},
      {e:'🥗', t:'しっかり食べて、予定の交換を', b:'食べられる量や腹膜透析の状況を担当者と確認します。カリウムは低くなることもあるので、自己判断で制限しないでください。リンが高いときも、必要な栄養をとりながら、医師と薬について相談できます。'},
      {e:'🫁', t:'自分の腎臓の働きが保たれやすい', b:'腹膜透析を最初に選ぶ大きなメリットのひとつです。血液透析と比較して、残っている自分の腎臓の機能が長く保たれやすいと報告されています（残存腎機能の保持）。'},
      {e:'🧼', t:'腹膜炎に注意',             b:'最も重要な合併症が腹膜炎です。バッグ交換の際に清潔操作を守れば発症リスクを下げられます。お腹の痛み・にごった排液が出たら、すぐに病院に連絡してください。'},
      {e:'⏳', t:'腹膜透析の継続期間について', b:'腹膜の働きの低下や感染症など、PD特有の理由でやむを得ず終了する割合は年間約7%です。逆に言えば、こうした理由でやめずに済んでいる割合（技術的な継続率）は5年で約70%と報告されています。\n\nこれとは別に、国際的な観察研究（PDOPPS）では、日本でPDを使い続けた期間の中央値は約3.2年と報告されています。これは腎移植への移行や残存腎機能の変化など、PDの不調以外の理由でやめた方も含めた数字なので、上の「5年で約70%」とは数えている対象が異なります。\n\nただし、PDは「一生この治療だけ」と決めるものではありません。腎機能の状態やライフスタイルに合わせて血液透析を組み合わせたり、腎移植へ移行したりしながら、その時点で最も適した治療を選択していくことが可能です。'},
      {e:'⏰', t:'毎日のバッグ交換',          b:'1日3〜5回（1回約30分）の交換が必要です。清潔な場所で毎日行います。'},
      {e:'👤', t:'こんな方に向いているかも', b:'旅行・外出を楽しみたい方。通院回数を減らしたい方。機械なしで治療したい方。'},
    ]
  },
  apd: {
    name:'腹膜透析・夜タイプ（APD）', icon:'🌙', color:'#6c5ce7', bg:'#eef2ff', type:'therapy',
    cards:[
      {e:'🌙', t:'どんな治療？',              b:'自分のお腹の中にある「腹膜」という薄い膜をフィルターとして利用する治療です。夜、就寝時にお腹のカテーテルに機械を接続するだけで、寝ている間に自動で透析液を出し入れして、老廃物や余分な水分を除去・調整してくれます。'},
      {e:'🤝', t:'PD＋HD 併用療法という選択肢', b:'APDを中心に続けながら、週1回程度だけ血液透析を追加して不足分を補う方法です。日本では広く行われており、PDのメリットを生かしながら治療を長く続けやすくなります。'},
      {e:'☀️', t:'昼間が自由',               b:'朝に機械を外すと、昼間はほぼ自由に活動できます。バッグ交換が不要か、少なくできる場合があります。'},
      {e:'💼', t:'仕事・学業と両立しやすい', b:'夜間に透析をするため、日中はフルタイムで仕事や学業ができる方も多いです。'},
      {e:'📅', t:'通院回数が少ない',          b:'月1〜2回の通院が目安です。日常的に通院する必要がありません。'},
      {e:'🫁', t:'自分の腎臓の働きが保たれやすい', b:'CAPDと同様に、腹膜透析は血液透析と比較して残存腎機能が長く保たれやすいと報告されています。早期から腹膜透析を選ぶ理由のひとつです。'},
      {e:'🧼', t:'腹膜炎に注意',             b:'最も重要な合併症が腹膜炎です。接続部の清潔操作を守ることが大切です。お腹の痛み・にごった排液が出たら、すぐに病院に連絡してください。'},
      {e:'⏳', t:'腹膜透析の継続期間について', b:'腹膜の働きの低下や感染症など、PD特有の理由でやむを得ず終了する割合は年間約7%です。逆に言えば、こうした理由でやめずに済んでいる割合（技術的な継続率）は5年で約70%と報告されています。\n\nこれとは別に、国際的な観察研究（PDOPPS）では、日本でPDを使い続けた期間の中央値は約3.2年と報告されています。これは腎移植への移行や残存腎機能の変化など、PDの不調以外の理由でやめた方も含めた数字なので、上の「5年で約70%」とは数えている対象が異なります。\n\nただし、PDは「一生この治療だけ」と決めるものではありません。腎機能の状態やライフスタイルに合わせて血液透析を組み合わせたり、腎移植へ移行したりしながら、その時点で最も適した治療を選択していくことが可能です。'},
      {e:'🔧', t:'機械の設置と管理',          b:'自宅にサイクラーを置くスペースと、操作を習得するトレーニングが必要です。'},
      {e:'👤', t:'こんな方に向いているかも', b:'日中に仕事・学業を続けたい方。昼間の操作を減らしたい方。機械操作に抵抗のない方。'},
    ]
  },
  ckm: {
    name:'保存的腎臓療法（CKM）', icon:'🌿', color:'#4a7c59', bg:'#f0fdf4', type:'therapy',
    cards:[
      {e:'🌿', t:'CKMは積極的な治療です', b:'CKMは、維持透析や腎移植を行わず、残っている腎機能を生かしながら、症状、生活の質、ご本人の価値観を中心に医療を続ける方法です。「何もしない」「見放す」という意味ではありません。'},
      {e:'⚖️', t:'何を大切にするかを一緒に考えます', b:'透析には尿毒症や体液過剰を改善し、生命を延ばす可能性があります。一方で、通院、穿刺、治療後の疲労、入院などの負担もあります。生存期間だけでなく、自宅で過ごす時間、体力、家族との時間も含めて考えます。'},
      {e:'👤', t:'どんな方で検討する？', b:'高度のフレイル、進行した認知症、重い心不全やがんなどがあり透析の利益が小さい可能性がある方、または十分な説明を受けたうえで透析を希望しない方などで検討します。年齢だけで決めません。'},
      {e:'🏥', t:'CKMでも腎臓の治療を続けます', b:'血圧、むくみ、高カリウム血症、アシドーシス、貧血、かゆみ、吐き気、息苦しさなどを、薬、食事調整、注射、訪問診療などで治療します。結果によって方針を変えない検査は、病状に応じて減らします。'},
      {e:'💊', t:'薬は目的に合わせて整理します', b:'将来の腎保護に役立つ薬でも、低血圧、高カリウム血症、脱水、食欲低下、錠剤負担が大きい場合には見直します。検査値を整えることより、今の生活と症状改善を優先する段階があります。'},
      {e:'💧', t:'むくみ・息苦しさへの対応', b:'塩分調整や利尿薬を用い、尿量が残っている間は体液量を調整します。必要に応じて酸素、体位調整、症状を和らげる薬も使います。'},
      {e:'🍽️', t:'食事は病期に合わせます', b:'安定期は塩分、カリウム、エネルギー、便秘などを個別に調整します。食欲が低下した時期には、厳しい制限より、好きなものを少量でも食べることや、食事の楽しみを優先する場合があります。'},
      {e:'🤝', t:'多職種と地域で支えます', b:'腎臓内科、かかりつけ医、訪問診療、看護師、薬剤師、管理栄養士、ソーシャルワーカー、ケアマネジャー、緩和ケアなどが連携します。ご家族の不安や介護負担も支援の対象です。'},
      {e:'📉', t:'今後起こりうること', b:'腎機能低下が進むと、むくみ、息苦しさ、倦怠感、食欲低下、吐き気、かゆみ、眠気、意識の変化、高カリウム血症などが起こり得ます。症状が現れる時期はGFRだけでは決まらず、個人差があります。'},
      {e:'🚑', t:'感染症や救急治療を一律に断るものではありません', b:'治療によって回復し、本人が望む生活に戻れる可能性があれば、抗菌薬、輸血、入院などを行うことがあります。心肺蘇生、挿管、一時的透析などは、それぞれの利益と負担を個別に話し合います。'},
      {e:'🗣️', t:'人生会議（ACP）を繰り返します', b:'病状が悪化したときに、どこで過ごしたいか、誰に意思を代弁してほしいか、救急搬送や蘇生をどう考えるかを、元気なうちから繰り返し話し合います。一度決めた内容は変更できます。'},
      {e:'⏱️', t:'期間を決めて透析を試す方法', b:'透析の利益がはっきりしない場合、何が改善すれば継続するかを事前に決め、一定期間だけ試行して再評価する方法があります。開始前に目標と中止を再検討する条件を共有します。'},
      {e:'🔄', t:'途中で再検討できます', b:'CKMを選んだ後でも、希望や病状が変われば透析を再検討できます。ただし、全身状態や血管の状態によっては透析が難しくなる場合があるため、考えが変わったときは早めに相談します。'},
      {e:'🌸', t:'最後まで支える治療です', b:'CKMは治療をあきらめることではありません。同時に「自然だから必ず穏やか」と保証できるものでもありません。起こりうる経過を共有し、苦痛をできるだけ和らげ、ご本人とご家族を最後まで支えます。'},
    ]
  },
  tx: {
    name:'腎移植', icon:'🫀', color:'#c0392b', bg:'#fef2f2', type:'therapy',
    cards:[
      {e:'🫀', t:'どんな治療？',               b:'提供された健康な腎臓を体内に移植し、腎臓本来の働きを取り戻すことを目指す治療です。移植した腎臓が順調に働けば、透析を行わずに生活できる可能性があります。'},
      {e:'📍', t:'移植腎はどこに入る？',       b:'移植した腎臓は、元の腎臓を取り除かずに<strong>おへその下・骨盤の中（腸骨窩）</strong>に入れます。元の腎臓は働いていなくてもそのまま残すことが多く、移植腎と合わせて体内に腎臓が3つある状態になります。'},
      {e:'🏥', t:'手術の2つのパターン',       b:'①生体腎移植：ご家族などのドナーから腎臓を提供していただき、計画的に手術を行います。\n\n②献腎移植：亡くなられた方から提供された腎臓を移植します。事前の待機登録が必要で、日本では腎臓単独の献腎移植の平均待機期間が約14年9か月と報告されています。'},
      {e:'🌟', t:'最も生理的な腎代替療法',     b:'透析は人工的に血液をきれいにしますが、移植は本物の腎臓が体内で機能する、最も生理的な腎代替療法です。長期的な生活の質が高くなる可能性があると報告されています。'},
      {e:'🍽️', t:'食事や水分の見直し', b:'移植した腎臓の働きや薬に合わせて、食事や飲める量を見直します。塩分や体重の管理は引き続き大切です。'},
      {e:'✈️', t:'仕事・旅行・スポーツ',       b:'薬を継続すれば、旅行も仕事もスポーツも活動の幅が大きく広がります。移植後にフルマラソンを走る方もいます。'},
      {e:'👶', t:'若い女性の方へ',              b:'移植後は妊娠・出産ができる可能性が高まります。透析中より妊娠しやすくなることが多いです（主治医にご相談ください）。'},
      {e:'🏥', t:'手術と入院', b:'全身麻酔での手術が必要です。入院期間や合併症、退院後の通院予定は移植施設で相談しましょう。'},
      {e:'💊', t:'移植腎を守る薬を継続',       b:'移植した腎臓を守るため、拒絶反応を抑える薬を毎日飲み続けます。飲み忘れると拒絶反応が起こる場合があります。'},
      {e:'🦠', t:'感染症に注意が必要',         b:'免疫抑制薬を飲むため、体の免疫力が下がります。風邪・肺炎・尿路感染などにかかりやすくなります。手洗い・うがい・定期検査で早期発見が大切です。'},
      {e:'⏳', t:'待機期間（献腎の場合）',     b:'亡くなった方からの腎移植（献腎）は、日本では腎臓単独の献腎移植の平均待機期間が約14年9か月と報告されています。家族など生体ドナーがいる場合は早く実施できます。'},
      {e:'👤', t:'こんな方に向いているかも',  b:'透析なしで生活したい方。活動的な生活を望む方。ドナーがいるか、長期待機も含めて検討できる方。'},
    ]
  }
};
// ======================================================
// FAQ DATA
// ======================================================
const FAQS = [
  { id:'life', icon:'⏳', label:'長生きできる？', q:'透析やCKMで、今後の見通しはどう変わりますか？', short:'年齢だけでなく、体力・病気・生活目標で大きく異なります',
    cards:[
      {e:'📈', t:'年齢別の平均余命（参考データ）', b:'JSDTの調査では、透析を受けている患者さん全体について、その年の生存・死亡の状況から計算した「平均余命（今後生きられる年数の目安）」が年齢ごとに算出されています。<br><br>50歳　約17〜20年<br>60歳　約12〜14年<br>70歳　約8〜9年<br>80歳　約5〜6年<br><br>これは「ここで寿命が尽きる」という意味ではありません。重い合併症がある方や高度フレイルの方も含めた、その年齢の透析患者さん全体の平均的な目安です。合併症が少なく、食事・水分の自己管理がしっかりできている方は、この年数を大きく上回ることが少なくありません。<br><br><span style="font-size:0.78rem;color:#94a3b8;">出典：日本透析医学会「わが国の慢性透析療法の現況（2021年12月31日現在）」補足表14（2020年の生存・死亡状況に基づく平均余命、男女の値を範囲で表示）</span>'},
      {e:'💧', t:'透析で改善できること', b:'尿毒症、むくみ、息苦しさ、高カリウム血症などを改善し、生命を延ばせる可能性があります。比較的元気で自立した方では、透析の利益が大きいことがあります。<br><br>血液透析を受けている方では、透析と透析の間に体重（水分）が大きく増えるほど、心臓に負担がかかり心不全が悪化しやすくなることが分かっています。逆に言えば、<strong style="color:#e53e3e;">自宅での水分・塩分の管理は、ただ我慢するためのものではなく、長期的な見通しに直結する「ご自身にできる一番大きな取り組み」</strong>です。'},
      {e:'📊', t:'透析患者の主な死因（2024年）', b:'これは、日本人全体の死因とはっきり違います。一般の方は「がん→心疾患→老衰」の順ですが、透析を受けている方では感染症が1位です。<br><br><div style="border-radius:14px;overflow:hidden;border:1px solid #e2e8f0;margin:4px 0 12px;"><div style="display:grid;grid-template-columns:1fr 1fr;font-size:0.8rem;font-weight:800;"><div style="background:#fef2f2;color:#b91c1c;padding:8px 6px;text-align:center;">透析患者</div><div style="background:#eff6ff;color:#1d4ed8;padding:8px 6px;text-align:center;border-left:1px solid #e2e8f0;">日本人全体</div></div><div style="display:grid;grid-template-columns:1fr 1fr;font-size:0.85rem;text-align:center;border-top:1px solid #e2e8f0;"><div style="padding:8px 6px;">① 感染症 約24%</div><div style="padding:8px 6px;border-left:1px solid #e2e8f0;">① がん 約24%</div></div><div style="display:grid;grid-template-columns:1fr 1fr;font-size:0.85rem;text-align:center;border-top:1px solid #e2e8f0;"><div style="padding:8px 6px;">② 心不全 約19%</div><div style="padding:8px 6px;border-left:1px solid #e2e8f0;">② 心疾患 約14%</div></div><div style="display:grid;grid-template-columns:1fr 1fr;font-size:0.85rem;text-align:center;border-top:1px solid #e2e8f0;"><div style="padding:8px 6px;">③ がん 約7%</div><div style="padding:8px 6px;border-left:1px solid #e2e8f0;">③ 老衰 約13%</div></div></div>腎不全による免疫機能の低下、加齢、糖尿病、低栄養、血管アクセスやカテーテルの使用などが背景にあります。以前は心不全が最も多い死因でしたが、近年は感染症が最も多くなっています。<br><br><strong style="color:#e53e3e;">だからこそ、肺炎球菌ワクチン・インフルエンザワクチン・帯状疱疹ワクチンの接種は特に重要です。</strong>毎日の手洗い・うがい・足の観察（フットケア）に加えて、これらの予防接種は重い感染症を防ぐための具体的な手段です。<br><br>2位の心不全を防ぐには、体重（水分）と塩分の管理が大きく関係します。<br><br><span style="font-size:0.78rem;color:#94a3b8;">出典：日本透析医学会「わが国の慢性透析療法の現況（2024年12月31日現在）」／厚生労働省「令和6年（2024年）人口動態統計」</span>'},
      {e:'🔍', t:'治療法によって報告されている特徴があります', b:'<strong>施設血液透析（HD/HDF）</strong>：十分な治療量を確保することで、尿毒症や体液過剰による心臓への負担を改善できます。<br><br><strong>在宅血液透析（HHD）</strong>：頻回・長時間行う場合、施設透析より緩やかに水分を引けるぶん心臓への負担が少なくなり、良好な生命予後が報告されることがあります。<br><br><strong>腹膜透析（PD）</strong>：残っている腎機能を保ちやすい傾向があり、生活の質を保ちながら続けられる方が多くいます。<br><br><strong>腎移植</strong>：適応がある方では、透析を続けるより生命予後が改善する可能性が高いとされています。'},
      {e:'🌿', t:'CKMを選ぶ場合', b:'一般には透析より生存期間が短くなる可能性がありますが、高度フレイルや重い併存疾患がある方では、透析による上乗せ利益が小さい場合があります。症状緩和と本人が大切にする生活を中心にします。'},
      {e:'🏡', t:'治療法の比較には限界があります', b:'在宅透析や移植で良好な成績が報告されても、選ばれる患者さんの年齢や自立度が異なるため、単純な順位づけはできません。医学的適応と生活目標の両方を確認します。'},
      {e:'💬', t:'主治医に聞いてよいこと', b:'「透析をした場合としない場合で、私の場合は何が変わりそうですか」「入院や通院、自宅で過ごせる時間はどうなりそうですか」と尋ねてください。幅をもった見通しを一緒に考えます。'},
    ]},
  { id:'money', icon:'💰', label:'お金が心配', q:'治療費はどのくらいかかりますか？毎月支払っていけるか心配です。', short:'経済的な理由で治療を諦める必要はありません',
    cards:[
      {e:'💰', t:'結論：自己負担は極限まで抑えられます', b:'透析にかかる医療費の総額は月約40〜50万円と大きな金額ですが、あなたがこの金額を窓口で支払う必要は一切ありません。日本の優れた医療保険制度が守ってくれます。実際の窓口負担が「月1〜2万円程度、またはそれ以下」で収まる方がほとんどです。'},
      {e:'📄', t:'①「特定疾病療養受療証」（上限1〜2万円）', b:'ご加入の健康保険（国保・社保など）に申請して「特定疾病療養受療証」を取得します。病院窓口に提示するだけで、1か月の透析医療費の上限が自動的に「1万円（高所得の方は2万円）」でストップします。'},
      {e:'♿', t:'②身体障害者手帳（1級）の取得',       b:'透析を始めるタイミングで、原則として身体障害者手帳「1級」を取得できます。税金の控除・交通機関や高速道路の割引など、生活を支える様々な福祉サポートを受けられるようになります。'},
      {e:'🏛️', t:'③自治体の医療費助成でさらに軽くなることも', b:'手帳1級を取得すると、お住まいの自治体が実施している「重度心身障害者への医療費助成」を受けられる場合があります。所得などの条件を満たせば、①の1万円からさらに自己負担が軽くなることがあります。'},
      {e:'🗣️', t:'④申請の手順はしっかりご案内します',   b:'申請はご本人・ご家族が市役所等の窓口で行っていただく必要がありますが、「いつ・どこへ・何の書類を出せばよいか」は当院スタッフが分かりやすくご説明します。「役所の手続きは難しそう…」と一人で悩まず、まずご相談ください。'},
    ]},
  { id:'tx-donor', icon:'🎂', label:'腎移植は何歳までできるの？', q:'腎移植は何歳までできますか？', short:'年齢だけで決まるものではありません',
    cards:[
      {e:'🎂', t:'年齢の上限はありますか？', b:'腎移植を受ける年齢に、一律の上限はありません。<br><br>日本移植学会の指針では<strong style="color:#e53e3e;">70歳</strong>前後が一つの目安とされていますが、<strong style="color:#e53e3e;">70歳</strong>を超えていても、心臓や肺の状態、がんや感染症の有無、体力、服薬管理などに問題がなければ、腎移植を受けられる可能性があります。<br><br>年齢だけで決めるのではなく、実際の体の状態や手術に耐えられるかを、移植施設で総合的に判断します。「もう高齢だから無理」と自分で決めず、希望があれば主治医にご相談ください。'},
      {e:'🤝', t:'ちなみに：腎臓は誰からもらうの？', b:'腎移植には、生きている方から腎臓を1つ提供してもらう<strong>生体腎移植</strong>と、亡くなられた方から提供された腎臓を移植する<strong>献腎移植</strong>の2つの方法があります。'},
      {e:'👨‍👩‍👧', t:'生体腎移植', b:'ご家族など、生きている方から、2つある腎臓のうち1つを提供してもらう方法です。提供者（ドナー）として多いのは、配偶者・親・兄弟姉妹・成人した子どもなどです。<br><br>血液型が違っていても、検査や治療（脱感作療法）によって移植できる場合があります。<br><br>ただし、提供する方の健康と自由な意思が最優先です。本人が望まない場合に、提供を求めることはできません。'},
      {e:'🕊️', t:'献腎移植', b:'亡くなられた方が生前に示した意思や、ご家族の承諾によって提供された腎臓を移植する方法です。腎臓は、脳死と判定された方、または心臓が停止して亡くなられた方から提供されることがあります。<br><br>特定の知人から直接もらうのではなく、あらかじめ日本臓器移植ネットワークに登録し、提供があったときに血液型や適合性、待機期間などに基づいて移植を受ける方が選ばれます。<br><br>提供数が限られているため、登録してもすぐに受けられるわけではなく、平均約14年9か月という長い期間待つことがあります。'},
      {e:'📝', t:'まとめ', b:'<strong>生体腎移植</strong>：生きているご家族などから、腎臓を1つ提供してもらう方法<br><br><strong>献腎移植</strong>：亡くなられた方から提供された腎臓を、日本臓器移植ネットワークを通じて移植する方法<br><br>どちらも、移植施設で詳しい検査と説明を受けたうえで進めます。'},
    ]},
  { id:'work', icon:'💼', label:'仕事は続けられる？', q:'仕事は辞めないといけませんか？', short:'治療を受けながら働く方法を一緒に探せます',
    cards:[
      {e:'👥', t:'多くの方が働いています',           b:'透析をしながら仕事を続けている方はたくさんいます。勤務時間や通院方法を一緒に確認しましょう。'},
      {e:'🌙', t:'当院の夜間透析コース',              b:'当院では月・水・金の夜間透析コースをご用意しています。18時までにご入室いただければ、22時30分までには終了します。日中はフルタイムで働き、夜間に透析を受けることができます。'},
      {e:'🌙', t:'APDで日中を使いやすく',               b:'夜間に機械が自動で透析するAPDなら、昼間はほぼ自由に過ごせます。仕事・学業と特に両立しやすい選択肢です。'},
      {e:'🏡', t:'HHDは時間を調整しやすい',     b:'在宅血液透析（HHD）は医療者と相談して透析時間を調整できるため、仕事のスケジュールに合わせやすいです。'},
      {e:'🫀', t:'移植後は活動の幅が広がる',         b:'腎移植後は透析の時間に縛られず働ける方が多いです。フルタイム・出張などが可能になる場合があります。'},
    ]},
  { id:'pain', icon:'😖', label:'血液透析は痛い？', q:'血液透析は痛いですか？', short:'痛みを和らげる工夫がたくさんあります',
    cards:[
      {e:'✅', t:'痛みや不安をお聞かせください',             b:'痛みの感じ方は人それぞれです。どんな時にどこが痛むか、スタッフに伝えてください。'},
      {e:'💉', t:'HDの針について',                   b:'血液透析では毎回腕に2か所、針を刺します。\n\n【なぜ2か所？】透析は1分間に約200mlという大量の血液を体の外に取り出し、きれいにして返す治療です。「血液を抜く道」と「きれいになった血液を返す道」の2本が必要なため、針も2か所になります。\n\n痛みは、針を刺す30〜60分前に痛み止めテープや麻酔クリームを使うことである程度和らげることができます。'},
      {e:'🏠', t:'腹膜透析は針を刺さない',              b:'腹膜透析はお腹のカテーテルに液を繋ぐだけで、毎回針を刺しません。少し張る感覚がある程度で痛みはほとんどありません。'},
      {e:'🗣️', t:'遠慮なく相談を',                  b:'痛みが気になる場合は、遠慮せず医療スタッフに伝えてください。担当スタッフと一緒に対処法を考えましょう。'},
    ]},
  { id:'travel', icon:'✈️', label:'旅行できる？', q:'旅行はできますか？', short:'工夫次第で旅行を楽しめます',
    cards:[
      {e:'🌍', t:'旅行できます',                     b:'治療法を工夫すれば、国内外への旅行は十分可能です。実際に海外旅行を楽しんでいる透析患者さんもたくさんいます。'},
      {e:'🗾', t:'HD：旅行先で施設を予約',           b:'全国に約4,500施設あるため、旅行先でも透析を受けられます。旅行前に施設を予約するだけです。'},
      {e:'✈️', t:'CAPD：液を旅行先に送ってもらう',   b:'腹膜透析は透析液を旅行先に配送してもらう手配ができます。機械不要なCAPDは特に旅行しやすいです。'},
      {e:'🫀', t:'移植後は旅行の幅が大きく広がる',   b:'腎移植後は薬を継続すれば、旅行の幅が大きく広がります。透析の時間に縛られない生活が期待できます。'},
    ]},
  { id:'food', icon:'🍽️', label:'食事はどうなる？', q:'家族と別の食事になりますか？', short:'工夫次第でご家族と同じ食事を楽しめます',
    cards:[
      {e:'🍱', t:'食卓を一緒に囲む工夫', b:'家族と同じおかずを楽しめるよう、薄味のうちに取り分ける方法があります。主食・主菜・副菜の量は、あなたの治療と栄養状態に合わせて考えます。'},
      {e:'🧂', t:'主な注意点：塩分',                 b:'どの治療法でも、塩分（ナトリウム）の制限は大切です。血圧管理のために重要です。'},
      {e:'🥦', t:'血液透析で大切にしたいこと', b:'主食に魚や肉、卵などのおかずを組み合わせます。透析が十分にできているかを確認し、それでもカリウムやリンが高ければ、医師が薬で調整することもできます。ご自身で薬を増やしたり、食事を大幅に減らしたりせず、ご相談ください。'},
      {e:'🥗', t:'腹膜透析での食事', b:'交換の状況や体調と一緒に検査値を確認しましょう。カリウムが低くなることもあります。果物や野菜を一律に減らさず、量を相談してください。'},
      {e:'🫀', t:'移植後の食事', b:'移植腎の働きやお薬に合わせて食事や飲める量を見直します。塩分や体重管理も続けます。'},
      {e:'👩‍🍳', t:'管理栄養士に相談を',             b:'食事のことで困ったら、病院の管理栄養士に相談しましょう。美味しく食べる工夫をたくさん教えてもらえます。'},
    ]},
  { id:'family', icon:'👨‍👩‍👧', label:'家族の負担は？', q:'家族に負担をかけますか？', short:'一人でもできる治療法があります',
    cards:[
      {e:'🙋', t:'一人でもできる方法があります',     b:'施設透析（HD）や腹膜透析（CAPD・APD）は、基本的に一人で行える治療です。家族の手助けは必須ではありません。'},
      {e:'🤝', t:'HHDは介助者のサポートが必要',      b:'在宅血液透析（HHD）は原則として、一緒にトレーニングを受けたご家族（介助者）のサポートが必要です。日々の準備など、無理のない分担を一緒に考えましょう。'},
      {e:'❤️', t:'家族も一緒に説明を聞こう',         b:'ご家族が治療を理解してくれると、患者さんの精神的な安心感が大きく変わります。外来にご家族と来ていただくことをおすすめします。'},
      {e:'🗣️', t:'本音を話し合うことが大切',         b:'「迷惑をかけたくない」と一人で抱え込まず、ご家族と率直に話し合うことが長く治療を続けるための基盤になります。'},
    ]},
  { id:'change', icon:'🔄', label:'途中で変えられる？', q:'一度選んだ治療法は変えられますか？', short:'病状と暮らしに合わせて見直せます',
    cards:[
      {e:'💡', t:'一度決めたら一生、ではありません', b:'体調、残存腎機能、仕事、介護、家族状況、本人の希望に合わせて、治療法を見直せます。'},
      {e:'🔄', t:'治療のリレー', b:'PDからHD、施設HDからHHD、透析を続けながら移植を待つなど、複数の治療を順番に使うことがあります。'},
      {e:'🫃', t:'PDからHDへ移ることがあります', b:'PDは残存腎機能と腹膜の働きを合わせて行います。時間の経過、腹膜炎、除水不足、透析量不足などにより、HD併用やHDへの移行を検討します。'},
      {e:'🩸', t:'HD開始後も尿が出る方はいます', b:'血液透析を始めたから腎臓が「休む」のではありません。原疾患の進行、血圧変動、感染症、脱水などによって残存腎機能が低下しますが、その速さには大きな個人差があります。'},
      {e:'🌿', t:'CKMも再検討できます', b:'希望が変われば透析を検討できます。ただし病状が進んでからでは安全に開始できない場合もあるため、気持ちの変化は早めに伝えてください。'},
      {e:'🗣️', t:'定期的に確認しましょう', b:'「今の治療で守りたい生活が守れているか」「負担が大きくなっていないか」を、患者さん・家族・医療チームで繰り返し確認します。'},
    ]},
  { id:'tired', icon:'😴', label:'血液透析後に疲れる？', q:'血液透析の後は疲れて何もできなくなりますか？', short:'毎回ぐったりになるわけではありません',
    cards:[
      {e:'🚶', t:'透析後も普段通りに活動できます',     b:'ペースに体が慣れてくると、透析が終わった後にそのまま買い物に行ったり、家事や趣味を楽しんだりする方はたくさんいます。「透析の日は一日中何もできない」と諦める必要はありません。'},
      {e:'💧', t:'疲れの主な原因は「水分の引きすぎ」', b:'透析後に強いだるさを感じる一番の原因は、短時間で多くの水分を引くことによる血圧の低下です。体がその変化についていけないときにきつさが出やすくなります。'},
      {e:'⚠️', t:'「極端にきつい」は体からのサインです', b:'「毎回ぐったりして動けない」場合は、「透析だから当たり前」とは思わないでください。目標体重（ドライウェイト）の設定が合っていなかったり、心臓など別の原因が隠れているサインかもしれません。'},
      {e:'🔍', t:'原因を調べてしっかり調整します',     b:'つらいときは絶対に我慢せず、スタッフに伝えてください。水分の引き方を緩やかにしたり、目標体重の設定を見直したり、他に原因がないか検査をして、快適に過ごせるようサポートします。'},
      {e:'🥤', t:'日頃の水分管理が一番の予防になります', b:'透析と透析の間の体重（水分）増加を少なくすることが、急激に水を引く必要をなくし、「透析後の疲れ」を防ぐ一番の近道です。一緒に無理のないペースを考えていきましょう。'},
    ]},
];
// ======================================================
// STORIES DATA
// ======================================================
const STORIES = [
  { id:'a', name:'Aさん 52歳 会社員', icon:'👨‍💼', color:'#2874a6', therapy:'hd', preview:'スタッフに任せられる安心と仕事の両立を重視し、夜間の施設透析を選びました', cards:[
    {e:'👨‍💼',t:'Aさんが大切にしたこと',b:'仕事を続けることと、治療操作を医療スタッフに任せられる安心感でした。'},
    {e:'🗣️',t:'話し合ったこと',b:'夜間透析の時間、通勤経路、透析後の疲労、食事・水分管理を家族と職場も含めて確認しました。'},
    {e:'🏥',t:'選んだ方法',b:'通院可能な夜間施設血液透析を選びました。治療開始後も勤務時間と体調を見ながら調整しています。'},
    {e:'💬',t:'Aさんの振り返り',b:'「自分で全部を管理しなくてよい安心が、私には合っていました。仕事との両立は、始める前に具体的に相談したことが役立ちました。」'}]},
  { id:'b', name:'Bさん 41歳 子育て中', icon:'👩‍👧', color:'#6c5ce7', therapy:'apd', preview:'昼間の子育て時間を守るため、家族と話し合って夜間APDを選びました', cards:[
    {e:'👩‍👧',t:'Bさんが大切にしたこと',b:'子どもの送り迎えや学校行事に参加することでした。'},
    {e:'🔍',t:'確認したこと',b:'腹部手術歴、手先の操作、物品スペース、緊急時の連絡、夫が不在の日の対応を確認しました。'},
    {e:'🌙',t:'選んだ方法',b:'夜間に機械で行うAPDを選びました。毎日の接続は必要ですが、昼間の予定を保ちやすくなりました。'},
    {e:'💬',t:'Bさんの振り返り',b:'「自由な治療ではなく、毎日続ける治療です。それでも、私が守りたかった昼間の時間に合っていました。」'}]},
  { id:'h', name:'Hさん 58歳 自営業', icon:'🏡', color:'#1a8c78', therapy:'hhd', preview:'治療時間を自分の仕事に合わせるため、介助者と一緒にHHDの訓練を受けました', cards:[
    {e:'🏡',t:'Hさんが大切にしたこと',b:'自営業を続けながら、十分な透析を行うことでした。'},
    {e:'👥',t:'家族と確認したこと',b:'自己穿刺、治療中の見守り、介助者の休息、機器スペース、停電時の対応を具体的に確認しました。'},
    {e:'📚',t:'選んだ方法',b:'数か月の訓練後にHHDを開始しました。体調と家族負担を定期的に見直しています。'},
    {e:'💬',t:'Hさんの振り返り',b:'「自宅でできる自由だけでなく、責任もあります。家族が無理をしていないかまで含めて治療だと思っています。」'}]},
  { id:'c', name:'Cさん 40歳 旅行好き', icon:'✈️', color:'#c0392b', therapy:'tx', preview:'手術と薬の負担を理解し、生体腎移植を家族と別々に面談して検討しました', cards:[
    {e:'✈️',t:'Cさんが大切にしたこと',b:'透析時間に縛られず、仕事と旅行を続けることでした。'},
    {e:'🫀',t:'慎重に確認したこと',b:'ドナー候補の安全と自発性、手術リスク、免疫抑制薬、感染症、妊娠を含む将来計画を確認しました。'},
    {e:'🤝',t:'選んだ方法',b:'ドナーとレシピエントがそれぞれ独立して説明を受け、撤回できることを確認したうえで生体腎移植を選びました。'},
    {e:'💬',t:'Cさんの振り返り',b:'「移植は万能ではありません。家族の善意を当然と思わず、双方が納得して決めたことが一番大切でした。」'}]},
  { id:'k', name:'Kさん 86歳 一人暮らし', icon:'🌿', color:'#4a7c59', therapy:'ckm', preview:'高度フレイルと心不全があり、自宅で穏やかに過ごすことを優先してCKMを選びました', cards:[
    {e:'🌿',t:'Kさんが大切にしたこと',b:'入退院を繰り返すより、住み慣れた自宅で過ごすことでした。'},
    {e:'⚖️',t:'説明を受けたこと',b:'透析で改善する可能性と、通院・血圧低下・機能低下の負担、CKMで起こりうる症状の両方を説明されました。'},
    {e:'🤝',t:'選んだ方法',b:'CKMを選び、利尿薬、貧血治療、訪問診療、訪問看護を継続しました。救急搬送や蘇生についても繰り返し話し合いました。'},
    {e:'💬',t:'Kさん家族の振り返り',b:'「透析をしないと決めて終わりではなく、むしろ支える人が増えました。本人の希望を何度も確認できたことが救いでした。」'}]},
  { id:'m', name:'Mさん 79歳 まだ迷っている', icon:'⏱️', color:'#e67e22', therapy:'hd', preview:'利益がはっきりせず、目標を決めて期間限定で透析を試すことにしました', cards:[
    {e:'⏱️',t:'Mさんが迷った理由',b:'透析で息苦しさが改善する可能性がある一方、フレイルが強く、通院負担も大きい状態でした。'},
    {e:'🎯',t:'始める前に決めた目標',b:'食欲、歩行、在宅復帰、息苦しさが改善するかを4週間で評価し、改善が乏しければ方針を再検討すると共有しました。'},
    {e:'🗣️',t:'大切だったこと',b:'「とりあえず始める」のではなく、何のために試すのか、誰がいつ評価するのかを事前に決めました。'},
    {e:'💬',t:'Mさんの振り返り',b:'「迷っていることをそのまま話せました。始めるか、始めないかの二択ではないと知って安心しました。」'}]},
];
// ======================================================
// VALUE CLARIFICATION DATA
// ======================================================
const OPTION_META = {
  hd:  {name:'血液透析（HD）', icon:'🏥', color:'#2874a6', bg:'#eff6ff', open:'hd'},
  hhd: {name:'在宅血液透析（HHD）', icon:'🏡', color:'#1a8c78', bg:'#ecfdf5', open:'hhd'},
  pd:  {name:'腹膜透析（PD/APD）', icon:'🫃', color:'#8e44ad', bg:'#f5f3ff', open:'capd'},
  tx:  {name:'腎移植', icon:'🫀', color:'#c0392b', bg:'#fef2f2', open:'tx'},
  ckm: {name:'保存的腎臓療法（CKM）', icon:'🌿', color:'#4a7c59', bg:'#f0fdf4', open:'ckm'},
};
const GAME = { steps:[
  { q:'これからの治療で、今いちばん大切にしたいことは？', opts:[
    {l:'⏳ できるだけ長く生きる可能性を大切にしたい', tag:'生命予後を重視', links:{hd:'尿毒症や体液過剰を改善する治療を検討したい',hhd:'十分な透析量を確保する方法に関心がある',pd:'自宅治療を続けながら腎不全を補いたい',tx:'適応があれば移植による長期的な利益を検討したい'}},
    {l:'🏠 自宅や家族との時間を大切にしたい', tag:'自宅・家族時間を重視', links:{hhd:'自宅で行う血液透析が生活に合うか確認したい',pd:'自宅中心の治療が生活に合うか確認したい',ckm:'透析を行わず自宅で過ごす時間を重視する考えも話し合いたい',tx:'移植後の生活自由度が希望に合うか確認したい'}},
    {l:'💼 仕事・学業・趣味をできるだけ続けたい', tag:'社会生活を重視', links:{hd:'夜間透析など通院時間の工夫を確認したい',hhd:'治療時間を生活に合わせられるか確認したい',pd:'CAPD・APDのどちらが生活に合うか確認したい',tx:'適応があれば移植後の活動性を検討したい'}},
    {l:'🌿 治療の負担を抑え、苦痛を少なく過ごしたい', tag:'負担と症状緩和を重視', links:{hd:'操作をスタッフに任せる安心が負担軽減になる可能性がある',ckm:'透析を行わず症状緩和を中心にする選択を詳しく話し合いたい'}},
  ]},
  { q:'治療する場所や通院について、どの考えに近いですか？', opts:[
    {l:'🏥 定期的に通院し、スタッフのそばで受けたい', tag:'施設での安心を重視', links:{hd:'医療スタッフの見守りを受けられる施設透析と関係が深い'}},
    {l:'🏡 通院を減らし、自宅中心にしたい', tag:'自宅治療を希望', links:{hhd:'自宅で行う血液透析を検討する理由になる',pd:'自宅中心の腹膜透析を検討する理由になる',ckm:'訪問診療などを用いた自宅中心の支援を考えたい'}},
    {l:'↔️ 場所より、体調や安全性を優先したい', tag:'場所より安全性を重視', links:{}},
  ]},
  { q:'毎日の治療操作や記録を自分で行うことについてどう思いますか？', opts:[
    {l:'🙋 学んで自分で管理したい', tag:'自己管理に前向き', links:{hhd:'機械操作と自己穿刺の訓練に取り組めるか確認したい',pd:'清潔操作と毎日の治療を継続できるか確認したい'}},
    {l:'🤝 支援があれば取り組めるかもしれない', tag:'支援付き自己管理を検討', links:{hhd:'介助者と一緒に訓練できるか確認したい',pd:'家族支援や訪問看護を含めて継続可能か確認したい'}},
    {l:'🏥 自分で操作するよりスタッフに任せたい', tag:'スタッフ管理を希望', links:{hd:'治療操作をスタッフに任せられる',ckm:'透析機器の自己操作を行わない方法も話し合いたい'}},
  ]},
  { q:'ご家族や身近な方から、継続的な協力を得られそうですか？', opts:[
    {l:'👨‍👩‍👧 継続して協力してもらえそう', tag:'家族支援あり', links:{hhd:'介助者の同席と役割を具体的に確認したい',pd:'必要時に操作や生活を支援してもらえる可能性がある',ckm:'在宅療養時の支援体制を一緒に整えたい'}},
    {l:'🕰️ 一部なら可能だが、毎日は難しい', tag:'家族支援は限定的', links:{hd:'通院・送迎以外の治療操作をスタッフが担う',pd:'本人中心で継続できるか、外部支援も含めて確認したい',ckm:'訪問サービスを含めた支援体制が必要'}},
    {l:'🙋 家族の協力は期待しにくい', tag:'外部支援が必要', links:{hd:'通院手段を確保できれば施設内の治療はスタッフが担う',pd:'本人のみで安全に継続できるか慎重に確認したい',ckm:'訪問診療・介護など地域支援を早めに整えたい'}},
    {l:'❓ まだ家族と話せていない', tag:'家族との話し合いが必要', links:{}},
  ]},
  { q:'手術と、移植後に免疫を抑える薬を飲み続けることをどう考えますか？', opts:[
    {l:'🫀 適応があれば詳しく検討したい', tag:'移植を検討したい', links:{tx:'生体・献腎移植の適応、利益、リスクを詳しく確認したい'}},
    {l:'🤔 不安はあるが、説明を聞いて考えたい', tag:'移植情報を希望', links:{tx:'手術や免疫抑制薬への不安を整理しながら検討したい'}},
    {l:'⚠️ できれば手術や免疫抑制薬は避けたい', tag:'移植以外を希望', links:{hd:'移植を行わない腎代替療法として検討できる',hhd:'移植を行わない在宅治療として検討できる',pd:'移植を行わない在宅治療として検討できる',ckm:'手術を伴う腎代替療法を行わない方法として話し合える'}},
  ]},
  { q:'シャントへの自己穿刺や、お腹のカテーテルを使う治療についてどう思いますか？', opts:[
    {l:'✅ 必要なら練習してみたい', tag:'自己穿刺・カテーテルを検討可', links:{hhd:'自己穿刺を安全に習得できるか確認したい',pd:'腹膜カテーテルと清潔操作を受け入れられるか確認したい'}},
    {l:'🤔 どちらも不安だが、見学して考えたい', tag:'治療見学を希望', links:{hhd:'実際の機器と自己穿刺訓練を見て考えたい',pd:'バッグ交換やAPD機器を見て考えたい'}},
    {l:'🚫 できればどちらも避けたい', tag:'穿刺・カテーテルを避けたい', links:{hd:'自己穿刺は不要だが、施設で毎回穿刺を受けることを確認したい',tx:'移植後に透析アクセスが不要となる可能性がある',ckm:'透析アクセスを作らない方法として話し合いたい'}},
  ]},
  { q:'透析で長く生きられる可能性があっても、負担が大きい場合はどう考えたいですか？', opts:[
    {l:'⏳ 負担があっても、生命を延ばす治療を優先したい', tag:'延命効果を優先', links:{hd:'透析による利益を積極的に検討したい',hhd:'十分な透析を行う方法を検討したい',pd:'生活に合わせて透析を継続する方法を検討したい',tx:'適応があれば移植の利益を検討したい'}},
    {l:'⚖️ 長さと生活の質のバランスを取りたい', tag:'生命と生活のバランスを重視', links:{hd:'症状改善と通院負担を比較したい',hhd:'治療量と自己管理負担を比較したい',pd:'自宅生活と毎日の管理負担を比較したい',tx:'長期的利益と手術・薬の負担を比較したい',ckm:'透析を行わない場合の生活と予後も比較したい'}},
    {l:'🌿 長さより、苦痛を減らし大切な場所で過ごしたい', tag:'快適さと療養場所を優先', links:{ckm:'症状緩和と療養場所を中心としたCKMを詳しく話し合いたい'}},
    {l:'❓ まだ決められない', tag:'まだ迷っている', links:{}},
  ]},
]};
// ======================================================
// 読了管理
// ======================================================
function getReadMap() {
  try { return JSON.parse(localStorage.getItem('readMap') || '{}'); } catch(e) { return {}; }
}
function markRead(id) {
  const m = getReadMap();
  m[id] = true;
  try { localStorage.setItem('readMap', JSON.stringify(m)); } catch(e) {}
  updateTherapyBadges();
}
function resetReadStatus() {
  if (!confirm('読了記録をすべてリセットしますか？')) return;
  try { localStorage.removeItem('readMap'); } catch(e) {}
  updateTherapyBadges();
}
function updateTherapyBadges() {
  const m = getReadMap();
  document.querySelectorAll('[data-tid]').forEach(btn => {
    const tid = btn.dataset.tid;
    // 腹膜透析（PD）はCAPD・APDどちらかを読めば「読んだ」とみなす
    const isRead = tid === 'pd' ? !!(m.capd || m.apd) : !!m[tid];
    let badge = btn.querySelector('.read-badge');
    if (!badge) {
      badge = document.createElement('span');
      badge.className = 'read-badge';
      btn.appendChild(badge);
    }
    if (isRead) {
      badge.textContent = '✅ 読んだ';
      badge.className = 'read-badge done';
    } else {
      badge.textContent = 'まだ';
      badge.className = 'read-badge yet';
    }
  });
}
// ======================================================
// 音声読み上げ
// ======================================================
let _isSpeaking = false;
// 読み上げ速度（右上チップで切替）
const SPEEDS = [
  { rate: 0.84,  label: '🐢 ゆっくり' },
  { rate: 1,  label: '🚶 ふつう' },
  { rate: 1.15, label: '🐇 はやい' },
];
let _spdIdx = 1;
(function(){ try { const s = parseInt(localStorage.getItem('speakSpeed')); if (s>=0 && s<SPEEDS.length) _spdIdx = s; } catch(e){} })();
function _updateSpeedChip() {
  const chip = document.getElementById('cv-speed-chip');
  if (chip) chip.textContent = SPEEDS[_spdIdx].label;
}
function cycleSpeed() {
  _spdIdx = (_spdIdx + 1) % SPEEDS.length;
  try { localStorage.setItem('speakSpeed', String(_spdIdx)); } catch(e){}
  _updateSpeedChip();
  if (_isSpeaking) childVoice.setSpeed(SPEEDS[_spdIdx].rate); // 再生中なら新しい速度で読み直し
}
function stopSpeak() {
   if (typeof childVoice !== 'undefined') childVoice.stop();
}
function toggleSpeak() {
  if(childVoice.active) childVoice.stop();
  else childVoice.start(childSpokenGuide(),SPEEDS[_spdIdx].rate);
}
// CARD VIEWER
// ======================================================
let CV = { type:'therapy', id:null, idx:0 };
function startTherapy(id) { CV={type:'therapy',id,idx:0}; renderCV(); go('s-card-viewer'); }
function startStory(id)   { CV={type:'story',  id,idx:0}; renderCV(); go('s-card-viewer'); }
function cvSrc() { return CV.type==='therapy' ? T[CV.id] : STORIES.find(s=>s.id===CV.id); }
function renderCV() {
  stopSpeak();
  _updateSpeedChip();
  const src=cvSrc(), c=src.cards[CV.idx], n=src.cards.length;
  const hdr=document.getElementById('cv-hdr');
  hdr.style.background=`linear-gradient(135deg,${src.color}cc,${src.color})`;
  document.getElementById('cv-title').textContent = src.icon+' '+src.name;
  document.getElementById('cv-pfill').style.width = `${((CV.idx+1)/n)*100}%`;
  document.getElementById('cv-plbl').textContent  = `${CV.idx+1} / ${n}`;
  document.getElementById('cv-emoji').textContent = c.e;
  document.getElementById('cv-ctitle').textContent= c.t;
  document.getElementById('cv-cbody').innerHTML = c.b.replace(/\n/g,'<br>');
  const body = document.getElementById('cv-cbody');
  if (c.t === '腹膜透析の継続期間について') {
    const note = document.createElement('p');
    note.textContent = '5年で約70％という数字は、日本のCAPDについて2006年に報告された推定です。3.2年は別の研究で得られた中央値です。治療を続けられる期間は一人ひとり異なります。';
    body.appendChild(note);
  }
  if (c.t === '待機期間（献腎の場合）' || c.t === '手術の2つのパターン') {
    const note = document.createElement('p');
    note.textContent = '約14年9か月は、2002年から2023年までに日本で腎臓単独の献腎移植を受けた方の平均です。今から登録する方の待機期間を予測する数字ではありません。';
    body.appendChild(note);
  }
  const nb=document.getElementById('cv-next');
  nb.textContent       = CV.idx===n-1 ? '完了 ✓' : '次へ →';
  nb.style.background  = src.color;
  nb.style.borderColor = src.color;
}
function cardNext() {
  const src=cvSrc();
  if (CV.idx < src.cards.length-1) { CV.idx++; renderCV(); window.scrollTo(0,0); return; }
  const hdr=document.getElementById('done-hdr');
  hdr.style.background=`linear-gradient(135deg,${src.color}cc,${src.color})`;
  document.getElementById('done-title').textContent = src.icon+' '+src.name;
  document.getElementById('done-sub').textContent   = src.name+'の全ての説明を読みました';
  if (CV.type === 'therapy') markRead(CV.id);
  document.getElementById('done-replay').onclick = ()=>{ CV.idx=0; renderCV(); go('s-card-viewer'); };
  const extra=document.getElementById('done-extra');
  extra.innerHTML = CV.type==='story'
    ? `<button class="btn ghost" onclick="go('s-stories')" style="margin-bottom:10px;">📚 他のストーリーを見る</button>`
    : `<button class="btn ghost" onclick="go('s-therapy-top')" style="margin-bottom:10px;">📖 他の治療法を見る</button>`;
  go('s-done');
}
function cardBack() { if(CV.idx>0){CV.idx--;renderCV();window.scrollTo(0,0);}else goBack(); }
// ======================================================
// FAQ GRID + CARD VIEWER
// ======================================================
function buildFaqGrid() {
  document.getElementById('faq-grid').innerHTML = FAQS.map(f =>
    `<button class="faq-btn" onclick="showFaq('${f.id}')">
       <span class="fi">${f.icon}</span>
       <span class="fl">${f.label}</span>
       <div class="fq">${f.q}</div>
     </button>`
  ).join('');
}
function buildWorryGrid() {
  const ids=['life','money','work','tx-donor','pain','travel','tired'];
  document.getElementById('worry-grid').innerHTML = ids.map(id=>{
    const f=FAQS.find(x=>x.id===id);
    return `<button class="tile-btn" onclick="showFaq('${f.id}')">
      <span class="t-ico">${f.icon}</span>
      <span class="t-lbl">${f.label}</span>
      <div class="t-sub">${f.short}</div>
    </button>`;
  }).join('');
}
let FV = { id:null, idx:0 };
function showFaq(id) { FV={id,idx:0}; renderFaq(); go('s-faq'); }
function renderFaq() {
  const f=FAQS.find(x=>x.id===FV.id);
  const c=f.cards[FV.idx], n=f.cards.length;
  document.getElementById('faq-htitle').textContent = f.label;
  document.getElementById('faq-content').innerHTML = `
    <div class="ans-card">
      <div class="ai">${f.icon}</div>
      <div class="aa">${f.label}</div>
    </div>
    <div class="prog-wrap"><div class="prog-fill" style="width:${((FV.idx+1)/n)*100}%"></div></div>
    <div class="prog-lbl">${FV.idx+1} / ${n}</div>
    <div class="big-card" style="min-height:220px;">
      <div class="be-wrap">${c.e}</div>
      <div class="bt">${c.t}</div>
      <div class="bb">${c.b}</div>
    </div>
    <div style="display:flex;gap:10px;margin-bottom:10px;">
      <button class="btn ghost" style="flex:1;margin-bottom:0;${FV.idx===0?'opacity:0.35;pointer-events:none;':''}"
        onclick="faqPrev('${f.id}')">← 前の情報</button>
      <button class="btn primary" style="flex:1;margin-bottom:0;" onclick="faqNext('${f.id}')">
        ${FV.idx===n-1?'✓ 一覧に戻る':'次の情報 →'}
      </button>
    </div>
  `;
}
function faqNext(id) {
  const f=FAQS.find(x=>x.id===id);
  if (FV.idx >= f.cards.length-1) { goBack(); return; }
  FV.idx++;
  renderFaq(); window.scrollTo(0,0);
}
function faqPrev(id) {
  if(FV.idx>0){ FV.idx--; renderFaq(); window.scrollTo(0,0); }
}
// ======================================================
// STORIES
// ======================================================
function buildStoryList() {
  document.getElementById('story-list').innerHTML = STORIES.map(s=>`
    <div class="story-card" onclick="startStory('${s.id}')">
      <div class="sc-ico">${s.icon}</div>
      <div class="sc-body">
        <div class="sc-name">${s.name}</div>
        <div class="sc-prev">${s.preview}</div>
        <span class="sc-tag" style="background:${s.color}18;color:${s.color};">${T[s.therapy].name}</span>
      </div>
      <div class="sc-arr">›</div>
    </div>`).join('') +
    `<div class="disc" style="margin-top:20px;">📚 体験談はここまでです。<br>分からないことや不安なことは、診察の際に遠慮なくお尋ねください。</div>`;
}
// ======================================================
// VALUE CLARIFICATION
// ======================================================
let GS = { step:0, answers:[] };

GAME.steps.forEach((step,i)=>{
 if(i<GAME.steps.length-1)step.opts.push({l:'まだわからない・迷っている',tag:'まだ迷っている',links:{}});
});
const rFields=[['ownNote','ご本人が大切にしたいこと'],['familyNote','ご家族が気がかりなこと'],['askNote','医療者に聞きたいこと']];
function dialogueHTML(){
 const lines=rFields.map(([id,title])=>{
   const value=document.getElementById(id).value.trim();
   return value?'<div class="r-entry"><b>'+title+'</b><div>'+escapeHtml(value)+'</div></div>':'';
 }).join('');
 return lines?'<div class="card r-notes">'+lines+'</div>':''
}
function clearDialogue(){
 _lastResultData=null;_consideringIds=[];
 rFields.forEach(([id])=>document.getElementById(id).value='');
}
function gameStart(){
 if(_lastResultData&&rFields.some(([id])=>document.getElementById(id).value.trim())&&!confirm('入力した相談メモを消して、はじめから整理しますか？')){
   if(!document.getElementById('s-result').classList.contains('active'))go('s-result');
   return
 }
 if(document.getElementById('s-result').classList.contains('active')){
   navStack=navStack.filter(id=>id!=='s-game'&&id!=='s-result'&&id!=='s-doctor');
   _act('s-game')
 }else go('s-game');
 clearDialogue();GS={step:0,answers:[]};renderGame()
}
function compareOn(i){
 document.querySelectorAll('[data-view]').forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.view)===i)));
 const screen=document.getElementById('s-compare');
 screen.classList.toggle('r-filtered',i!==-1);
 screen.querySelectorAll('.therapy-profile').forEach(card=>card.querySelectorAll('.tp-item').forEach((it,n)=>it.hidden=i!==-1&&i!==n));
 document.getElementById('compareCount').textContent=i===-1?'治療法ごとに5項目をまとめて表示中':'「'+document.querySelector('[data-view="'+i+'"]').textContent+'」について5つの治療法を表示中';
}
document.querySelectorAll('[data-view]').forEach(el=>el.addEventListener('click',()=>compareOn(Number(el.dataset.view))));


function renderGame() {
  const step=GAME.steps[GS.step], total=GAME.steps.length;
  document.getElementById('gm-pfill').style.width=`${((GS.step+1)/total)*100}%`;
  document.getElementById('gm-plbl').textContent=`質問 ${GS.step+1} / ${total}`;
  const intro=document.getElementById('game-intro'); if(intro) intro.style.display=GS.step===0?'block':'none';
  const prev=GS.answers[GS.step];
  let html=`<div class="game-q">Q${GS.step+1}. ${step.q}</div>`;
  step.opts.forEach((o,i)=>{
    const sel=prev===i?' picked':'';
    html+=`<button class="game-opt${sel}" aria-pressed="${prev===i}" onclick="gameAns(${i},this)">${o.l}</button>`;
  });
  html+='<button id="gameNext" class="ng-go" onclick="gameAdvance()" '+(prev===undefined?'disabled':'')+'>'+(GS.step===total-1?'話し合いの準備へ':'次の質問へ')+'</button>';
  document.getElementById('game-content').innerHTML=html;
}
function gameAns(i,btn){
 GS.answers[GS.step]=i;
 document.querySelectorAll('.game-opt').forEach((b,j)=>{b.classList.toggle('picked',j===i);b.setAttribute('aria-pressed',String(j===i))});
 document.getElementById('gameNext').disabled=false;
}
function gameAdvance(){
 if(GS.answers[GS.step]===undefined)return;
 if(GS.step<GAME.steps.length-1){GS.step++;renderGame();window.scrollTo(0,0)}
 else calcAndShowResult();
}
function gamePrev() { if(GS.step>0){GS.step--;renderGame();window.scrollTo(0,0);}else goBack(); }
function escapeHtml(s){return String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));}
function collectDecisionData(){
  const values=[]; const links={hd:[],hhd:[],pd:[],tx:[],ckm:[]};
  GAME.steps.forEach((step,si)=>{
    const ai=GS.answers[si]; if(ai===undefined) return;
    const opt=step.opts[ai];
    values.push({q:step.q,a:opt.l,tag:opt.tag});
    Object.entries(opt.links||{}).forEach(([id,reason])=>{if(links[id]&&!links[id].includes(reason))links[id].push(reason);});
  });
  return {values,links};
}
function calcAndShowResult() {
  const data=collectDecisionData();
  const tags=[...new Set(data.values.map(v=>v.tag))];
  let html1=`
    <div class="result-hero" hidden>
      <div class="rh-label">価値観チェック完了</div>
      <div class="rh-ico">🧭</div>
      <div class="rh-type">あなたが大切にしたいことを<br>言葉にできました</div>
      <div class="rh-pct"><strong>${data.values.length}</strong>項目を整理</div>
    </div>
    <div class="card">
      <div class="card-title">今の気持ち</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        ${tags.map(t=>`<span style="background:#e6f0fa;color:#0f4c81;font-size:0.85rem;font-weight:800;padding:7px 11px;border-radius:20px;">${escapeHtml(t)}</span>`).join('')}
      </div>
    </div>
    <div class="sec-lbl">あなたの回答</div>
    <div class="value-list">
      ${data.values.map((v,i)=>`<div class="value-item"><div class="vi-num">${i+1}</div><div><div class="vi-q">${escapeHtml(v.q)}</div><div class="vi-a">${escapeHtml(v.a)}</div></div></div>`).join('')}
    </div>`;
  let htmlMid=`<div style="font-size:0.88rem;color:#92400e;line-height:1.7;margin-bottom:14px;padding-bottom:14px;border-bottom:1.5px solid #fde68a;"><strong>以下は「おすすめ順」ではありません。</strong><br>あなたの回答と各治療のどこが関係するかを示しています。すべての選択肢を、医学的条件と合わせて確認します。</div>`;
  let html2=`<div class="sec-lbl">治療法ごとの話し合いポイント</div>`;
  ['hd','hhd','pd','tx','ckm'].forEach(id=>{
    const m=OPTION_META[id], reasons=data.links[id];
    html2+=`<div class="option-map" style="border-color:${m.color}55;">
      <div class="option-map-head"><div class="option-map-icon" style="background:${m.bg};">${m.icon}</div><div class="option-map-name" style="color:${m.color};">${m.name}</div></div>
      ${reasons.length?reasons.map(r=>`<span class="reason-chip" style="border-left-color:${m.color};">${escapeHtml(r)}</span>`).join(''):`<div class="neutral-note">今回の回答では強い関連項目がありませんでした。ただし、医学的条件や今後の希望によって重要な選択肢になることがあります。</div>`}
      <button class="tr-more" style="background:${m.bg};color:${m.color};margin-top:12px;" onclick="startTherapy('${m.open}')">この治療を詳しく見る →</button>
    </div>`;
  });
  html2+=`<div class="card" style="margin-top:18px;">
    <div class="card-title">主治医と確認する医学的条件</div>
    <div class="check-grid">
      <div class="check-item">🧪 腎機能の低下速度・尿量・症状</div><div class="check-item">🫀 心臓・血管・呼吸の状態</div>
      <div class="check-item">🚶 体力・フレイル・ADL</div><div class="check-item">🧠 認知機能・自己管理能力</div>
      <div class="check-item">🩸 シャント作製や自己穿刺の可否</div><div class="check-item">🫃 腹部手術歴・PDの適応</div>
      <div class="check-item">🫀 移植適応・ドナー・待機登録</div><div class="check-item">🏠 住環境・通院・家族・地域支援</div>
    </div>
  </div>
  <div style="background:#fff8e1;border:1.5px solid #f59e0b;border-radius:16px;padding:16px 14px;margin-top:8px;">
    <div style="font-size:0.88rem;font-weight:800;color:#92400e;margin-bottom:6px;">次の診察で伝えてください</div>
    <div style="font-size:0.86rem;color:#78350f;line-height:1.75;">「私は、この結果に書かれた生活を大切にしたいです。私の病状で選べる方法と、それぞれを選んだ場合の見通しを教えてください。」</div>
  </div>`;
  _lastResultData=data;
  document.getElementById('result-content-top').innerHTML=html1;
  document.getElementById('sdm-intro-section').innerHTML=htmlMid;
  document.getElementById('result-content-bottom').innerHTML=html2;
  const today=new Date();
  const metaEl=document.getElementById('report-meta');
  if(metaEl) metaEl.textContent = `🧭 大切にしたいこと・話し合いメモ　${today.getFullYear()}年${today.getMonth()+1}月${today.getDate()}日`;
  renderConsidering();
  go('s-result');
}
// ======================================================
// 検討中の治療法（任意・レポートに反映）
// ======================================================
let _consideringIds = [];
function toggleConsidering(id) {
  if(id==='none') {
    _consideringIds = _consideringIds.includes('none') ? [] : ['none'];
  } else {
    _consideringIds = _consideringIds.filter(x=>x!=='none');
    const i=_consideringIds.indexOf(id);
    if(i>=0) _consideringIds.splice(i,1); else _consideringIds.push(id);
  }
  renderConsidering();
}
function renderConsidering() {
  const el=document.getElementById('considering-section');
  if(!el) return;
  const chip=(id)=>{
    const m=OPTION_META[id], on=_consideringIds.includes(id);
    return `<button onclick="toggleConsidering('${id}')" style="flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:13px 10px;border-radius:16px;border:2px solid ${on?m.color:'#fff'};background:${on?m.bg:'#fff'};color:${on?m.color:'var(--text-sub)'};font-weight:800;font-size:0.92rem;cursor:pointer;box-shadow:var(--shadow-sm);">${on?'✓ ':''}${m.icon} ${m.name}</button>`;
  };
  const noneOn=_consideringIds.includes('none');
  const noneChip=`<button onclick="toggleConsidering('none')" style="flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:13px 10px;border-radius:16px;border:2px dashed ${noneOn?'#64748b':'#cbd5e1'};background:${noneOn?'#f1f5f9':'#fff'};color:${noneOn?'#334155':'var(--text-sub)'};font-weight:800;font-size:0.92rem;cursor:pointer;">${noneOn?'✓ ':''}🤔 まだ決まっていない</button>`;
  const rows=[
    `<div style="display:flex;gap:10px;margin-bottom:10px;">${chip('hd')}${chip('hhd')}</div>`,
    `<div style="display:flex;gap:10px;margin-bottom:10px;">${chip('pd')}</div>`,
    `<div style="display:flex;gap:10px;margin-bottom:10px;">${chip('tx')}</div>`,
    `<div style="display:flex;gap:10px;margin-bottom:10px;">${chip('ckm')}</div>`,
    `<div style="display:flex;gap:10px;margin-bottom:10px;">${noneChip}</div>`,
  ].join('');
  let summary;
  if(noneOn) summary=`<div style="font-size:0.92rem;color:#334155;line-height:1.7;font-weight:700;">まだ決まっていません。それで大丈夫です。今日の整理を持って、ゆっくり相談していきましょう。</div>`;
  else if(_consideringIds.length) summary=`<div style="font-size:0.92rem;color:#0f4c81;line-height:1.7;"><strong>${_consideringIds.map(id=>OPTION_META[id].name).join('、')}</strong>を中心に考えています。</div>`;
  else summary=`<div style="font-size:0.85rem;color:var(--text-sub);line-height:1.7;">タップして選んでください（複数選んでもかまいません）。</div>`;
  el.innerHTML=`
    <div style="background:linear-gradient(135deg,#fef2f2,#fff7f7);border:2.5px solid #ef4444;border-radius:22px;padding:20px 18px;box-shadow:0 4px 16px rgba(239,68,68,0.18);">
      <div style="font-size:1.1rem;font-weight:900;color:#dc2626;margin-bottom:4px;">💭 今、考えている治療法はありますか？</div>
      <div style="font-size:0.82rem;color:var(--text-sub);margin-bottom:14px;">よければ選んでください・複数可・決まっていなくても大丈夫です</div>
      <div>${rows}</div>
      <div style="margin-top:6px;">${summary}</div>
    </div>
  `;
}
// ======================================================
// レポートを画像として保存
// ======================================================
function saveReportImage(targetId) {
  const target=document.getElementById(targetId);
  if(!target) return;
  if(typeof html2canvas==='undefined') { alert('画像の生成に対応していない環境です。「印刷・PDF」をお試しください。'); return; }
  const hideEls=target.querySelectorAll('.no-capture');
  const prevDisplay=[...hideEls].map(el=>el.style.display);
  hideEls.forEach(el=>el.style.display='none');
  const btns=target.querySelectorAll('button');
  btns.forEach(b=>b.style.pointerEvents='none');
  const restore=()=>{ hideEls.forEach((el,i)=>el.style.display=prevDisplay[i]); btns.forEach(b=>b.style.pointerEvents=''); };
  html2canvas(target,{backgroundColor:'#ffffff',scale:2,useCORS:true}).then(canvas=>{
    restore();
    const today=new Date();
    const fname=`治療の話し合いメモ_${today.getFullYear()}${String(today.getMonth()+1).padStart(2,'0')}${String(today.getDate()).padStart(2,'0')}.png`;
    canvas.toBlob(blob=>{
      if(!blob){ alert('画像の保存に失敗しました。'); return; }
      const url=URL.createObjectURL(blob);
      const a=document.createElement('a');
      a.href=url; a.download=fname;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(()=>URL.revokeObjectURL(url), 4000);
    }, 'image/png');
  }).catch(()=>{
    restore();
    alert('画像の保存に失敗しました。「印刷・PDF」をお試しください。');
  });
}
// ======================================================
// FONT TOGGLE
// ======================================================
function toggleFont() {
  document.documentElement.classList.toggle('large');
  try { localStorage.setItem('largeTxt', document.documentElement.classList.contains('large') ? '1' : ''); } catch(e) {}
}
(function(){
  try { if (localStorage.getItem('largeTxt')) document.documentElement.classList.add('large'); } catch(e) {}
})();
// ======================================================
// DOCTOR VIEW
// ======================================================
let _lastResultData = null;
function buildDoctorReportHtml(data) {
  const tags=[...new Set(data.values.map(v=>v.tag))];
  let html=`
    <div class="card">
      <div class="card-title">今の気持ち</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        ${tags.map(t=>`<span style="background:#e6f0fa;color:#0f4c81;font-size:0.85rem;font-weight:800;padding:7px 11px;border-radius:20px;">${escapeHtml(t)}</span>`).join('')}
      </div>
    </div>
    <div class="card"><div class="card-title">回答</div><div class="value-list" style="margin-bottom:0;">
      ${data.values.map((v,i)=>`<div class="value-item"><div class="vi-num">${i+1}</div><div><div class="vi-q">${escapeHtml(v.q)}</div><div class="vi-a">${escapeHtml(v.a)}</div></div></div>`).join('')}
    </div></div>
    <div class="card" style="background:${_consideringIds.includes('none')?'#f1f5f9':'#fffbeb'};border-color:${_consideringIds.includes('none')?'#cbd5e1':'#fde68a'};margin-bottom:0;">
      <div class="card-title" style="color:${_consideringIds.includes('none')?'#334155':'#92400e'};">💭 今、考えている治療法</div>
      ${_consideringIds.includes('none')?`<div style="font-size:0.86rem;color:#475569;">まだ決まっていません。</div>`
        : _consideringIds.length?`<div style="display:flex;flex-wrap:wrap;gap:8px;">${_consideringIds.map(id=>{const m=OPTION_META[id];return `<span style="background:${m.bg};color:${m.color};font-size:0.85rem;font-weight:800;padding:7px 11px;border-radius:20px;">${m.icon} ${m.name}</span>`;}).join('')}</div>`
        : `<div style="font-size:0.86rem;color:#475569;margin-bottom:8px;">（未選択）</div><button class="no-capture print-hide" onclick="goBack()" style="background:none;border:none;color:#0f4c81;font-size:0.85rem;font-weight:800;text-decoration:underline;cursor:pointer;padding:0;">‹ 戻って選ぶ</button>`}
    </div>`;
  return html;
}
function showDoctorView() {
  const data=_lastResultData || collectDecisionData();
  if(!data || !data.values.length) return;
  document.getElementById('dv-content').innerHTML=dialogueHTML()+buildDoctorReportHtml(data);
  const today=new Date();
  const dmeta=document.getElementById('doctor-report-meta');
  if(dmeta) dmeta.textContent = `🧭 大切にしたいこと・話し合いメモ　${today.getFullYear()}年${today.getMonth()+1}月${today.getDate()}日`;
  go('s-doctor');
}
// ======================================================
// INIT
// ======================================================
buildWorryGrid();
buildFaqGrid();
buildStoryList();
_updateSpeedChip();
