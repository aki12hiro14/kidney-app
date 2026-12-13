
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const st={k:null,kEntered:false,food:[],fruitdetail:[],drinkdetail:[],juicedetail:[],juicefreq:{},drinkfreq:{},aojirukind:null,aojirumix:null,aojirufreq:null,chocoamt:null,chocofreq:null,cocoatype:null,cocoafreq:null,seasoningdetail:[],fruitfreq:{},fruitgap:null,nutsamount:null,nutspattern:null,cook:null,med:[],causes:[]};

/* ---------- 食べ物（共通） ---------- */
const food=[
['juice','🧃','野菜・果物ジュース','種類・量・回数を確認','小さな1本でも、製品によってカリウムが数百mg含まれます。種類・1回量・飲む回数を確認します。','いったん休み、麦茶・ほうじ茶へ。商品の表示をスタッフと確認','飲み物・健康飲料'],
['aojiru','🌿','青汁・健康食品','酵素・粉末・漢方含む','健康のつもりでも、青菜や粉末が濃縮されてKが高いことがあります。CKD・透析では危険なことがあります。','製品の袋をスタッフに見せる。自己判断で増やさない','飲み物・健康飲料'],
['greens','🥬','ほうれん草・小松菜','生100gを目安','生のままではKが水に逃げません。ゆでこぼして汁を捨てると減らせます。','たっぷりのお湯でゆで、水にさらしてしぼる','野菜'],
['salad','🥗','生野菜サラダ','大皿1杯','キャベツ・レタスだけなら比較的少なめでも、トマト・アボカド・コーンを加えると増えます。','小鉢量にし、高Kの具材を重ねない','野菜'],
['tomato','🍅','トマト','中1個（約150g）','1個なら中等度ですが、大玉・毎日・ジュースでは増えます。','小ぶり1個まで。ジュースは控える','野菜'],
['mushroom','🍄','きのこ類','炒め物・鍋で約100g','低カロリーでも、何種類もたっぷり使うと量が増えます。乾燥品は濃縮されています。','小鉢程度にし、鍋やスープの汁は残す','野菜'],
['seaweed','🌿','海藻類','小鉢・乾燥品','少量なら影響は限られますが、乾燥品・ひじき・めかぶを毎日食べる場合は注意します。','乾燥品は戻した後の量を少なめにし、毎日は避ける','野菜'],
['corn','🌽','とうもろこし・コーン','1本（可食部約150g）','食べやすく、ゆでてもKが十分には減りにくいです。コーン缶も料理に重なると量を見落としやすくなります。','1/3〜1/2本程度。缶詰は汁を切る','野菜'],
['potato','🥔','じゃがいも','中1個（約120〜150g）','煮物や粉ふきいもでは、煮汁まで食べるとKが残ります。','薄く切って水にさらし、たっぷりのお湯でゆでこぼす','いも類'],
['sweetpotato','🍠','焼きいも・さつまいも','中1/2本（約100g）','焼くだけではKが外へ逃げず、量も増えやすいです。','1回量を半分にし、毎日は避ける。薄く切ってゆでこぼす','いも類'],
['pumpkin','🎃','かぼちゃ','煮物小鉢（約100g）','身が詰まっており、水さらしだけでは減りにくい食材です。','下ゆでして汁を捨て、小鉢量にする','野菜'],
['edamame','🫛','枝豆','小鉢（約70〜100g）','つまみながら量が増えやすく、Kとリンの両方に注意します。','小皿に出して量を決める','豆・大豆製品'],
['natto','🫘','納豆','1パック（約40〜50g）','1回量は多くありませんが、毎朝続くと積み上がります。','毎日ではなく頻度を決める','豆・大豆製品'],
['tofu','🥛','豆腐','1/2丁（約150g）','種類や水分量で差があり、毎日の大豆習慣で積み上がります。','量と頻度を決める','豆・大豆製品'],
['beans','🫘','納豆・豆のおかず','枝豆・煮豆・あずき','豆類はKもリンも多めです。納豆を毎日、枝豆を小鉢以上、煮豆を続けて食べると積み上がります。','納豆は頻度を決める。枝豆・煮豆は小皿まで','豆・大豆製品'],
['soy','🥛','豆腐・豆乳・きなこ','毎日の習慣・大豆製品','豆腐は量、豆乳は飲む量、きなこは粉末で濃縮される点がポイントです。健康のために毎日増やした時は見直します。','豆腐は適量に。豆乳・きなこを毎日続ける時はスタッフに相談','豆・大豆製品'],
['choco','🍫','チョコ・ココア','板チョコ・ココア飲料','カカオ製品はK・リンが多めです。少量でも毎日続く、ココアを何杯も飲むと積み上がります。','チョコは1〜2かけ。ココアは量と回数を減らす','おやつ・間食'],
['imosnack','🍠','いも系おやつ','芋けんぴ・ポテトチップス','いも由来でKが多く、乾燥・揚げることで量を食べやすくなります。1袋食べると一気に増えます。','小袋でも半分まで。毎日は避ける','おやつ・間食'],
['anko','🍡','あんこ・和菓子','ようかん・どら焼き・大福','小豆由来でKを含みます。毎日のお茶うけや複数個で積み上がります。','1回量と回数を決める','おやつ・間食'],
['salt','⚠️','減塩しお・減塩調味料','塩化カリウム入り製品に注意','一部の減塩しお・減塩しょうゆ・減塩だしには、塩味を補うため塩化カリウムが使われています。すべての製品ではないため、原材料・栄養成分表示を確認します。','塩化カリウム入りは避け、酢・香辛料・通常のだしを少量使う','調味料'],
['sauce','🍅','ケチャップ・ソース類','濃縮原料と使う量に注意','ケチャップ、焼肉のたれ、濃厚ソースなどは、トマト・果物・野菜の濃縮原料を含みます。少量より、たっぷり使う習慣が問題になります。','かけずに小皿へ出して、少量つける','調味料'],
['out','🍽','外食・弁当','旅行・行事','外食は量が増え、ゆでこぼしも難しく、トマト・いも・豆・汁物が重なりやすいです。','前後で果物・いも・ジュースを控える','最近の生活変化'],
['gift','🎁','もらいもの','果物・いも菓子','いただき物は「早く食べないと」で連日になりやすいです。果物・芋菓子が特に原因になります。','家族と分ける。日を分ける。冷凍も検討','最近の生活変化']
];



const fruitDetail=[
['mikan','🍊','みかん','1個','約100〜130mg','毎日注意','小さなみかんでも、毎日何個も食べると量が増えます。','いつもの大きさと個数を伝えて、量を相談する'],
['banana','🍌','バナナ','1本','約320mg','高','果物の中でも高め。毎日1本は上がりやすいです。','半分にする／毎日をやめる'],
['watermelon','🍉','スイカ','1切れ','約180mg','毎日注意','1切れは中等度でも、水分が多く食べやすく、夏に毎日・大きく・何切れも食べるとKが上がります。','小さめ1切れを目安。毎日は避ける'],
['biwa','🟠','びわ','1個','約50〜80mg','毎日注意','1個あたりは少なめでも、小さいため5個・10個と食べやすく、旬の時期に毎日続くと高Kの原因になります。','最初に個数を決める。連日は避ける'],
['kiwi','🥝','キウイ','1個','約250mg','高','小さいのにKが多め。毎日だと積み上がります。','半分〜1個、頻度を決める'],
['persimmon','🟧','柿','1個','約300mg','高','秋に連日になりやすく、1個あたりKも多めです。','半分まで、毎日は避ける'],
['melon','🍈','メロン','1切れ','約300mg','高','水分が多く食べやすいですが、1切れでKは多めです。','小さめ1切れまで'],
['driedF','🟤','ドライフルーツ','ひとつかみ約20g','約150〜300mg','濃縮注意','レーズン・干し柿・干しあんず等。水分が抜けて濃縮され、見た目以上に果物を食べたことになります。小袋1袋・毎日で積み上がります。','小皿に少量。毎日・小袋1袋は避ける'],
['avocadoF','🥑','アボカド','1/2個','約500mg','かなり高','ふだんの量は少なくても、健康食として増やすと1回でKが大きく上乗せされます。','1/4個まで、毎日は避ける'],
['apple','🍎','りんご','1/2個','約150mg','低〜中','果物の中では使いやすい候補。ただし丸ごと毎日なら注意です。','半分を目安に'],
['grape','🍇','ぶどう','小房','約130mg','低〜中','1回量なら比較的使いやすいですが、房で食べ過ぎると増えます。','小房に分ける']
];

const vegDetail=[
['sweetpotato','🍠','焼きいも・さつまいも','中1/2本（約100g）','約450〜500mg','かなり高','焼くだけではKが外へ逃げず、量も増えやすいです。','1回量を半分にし、毎日は避ける。薄く切ってゆでこぼす'],
['potato','🥔','じゃがいも','中1個（約120〜150g）','約400〜600mg','かなり高','煮物や粉ふきいもでは、煮汁まで食べるとKが残ります。','薄く切って水にさらし、たっぷりのお湯でゆでこぼす'],
['pumpkin','🎃','かぼちゃ','煮物小鉢（約100g）','約350〜450mg','高','身が詰まっており、水さらしだけでは減りにくい食材です。','下ゆでして汁を捨て、小鉢量にする'],
['corn','🌽','とうもろこし・コーン','1本（可食部約150g）','約350〜450mg','高','食べやすく、ゆでてもKが十分には減りにくいです。コーン缶も料理に重なると量を見落としやすくなります。','1/3〜1/2本程度。缶詰は汁を切る'],
['edamame','🫛','枝豆','小鉢（約70〜100g）','約350〜500mg','高','つまみながら量が増えやすく、Kとリンの両方に注意します。','小皿に出して量を決める'],
['greens','🥬','ほうれん草・小松菜','生100gを目安','約300〜700mg','調理法で変化','生のままではKが水に逃げません。ゆでこぼして汁を捨てると減らせます。','たっぷりのお湯でゆで、水にさらしてしぼる'],
['tomato','🍅','トマト','中1個（約150g）','約300mg','毎日注意','1個なら中等度ですが、大玉・毎日・ジュースでは増えます。','小ぶり1個まで。ジュースは控える'],
['natto','🫘','納豆','1パック（約40〜50g）','約250〜350mg','毎日注意','1回量は多くありませんが、毎朝続くと積み上がります。','毎日ではなく頻度を決める'],
['mushroom','🍄','きのこ類','炒め物・鍋で約100g','約250〜400mg','量に注意','低カロリーでも、何種類もたっぷり使うと量が増えます。乾燥品は濃縮されています。','小鉢程度にし、鍋やスープの汁は残す'],
['tofu','🥛','豆腐','1/2丁（約150g）','約200〜300mg','毎日注意','種類や水分量で差があり、毎日の大豆習慣で積み上がります。','量と頻度を決める'],
['salad','🥗','生野菜サラダ','大皿1杯','約150〜400mg','組み合わせ注意','キャベツ・レタスだけなら比較的少なめでも、トマト・アボカド・コーンを加えると増えます。','小鉢量にし、高Kの具材を重ねない'],
['seaweed','🌿','海藻類','小鉢・乾燥品','製品・戻し方で差','種類差大','少量なら影響は限られますが、乾燥品・ひじき・めかぶを毎日食べる場合は注意します。','乾燥品は戻した後の量を少なめにし、毎日は避ける']
];

const drinkDetail=[
['gyokuroD','🍵','玉露','100mLあたり約340mg','非常に高い','浸出液でもKがかなり多いお茶です。少量でも他のお茶より影響が大きくなります。','高K時は避ける。普段は麦茶・ほうじ茶へ'],
['matchaD','🍵','抹茶・粉茶','茶葉ごと飲む','要注意','抹茶や粉茶は茶葉をそのまま飲むため、浸出液よりKを取り込みやすくなります。濃さと杯数が重要です。','毎日は避ける。薄い煎茶・ほうじ茶へ'],
['coffeeD','☕','コーヒー','100mLあたり約65mg','杯数注意','1杯だけなら極端ではありませんが、マグカップで何杯も飲むと積み上がります。インスタントを濃く作る場合も注意です。','1日1〜2杯程度を目安にし、濃くしすぎない'],
['senchaD','🍵','煎茶','100mLあたり約27mg','比較的少なめ','普通の濃さなら玉露よりかなり少なめです。ただし濃く淹れて何杯も飲むと増えます。','薄めにして杯数を決める'],
['hojichaD','🍵','ほうじ茶','100mLあたり約24mg','選びやすい','普通の浸出液は比較的Kが少なめで、日常のお茶として選びやすい方です。','濃くしすぎず、飲水量の指示内で'],
['oolongD','🫖','ウーロン茶','100mLあたり約13mg','少なめ','無糖の浸出液はKが少なめです。ペットボトル製品は商品表示も確認してください。','無糖を選び、量は水分指示内で'],
['blackteaD','🫖','紅茶','100mLあたり約8mg','少なめ','ストレートならKは少なめです。ただしミルクティーは牛乳分のKが加わります。','ストレートまたはミルク少量'],
['mugichaD','🧊','麦茶','100mLあたり約6mg','かなり少ない','Kが少なく、カフェインも含まないため選びやすい飲み物です。','水分制限の範囲で利用する']
];

const juiceDetail=[
['juice_veg','🥬','濃い・栄養強化型の野菜ジュース','200mLで約500〜650mgの製品も','high','「1日分の野菜」「野菜100％」など。小さな紙パックでも、製品によってバナナ約1.5〜2本分に近いKを含みます。','まず1週間休み、麦茶・ほうじ茶へ。野菜はゆでこぼして食べる'],
['juice_smoothie','🥤','スムージー・手作りジュース','果物・野菜を何個分も','high','手作り・無添加でもKは減りません。固形なら食べにくい量を、短時間で飲み切りやすくなります。','いったん中止。果物は形のあるまま少量にし、家族にも伝える'],
['juice_tomato','🍅','トマトジュース','製品・量によって高め','caution','健康のための毎朝習慣になりやすい飲み物です。トマトが濃縮され、量が増えるとKも増えます。','毎朝をやめて麦茶へ。飲む量はスタッフと相談する'],
['juice_100','🍊','果汁100％ジュース','コップ1杯で果物数個分になることも','caution','100％・無添加でもKは入っています。オレンジなどを、果物の形より多く一度に取りやすくなります。','ジュースを休み、果物は形のあるまま1回量を決める'],
['juice_mix','🧃','野菜・果物ミックス','200mLで約100〜600mg','moderate','商品や原料でK量の幅が大きく、甘くて飲みやすいため、大ボトルから量が増えやすいタイプです。','大ボトルは買わず、麦茶・無糖炭酸水へ。K表示があれば確認する']

];
const chocoAmount=[
['choco_small','🍫','1〜2かけ','約5〜10g：ミルクチョコなら大きな原因になりにくい量です。','K 約20〜45mg・少なめ'],
['choco_half','🍫','板チョコ半分・小袋','約25g：高カカオ製品では同じ量でもKが多くなることがあります。','K 約100〜160mg・中'],
['choco_one','🍫','板チョコ1枚','約50g：一度に食べるとKが大きく上乗せされます。','K 約200〜330mg・高']
];
const chocoFrequency=[
['choco_daily','🔁','ほぼ毎日','少量でも積み上がります']
];
const cocoaType=[
['cocoa_hotwater','☕','お湯で作った','1杯：粉の種類や量で差があります。','K 約140〜150mg・中'],
['cocoa_milk','🥛','牛乳で作った','1杯：牛乳のKが加わるため、負担が大きくなります。','K 約320〜330mg・高']
];
const cocoaFrequency=[
['cocoa_daily','🔁','毎日・1日何杯も飲む','銅補給の目的でも注意']
];
const seasoningDetail=[
['season_saltk','⚠️','減塩しお・減塩しょうゆ','製品差が非常に大きい','high','減塩しおは1gあたりK約190mg。製品例では、ひと振り0.1gならK約19mg、小さじ1杯約6gならK約1,140mgです。減塩しょうゆは多くが大さじ1杯でK約25〜70mgですが、カリウム塩使用製品では800mg前後になることがあります。必ず栄養成分表示を確認してください。','「塩化カリウム」「カリウム塩」の表示がある製品は避け、商品をスタッフに見せる'],
['season_ketchup','🍅','ケチャップを多く使った','大さじ1杯でK約60mg','caution','トマトケチャップは100gあたりK約380mgで、大さじ1杯（約15g）なら約60mgです。1杯だけなら大きな負担ではありませんが、オムライスやナポリタンなどで何杯も使うと上乗せされます。','料理にかけず、小皿に出して少量つける'],
['season_sauce','🥩','焼肉のたれ・濃厚ソース','焼肉・お好み焼き・とんかつなど','caution','焼肉のたれや濃厚ソースには、果物・玉ねぎ・にんにく・トマトなどの濃縮原料が使われます。食べる日より、使う量が増えた時に注意します。','最初に小皿へ少量だけ出し、「かける」から「つける」へ変える'],
['season_sesame','🥗','ごまドレッシング','サラダにたっぷり','moderate','ごま由来のカリウムとリンを含みます。生野菜を多く食べ、さらにドレッシングをたっぷり使うと上乗せが重なります。','ドレッシングは別皿に少量。ノンオイルでも量は決める']
];


const freqOptions=[
['daily','🔁','毎日','5〜7日／週'],
['sometimes','📅','週1〜3回','時々'],
['once','1️⃣','今回だけ','普段はしない']
];

/* ---------- 透析の2日空き（補完：未定義だった配列を定義） ---------- */
const fruitGap=[
['gap_yes','⚠️','はい、長くあく日に食べた','金曜の透析後〜日曜、土曜の透析後〜月曜など'],
['gap_after','🙂','透析した日のあとに少量食べた','次の透析まで長くあかない日に少量だった'],
['gap_na','—','食べていない／当てはまらない','今回は果物を食べていない・透析中ではない方など']
];

/* ---------- 薬・体調（モード別） ---------- */
const medCommon=[
['recentMed','💊','薬やサプリが変わった','市販の薬も含めて'],
['sick','🌡️','体調・食欲の変化','発熱、嘔吐、下痢、食べられないなど'],
['missedPD','🕐','腹膜透析が予定通りにできなかった','交換回数の変化、排液の不調など'],
['kforget','💊','カリウムを下げる薬を<br>飲み忘れた','ロケルマ・カリメート等を使っている方'],
['constip','🚽','便秘ぎみ','2〜3日に1回以下／便秘薬を忘れた'],
['shortHD','🩸','透析時間が短かった・休んだ','透析を受けている方だけ'],
['none','✅','思い当たることはない','','wide']
];

/* ---------- if-then 作戦テンプレ ---------- */
const ifthen={
constip:'便通を記録して、便秘が続くときは相談する',
lax:'便秘薬の飲み方を医師や薬剤師に確認する',
drugconst:'薬で便秘になることを、次の受診でスタッフに伝える',
kforget:'薬袋の指示を見て、飲み忘れたときの対応を薬剤師に確認する',
shortHD:'透析できなかった日時や短くなった時間を透析施設にすぐに伝える',
fruitdetail:'普段の果物の大きさと量を記録し、自分に合う量を相談する',
fruitdaily:'スイカ・みかん・びわは「毎日」をやめ、個数を決める',
fruitheavy:'果物は食べる量を相談し、取り分けて楽しむ',
fruitgap2:'次の透析まで長くあく日は果物を控え、食べるなら長くあかない日に少量にする',
fruit:'よく食べる果物の種類と個数を伝え、適量を相談する',
gyokuro:'玉露・抹茶・粉茶を麦茶・ほうじ茶に変える',
drinkhigh:'玉露・抹茶・濃いコーヒーを減らし、麦茶・ほうじ茶へ変える',
coffeemany:'いつものコーヒーの濃さと杯数を記録して、水分量も確認する',
greens:'青菜はたっぷりのお湯でゆで、水にさらしてしぼる',
salad:'生野菜サラダは小鉢量にし、トマト・コーンなどを重ねない',
sweetpotato:'焼きいもは半分にし、毎日は避ける。調理するなら薄く切ってゆでこぼす',
edamame:'枝豆は小皿に出して量を決める',
natto:'納豆は毎日ではなく、食べる回数を決める',
tofu:'豆腐は1回量と頻度を決める',
pumpkin:'かぼちゃは下ゆでして、煮汁は残す',
nuts:'ナッツは小皿に少しだけ。袋から直接食べない',
sauce:'ケチャップ・ソースは「かける」より「つける」にする',
soup:'汁物・鍋・ラーメンの汁は残す',
dietsum:'高カリウム食品が重なった日は、上乗せの食品をまず1つ減らす',
juice:'野菜・果物ジュースを麦茶に替え、水分量も確認する',
aojiru:'健康食品の袋を、次の受診で主治医に見せる',
salt:'塩化カリウム入りの減塩調味料は避け、酢・香辛料で味つけする',
seasoning:'調味料は「かける」より、小皿に出して少量つける',
potato:'いもは切って水にさらし、ゆでこぼしてから食べる',
beans:'納豆・豆類は回数と小皿量を決める',
soy:'豆乳・きなこを毎日にせず、豆腐も量を決める',
tomato:'トマトを食べた日は、トマトジュースも重なっていないか確認する',
mushroom:'きのこは小鉢程度にし、鍋やスープの汁は残す',
seaweed:'海藻は乾燥品と毎日の小鉢を避け、量を少なめにする',
corn:'とうもろこしは1/3〜1/2本程度にし、缶詰は汁を切る',
choco:'チョコは1〜2かけ、ココアは回数を減らす',
imosnack:'芋けんぴ・ポテトチップスは小袋でも半分までにする',
anko:'和菓子は1回量と回数を決める',
out:'外食の前後の日は、果物といもを控えめにする',
gift:'もらいものは家族と分けて、日を分けて食べる',
cook:'野菜はゆでて、ゆで汁を捨ててから食べる',
cook2:'高カリウムの食品の日は、必ずゆでこぼす',
cooksoak:'水さらしだけで終わらず、薄く切ってゆで、ゆで汁を捨てる',
cookmicrowave:'レンジだけで済ませず、ゆでて汁を捨てる。煮汁は残す'
};

/* ---------- 画面遷移 ---------- */
let nav=[],curScreen='home',curStep=0;
function show(id){$$('.screen').forEach(x=>x.classList.toggle('on',x.id===id));$('#back').classList.toggle('show',id!=='home');curScreen=id;scrollTo(0,0);
 if(id==='staff')renderStaff(); if(id==='timing')renderTiming(document.querySelector('.scheduleSwitch button.sel')?.dataset.sch||'mwf'); if(id==='detect')buildMedChips();}
function go(id){
 if(id==='detect'&&!canReview()){
   nav=[];show('home');if(!st.kEntered)$('#kInput').focus();
   else $('#verdict').scrollIntoView({block:'center'});return;
 }
 if(id==='home'){nav=[];show(id);return}
 if(id==='detect'&&curStep===0)step(0);
 if(id!==curScreen)nav.push(curScreen);show(id);}
function back(){if(curScreen==='detect'&&curStep>0){step(curStep-1);return;}const prev=nav.pop();show(prev||'home');}
$$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
$('#back').onclick=back;
const homeCookBtn=document.getElementById('homeCookBtn');
if(homeCookBtn){
  homeCookBtn.onclick=()=>go('cookguide');
}
const openBudgetFromDetect=document.getElementById('openBudgetFromDetect');
if(openBudgetFromDetect){
  openBudgetFromDetect.addEventListener('click',e=>{
    e.preventDefault();
    go('home');
    const d=document.getElementById('budgetDrawer');
    if(d){d.open=true;setTimeout(()=>d.scrollIntoView({behavior:'smooth',block:'start'}),60);}
  });
}


/* ---------- メーター（モード別） ---------- */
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

let kPlan='',kPlans=[],lastCare='';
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
function canReview(){return care&&st.kEntered&&st.k>=4&&st.k<6}
function reviewHigh(){return st.k>(care==='ckd'?5:care==='hd'?5.3:5.49)}
function updateK(){
 modeView({ckd:'外来レポートの目安は4.0～5.0 mEq/Lです。',hd:'血液透析前の参考範囲はこの画面では4.0～5.3 mEq/Lです。ご自身の目標を優先してください。',pd:'腹膜透析では低くなることもあります。個別の目標を主治医に確認しましょう。'},care&&care!=='pd'?4:null,care==='ckd'?5:5.3,3,7);
 if(lastCare!==care){
   kPlan='';st.causes=[];curStep=0;
   $$('[data-type="fruitgap"],[data-type="med"]').forEach(b=>b.classList.remove('sel'));
   st.med=[];st.fruitgap=null;lastCare=care;
 }
 const urgent=st.kEntered&&(st.k>=6||st.k<3);
 document.querySelectorAll('[data-hd],#budgetDrawer,#openBudgetFromDetect,[data-go="timing"]').forEach(el=>el.hidden=care!=='hd'||urgent||st.kEntered&&st.k<4);
 $('#kNext').hidden=!canReview();
 $('#kNext').innerHTML=canReview()&&reviewHigh()?'<span>食事・薬・体調を振り返る<small>気になることを診察で相談できます</small></span>':'<span>普段の食事や体調を記録する</span>';
 $('#together').hidden=urgent||st.kEntered&&st.k<4;$('#kLearn').hidden=urgent;
 document.querySelectorAll('#homeCookBtn,#home [data-go="signal"]').forEach(b=>b.hidden=st.kEntered&&st.k<4);
 document.querySelector('#detect [data-step="0"] h2').textContent=canReview()&&!reviewHigh()?'最近の食事を振り返りましょう':'最近、何が増えましたか？';
 document.querySelector('#detect .sectionCue').hidden=canReview()&&!reviewHigh();
 $('#kNext').disabled=!canReview();
 const v=st.k;
 if(v!=null){const out=judge(v);out[1]=fmtLab(v)+' mEq/L　'+out[1];paint(out)}
 else paint(null);
 $('#gCompare').textContent=urgent?'以前の検査で、すでに対応を受けたときは医療者の指示に従ってください。':'';
}
function setK(v){
 st.k=v;st.kEntered=true;st.causes=[];kPlan='';curStep=0;
 $('#kInput').value=fmtLab(v);
 $('#kslider').value=Math.min(7,Math.max(3,v));
 $('#kslider').setAttribute('aria-valuetext',fmtLab(v)+' mEq/L');
 updateK();
}
function resetK(){
 st.k=null;st.kEntered=false;curStep=0;
 $('#kslider').value=5;$('#kslider').setAttribute('aria-valuetext','未入力');updateK()
}
$('#kslider').oninput=e=>setK(Number(e.target.value));
bindLab('k',setK,resetK,updateK);
$('#kInput').addEventListener('input',e=>{
 const v=labNumber(e.target.value);
 if(!isNaN(v)&&(v>=6||v<3)){const a=judge(v);a[1]=fmtLab(v)+' mEq/L なら、'+a[1];paint(a);$('#together').hidden=true;$('#kLearn').hidden=true}
});


/* ---------- 食べ物チップ ---------- */
function buildFoodChips(){
 const cats=['果物','飲み物・健康飲料','野菜・いも・豆類','おやつ・間食','調味料','最近の生活変化'];
 const catIcon={'果物':'🍎','飲み物・健康飲料':'🥤','野菜・いも・豆類':'🥬','おやつ・間食':'🍫','調味料':'🧂','最近の生活変化':'🎁'};
 const groupedVegIds=['greens','tomato','mushroom','seaweed','corn','pumpkin','potato','beans','soy'];
 const foodChipHtml=id=>{const f=food.find(x=>x[0]===id);const wide=id==='corn'?' wide':'';return f?`<button class="chip${wide}" data-type="food" data-id="${f[0]}"><span class="e">${f[1]}</span><b>${f[2]}</b><small>${f[3]}</small></button>`:'';};
 $('#foodgroups').innerHTML=cats.map(cat=>{
   let extra='';
   if(cat==='果物') extra=`<button class="chip detailTrigger" id="fruitTrigger" data-type="detailtrigger" data-target="fruitInline"><span class="e">🍎</span><b>果物</b><small>生・ドライ。バナナ・みかん・スイカ等</small><span class="hint">種類と量を選ぶ</span><span class="selectedMini">0個選択中</span></button><div class="inlineDetail fruitInline" id="fruitInline"><div class="inlineHead"><div><h3>🍎 どの果物ですか？</h3><p>複数選べます。選び終えたら閉じても、ほかの食品を続けて選べます。</p></div><button type="button" class="inlineClose" data-close-detail="fruitInline">閉じる</button></div><p class="minilead"><b>表示順：</b>よく食べる果物を選びましょう。1個・1回量の多さだけでなく、毎日食べやすいかも考えています。</p><div class="fruitgrid" id="fruitdetailchips"></div><div class="fruitHabit"><h3>🍉 それぞれ、どれくらいの頻度で食べましたか？</h3><p>選んだ果物ごとに頻度を選んでください。<strong>同じ「毎日」でも、果物によって上がりやすさは違います。</strong></p><div id="fruitFreqList"></div><div data-hd hidden><h3 style="margin-top:16px">📅 次の透析まで長くあく日に、果物を食べましたか？</h3><p class="minilead">金曜の透析後から日曜、または土曜の透析後から月曜などです。この間に果物が続くと、次の透析前までKがたまりやすくなります。</p><div class="chips" id="fruitgapchips"></div><div class="twoDayAlert"><span class="bigline">⚠️ 特に注意</span><b>次の透析まで長くあく日 × 連日 × 多め</b>が重なると、K高値のリスクが高くなります。<br>食べるなら、次の透析まで長くあかない日に少量を。</div></div></div><button type="button" class="inlineDone" data-close-detail="fruitInline">選択を完了して閉じる</button></div>`;
   if(cat==='飲み物・健康飲料') extra=`<button class="chip detailTrigger" id="drinkTrigger" data-type="detailtrigger" data-target="drinkInline"><span class="e">🍵</span><b>お茶・コーヒー</b><small>種類・濃さ・杯数を確認</small><span class="hint">詳しく選ぶ</span><span class="selectedMini">0個選択中</span></button><div class="inlineDetail drinkInline" id="drinkInline"><div class="inlineHead"><div><h3>🍵 何をよく飲みましたか？</h3><p>同じお茶でもK量は違います。複数選べます。</p></div><button type="button" class="inlineClose" data-close-detail="drinkInline">閉じる</button></div><p class="minilead"><b>薄い赤：</b>Kが多い　<b>黄色：</b>杯数に注意　<b>緑：</b>比較的選びやすい</p><div class="drinkgrid" id="drinkdetailchips"></div><div class="drinkguide"><div class="warn" style="background:#fff0f0;border-color:#efa4a4"><b>🔴 Kが多い</b>玉露／抹茶・粉茶</div><div class="warn"><b>🟡 杯数に注意</b>コーヒー／濃い煎茶</div><div class="good"><b>🟢 比較的選びやすい</b>ほうじ茶／ウーロン茶／紅茶／麦茶</div></div><h3 class="sectionMini" style="margin-top:14px">② それぞれ、どれくらいの頻度で飲みましたか？</h3><p class="minilead">選んだお茶・コーヒーごとに頻度を選んでください。</p><div id="drinkFreqList"></div><button type="button" class="inlineDone" data-close-detail="drinkInline">選択を完了して閉じる</button></div><button class="chip detailTrigger" id="juiceTrigger" data-type="detailtrigger" data-target="juiceInline"><span class="e">🧃</span><b>野菜・果物ジュース</b><small>種類・量・回数を確認</small><span class="hint">詳しく選ぶ</span><span class="selectedMini">未入力</span></button><div class="inlineDetail juiceInline" id="juiceInline"><div class="inlineHead"><div><h3>🧃 野菜・果物ジュース</h3><p>飲んだ種類と、量・回数を選んでください。</p></div><button type="button" class="inlineClose" data-close-detail="juiceInline">閉じる</button></div><h3 class="sectionMini">① 何を飲みましたか？</h3><p class="minilead">複数選べます。赤い項目ほど、まず見直したい飲み物です。</p><div class="drinkgrid" id="juicedetailchips"></div><h3 class="sectionMini">② それぞれ、どれくらいの頻度で飲みましたか？</h3><p class="minilead">選んだ種類ごとに頻度を選んでください。</p><div id="juiceFreqList"></div><div class="juiceAlert"><span class="bigline">⚠️ 小さい紙パック1本でも見逃さない</span>濃い・栄養強化型の中には、<b>200mLでK約500〜650mg</b>の製品があります。<div class="juiceCompare"><div class="box">🧃 小さい紙パック<br>200mL</div><div class="eq">≒</div><div class="box">🍌 バナナ<br>約1.5〜2本分</div></div><p style="margin:9px 0 0">液体だから必ず危険というより、<b>数百mgを短時間で取りやすい</b>ことが問題です。</p></div><div class="juiceRule"><b>パッケージの見方：</b><br>①「野菜100％」「無添加」だけで安心しない<br>② 栄養成分表示に<b>カリウム（mg）</b>があれば確認<br>③ <b>1本全部・毎日・大ボトル</b>になっていないかを見る</div><div class="juiceSwap">✅ まずやること：今週はジュース類を休み、麦茶・ほうじ茶・無糖の炭酸水へ置き換えてみましょう。</div><button type="button" class="inlineDone" data-close-detail="juiceInline">入力を完了して閉じる</button></div><button class="chip detailTrigger" id="aojiruTrigger" data-type="detailtrigger" data-target="aojiruInline"><span class="e">🌿</span><b>青汁・健康食品</b><small>種類・割り方・回数を確認</small><span class="hint">詳しく選ぶ</span><span class="selectedMini">未入力</span></button><div class="inlineDetail drinkInline" id="aojiruInline"><div class="inlineHead"><div><h3>🌿 青汁、どのように飲みましたか？</h3><p>粉末か液体か、何で割ったか、回数を選んでください。</p></div><button type="button" class="inlineClose" data-close-detail="aojiruInline">閉じる</button></div><div class="foodcat">① 青汁の種類</div><div class="chips"><button class="chip" data-type="aojirukind" data-id="aojiru_powder"><span class="e">🟡</span><b>粉末タイプ</b><small>1包を水で：約30〜150mg</small></button><button class="chip" data-type="aojirukind" data-id="aojiru_liquid"><span class="e">🔴</span><b>冷凍・ストレート液体</b><small>100g前後：約150〜400mg以上</small></button></div><div class="foodcat">② 何で割りましたか？</div><div class="chips"><button class="chip" data-type="aojirumix" data-id="aojiru_water"><span class="e">💧</span><b>水・お湯</b><small>青汁そのもののK量</small></button><button class="chip" data-type="aojirumix" data-id="aojiru_milk"><span class="e">🥛</span><b>牛乳</b><small>200mLでK約300mgが上乗せ</small></button><button class="chip wide" data-type="aojirumix" data-id="aojiru_soymilk"><span class="e">🫘</span><b>豆乳</b><small>商品・量によりKが上乗せ</small></button></div><div class="foodcat">③ どれくらい続きましたか？</div><div class="chips"><button class="chip" data-type="aojirufreq" data-id="aojiru_daily"><span class="e">🔁</span><b>ほぼ毎日</b><small>健康習慣として続けている</small></button><button class="chip" data-type="aojirufreq" data-id="aojiru_twice"><span class="e">2️⃣</span><b>1日2回以上</b><small>朝夕など複数回</small></button><button class="chip wide" data-type="aojirufreq" data-id="aojiru_once"><span class="e">1️⃣</span><b>今回1回だけ</b><small>たまに飲んだ</small></button></div><div class="juiceAlert"><span class="bigline">⚠️ 青汁は「割り方」と「毎日」が盲点</span>粉末青汁を牛乳200mLで割ると、1杯で<b>約330〜450mg</b>になることがあります。液体タイプは製品によってさらに多い場合があります。</div><div class="juiceRule"><b>確認する3点：</b><br>① 粉末か、冷凍・ストレートか<br>② 水・牛乳・豆乳のどれで割ったか<br>③ 1日何杯、何日続けたか</div><div class="juiceSwap">✅ 商品の袋・箱を医療スタッフに見せ、栄養成分表示のカリウム量を確認しましょう。</div><button type="button" class="inlineDone" data-close-detail="aojiruInline">入力を完了して閉じる</button></div>`;
   if(cat==='野菜・いも・豆類') extra=`<button class="chip detailTrigger" id="vegTrigger" data-type="detailtrigger" data-target="vegInline"><span class="e">🥬</span><b>野菜・いも・豆類</b><small>種類・1回量・調理法を確認</small><span class="hint">種類と量を選ぶ</span><span class="selectedMini">0個選択中</span></button><div class="inlineDetail vegInline" id="vegInline"><div class="inlineHead"><div><h3>🥬 どの野菜・いも・豆類ですか？</h3><p>複数選べます。選び終えたら閉じても、ほかの食品を続けて選べます。</p></div><button type="button" class="inlineClose" data-close-detail="vegInline">閉じる</button></div><p class="minilead"><b>表示順：</b>一般的な1回量でKが多くなりやすいものを上段に表示しています。数値は大きさ・品種・生／ゆで・製品によって変わる概算です。</p><div class="fruitgrid" id="vegdetailchips"></div><div class="vegGuide"><b>🥬 野菜は「何を食べたか」だけでなく、調理法も重要です。</b><br>生・焼く・蒸す・電子レンジだけではKが外へ逃げにくい食材があります。薄く切る → 水にさらす → たっぷりのお湯でゆでる → ゆで汁を捨てる、まで行うと減らしやすくなります。</div><button type="button" class="inlineDone" data-close-detail="vegInline">選択を完了して閉じる</button></div>`;
   if(cat==='おやつ・間食') extra=`<button class="chip detailTrigger" id="nutsTrigger" data-type="detailtrigger" data-target="nutsInline"><span class="e">🥜</span><b>ナッツ・豆菓子</b><small>量・頻度を確認</small><span class="hint">どれくらいOKか見る</span><span class="selectedMini">未入力</span></button><div class="inlineDetail nutsInline" id="nutsInline"><div class="inlineHead"><div><h3>🥜 ナッツ、どれくらいならOK？</h3><p>量と頻度を選んでください。1回だけなら、気にしすぎなくてOKです。</p></div><button type="button" class="inlineClose" data-close-detail="nutsInline">閉じる</button></div><p class="minilead"><b>① どれくらい食べましたか？</b><br>アーモンドを目安に、実際に食べる量でKを確認します。</p><div class="fruitgrid"><button class="fruitchip" data-type="nutsamount" data-id="nuts_small"><span class="top"><span class="e">🥜</span>指でつまむ程度</span><small>5〜6粒：1回量なら大きな原因になりにくい量です。</small><span class="kmg">K 約45mg・少なめ</span></button><button class="fruitchip" data-type="nutsamount" data-id="nuts_handful"><span class="top"><span class="e">✋</span>片手ひとつかみ</span><small>15〜20粒：毎日続くとKとリンが積み上がります。</small><span class="kmg">K 約150mg・中</span></button><button class="fruitchip wide" data-type="nutsamount" data-id="nuts_lot"><span class="top"><span class="e">📦</span>両手・小袋1袋</span><small>約30〜50g：袋から直接食べると量が増えやすいです。</small><span class="kmg">K 約230〜380mg・高</span></button></div><p class="minilead" style="margin-top:12px"><b>② どれくらいの頻度？</b></p><div class="chips"><button class="chip" data-type="nutspattern" data-id="nuts_daily"><span class="e">🔁</span><b>ほぼ毎日</b><small>毎日つまむ習慣</small></button><button class="chip" data-type="nutspattern" data-id="nuts_sometimes"><span class="e">📅</span><b>時々</b><small>週1〜3回</small></button><button class="chip wide" data-type="nutspattern" data-id="nuts_once"><span class="e">1️⃣</span><b>1回だけ</b><small>たまに</small></button></div><div class="info" style="margin-top:14px"><b>OKライン：</b>指でつまむ5〜6粒くらいなら、気にしすぎなくて大丈夫。<br><b style="color:#992020">陽性（要注意）ライン：</b>片手ひとつかみ以上が<b>毎日</b>、または<b>次の透析まで長くあく日に小袋1袋</b>。</div><div class="deepbox"><h3>📏 ナッツの量とカリウム（勉強メモ）</h3><p class="minilead">アーモンド100gでK約760mg。「100gも食べない」ので、実際に食べる量で考えるのがコツ。</p><p>・5粒（約6g）… 約45mg<br>・10粒（約12g）… 約90mg<br>・片手ひとつかみ 15〜20粒（約20g）… 約150mg<br>・小袋1袋（約30g）… 約230mg<br>・50g … 約380mg</p><p><b>くらべると：</b>バナナ1本=約300〜400mg。だから<b>ひとつかみのナッツ＝バナナ半分弱</b>。1回だけなら、むしろ生の果物のほうがKは多いこともあります。</p><p><b>でも注意なのは：</b>ナッツは小さくて量を自覚しにくく、大袋から直食べ→毎日…で積み上がるタイプ。<b>リンも多め</b>なので、透析ではK＋Pの両面で確認します。</p><p><b>主役は果物・ジュース・芋・トマト。ナッツは“補助的な確認項目”です。</b></p><p style="color:var(--main2);font-weight:900">→ 食べるなら皿に5〜6粒だけ出して袋は戻す。毎日ひとつかみが続くなら隔日に。小袋は「1回で1袋」をやめて半分に。</p></div><button type="button" class="inlineDone" data-close-detail="nutsInline">入力を完了して閉じる</button></div><button class="chip detailTrigger" id="chocoTrigger" data-type="detailtrigger" data-target="chocoInline"><span class="e">🍫</span><b>チョコ・ココア</b><small>食べた量・作り方・頻度を確認</small><span class="hint">詳しく選ぶ</span><span class="selectedMini">未入力</span></button><div class="inlineDetail chocoInline" id="chocoInline"><div class="inlineHead"><div><h3>🍫 チョコ・ココア、どれくらい？</h3><p>食べたもの・飲んだものを、それぞれ選んでください。複数OKです。</p></div><button type="button" class="inlineClose" data-close-detail="chocoInline">閉じる</button></div><div class="foodcat">① 🍫 チョコレート</div><p class="minilead">どれくらい食べましたか？ 高カカオ製品は特に注意です。</p><div class="fruitgrid" id="chocoamtchips"></div><div class="chips" id="chocofreqchips" style="margin-top:9px"></div><div class="info" style="margin-top:12px"><b>チョコの注意点：</b><br>1〜2かけなら、大きな原因になりにくい量です。要注意なのは、<b>高カカオを何枚も食べる、板チョコを半分〜1枚、少量でも毎日続ける</b>場合です。袋や板のまま食べず、最初にお皿へ出しましょう。</div><div class="foodcat">② ☕ ココア</div><p class="minilead">牛乳で作るか、お湯で作るかでK量が大きく変わります。</p><div class="fruitgrid" id="cocoatypechips"></div><div class="chips" id="cocoafreqchips" style="margin-top:9px"></div><div class="cocoaClinical"><b>⚠️ 毎日飲む場合は要確認</b><br>銅補給などの目的で勧められていても、牛乳で作って1日2杯なら<b>K約660mg</b>になることがあります。「粉の種類」「牛乳かお湯か」「1日何杯か」を医療スタッフに伝えてください。</div><div class="deepbox"><h3>📏 目安</h3><p>・ミルクチョコ1〜2かけ：K約20〜45mg<br>・板チョコ半分：約100〜160mg<br>・板チョコ1枚：約200〜330mg<br>・ココア＋お湯：1杯 約140〜150mg<br>・ココア＋牛乳：1杯 約320〜330mg</p><p><small>※商品、粉の量、牛乳量によって異なります。ホワイトチョコはKが比較的少なめでも、脂質・糖質など別の点があるため「たくさん食べてよい」という意味ではありません。</small></p></div><button type="button" class="inlineDone" data-close-detail="chocoInline">選択を完了して閉じる</button></div>`;
   if(cat==='調味料') extra=`<button class="chip detailTrigger" id="seasoningTrigger" data-type="detailtrigger" data-target="seasoningInline"><span class="e">🧂</span><b>調味料</b><small>減塩製品・たれ・ソース・ドレッシング</small><span class="hint">詳しく選ぶ</span><span class="selectedMini">0個選択中</span></button><div class="inlineDetail seasoningInline" id="seasoningInline"><div class="inlineHead"><div><h3>🧂 どの調味料が増えましたか？</h3><p>当てはまるものを選んでください。複数選べます。</p></div><button type="button" class="inlineClose" data-close-detail="seasoningInline">閉じる</button></div><div class="seasoningAlert"><b>⚠️ まず確認：減塩＝低カリウムとは限りません</b><br><b>減塩しお：</b>1gあたりK約190mg。製品例では、ひと振り0.1gならK約19mg、小さじ1杯約6gならK約1,140mgです。<br><b>減塩しょうゆ：</b>多くは大さじ1杯でK約25〜70mgですが、カリウム塩使用製品では800mg前後になることがあります。必ず栄養成分表示を確認してください。<br>「減塩」という名前だけでは判断せず、原材料表示の「塩化カリウム」「カリウム塩」と、栄養成分表示のK量を確認してください。</div><div class="drinkgrid" id="seasoningdetailchips"></div><div class="juiceRule"><b>調味料の見方は2つ：</b><br>① 塩化カリウムが入っていないか<br>② 濃縮された調味料を、どれくらい使ったか</div><div class="juiceSwap">✅ 作戦：ボトルから直接かけず、小皿に少量出して「つける」に変えましょう。</div><button type="button" class="inlineDone" data-close-detail="seasoningInline">選択を完了して閉じる</button></div>`;
   const items=food.filter(f=>f[6]===cat && !['juice','choco','aojiru','salt','sauce'].includes(f[0])).map(f=>`<button class="chip" data-type="food" data-id="${f[0]}"><span class="e">${f[1]}</span><b>${f[2]}</b><small>${f[3]}</small></button>`).join('');
   if(!extra&&!items)return'';
   return `<div class="categoryBlock"><div class="foodcat">${catIcon[cat]} ${cat}</div><div class="chips">${extra}${items}</div></div>`;
 }).join('') +'<div class="chips" style="margin-top:12px"><button class="chip wide" data-type="foodnone" data-id="none"><span class="e">✅</span><b>特に増えていない</b></button></div>';
 const drinkRiskClass=id=>['gyokuroD','matchaD'].includes(id)?'high':id==='coffeeD'?'caution':id==='senchaD'?'moderate':'low';
 $('#drinkdetailchips').innerHTML=drinkDetail.map(f=>`<button class="drinkchip ${drinkRiskClass(f[0])}" data-type="drinkdetail" data-id="${f[0]}"><span class="top"><span class="e">${f[1]}</span>${f[2]}</span><small>${f[5]}</small><span class="kmg">${f[3]}・${f[4]}</span></button>`).join('');
 const juiceRiskClass=id=>['juice_veg','juice_smoothie'].includes(id)?'high':['juice_tomato','juice_100'].includes(id)?'caution':'moderate';
 $('#juicedetailchips').innerHTML=juiceDetail.map(f=>`<button class="drinkchip ${juiceRiskClass(f[0])}" data-type="juicedetail" data-id="${f[0]}"><span class="top"><span class="e">${f[1]}</span>${f[2]}</span><small>${f[5]}</small><span class="kmg">${f[3]}</span></button>`).join('');
 $('#chocoamtchips').innerHTML=chocoAmount.map((f,i)=>`<button class="fruitchip${i===2?' wide':''}" data-type="chocoamt" data-id="${f[0]}"><span class="top"><span class="e">${f[1]}</span>${f[2]}</span><small>${f[3]}</small><span class="kmg">${f[4]}</span></button>`).join('');
 $('#chocofreqchips').innerHTML=chocoFrequency.map(f=>`<button class="chip wide" data-type="chocofreq" data-id="${f[0]}"><span class="e">${f[1]}</span><b>${f[2]}</b><small>${f[3]}</small></button>`).join('');
 $('#cocoatypechips').innerHTML=cocoaType.map(f=>`<button class="fruitchip" data-type="cocoatype" data-id="${f[0]}"><span class="top"><span class="e">${f[1]}</span>${f[2]}</span><small>${f[3]}</small><span class="kmg">${f[4]}</span></button>`).join('');
 $('#cocoafreqchips').innerHTML=cocoaFrequency.map(f=>`<button class="chip wide" data-type="cocoafreq" data-id="${f[0]}"><span class="e">${f[1]}</span><b>${f[2]}</b><small>${f[3]}</small></button>`).join('');
 const seasoningRiskClass=id=>id==='season_saltk'?'high':['season_ketchup','season_sauce'].includes(id)?'caution':'moderate';
 $('#seasoningdetailchips').innerHTML=seasoningDetail.map(f=>`<button class="drinkchip ${seasoningRiskClass(f[0])}" data-type="seasoningdetail" data-id="${f[0]}"><span class="top"><span class="e">${f[1]}</span>${f[2]}</span><small>${f[5]}</small><span class="kmg">${f[3]}</span></button>`).join('');
 $('#vegdetailchips').innerHTML=vegDetail.map(f=>`<button class="fruitchip vegchip" data-type="food" data-id="${f[0]}"><span class="top"><span class="e">${f[1]}</span>${f[2]}</span><small>${f[3]}：${f[6]}</small><span class="kmg">K ${f[4]}・${f[5]}</span></button>`).join('');
 $('#fruitdetailchips').innerHTML=fruitDetail.map(f=>`<button class="fruitchip" data-type="fruitdetail" data-id="${f[0]}"><span class="top"><span class="e">${f[1]}</span>${f[2]}</span><small>${f[3]}：${f[6]}</small><span class="kmg">K ${f[4]}・${f[5]}</span></button>`).join('');
 $('#fruitgapchips').innerHTML=fruitGap.map(f=>`<button class="chip" data-type="fruitgap" data-id="${f[0]}"><span class="e">${f[1]}</span><b>${f[2]}</b><small>${f[3]}</small></button>`).join('');
 updateSelectionSummary();
}
function renderItemFreqList(boxId, pickedIds, freqState, dataAttr, lookupFn, emptyMsg){
 const box=document.getElementById(boxId); if(!box)return;
 Object.keys(freqState).forEach(id=>{if(!pickedIds.includes(id))delete freqState[id];});
 if(!pickedIds.length){box.innerHTML=`<p class="minilead" style="margin:6px 0 0">${emptyMsg}</p>`;return;}
 box.innerHTML=pickedIds.map(id=>{
  const it=lookupFn(id); if(!it)return'';
  const cur=freqState[id];
  return `<div class="itemFreqRow"><b>${it[1]} ${it[2]}</b><div class="chips">${freqOptions.map(o=>`<button class="chip small${cur===o[0]?' sel':''}" data-type="${dataAttr}" data-${dataAttr==='fruitfreq'?'fruit':dataAttr==='juicefreq'?'juice':'drink'}="${id}" data-id="${o[0]}"><span class="e">${o[1]}</span><b>${o[2]}</b></button>`).join('')}</div></div>`;
 }).join('');
}
function renderFruitFreqList(){
 renderItemFreqList('fruitFreqList', $$('[data-type="fruitdetail"].sel').map(x=>x.dataset.id), st.fruitfreq, 'fruitfreq', id=>fruitDetail.find(x=>x[0]===id), '先に上で果物を選ぶと、ここに1つずつ頻度の質問が出ます。');
}
function renderJuiceFreqList(){
 renderItemFreqList('juiceFreqList', $$('[data-type="juicedetail"].sel').map(x=>x.dataset.id), st.juicefreq, 'juicefreq', id=>juiceDetail.find(x=>x[0]===id), '先に上で種類を選ぶと、ここに1つずつ頻度の質問が出ます。');
}
function renderDrinkFreqList(){
 renderItemFreqList('drinkFreqList', $$('[data-type="drinkdetail"].sel').map(x=>x.dataset.id), st.drinkfreq, 'drinkfreq', id=>drinkDetail.find(x=>x[0]===id), '先に上でお茶・コーヒーを選ぶと、ここに1つずつ頻度の質問が出ます。');
}
buildFoodChips();
renderFruitFreqList();
renderJuiceFreqList();
renderDrinkFreqList();

/* ---------- 薬チップ（モードで組み立て） ---------- */
function buildMedChips(){
 const previous=$$('[data-type="med"].sel').map(b=>b.dataset.id);
 let list=medCommon.filter(x=>(x[0]!=='shortHD'||care==='hd')&&(x[0]!=='missedPD'||care==='pd'));
 $('#medchips').innerHTML=list.map(m=>{const w=(m[4]?' wide':'')+(previous.includes(m[0])?' sel':'');return `<button class="chip${w}" data-type="med" data-id="${m[0]}"><span class="e">${m[1]}</span><b>${m[2]}</b>${m[3]?`<small>${m[3]}</small>`:''}</button>`;}).join('');
}
buildMedChips();

/* ---------- チップ選択 ---------- */
function updateDetailTrigger(type){
 if(type==='cook'){
  const trigger=document.getElementById('cookLearnTrigger'); if(!trigger)return;
  const selected=$$('[data-type="cook"].sel')[0];
  const inside=selected&&['soak','boil','microwave'].includes(selected.dataset.id);
  trigger.classList.toggle('active',!!inside);
  const mini=trigger.querySelector('.selectedMini');
  if(mini)mini.textContent=inside?selected.querySelector('b').textContent:'未確認';
  return;
 }
 if(type==='veg'){
  const trigger=document.getElementById('vegTrigger'); if(!trigger)return;
  const ids=vegDetail.map(f=>f[0]);
  const count=ids.filter(id=>document.querySelector(`[data-type="food"][data-id="${id}"].sel`)).length;
  trigger.classList.toggle('active',count>0);
  const mini=trigger.querySelector('.selectedMini');if(mini)mini.textContent=count+'個選択中';
  return;
 }
 if(type==='juice'){
  const trigger=document.getElementById('juiceTrigger'); if(!trigger)return;
  const kinds=$$('[data-type="juicedetail"].sel').length;
  const freq=$$('[data-type="juicefreq"].sel').length;
  const on=(kinds+freq)>0;
  trigger.classList.toggle('active',on);
  const mini=trigger.querySelector('.selectedMini');
  if(mini)mini.textContent=on?`${kinds}種類・${freq}項目`:'未入力';
  return;
 }
 if(type==='aojiru'){
  const trigger=document.getElementById('aojiruTrigger'); if(!trigger)return;
  const picked=$$('[data-type="aojirukind"].sel,[data-type="aojirumix"].sel,[data-type="aojirufreq"].sel');
  const on=picked.length>0;
  trigger.classList.toggle('active',on);
  const mini=trigger.querySelector('.selectedMini');
  if(mini)mini.textContent=on?`${picked.length}項目選択中`:'未入力';
  return;
 }
 if(type==='choco'){
  const trigger=document.getElementById('chocoTrigger'); if(!trigger)return;
  const picked=$$('[data-type="chocoamt"].sel,[data-type="chocofreq"].sel,[data-type="cocoatype"].sel,[data-type="cocoafreq"].sel');
  const on=picked.length>0;
  trigger.classList.toggle('active',on);
  const mini=trigger.querySelector('.selectedMini');
  if(mini)mini.textContent=on?`${picked.length}項目選択中`:'未入力';
  return;
 }
 if(type==='seasoning'){
  const trigger=document.getElementById('seasoningTrigger'); if(!trigger)return;
  const count=$$('[data-type="seasoningdetail"].sel').length;
  trigger.classList.toggle('active',count>0);
  const mini=trigger.querySelector('.selectedMini');if(mini)mini.textContent=count+'個選択中';
  return;
 }
 if(type==='nuts'){
  const trigger=document.getElementById('nutsTrigger'); if(!trigger)return;
  const amt=$$('[data-type="nutsamount"].sel')[0];
  const freq=$$('[data-type="nutspattern"].sel')[0];
  const on=!!(amt||freq);
  trigger.classList.toggle('active',on);
  const mini=trigger.querySelector('.selectedMini');
  if(mini)mini.textContent= on ? ((amt?amt.querySelector('.top').textContent.trim():'')+(freq?'／'+freq.querySelector('b').textContent:'')) : '未入力';
  return;
 }
 const isFruit=type==='fruit';
 const count=$$(`[data-type="${isFruit?'fruitdetail':'drinkdetail'}"].sel`).length;
 const trigger=document.getElementById(isFruit?'fruitTrigger':'drinkTrigger');
 if(!trigger)return;
 trigger.classList.toggle('active',count>0);
 const mini=trigger.querySelector('.selectedMini');if(mini)mini.textContent=count+'個選択中';
}
function updateSelectionSummary(){
 const labels=[...$$('[data-type="food"].sel b'),...$$('[data-type="fruitdetail"].sel .top'),...$$('[data-type="drinkdetail"].sel .top'),...$$('[data-type="juicedetail"].sel .top'),...$$('[data-type="juicefreq"].sel b'),...$$('[data-type="aojirukind"].sel b'),...$$('[data-type="aojirumix"].sel b'),...$$('[data-type="aojirufreq"].sel b'),...$$('[data-type="chocoamt"].sel b'),...$$('[data-type="chocofreq"].sel b'),...$$('[data-type="cocoatype"].sel b'),...$$('[data-type="cocoafreq"].sel b'),...$$('[data-type="seasoningdetail"].sel .top'),...$$('[data-type="nutsamount"].sel b')].map(x=>x.textContent.trim());
 const box=$('#selectionSummary'); if(!box)return;
 const text=box.querySelector('.selectionText');
 if(!labels.length){box.classList.remove('show');if(text)text.innerHTML='<b>選択中：0件</b><span>タップした内容がここに表示されます</span>';}
 else{box.classList.add('show');if(text)text.innerHTML=`<b>選択中：${labels.length}件</b><span>${labels.slice(0,6).join('・')}${labels.length>6?' ほか':''}</span>`;}
 updateDetailTrigger('fruit');updateDetailTrigger('drink');updateDetailTrigger('juice');updateDetailTrigger('aojiru');updateDetailTrigger('veg');updateDetailTrigger('nuts');updateDetailTrigger('choco');updateDetailTrigger('seasoning');updateDetailTrigger('cook');
 renderFruitFreqList();
 renderJuiceFreqList();
 renderDrinkFreqList();
 syncDetailState();
}
function syncDetailState(){
 const anyOpen=$$('.inlineDetail.open').length>0;
 const box=$('#selectionSummary'); if(box)box.classList.toggle('detail-open',anyOpen);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-cook-food]');
 if(!b)return;
 document.querySelectorAll('[data-cook-food]').forEach(x=>x.classList.toggle('sel',x===b));
 const leaf=document.getElementById('cookLeafAdvice');
 const dense=document.getElementById('cookDenseAdvice');
 if(leaf)leaf.classList.toggle('show',b.dataset.cookFood==='leaf');
 if(dense)dense.classList.toggle('show',b.dataset.cookFood==='dense');
});
function openDetail(target){
 const panel=document.getElementById(target);if(!panel)return;
 const willOpen=!panel.classList.contains('open');
 $$('.inlineDetail.open').forEach(x=>{if(x!==panel)x.classList.remove('open')});
 panel.classList.toggle('open',willOpen);
 syncDetailState();
}
function closeDetail(target){
 const panel=document.getElementById(target);
 if(panel)panel.classList.remove('open');
 syncDetailState();
 // どの詳細画面も、閉じた後は開いた元のボタン位置へ戻す
 const triggerId=target.replace(/Inline$/,'Trigger');
 const trigger=document.getElementById(triggerId);
 if(trigger)requestAnimationFrame(()=>trigger.scrollIntoView({behavior:'smooth',block:'center'}));
}
document.addEventListener('click',e=>{
 const c=e.target.closest('[data-close-detail]');
 if(c){closeDetail(c.dataset.closeDetail);return;}
});
document.addEventListener('click',e=>{const b=e.target.closest('.chip,.fruitchip,.drinkchip'); if(!b)return; const type=b.dataset.type,id=b.dataset.id;
 if(type==='detailtrigger'){openDetail(b.dataset.target);return}
 if(type==='food'){b.classList.toggle('sel');$$('[data-type="foodnone"]').forEach(x=>x.classList.remove('sel'))}
 else if(type==='fruitdetail'){b.classList.toggle('sel');$$('[data-type="foodnone"]').forEach(x=>x.classList.remove('sel'))}
 else if(type==='fruitfreq'){st.fruitfreq[b.dataset.fruit]=id;}
 else if(type==='drinkdetail'){b.classList.toggle('sel');$$('[data-type="foodnone"]').forEach(x=>x.classList.remove('sel'))}
 else if(type==='juicedetail'){b.classList.toggle('sel');$$('[data-type="foodnone"]').forEach(x=>x.classList.remove('sel'))}
 else if(type==='aojirukind'){$$('[data-type="aojirukind"]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');$$('[data-type="foodnone"]').forEach(x=>x.classList.remove('sel'))}
 else if(type==='aojirumix'){$$('[data-type="aojirumix"]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');$$('[data-type="foodnone"]').forEach(x=>x.classList.remove('sel'))}
 else if(type==='aojirufreq'){$$('[data-type="aojirufreq"]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');$$('[data-type="foodnone"]').forEach(x=>x.classList.remove('sel'))}
 else if(type==='chocoamt'){$$('[data-type="chocoamt"]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');$$('[data-type="foodnone"]').forEach(x=>x.classList.remove('sel'))}
 else if(type==='chocofreq'){b.classList.toggle('sel');$$('[data-type="foodnone"]').forEach(x=>x.classList.remove('sel'))}
 else if(type==='cocoatype'){$$('[data-type="cocoatype"]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');$$('[data-type="foodnone"]').forEach(x=>x.classList.remove('sel'))}
 else if(type==='cocoafreq'){b.classList.toggle('sel');$$('[data-type="foodnone"]').forEach(x=>x.classList.remove('sel'))}
 else if(type==='seasoningdetail'){b.classList.toggle('sel');$$('[data-type="foodnone"]').forEach(x=>x.classList.remove('sel'))}
 else if(type==='juicefreq'){st.juicefreq[b.dataset.juice]=id;}
 else if(type==='drinkfreq'){st.drinkfreq[b.dataset.drink]=id;}
 else if(type==='foodnone'){
  const clearSel='#foodgroups .chip,[data-type="food"],[data-type="fruitdetail"],[data-type="drinkdetail"],[data-type="juicedetail"],[data-type="juicefreq"],[data-type="aojirukind"],[data-type="aojirumix"],[data-type="aojirufreq"],[data-type="chocoamt"],[data-type="chocofreq"],[data-type="cocoatype"],[data-type="cocoafreq"],[data-type="seasoningdetail"],[data-type="fruitgap"],[data-type="nutsamount"],[data-type="nutspattern"]';
  // すでに選んだ項目がある状態で「特に増えていない」を押すと全部消えてしまうため、誤タップ防止の確認を入れる
  const selCount=$$(clearSel).filter(x=>x.classList.contains('sel')).length;
  if(selCount>0 && !confirm('これまでに選んだ'+selCount+'個の項目を、すべて消して「特に増えていない」にしますか？\n\n「次へ」に進みたいだけなら「キャンセル」を押してください。')){return;}
  $$(clearSel).forEach(x=>x.classList.remove('sel'));
  b.classList.add('sel');
 }
 else if(type==='fruitgap'){$$('[data-type="fruitgap"]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel')}
 else if(type==='nutsamount'){$$('[data-type="nutsamount"]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');$$('[data-type="foodnone"]').forEach(x=>x.classList.remove('sel'))}
 else if(type==='nutspattern'){$$('[data-type="nutspattern"]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');$$('[data-type="foodnone"]').forEach(x=>x.classList.remove('sel'))}
 else if(type==='cook'){$$('[data-type="cook"]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel')}
 else if(type==='med'){ if(id==='none'){$$('[data-type="med"]').forEach(x=>x.classList.remove('sel'));b.classList.add('sel')}else{$$('[data-type="med"][data-id="none"]').forEach(x=>x.classList.remove('sel'));b.classList.toggle('sel')}}
 updateSelectionSummary();
});

/* ---------- ステップ ---------- */
function step(n){curStep=n;$$('.step').forEach(x=>x.style.display=(+x.dataset.step===n?'block':'none'));$$('.dot').forEach((d,i)=>d.classList.toggle('on',i===n));scrollTo(0,0)}
function proceedFromFood(){st.food=$$('[data-type="food"].sel').map(x=>x.dataset.id);st.fruitdetail=$$('[data-type="fruitdetail"].sel').map(x=>x.dataset.id);st.drinkdetail=$$('[data-type="drinkdetail"].sel').map(x=>x.dataset.id);st.juicedetail=$$('[data-type="juicedetail"].sel').map(x=>x.dataset.id);const ak=$$('[data-type="aojirukind"].sel')[0];st.aojirukind=ak?ak.dataset.id:null;const am=$$('[data-type="aojirumix"].sel')[0];st.aojirumix=am?am.dataset.id:null;const af=$$('[data-type="aojirufreq"].sel')[0];st.aojirufreq=af?af.dataset.id:null;const ca=$$('[data-type="chocoamt"].sel')[0];st.chocoamt=ca?ca.dataset.id:null;const cf=$$('[data-type="chocofreq"].sel')[0];st.chocofreq=cf?cf.dataset.id:null;const ct=$$('[data-type="cocoatype"].sel')[0];st.cocoatype=ct?ct.dataset.id:null;const cff=$$('[data-type="cocoafreq"].sel')[0];st.cocoafreq=cff?cff.dataset.id:null;st.seasoningdetail=$$('[data-type="seasoningdetail"].sel').map(x=>x.dataset.id);const fg=$$('[data-type="fruitgap"].sel')[0];st.fruitgap=fg?fg.dataset.id:null;const na=$$('[data-type="nutsamount"].sel')[0];st.nutsamount=na?na.dataset.id:null;const np=$$('[data-type="nutspattern"].sel')[0];st.nutspattern=np?np.dataset.id:null;st.cook=null;step(1)}
$('#next1').onclick=proceedFromFood;
$('#redo').onclick=()=>{kPlan='';$('#askText').value='';st.food=[];st.fruitdetail=[];st.drinkdetail=[];st.juicedetail=[];st.juicefreq={};st.drinkfreq={};st.aojirukind=null;st.aojirumix=null;st.aojirufreq=null;st.chocoamt=null;st.chocofreq=null;st.cocoatype=null;st.cocoafreq=null;st.seasoningdetail=[];st.fruitfreq={};st.fruitgap=null;st.nutsamount=null;st.nutspattern=null;st.cook=null;st.med=[];$$('.chip,.fruitchip,.drinkchip').forEach(x=>x.classList.remove('sel'));$$('.inlineDetail').forEach(x=>x.classList.remove('open'));syncDetailState();updateSelectionSummary();step(0)};
$('#resultBtn').onclick=()=>{st.med=$$('[data-type="med"].sel').map(x=>x.dataset.id);calc();step(2)};

/* ---------- 推理 ---------- */
function add(arr,key,score,icon,title,sub,act){arr.push({key,score,icon,title,sub,act})}
function calc(){let a=[];
 if(st.med.includes('sick'))add(a,'sick',10,'','体調の変化','','体調が悪い時は、食事量や症状をすぐ医療者に伝える');
 if(st.med.includes('recentMed'))add(a,'recentMed',8,'','薬の変更','','お薬手帳やサプリの袋を持参して相談する');
 if(st.med.includes('missedPD'))add(a,'missedPD',10,'','腹膜透析の状況','','透析施設に連絡し、交換や排液の状況を伝える');
 if(st.med.includes('constip'))add(a,'constip',8,'🚽','便秘','カリウムの出口が狭くなっているかもしれません（便秘薬の飲み忘れ含む）','毎日お通じを出すことを相談する');
 if(st.med.includes('kforget'))add(a,'kforget',6,'💊','カリウム薬の飲み忘れ','吸着薬の効果が出ず、Kが上がった可能性があります','飲み方を薬剤師に相談する');
 if(st.med.includes('shortHD'))add(a,'shortHD',7,'🩸','透析時間の変化','透析時間短縮・中止・休みでKが残った可能性があります','透析時間が短かったことをスタッフに伝える');
 const map={
  juice:['🧃','野菜・果物ジュース','小さな1本でもKが数百mg入る製品があり、短時間で飲み切りやすいです','1週間休み、麦茶・ほうじ茶へ替える'],
  aojiru:['🌿','青汁・健康食品','健康食品が高Kの原因になることがあります','健康食品を主治医に見せる'],
  greens:['🥬','ほうれん草・小松菜','生のままではKが残りやすく、量と調理法で影響が変わります','たっぷりのお湯でゆで、水にさらしてしぼる'],
  salad:['🥗','生野菜サラダ','大皿や、トマト・コーンなど高Kの具材が重なるとKが増えます','小鉢量にし、高Kの具材を重ねない'],
  tomato:['🍅','トマト','毎日・大玉・ジュースで増えやすいです','小ぶり1個まで。トマトジュースは控える'],
  mushroom:['🍄','きのこ類','鍋や炒め物で一度に量が増えるとKが上乗せされます。乾燥品は特に濃縮されています','小鉢程度にし、汁は残す'],
  seaweed:['🌿','海藻類','種類と加工法でK量が大きく異なり、乾燥品や毎日の小鉢は積み上がります','乾燥品は少量にし、毎日は避ける'],
  corn:['🌽','とうもろこし・コーン','1本や缶詰を多く使うとKが増え、主食やサラダへの重なりも見落としやすいです','1/3〜1/2本程度にし、缶詰は汁を切る'],
  potato:['🥔','じゃがいも','中1個でもKが多く、煮汁まで食べるとKが残ります','薄く切って水にさらし、たっぷりのお湯でゆでこぼす'],
  sweetpotato:['🍠','焼きいも・さつまいも','焼くだけではKが逃げず、1回量も増えやすいです','半分にして毎日は避け、調理するなら薄く切ってゆでこぼす'],
  pumpkin:['🎃','かぼちゃ','身が詰まっており、水さらしだけでは減りにくい食材です','下ゆでして汁は捨てる'],
  edamame:['🫛','枝豆','小鉢でもKとリンが多く、つまみながら量が増えやすいです','小皿に出して量を決める'],
  natto:['🫘','納豆','1パックでもKを含み、毎朝続くと積み上がります','毎日ではなく頻度を決める'],
  tofu:['🥛','豆腐','種類と量でKが変わり、毎日の大豆習慣で積み上がります','1回量と頻度を決める'],
  beans:['🫘','納豆・豆のおかず','豆類はKもリンも多く、毎日や小鉢以上で積み上がります','回数と小皿量を決める'],
  soy:['🥛','豆腐・豆乳・きなこ','大豆製品は種類と量でKが増えます。豆乳・きなこを毎日続けた時は注意です','毎日続けず量を決める'],
  choco:['🍫','チョコ・ココア','カカオ製品を毎日・多量にとったことが原因かもしれません','量と回数を減らす'],
  imosnack:['🍠','いも系おやつ','いも由来のKに加え、袋で食べると量が増えます','小袋でも半分まで'],
  anko:['🍡','あんこ・和菓子','小豆由来のKが毎日のお茶うけで積み上がります','1回量と回数を決める'],
  salt:['🧂','減塩しお','塩化カリウム入り製品が原因のことがあります','減塩しおを使わない'],
  sauce:['🧂','ケチャップ・ソース','トマト濃縮や量の増加が原因になります','かける量を半分にする'],
  out:['🍽','外食','外食で量・塩分・Kが増えた可能性があります','外食前後で調整する'],
  gift:['🎁','もらいもの','果物・いも菓子を連日食べた可能性があります','家族と分ける']
 };
 const highK=['potato','sweetpotato','pumpkin','corn','edamame','natto','beans','soy','choco','imosnack','anko','juice','aojiru','salt'];
 const fruitHigh=['banana','melon','kiwi','avocadoF','persimmon','driedF'];
 const fruitDailyRisk=['watermelon','mikan','biwa'];
 const fruitPicked=st.fruitdetail||[];
 const juicePicked=st.juicedetail||[];
 const hasAojiru=!!(st.aojirukind||st.aojirumix||st.aojirufreq);
 if(hasAojiru){
  let score=2, parts=[];
  if(st.aojirukind==='aojiru_powder'){score+=2;parts.push('粉末タイプ');}
  if(st.aojirukind==='aojiru_liquid'){score+=6;parts.push('冷凍・ストレート液体');}
  if(st.aojirumix==='aojiru_water')parts.push('水・お湯で作った');
  if(st.aojirumix==='aojiru_milk'){score+=5;parts.push('牛乳で作った');}
  if(st.aojirumix==='aojiru_soymilk'){score+=4;parts.push('豆乳で作った');}
  if(st.aojirufreq==='aojiru_daily'){score+=3;parts.push('ほぼ毎日');}
  if(st.aojirufreq==='aojiru_twice'){score+=5;parts.push('1日2回以上');}
  if(st.aojirufreq==='aojiru_once')score=Math.max(2,score-2);
  add(a,'aojirudetail',score,'🌿','青汁・健康食品',`${parts.join('／')}。種類・割り方・回数によって、1杯のK量が大きく変わります`,'商品の袋をスタッフに見せ、牛乳・豆乳で割らず、毎日の習慣をいったん見直す');
 }
 const hasChoco=!!(st.chocoamt||st.chocofreq);
 const hasCocoa=!!(st.cocoatype||st.cocoafreq);
 if(hasChoco||hasCocoa){
  let score=0, parts=[], action=[];
  if(st.chocoamt){const amt=chocoAmount.find(x=>x[0]===st.chocoamt);parts.push(`チョコ：${amt?amt[2]:''}`);score+=st.chocoamt==='choco_one'?6:st.chocoamt==='choco_half'?4:1;}
  if(st.chocofreq==='choco_daily'){parts.push('ほぼ毎日');score+=3;action.push('チョコは1〜2かけを皿へ出し、毎日は避ける');}
  if(st.cocoatype){const ct=cocoaType.find(x=>x[0]===st.cocoatype);parts.push(`ココア：${ct?ct[2]:''}`);score+=st.cocoatype==='cocoa_milk'?6:3;}
  if(st.cocoafreq==='cocoa_daily'){parts.push('毎日・何杯も');score+=4;action.push('ココアの粉・牛乳・杯数をスタッフに伝える');}
  add(a,'chocodetail',Math.max(score,2),'🍫','チョコ・ココア',`${parts.join('／')}。食べる量と、ココアの作り方・杯数によってKが上乗せされます`,action[0]||'チョコは量を決め、ココアは牛乳の有無と杯数を確認する');
 }
 const juiceHighRisk=juicePicked.some(id=>['juice_veg','juice_smoothie','juice_tomato','juice_100'].includes(id));
 const freqLabel={daily:'毎日',sometimes:'週1〜3回',once:'今回だけ'};
 // 果物1つ1つに、選んだ頻度をひもづけてスコア化する（複数の果物をまとめて「毎日」扱いにしない）
 const fruitItemScore=f=>{
  let sc=fruitHigh.includes(f[0])?6:fruitDailyRisk.includes(f[0])?2:1;
  const freq=st.fruitfreq[f[0]];
  if(freq==='daily')sc+=fruitHigh.includes(f[0])?2:5;
  else if(freq==='sometimes')sc+=1;
  else if(freq==='once')sc-=1;
  return Math.max(1,sc);
 };
 const fruitHighCount=fruitPicked.filter(id=>fruitHigh.includes(id)).length;
 const fruitDailyCount=fruitPicked.filter(id=>fruitDailyRisk.includes(id) && st.fruitfreq[id]==='daily').length;
 const hk=st.food.filter(id=>highK.includes(id)).length + (fruitHighCount?1:0) + (fruitDailyCount?1:0) + (juiceHighRisk?1:0) + (hasAojiru?1:0);
 if(fruitPicked.length){
  const picked=fruitPicked.map(id=>fruitDetail.find(f=>f[0]===id)).filter(Boolean);
  const ranked=picked.map(f=>({f,score:fruitItemScore(f)})).sort((x,y)=>y.score-x.score);
  const topF=ranked[0].f, topFreq=st.fruitfreq[topF[0]];
  // 選んだ果物「それぞれ」の名前と頻度を必ず残す（未選択の果物や「果物全般」に一般化しない）
  const lines=picked.map(f=>`${f[2]}${st.fruitfreq[f[0]]?'（'+freqLabel[st.fruitfreq[f[0]]]+'）':'（頻度未選択）'}`);
  const namesWithFreq=lines.join('・');
  const title=(namesWithFreq.length>28)?(topF[2]+(topFreq?'（'+freqLabel[topFreq]+'）':'')):namesWithFreq;
  let sub=namesWithFreq+' が今回のK上昇に関係した可能性があります。';
  if(topFreq==='daily'){
   sub+=fruitHigh.includes(topF[0])?`特に${topF[2]}は1回量あたりのKも多く、毎日だと上がりやすい果物です。`:`特に${topF[2]}は1個あたりが極端に高くなくても、毎日・複数個食べるとKが積み上がります。`;
  }else if(fruitHigh.includes(topF[0])){
   sub+=`${topF[2]}は1回量あたりのKが多い果物です。`;
  }
  add(a,'fruitdetail',ranked[0].score,topF[1],title,sub,'果物は1回量と回数を決め、毎日は避ける');
 }
 if(st.fruitgap==='gap_yes' && fruitPicked.length){
  add(a,'fruitgap2',7,'📅','次の透析まで長くあく日に果物','長くあく日に果物が重なると、次の透析前までKがたまりやすくなります','果物は次の透析まで長くあかない日に少量にする');
 }
 if(st.nutsamount){
  const amtScore={nuts_small:1,nuts_handful:5,nuts_lot:7}[st.nutsamount]||0;
  const freqScore={nuts_daily:3,nuts_sometimes:1,nuts_once:0}[st.nutspattern]||0;
  const nutsScore=amtScore+freqScore;
  const amtLabel={nuts_small:'指でつまむ程度（5〜6粒・約45mg）',nuts_handful:'片手ひとつかみ（15〜20粒・約150mg）',nuts_lot:'両手ひとつかみ／小袋1袋（約230〜380mg）'}[st.nutsamount];
  const freqLabel={nuts_daily:'ほぼ毎日',nuts_sometimes:'時々',nuts_once:'1回だけ'}[st.nutspattern]||'';
  if(nutsScore>=4){
   const title=(st.nutsamount==='nuts_lot')?'ナッツの食べすぎ':'ナッツの習慣';
   add(a,'nuts',nutsScore,'🥜',title,amtLabel+(freqLabel?'／'+freqLabel:'')+'。1回より、毎日つまむ・大袋から直食べで積み上がります（リンも多め）',ifthen.nuts);
  }
 }
 const juiceWeight={juice_veg:8,juice_smoothie:8,juice_tomato:6,juice_100:6,juice_mix:4};
 const juiceItemScore=j=>{
  let sc=juiceWeight[j[0]]||4;
  const freq=st.juicefreq[j[0]];
  if(freq==='daily')sc+=3;else if(freq==='sometimes')sc+=1;else if(freq==='once')sc=Math.max(2,sc-2);
  return sc;
 };
 if(juicePicked.length){
  const picked=juicePicked.map(id=>juiceDetail.find(j=>j[0]===id)).filter(Boolean);
  const ranked=picked.map(j=>({j,score:juiceItemScore(j)})).sort((x,y)=>y.score-x.score);
  const topJ=ranked[0].j, topFreq=st.juicefreq[topJ[0]];
  const lines=picked.map(j=>`${j[2]}${st.juicefreq[j[0]]?'（'+freqLabel[st.juicefreq[j[0]]]+'）':'（頻度未選択）'}`);
  const namesWithFreq=lines.join('・');
  const title=(namesWithFreq.length>28)?(topJ[2]+(topFreq?'（'+freqLabel[topFreq]+'）':'')):namesWithFreq;
  const sub=`${namesWithFreq}。小さく見えても1本に数百mg入る製品があり、短時間で飲み切りやすいため、今回のK上昇に関係した可能性があります`;
  add(a,'juicedetail',ranked[0].score,topJ[1],title,sub,topJ[6]);
 }
 const seasoningPicked=st.seasoningdetail||[];
 if(seasoningPicked.length){
  const picked=seasoningPicked.map(id=>seasoningDetail.find(s=>s[0]===id)).filter(Boolean);
  const weight={season_saltk:9,season_ketchup:4,season_sauce:5,season_sesame:4};
  const topS=picked.slice().sort((a,b)=>(weight[b[0]]||0)-(weight[a[0]]||0))[0];
  const names=picked.map(s=>s[2]).join('・');
  let score=picked.reduce((sum,s)=>sum+(weight[s[0]]||3),0);
  score=Math.min(10,Math.max(weight[topS[0]]||4,Math.round(score/picked.length)+(picked.length>1?2:0)));
  const action=topS[0]==='season_saltk'?'塩化カリウム入り製品を中止し、商品をスタッフに見せる':'調味料はボトルからかけず、小皿に少量出してつける';
  add(a,'seasoningdetail',score,topS[1],names,`${names}。塩化カリウム入り製品や、濃縮調味料をたっぷり使う習慣がK上昇に関係した可能性があります`,action);
 }
 const drinkPicked=st.drinkdetail||[];
 const drinkHigh=['gyokuroD','matchaD'];
 const drinkCaution=['coffeeD','senchaD'];
 const drinkItemScore=d=>{
  let sc=drinkHigh.includes(d[0])?6:drinkCaution.includes(d[0])?2:1;
  const freq=st.drinkfreq[d[0]];
  if(freq==='daily')sc+=drinkHigh.includes(d[0])?2:4;else if(freq==='sometimes')sc+=1;else if(freq==='once')sc-=1;
  return Math.max(1,sc);
 };
 if(drinkPicked.length){
  const picked=drinkPicked.map(id=>drinkDetail.find(d=>d[0]===id)).filter(Boolean);
  const ranked=picked.map(d=>({d,score:drinkItemScore(d)})).sort((x,y)=>y.score-x.score);
  const topD=ranked[0].d, topFreq=st.drinkfreq[topD[0]];
  const lines=picked.map(d=>`${d[2]}${st.drinkfreq[d[0]]?'（'+freqLabel[st.drinkfreq[d[0]]]+'）':'（頻度未選択）'}`);
  const namesWithFreq=lines.join('・');
  const title=(namesWithFreq.length>28)?(topD[2]+(topFreq?'（'+freqLabel[topFreq]+'）':'')):namesWithFreq;
  let sub=namesWithFreq+' を飲んでいます。';
  if(drinkHigh.includes(topD[0]))sub+=`${topD[2]}は、浸出液でもKが多い、または茶葉ごと飲むため高Kの原因になりやすいお茶です。`;
  else if(drinkCaution.includes(topD[0]))sub+=`${topD[2]}は1杯よりも、濃さと杯数・頻度が増えた時にKが積み上がります。`;
  else sub+=`${topD[2]}は、比較的Kが少なめなお茶です。`;
  if(ranked[0].score>=4)add(a,'drinkdetail',ranked[0].score,topD[1],title,sub,'お茶・コーヒーは種類と杯数・頻度を見直す');
 }
 st.food.forEach(id=>{let m=map[id]; if(!m)return; let w=highK.includes(id)?(hk>=2?4:6):4; add(a,id,w,m[0],m[1],m[2],m[3])});
 if(hk>=2)add(a,'dietsum',Math.min(9,5+hk),'🍱','高カリウム食品が重なった',hk+'種類の高カリウム食品が増えています','果物・ジュース・いも類など、上乗せの食品をまず1つ減らす');
 if(st.cook==='raw')add(a,'cook',5,'🥗','生のままが多い','ゆでこぼしでKを減らす余地があります','野菜はゆでて食べる');
 if(st.cook==='sometimes')add(a,'cook2',3,'🍲','ゆでこぼしが時々','日によってKが上がりやすいです','カリウムの多い食事品の日だけでもゆでる');
 if(st.cook==='soak')add(a,'cooksoak',5,'💧','水さらしだけ','水さらしだけではKの減り方が小さく、特にいも・かぼちゃを大きく切った場合は十分に抜けません','薄く切り、たっぷりのお湯でゆでて、ゆで汁を捨てる');
 if(st.cook==='microwave')add(a,'cookmicrowave',6,'⚠️','レンジ・煮汁ごと','Kを含む水分を捨てる工程がないため、ゆでこぼしの代わりにはなりません','レンジだけで済ませず、ゆでて汁を捨てる。煮汁は残す');
 if(a.length===0)add(a,'none',1,'🤔','検査の変化やお薬について','隠れた間食・便秘・薬の影響をスタッフと確認しましょう','次回まで果物と便秘を意識する');
 a.sort((x,y)=>y.score-x.score);st.causes=a.slice(0,3);renderResult();}

function planFor(c){return ifthen[c.key]||c.act}

function renderResult(){
 const high=reviewHigh();
 const medIds=st.med.filter(id=>id!=='none');
 const medItems=medCommon.filter(x=>medIds.includes(x[0])).map(x=>x[2].replace('<br>',''));
 let html='<p class="ng-read kresult">'+careNames[care]+'　<b>'+fmtLab(st.k)+' mEq/L</b><br>'+(high?'食事のほかに、便通や薬、体調も影響します。気になることを選んで相談しましょう。':'食事を減らす必要があるかは、検査の推移と合わせて確認しましょう。')+'</p>';
 if(medItems.length)html+='<div class="ng-read kmed"><b>伝えたいこと</b><br>'+medItems.join('、')+'<br>お薬の量や飲み方、透析の方法は自分で変えず、医療者に相談してください。</div>';
 const candidates=high?st.causes.map(c=>[c.title,planFor(c)]):[];
 if(high){
   const i=candidates.findIndex(c=>!['体調の変化','腹膜透析の状況','透析時間の変化','便秘','薬の変更','カリウム薬の飲み忘れ'].includes(c[0]));
   candidates.splice(i===-1?candidates.length:i,0,care==='ckd'?['主治医に相談','普段の食事や便通を伝え、薬の調整が必要か聞く']:['透析と薬も一緒に','食べる量を減らす前に、透析は十分か、薬で調整できるか聞いてみる']);
 }
 if(!high||!candidates.length)candidates.push(['食事と検査','いつもの食事を写真に撮り、自分に合った量を相談する']);
 if(medItems.length&&!high)candidates.unshift(['お薬・体調','気になる変化がいつから始まったかを伝える']);
 candidates.push(['決められないとき','自分に合う方法を診察で一緒に考える']);
 kPlans=candidates.map(c=>c[1]);
 if(!kPlans.includes(kPlan))kPlan='';
 html+='<h3>次の一歩をひとつ選ぶ</h3>'+candidates.map((c,i)=>'<button class="ng-read kidea" data-kplan="'+i+'" aria-pressed="'+(kPlan===c[1])+'"><small>'+c[0]+'</small>'+c[1]+'</button>').join('');

 if(high&&(st.food.length||st.fruitdetail.length||st.drinkdetail.length||st.juicedetail.length||st.juicefreq.length||st.aojirukind||st.aojirumix||st.aojirufreq||st.chocoamt||st.chocofreq||st.cocoatype||st.cocoafreq||st.seasoningdetail.length||st.nutsamount)){
  html+='<details class="morebox" style="margin-top:18px"><summary><b style="font-size:16px">📖 なぜ？を、もっとくわしく見る</b></summary><div class="morecontent">';
  if(st.drinkdetail.length){const dFreqLabel={daily:'毎日',sometimes:'週1〜3回',once:'今回だけ'};html+='<div class="deepbox drinkbox"><h3>🍵 お茶・コーヒーの見方</h3><p><b>種類×濃さ×頻度</b>でKへの影響が変わります。玉露は高く、抹茶・粉茶は茶葉ごと飲むため注意。麦茶・ほうじ茶は比較的選びやすい飲み物です。</p>'+st.drinkdetail.map(id=>{const d=drinkDetail.find(x=>x[0]===id);if(!d)return'';const fr=st.drinkfreq[id];return `<p><b>${d[1]} ${d[2]}（${d[3]}）</b>${fr?'　頻度：<b style="color:#155f78">'+dFreqLabel[fr]+'</b>':'　頻度：未選択'}<br>${d[5]}<br><b style="color:#155f78">→ ${d[6]}</b></p>`}).join('')+'</div>';}
  if(st.juicedetail.length){const jFreqLabel={daily:'毎日',sometimes:'週1〜3回',once:'今回だけ'};html+='<div class="deepbox" style="background:#fffafa;border-color:#efaaa7"><h3 style="color:#8f281f">🧃 野菜・果物ジュースの見方</h3><p><b>1本のK量×飲む量×頻度</b>で確認します。小さい紙パックでも、製品によってKが数百mg含まれます。短時間で飲み切りやすいため、量を自覚しにくい点にも注意します。</p>'+st.juicedetail.map(id=>{const j=juiceDetail.find(x=>x[0]===id);if(!j)return'';const fr=st.juicefreq[id];return `<p><b>${j[1]} ${j[2]}（${j[3]}）</b>${fr?'　頻度：<b style="color:#8f281f">'+jFreqLabel[fr]+'</b>':'　頻度：未選択'}<br>${j[5]}<br><b style="color:#8f281f">→ ${j[6]}</b></p>`}).join('')+'<div class="juiceSwap">まず1週間、ジュース類を麦茶・ほうじ茶・無糖炭酸水に置き換えてみましょう。</div></div>'; }
  if(st.aojirukind||st.aojirumix||st.aojirufreq){
   const kind={aojiru_powder:'粉末タイプ（1包を水で：約30〜150mg）',aojiru_liquid:'冷凍・ストレート液体（100g前後：約150〜400mg以上）'}[st.aojirukind]||'';
   const mix={aojiru_water:'水・お湯',aojiru_milk:'牛乳（200mLでK約300mgが上乗せ）',aojiru_soymilk:'豆乳（商品・量によりKが上乗せ）'}[st.aojirumix]||'';
   const freq={aojiru_daily:'ほぼ毎日',aojiru_twice:'1日2回以上',aojiru_once:'今回1回だけ'}[st.aojirufreq]||'';
   html+='<div class="deepbox drinkbox"><h3>🌿 青汁・健康食品の見方</h3><p><b>種類×割り方×回数</b>で確認します。</p>'+(kind?'<p><b>種類：</b>'+kind+'</p>':'')+(mix?'<p><b>割り方：</b>'+mix+'</p>':'')+(freq?'<p><b>回数：</b>'+freq+'</p>':'')+'<p>粉末青汁を牛乳200mLで割ると、1杯で<b>約330〜450mg</b>になることがあります。液体タイプや1日2回の習慣は、さらに上乗せが大きくなります。</p><p><b style="color:#155f78">→ 商品の袋・箱を医療スタッフに見せ、カリウム表示と1日の杯数を確認しましょう。</b></p></div>';
  }
  if(st.chocoamt||st.chocofreq||st.cocoatype||st.cocoafreq){const ca=chocoAmount.find(f=>f[0]===st.chocoamt);const ct=cocoaType.find(f=>f[0]===st.cocoatype);html+='<div class="deepbox" style="background:#fffaf1;border-color:#c9a46a"><h3 style="color:#6f4300">🍫 チョコ・ココアの見方</h3>'+(ca?'<p><b>チョコ：</b>'+ca[2]+'（'+ca[3]+'）</p>':'')+(st.chocofreq?'<p><b>頻度：</b>ほぼ毎日</p>':'')+(ct?'<p><b>ココア：</b>'+ct[2]+'（'+ct[3]+'）</p>':'')+(st.cocoafreq?'<p><b>頻度：</b>毎日・1日何杯も</p>':'')+'<p><b style="color:#6f4300">→ チョコは最初に1〜2かけだけ皿へ。ココアは牛乳の有無と杯数を確認し、毎日ならスタッフへ伝えましょう。</b></p></div>'; }
  if(st.seasoningdetail.length){html+='<div class="deepbox" style="background:#fffaf3;border-color:#e1b56f"><h3 style="color:#7a4d00">🧂 調味料の見方</h3><p><b>「塩化カリウム」と「使う量」</b>の2つを確認します。</p>'+st.seasoningdetail.map(id=>{const s=seasoningDetail.find(x=>x[0]===id);if(!s)return'';return `<p><b>${s[1]} ${s[2]}</b><br>${s[5]}<br><b style="color:#7a4d00">→ ${s[6]}</b></p>`}).join('')+'<div class="juiceSwap">ボトルから直接かけず、小皿に出して少量つけるだけでも使用量を減らせます。</div></div>'; }
  if(st.fruitdetail.length){const fFreqLabel={daily:'毎日',sometimes:'週1〜3回',once:'今回だけ'};html+='<div class="deepbox fruitbox"><h3>🍎 果物の見方</h3><p>「果物」という大枠だけでなく、<b>種類×1回量×選んだ頻度</b>でKへの影響が変わります。同じ「毎日」でも、果物によって上がりやすさは違います。</p>'+st.fruitdetail.map(id=>{const f=fruitDetail.find(x=>x[0]===id);if(!f)return'';const fr=st.fruitfreq[id];return `<p><b>${f[1]} ${f[2]}（${f[3]}：K ${f[4]}）</b>${fr?'　頻度：<b style="color:#8a315b">'+fFreqLabel[fr]+'</b>':'　頻度：未選択'}<br>${f[6]}<br><b style="color:#8a315b">→ ${f[7]}</b></p>`}).join('')+'</div>';}
  const selectedVeg=(st.food||[]).filter(id=>vegDetail.some(v=>v[0]===id));
  if(selectedVeg.length){html+='<div class="deepbox" style="background:#f7fffb;border-color:#9fd8ca"><h3 style="color:#075f52">🥬 野菜・いも・豆類の見方</h3><p><b>種類×1回量×調理法</b>でKへの影響が変わります。数値は大きさ・品種・生／ゆで・製品によって変わる概算です。</p>'+selectedVeg.map(id=>{const f=vegDetail.find(x=>x[0]===id);if(!f)return'';return `<p><b>${f[1]} ${f[2]}（${f[3]}：K ${f[4]}）</b><br>${f[6]}<br><b style="color:#075f52">→ ${f[7]}</b></p>`}).join('')+'<div class="juiceSwap">野菜は、薄く切る → 水にさらす → たっぷりのお湯でゆでる → ゆで汁を捨てる、まで行うとKを減らしやすくなります。</div></div>';}
  if(st.nutsamount){const al={nuts_small:'指でつまむ程度（5〜6粒・約45mg）',nuts_handful:'片手ひとつかみ（15〜20粒・約150mg＝バナナ半分弱）',nuts_lot:'両手ひとつかみ／小袋1袋（約230〜380mg）'}[st.nutsamount];const fl={nuts_daily:'ほぼ毎日',nuts_sometimes:'時々',nuts_once:'1回だけ'}[st.nutspattern]||'';html+='<div class="deepbox"><h3>🥜 ナッツの見方</h3><p><b>今回：</b>'+al+(fl?'／'+fl:'')+'</p><p>ナッツは袋から食べると量がわかりにくい食品です。片手ひとつかみ＝バナナ半分弱が目安です。<b>毎日ひとつかみ・小袋1袋が続くと要注意</b>です（リンも多め）。</p><p><b style="color:var(--main2)">→ 皿に5〜6粒だけ出して袋は戻す。毎日続くなら隔日に。</b></p></div>';}
  html+=st.food.filter(id=>!vegDetail.some(v=>v[0]===id)).map(id=>{const f=food.find(x=>x[0]===id);if(!f)return'';return `<div class="info"><b>${f[1]} ${f[2]}</b><br>${f[4]}<br><b style="color:var(--main2)">→ ${f[5]}</b></div>`}).join('');
  html+='</div></details>';
 }

 $('#result').innerHTML=html;
 const choose=$$('[data-kplan]');
 choose.forEach((b,i)=>b.onclick=()=>{
   kPlan=kPlan===kPlans[i]?'':kPlans[i];
   choose.forEach((el,j)=>el.setAttribute('aria-pressed',String(kPlans[j]===kPlan)));
 });
}
function renderStaff(){
 $('#sheetK').textContent=st.kEntered?fmtLab(st.k):'未入力';
 const box=$('#sheetCause');box.replaceChildren();
 const addLine=(header,t)=>{const div=document.createElement('div'),b=document.createElement('b');
 b.textContent=header;div.className='kresult ng-read';div.append(b,document.createElement('br'),document.createTextNode(t));box.append(div)};
 addLine(careNames[care]||'治療区分未選択',new Date().toLocaleDateString('ja-JP')+' 記入');
 const foodItems=$$('#foodgroups .sel').filter(el=>['food','fruitdetail','drinkdetail','juicedetail','aojirukind','aojirumix','chocoamt','cocoatype','seasoningdetail','nutsamount'].includes(el.dataset.type)).map(el=>(el.querySelector('.top,b')||el).textContent.trim().replace(/\s+/g,' ')).filter(Boolean);
 const meds=medCommon.filter(x=>st.med.includes(x[0])).map(x=>x[2].replace('<br>',''));
 if(foodItems.length)addLine('食事・飲み物',foodItems.join('、'));
 if(meds.length)addLine('薬と体調',meds.join('、'));
 if(reviewHigh()&&st.causes.length)addLine('相談のヒント（原因は未確定）',st.causes.map(c=>c.title).join('、'));
 addLine('次の一歩',kPlan||'診察で一緒に考えたい');
}


const printReportBtn=document.getElementById('printReportBtn');
if(printReportBtn){
  printReportBtn.addEventListener('click',()=>{
    // inline onclick が制限されるブラウザでも確実に動かす
    window.focus();
    setTimeout(()=>window.print(),50);
  });
}


/* レポートをPNG画像として保存。スマートフォンでは共有画面を優先し、非対応時はダウンロードする。 */
async function saveReportAsImage(){
  const btn=document.getElementById('saveReportImageBtn');
  const sheet=document.querySelector('#staff .sheet');
  if(!sheet)return;
  const original=btn?btn.innerHTML:'';
  if(btn){btn.disabled=true;btn.textContent='画像を作成中…';}
  try{
    const canvas=await window.html2canvas(sheet,{
      onclone(doc){const a=doc.getElementById('askText');if(a){const div=doc.createElement('div');div.style.whiteSpace='pre-wrap';div.textContent=$('#askText').value||'（記入なし）';a.replaceWith(div)}},
      backgroundColor:'#ffffff',
      scale:2,
      useCORS:true,
      logging:false,
      foreignObjectRendering:false,
      scrollX:0,
      scrollY:-window.scrollY
    });
    const blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('画像化に失敗しました')),'image/png'));
    const date=new Date().toLocaleDateString('ja-JP').replace(/\//g,'-');
    const fileName=`カリウム相談メモ_${date}.png`;

    // 共有APIをまず試すが、iPhoneのSafariは画像作成に時間がかかると共有が拒否されることがあるため、
    // 失敗してもエラー扱いにせず、必ず「長押しで保存」の画面にフォールバックする
    let shared=false;
    if(navigator.share && navigator.canShare){
      try{
        const file=new File([blob],fileName,{type:'image/png'});
        if(navigator.canShare({files:[file]})){
          await navigator.share({files:[file],title:'カリウム相談メモ'});
          shared=true;
        }
      }catch(shareErr){
        console.error('share failed, falling back to image preview', shareErr);
      }
    }

    if(!shared){
      const url=URL.createObjectURL(blob);
      const modal=document.getElementById('imgSaveModal');
      const img=document.getElementById('imgSavePreview');
      if(img&&modal){
        img.src=url;
        modal.classList.add('on');
      }
      // ダウンロードに対応する環境（Android・PCなど）向けに、あわせてファイル保存も試みる
      const link=document.createElement('a');
      link.href=url;
      link.download=fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
    }
    if(btn){
      btn.textContent=shared?'✓ 共有しました':'✓ 画像を表示しました';
      setTimeout(()=>{btn.innerHTML=original;btn.disabled=false;},2400);
    }
  }catch(error){
    console.error(error);
    if(btn){
      const detail=(error&&error.message)?error.message:'不明なエラー';
      btn.textContent='作成できませんでした（'+detail+'）';
      setTimeout(()=>{btn.innerHTML=original;btn.disabled=false;},4200);
    }
  }
}
const saveReportImageBtn=document.getElementById('saveReportImageBtn');
if(saveReportImageBtn)saveReportImageBtn.addEventListener('click',saveReportAsImage);
const imgSaveCloseBtn=document.getElementById('imgSaveCloseBtn');
if(imgSaveCloseBtn)imgSaveCloseBtn.addEventListener('click',()=>{
  const modal=document.getElementById('imgSaveModal');
  if(modal)modal.classList.remove('on');
});

/* ---------- 果物タイミング模式図 ---------- */
/* hd日は 前(控える)／後(量を確認) に分割。週末前の透析日は「後」も控えめ(warnafter)。 */
const timingData={
  mwf:[
    {d:'月',sub:'透析日',hd:1,before:'控える',after:'量を確認'},
    {d:'火',sub:'中1日',emoji:'🍎',badge:'量を確認',cls:'good'},
    {d:'水',sub:'透析日',hd:1,before:'控える',after:'量を確認'},
    {d:'木',sub:'中1日',emoji:'🍎',badge:'量を確認',cls:'good'},
    {d:'金',sub:'透析日',hd:1,before:'控える',after:'控えめ',warnafter:1,note:'後は2日空きへ'},
    {d:'土',sub:'2日空き',emoji:'⚠️',badge:'連日は注意',cls:'danger'},
    {d:'日',sub:'2日空き',emoji:'🚨',badge:'ここで多いと上がる',cls:'danger'}
  ],
  tts:[
    {d:'火',sub:'透析日',hd:1,before:'控える',after:'量を確認'},
    {d:'水',sub:'中1日',emoji:'🍎',badge:'量を確認',cls:'good'},
    {d:'木',sub:'透析日',hd:1,before:'控える',after:'量を確認'},
    {d:'金',sub:'中1日',emoji:'🍎',badge:'量を確認',cls:'good'},
    {d:'土',sub:'透析日',hd:1,before:'控える',after:'控えめ',warnafter:1,note:'後は2日空きへ'},
    {d:'日',sub:'2日空き',emoji:'⚠️',badge:'連日は注意',cls:'danger'},
    {d:'月',sub:'2日空き',emoji:'🚨',badge:'ここで多いと上がる',cls:'danger'}
  ]
};
function renderTiming(kind='mwf'){
  const line=$('#weekline'); if(!line)return;
  line.innerHTML=timingData[kind].map(d=>{
    if(d.hd){
      const afterCls='half after'+(d.warnafter?' warnafter':'');
      const afterEmoji=d.warnafter?'△':'🍎';
      return `<div class="daybox hd"><div class="d">${d.d}</div><div class="sub">${d.sub}</div><div class="daysplit"><div class="half before"><span class="ha">✋</span><b>透析前</b><small>${d.before}</small></div><div class="${afterCls}"><span class="ha">${afterEmoji}</span><b>透析後</b><small>${d.after}</small></div></div>${d.note?`<div class="sub" style="margin-top:3px;font-size:9px">${d.note}</div>`:''}</div>`;
    }
    return `<div class="daybox ${d.cls}"><div class="d">${d.d}</div><div class="sub">${d.sub}</div><div class="fruit">${d.emoji}</div><span class="badge2">${d.badge}</span></div>`;
  }).join('');
  $$('.scheduleSwitch button').forEach(b=>b.classList.toggle('sel',b.dataset.sch===kind));
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sch]'); if(b)renderTiming(b.dataset.sch);});
renderTiming('mwf');

/* ---------- くらべるクイズ ---------- */
const quizData=[
 {a:{icon:'🥑',label:'アボカド 1/2個',mg:500,disp:'約500mg'},b:{icon:'🍌',label:'バナナ 1本',mg:320,disp:'約320mg'},note:'アボカドは1/2個でも果物の中でトップクラス。「そんなに食べていないのに」が起こりやすい果物です。'},
 {a:{icon:'🧃',label:'濃い野菜ジュース 1本(200mL)',mg:575,disp:'約500〜650mg'},b:{icon:'🍌',label:'バナナ 1.5〜2本',mg:520,disp:'約480〜720mg相当'},note:'小さな紙パック1本でも、バナナ1.5〜2本分に相当することがあります。'},
 {a:{icon:'⚠️',label:'減塩しょうゆ(カリウム塩) 大さじ1',mg:800,disp:'製品により約800mg前後'},b:{icon:'🟤',label:'ふつうのしょうゆ 大さじ1',mg:45,disp:'約25〜70mg'},note:'「カリウム塩」表示のある減塩調味料は、ふつうの調味料よりKがずっと多いことがあります。'},
 {a:{icon:'🥜',label:'ナッツ ひとつかみ(15〜20粒)',mg:150,disp:'約150mg'},b:{icon:'🍌',label:'バナナ 1本',mg:320,disp:'約320mg'},note:'意外にも、バナナ1本の方がKは多めです。ナッツは「量を自覚しにくく、毎日続く」ことの方が心配です。'},
 {a:{icon:'☕',label:'ココア(牛乳で作る) 1杯',mg:325,disp:'約320〜330mg'},b:{icon:'🍫',label:'ミルクチョコ 1〜2かけ',mg:33,disp:'約20〜45mg'},note:'チョコそのものは少量ならKは少なめですが、ココアを牛乳で毎日飲むとKが積み上がります。'},
 {a:{icon:'🍠',label:'焼きいも 中1/2本',mg:475,disp:'約450〜500mg'},b:{icon:'🍚',label:'白ごはん 1膳',mg:45,disp:'約40〜50mg'},note:'白ごはんはKが少なめです。いも類はゆでこぼしをしないと、Kが多いまま残ります。'}
];
let quizIdx=0,quizScore=0,quizAnswered=false;
function renderQuiz(){
 const body=$('#quizBody'); if(!body)return;
 if(quizIdx>=quizData.length){
  body.innerHTML=`<div class="cookHero"><b>おつかれさまでした！</b><br>${quizScore} / ${quizData.length} 問正解でした。</div><p style="text-align:center;color:var(--sub);font-size:14px;margin:14px 0">「隠れカリウム」は、見た目や量の少なさだけでは判断できません。心配な食品は、量と頻度を意識するか、スタッフに確認してみましょう。</p><button class="btn" id="quizRestart">もう一度挑戦する</button><button class="btn soft" data-go="home">表紙にもどる</button>`;
  $('#quizRestart').onclick=()=>{quizIdx=0;quizScore=0;renderQuiz();};
  $$('#quizBody [data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
  return;
 }
 const q=quizData[quizIdx];
 quizAnswered=false;
 body.innerHTML=`<div class="quizProgress">問題 ${quizIdx+1} / ${quizData.length}　正解 ${quizScore}問</div>
<div class="quizQ">カリウムが多いのはどっち？</div>
<div class="quizPair">
<button class="quizOpt" data-side="a"><span class="qe">${q.a.icon}</span><b>${q.a.label}</b></button>
<div class="quizVs">VS</div>
<button class="quizOpt" data-side="b"><span class="qe">${q.b.icon}</span><b>${q.b.label}</b></button>
</div>
<div class="quizResult" id="quizResult" style="display:none"></div>`;
 $$('#quizBody .quizOpt').forEach(btn=>{
  btn.onclick=()=>{
   if(quizAnswered)return;
   quizAnswered=true;
   const side=btn.dataset.side;
   const correctSide=q.a.mg>=q.b.mg?'a':'b';
   const isCorrect=side===correctSide;
   if(isCorrect)quizScore++;
   $$('#quizBody .quizOpt').forEach(b2=>{b2.classList.add(b2.dataset.side===correctSide?'correct':'wrong');b2.disabled=true;});
   const res=$('#quizResult');
   res.style.display='block';
   res.innerHTML=`<div class="quizJudge ${isCorrect?'ok':'ng'}">${isCorrect?'✅ 正解！':'❌ 不正解'}</div>
<div class="quizNums"><span>${q.a.icon} ${q.a.label}：<b>${q.a.disp}</b></span><span>${q.b.icon} ${q.b.label}：<b>${q.b.disp}</b></span></div>
<p class="quizNote">${q.note}</p>
<button class="btn" id="quizNext">${quizIdx+1<quizData.length?'次の問題へ':'結果を見る'}</button>`;
   $('#quizNext').onclick=()=>{quizIdx++;renderQuiz();};
  };
 });
}
const quizHomeBtn=document.querySelector('[data-go="quiz"]');
if(quizHomeBtn){quizHomeBtn.onclick=()=>{quizIdx=0;quizScore=0;go('quiz');renderQuiz();};}
renderQuiz();

