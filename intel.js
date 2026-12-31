// Tactical references checked 2026-12-31. Descriptions are concise independent summaries.
const INTEL_SOURCES=[
["tactics42","Last War Tutorial","戦術カード","S7 全42種の戦術カードと組み合わせ","https://www.lastwartutorial.com/season-7-tactics-card/","11コア・22戦闘・9資源。発動条件、組み合わせ、遠征の適用制限。"],
["tactics45","Cpt Hedgehog","戦術カード","S4・S5 カードと4+1編成","https://cpt-hedge.com/guides/season-5-tactics-cards","4+1カード採用時の混合編成・進軍・駐留・対モンスター。"],
["tactics6","Cpt Hedgehog","戦術カード","S6 戦術カードと染め編成","https://cpt-hedge.com/guides/season-6-tactics-cards","兵種専用カードと4+1廃止後の考え方。"],
["droneguide","Last War Vault","ドローン","ドローンと戦闘進化の仕組み","https://www.lastwarvault.com/guides/general/drone-guide/","戦闘進化とスキルチップ、強化目安。"],
["dronechips","LW Spy","ドローン","32種のスキルチップ一覧","https://lw-spy.com/game-data/drone/skill-chips/","先制・攻撃・妨害・防御、R〜URの全基本チップ分類。"],
["droneprior","LW Spy","ドローン","チップ・部品強化と育成順位","https://lw-spy.com/blog/last-war-drone-upgrade-priority/","妨害や防御を優先する攻略と、URチップの節目。"],
["gorilla","Cpt Hedgehog","ゴリラ","ゴリラの育成とスキル","https://cpt-hedge.com/guides/overlord-gorilla-guide","称号・訓練・会心妨害・防御スキルの育成。"],
["gorilladata","LW Spy","ゴリラ","ゴリラの昇格・スキル・訓練データ","https://lw-spy.com/game-data/systems/overlord/","スキル上限、必要勲章、称号。"],
["wanted","Last War Vault","賞金首","コード39・64・87 火力編成","https://www.lastwarvault.com/guides/general/wanted-boss-guide/","防御不要の火力競争。コードに応じた英雄とメイソン・マーシャル等。"],
["wanted2","Mobalyst","賞金首","コード別の複数編成と装備","https://mobalyst.com/last-war/guides/wanted-boss","育成に合わせた火力配置を比較する。"],
["wantedvid","RonnieRukusTV","賞金首","コードボス編成例","https://www.youtube.com/watch?v=OZyqaroUqD0","各コードの実戦検証。動画概要欄の配置を参照。"],
["crystal","Mobalyst","晶石ボス","晶石ボスの専用ルールと編成","https://mobalyst.com/last-war/guides/crystal-event","同兵種と対象防御英雄。対象リストと無効バフは毎回ゲーム内で確認。"],
["ew","LW Spy","装備","専用武装15英雄・育成の節目","https://lw-spy.com/blog/last-war-hero-exclusive-weapon-priority/","Lv20・Lv30の考え方とコスト。"],
["awwiki","公式Wiki","覚醒","英雄覚醒の公式説明","https://wiki.lastwar.com/ja/show/281?openSource=6","覚醒条件、英雄演習、世界遠征。"],
["expcommunity","Reddit（プレイヤー検証）","世界遠征","S7 戦車とアダム・ルシウスの混合比較","https://www.reddit.com/r/LastWarMobileGame/comments/1yea5hr/season_7_global_expedition_for_tank_team/","個人の検証報告。アダム武装Lv20で改善例。一般化不可。"],
["expdeck","Reddit（プレイヤー検証）","世界遠征","S7 遠征のカード合計と個別効果の議論","https://www.reddit.com/r/LastWarMobileGame/comments/1ywz4zk/whats_better_for_global_expedition_20k_attack_4k/","カード最高合計と討伐カードの検証。個別効果に意見差があるため要確認。"]
].map(([id,name,cat,title,url,summary])=>({id,name,cat,title,url,summary}));
INTEL_SOURCES.find(s=>s.id==="wantedvid").chapters=[["0:31","コード64",31],["8:17","コード39",497],["12:15","コード87",735]];
SOURCES.push(...INTEL_SOURCES);
const BATTLE_MODES=["PvP","アリーナ","3対3アリーナ","世界遠征","賞金首 Code87（戦車）","賞金首 Code39（航空）","賞金首 Code64（ロケラン）","晶石ボス","ゾンビ討伐","ゾンビ侵攻","将軍の試練","栄誉遠征","集結・強敵","基地防衛","都市・駐留支援","金砂争奪戦 攻撃","金砂争奪戦 防衛","砂漠・雪嵐","シーズン戦","基地攻撃・進軍","連勝・連戦","建物破壊","資源採集","兵士訓練"];
const isWanted=e=>e.startsWith("賞金首"), isCrystal=e=>e==="晶石ボス", isOffenseOnly=e=>isWanted(e), favored=e=>e.includes("Code87")?"戦車":e.includes("Code39")?"航空":e.includes("Code64")?"ロケラン":null;
const groupsFor=e=>e==="世界遠征"?"exp":isWanted(e)||isCrystal(e)?"boss":/ゾンビ|試練|集結|栄誉/.test(e)?"pve":/防衛|駐留/.test(e)?"def":/破壊/.test(e)?"dem":/連勝|連戦/.test(e)?"streak":/採集/.test(e)?"farm":/訓練/.test(e)?"training":/アリーナ|砂漠|雪嵐/.test(e)?"special":"march";
const SEASON_INFO={
1:["メイソンUR","キンバリー・DVA・テスラ専用武装","対モンスター用メイソンは戦車火力枠として検討。4+1カードなし。"],
2:["ヴァイオレットUR","マーフィー・カーリー・スウィフト専用武装","前衛の育成状況を比較。ゴリラ解放はサーバー日程を確認。"],
3:["スカーレットUR","マーシャル・シュイラー・マクレガー専用武装","スカーレット＋アダム混合は検証候補。防御スキルとの相性を確認。"],
4:["サラUR","ルシウス・アダム・ウィリアムズ専用武装","4+1戦術カードを装備している場合に限り、4人＋1人で20%編成効果を維持する攻略。"],
5:["ヴェノムUR","フィオナ・ステットマン・モリソン専用武装","4+1が使える。ロケラン、航空、戦車の育成と混合候補を比較。"],
6:["ブラズUR","キンバリー・DVA・テスラ覚醒","4+1廃止。兵種専用戦術カードに合わせ染めと混合を比較。"],
7:["過去昇格英雄の復刻","マーフィー・カーリー・マクレガー覚醒","4+1なし。戦車の戦術耐性・航空の物理耐性・ロケランの反撃強化カード。"]
};
const PRESETS=[
{title:"戦車＋ルシウス",ids:["murphy","lucius","kimberly","stetmann","marshall"],min:1,max:7,why:"エネルギー耐性を補いながら、戦車の攻撃・会心支援を維持。前衛は初期案。",src:"poco-mix"},
{title:"戦車・スカーレット＋アダム",ids:["scarlett","murphy","adam","marshall","kimberly"],min:3,max:7,requires:{scarlett:"UR昇格推奨"},why:"スカーレットとアダムの組み合わせを検証。S4〜5では4+1カードの例、S6〜7は属性ボーナス低下に注意。",src:"tactics45"},
{title:"航空＋マーフィー",ids:["dva","lucius","murphy","morrison","schuyler"],min:4,max:5,why:"4+1適用時の物理対策型。DVA前衛は特殊配置で、早期脱落するならカーリー入りを試す。",src:"tactics45"},
{title:"ロケラン＋ルシウス",ids:["lucius","swift","tesla","fiona","adam"],min:4,max:5,why:"4+1カード前提の特殊例。耐久とエネルギー軽減を試す。",src:"tactics45"},
{title:"戦車：S1 昇格メイソン",ids:["murphy","williams","kimberly","mason","marshall"],min:1,max:7,why:"昇格済みメイソンによる対モンスター候補。PvPでは対モンスター効果に注意。",src:"codex"},
{title:"戦車：ヴァイオレット前衛",ids:["murphy","violet","kimberly","stetmann","marshall"],min:2,max:7,why:"UR昇格と前衛育成でウィリアムズの代替を比較。",src:"codex"},
{title:"航空：昇格サラ入り",ids:["carlie","lucius","dva","morrison","sarah"],min:4,max:7,why:"サラの支援と対モンスター能力。火力役を外す価値があるか比較。",src:"codex"},
{title:"遠征：戦車＋アダム（検証候補）",ids:["murphy","williams","kimberly","marshall","adam"],min:7,max:7,events:["世界遠征"],why:"コミュニティ報告でアダム混合が進行改善した例あり。実際の配置・武装を調整し比較。",src:"expcommunity"},
{title:"Code87：戦車火力特化",ids:["marshall","dva","kimberly","stetmann","mason"],min:1,max:7,events:["賞金首 Code87（戦車）"],why:"メイソンの後衛戦車への対モンスター支援を利用。DVAは強い別兵種の攻撃型で代替可。",src:"wanted2"},
{title:"Code39：航空＋支援",ids:["sarah","marshall","schuyler","morrison","dva"],min:1,max:7,events:["賞金首 Code39（航空）"],why:"後衛航空の火力を支援。S4以降なら昇格サラを検討。",src:"wantedvid"},
{title:"Code64：ロケラン＋マーシャル",ids:["tesla","swift","adam","fiona","marshall"],min:1,max:7,events:["賞金首 Code64（ロケラン）"],why:"テスラ・スウィフト・フィオナとマーシャル支援。アダムは他の育成済み攻撃型との比較候補。",src:"wantedvid"}
];
const CARD_RAW=[
["bs-recover","連戦・負傷回復","Battlestreak – Bloody Recovery","コア","UR","streak","連勝時の軽傷兵回復。世界マップPvP向け。","bs-morale"],
["bs-morale","連戦・士気強化","Battlestreak – Morale Boost","コア","UR","streak","連勝数で士気上昇。負傷回復の発動中に強化。","bs-recover"],
["qs-march","進軍・迅速進軍","Quickstride – Quick March","コア","UR","march","進軍速度を上げる発動スキル。","qs-morale"],
["qs-morale","進軍・士気強化","Quickstride – Morale Boost","コア","UR","march","世界マップの進軍速度を士気に変換。迅速進軍と組み合わせ。","qs-march"],
["ga-regroup","駐留・防衛態勢","Garrison – Defensive Regroup","コア","UR","def","防衛支援で重傷率を抑え、敗北後の帰還を支援。","ga-morale"],
["ga-morale","駐留・士気強化","Garrison – Morale Boost","コア","UR","def","防衛支援時の士気を増やす。防衛態勢と組み合わせ。","ga-regroup"],
["de-expert","破壊・解体専門","Destruction – Demolition Expert","コア","UR","dem","建物の耐久度ダメージ・都市や遺跡への進軍を強化。","de-morale"],
["de-morale","破壊・士気強化","Destruction – Morale Boost","コア","UR","dem","遺跡破壊後の士気。解体専門と組み合わせ。","de-expert"],
["training","迅速訓練","Rapid Training","コア","UR","training","使用後の短時間、兵士訓練時間を縮める。"],
["monster","討伐・モンスター討伐","Purgator – Monster Slayer","コア","UR","pve,exp","発動中の耐性・対モンスター被ダメ軽減。資料では世界遠征も対象。ゲーム内で適用確認。"],
["gather","迅速採集","Harvester – Rapid Gather","コア","UR","farm","資源地の残りを即時回収する発動スキル。"],
["bs-duration","連戦・時間延長","Battlestreak – Duration","戦闘","SSR","streak","負傷回復の有効時間を連勝で延長。","bs-recover"],
["bs-boost","連戦・属性強化","Battlestreak – Attribute Boost","戦闘","SSR","streak","連勝後に英雄属性を強化。","bs-morale"],
["bs-cap","連戦・勝利上限","Battlestreak – Victory Cap","戦闘","SSR","streak","負傷回復中の対象部隊数上限を拡大。","bs-recover"],
["qs-ally","進軍・味方加速","Quickstride – Ally Quickening","戦闘","SSR","march","迅速進軍時に周辺の味方の行軍を加速。","qs-march"],
["qs-land","進軍・汚染地帯","Quickstride – Contaminated Land","戦闘","SSR","march","進軍速度と汚染地帯での移動を補助。","qs-march"],
["qs-boost","進軍・属性強化","Quickstride – Attribute Boost","戦闘","SSR","march","世界PvP攻撃で追加進軍速度に応じた英雄属性強化。","qs-morale"],
["ga-duration","駐留・時間延長","Garrison – Duration","戦闘","SSR","def","防衛態勢の有効時間を防衛勝利で延長。","ga-regroup"],
["ga-boost","駐留・属性強化","Garrison – Attribute Boost","戦闘","SSR","def","防衛支援中の部隊属性を強化。","ga-morale"],
["ga-repair","駐留・支援修復","Garrison – Assisted Repair","戦闘","SSR","def","防衛支援敗北時に支援先基地の耐久回復。","ga-regroup"],
["de-lethal","破壊・殺傷強化","Destruction – Lethality Boost","戦闘","SSR","dem","破壊・攻撃の殺傷効果を増やす。","de-expert"],
["de-duration","破壊・時間延長","Destruction – Duration","戦闘","SSR","dem","遺跡破壊時に解体専門の時間を延長。","de-expert"],
["de-boost","破壊・属性強化","Destruction – Attribute Boost","戦闘","SSR","dem","解体専門中の英雄属性強化。","de-expert"],
["s7-missile","汎用・反撃強化","Universal – Counter Boost","戦闘","SSR","march,def,special,streak","前衛ロケラン英雄2人の反撃ダメージ上昇。",null,"ロケラン",7,7],
["s7-air","汎用・物理防御","Universal – Physical Defense","戦闘","SSR","march,def,special,streak","前衛航空英雄2人の物理被ダメージ軽減。",null,"航空",7,7],
["s7-tank","汎用・戦術防御","Universal – Tactics Defense","戦闘","SSR","march,def,special,streak","すべての戦車英雄に戦術ダメージ耐性。",null,"戦車",7,7],
["zombie","汎用・ゾンビキラー","Universal – Zombie Killer","戦闘","SSR","pve","世界PvEで英雄属性強化。世界遠征・栄誉遠征には不適用。"],
["counter","汎用・相性逆転","Universal – Counter Reversal","戦闘","SSR","march,def,special,streak","不利兵種との対戦時、与ダメを増やし被ダメを減らす。"],
["one-ten","汎用・一騎当千","Universal – One Against Ten","戦闘","SR","streak,special","兵数不足による属性ペナルティを軽減。"],
["wounds","汎用・重傷防止","Universal – Wound Prevention","戦闘","SR","def,streak","重傷率を抑える。"],
["marchspeed","汎用・進軍速度","Universal – March Speed Boost","戦闘","SR","march,dem","行軍速度を上げる。"],
["zombie-blue","汎用・ゾンビキラー（青）","Universal – Zombie Killer (blue)","戦闘","SR","pve","世界PvE属性強化。ランダム1枠。遠征対象外。"],
["zombie-green","汎用・ゾンビキラー（緑）","Universal – Zombie Killer (green)","戦闘","R","pve","世界PvE属性強化の低レア版。遠征対象外。"],
...["採集","ゾンビ","連勝","駐留"].flatMap((j,i)=>["SSR","SR"].map((r,k)=>["reward-"+i+"-"+k,"資源・"+j+"報酬"+(k?"（青）":""),["Gathering","Zombie","Streak","Garrison"][i]+" Reward"+(k?" (blue)":""),"資源",r,["farm","pve","streak","def"][i],["採集達成でカードパック獲得。","モンスター討伐でカードパック獲得。","世界PvP連勝でカードパック獲得。","防衛支援勝利でカードパック獲得。"][i]])),
["zombieres","資源・ゾンビ資源","Universal – Zombie Resources","資源","R","pve","通常ゾンビ討伐の資源量増加。"],
["hybrid","汎用・4+1混合","Universal – Hybrid Squad","戦闘","SSR","march,def,special,streak,pve","S4〜S5専用。4英雄が同兵種なら5人染めに近い属性ボーナスを維持。",null,null,4,5],
["s6-tank","汎用・次元会心","Universal – Dimensional Crit","戦闘","SSR","march,def,special,streak","最高攻撃力の戦車英雄を会心強化。",null,"戦車",6,6],
["s6-air","汎用・前線制圧","Universal – Frontal Suppression","戦闘","SSR","march,def,special,streak","航空英雄の攻撃速度・通常攻撃を強化。",null,"航空",6,6],
["s6-missile","汎用・余波爆発","Universal – Aftermath Burst","戦闘","SSR","march,def,special,streak","ロケラン向けの火力強化。",null,"ロケラン",6,6]
];
const CARDS=CARD_RAW.map(([id,name,en,slot,rarity,groups,effect,pair,type,min=4,max=7])=>({id,name,en,slot,rarity,groups:groups.split(","),effect,pair,type,min,max}));
const DRONE_SLOTS=["先制","攻撃","妨害","防御"];
const CHIP_FAMILIES=[
["先制","EM Shield","Absolute Quantum Field","開幕シールド","開幕シールドと被ダメージ軽減"],
["攻撃","Ultra Frequency Resonance","Lethal Firestorm","攻撃強化","攻撃増加・ドローンの追加攻撃対象"],
["妨害","Armor-Piercing Pulse","Memory Ultra Fission","敵防御への干渉","味方後衛火力と敵戦術ダメージ抑制"],
["防御","Photon Armor","Gravitational Resonance Armor","防御強化","防御強化・前衛への追加防御"]
];
const CHIPS=CHIP_FAMILIES.flatMap(([slot,base,ur,effect,ureffect],i)=>[
...["R","SR"].map((r,j)=>({id:"chip"+i+r,slot,name:base+" "+["I","II"][j],type:"共通",rarity:r,effect})),
...TYPES.flatMap((t,j)=>[{id:"chip"+i+"ssr"+j,slot,name:base+" III",type:t,rarity:"SSR",effect},{id:"chip"+i+"ur"+j,slot,name:ur,type:t,rarity:"UR",effect:ureffect}])]);
// 2026-12-31: 24 UR/SSR skill chips checked against player-provided game previews.
const CHIP_JP_DATA={
 UR:[
 ["A.Q.フィールド","開幕のシールドと全体の被ダメージ軽減","戦闘開始時、味方{t}は9秒間、200.0K（+240.0K）の確定シールドを獲得。シールド解除後、味方全体の被ダメージを戦闘終了まで4.00%（+3.00%）軽減。","開幕から味方を守る。混合編成でも解除後の全体軽減が役立つ。"],
 ["砲火の嵐","攻撃力アップ・爆撃対象＋1","ドローンの爆撃時、3秒間、味方{t}の攻撃力が3.00%（+7.65%）増加。ドローンの爆撃対象が1個増える。","火力を伸ばす。賞金首など単体相手では爆撃対象増加の扱いを実戦で確認。"],
 ["超伝導熱分解","後衛の火力アップ・敵のバトルスキル弱体化","ドローンの爆撃時、3秒間、後衛の味方{t}の与ダメージが4.00%（+3.75%）増加し、敵全体の与バトルスキルダメージが3.00%（+3.75%）減少。","後衛の兵種に合わせる。敵のバトルスキルが強いPvPにも向く。"],
 ["重力共鳴装甲","味方の防御と前衛の追加防御","戦闘開始時、味方{t}の防御力が8.50%（+6.00%）増加し、前衛の味方の防御力が戦闘終了まで追加で15.00%（+15.00%）増加。","前衛が早く倒れる場合に検討。追加防御は前衛の味方が対象と表記されている。"]
 ],
 SSR:[
 ["電磁バリアⅢ","開幕にシールド","戦闘開始時、味方{t}は7秒間、100.0K（+105.0K）の確定シールドを獲得。","序盤のダメージに備える。同兵種用のURがなければ候補。"],
 ["オーバークロックレゾナンスⅢ","攻撃力アップ","ドローンの爆撃時、3秒間、味方{t}の攻撃力が1.00%（+1.20%）増加。","火力重視の編成で、対象兵種を揃える。"],
 ["徹甲パルスⅢ","後衛の与ダメージアップ","ドローンの爆撃時、3秒間、後衛の味方{t}の与ダメージが2.00%（+1.80%）増加。","後衛アタッカーの兵種に合わせる。"],
 ["フォトンアーマーⅢ","前衛の防御力アップ","戦闘開始時、15秒間、前衛の味方{t}の防御力が2.50%（+3.00%）増加。","前衛と同兵種のチップを優先。"]
 ]};
for(const c of CHIPS){
 if(!CHIP_JP_DATA[c.rarity])continue;
 const i=DRONE_SLOTS.indexOf(c.slot), [n,summary,detail,advice]=CHIP_JP_DATA[c.rarity][i], t=c.type==="航空"?"航空機":c.type;
 Object.assign(c,{en:c.name,name:n+"・"+t,effect:summary,detail:detail.replaceAll("{t}",t),advice,previewPower:c.rarity==="UR"?126900:42200,evolutionExp:c.rarity==="UR"?null:i===0?40000:20000,source:"提供されたゲーム内プレビュー（2026-12-31）"});
}
const COMPONENTS=[["レーダー","ドローンHP"],["ターボエンジン","英雄HP"],["外部装甲","英雄防御"],["熱画像装置","ドローン防御・会心"],["燃料電池","ドローン攻撃・会心ダメージ"],["空中ミサイル","英雄攻撃・スキルダメージ"]];
const GORILLA_SKILLS=[
["Riot Shot","轟音の射撃","通常攻撃・物理｜提供画面 Lv30/40：敵1体へ攻撃力×242.50%の物理ダメージ（CD1.5秒）。会心発生時、自身の与ダメージ+2.00%（最大5回）。"],
["Overlord's Armor","ドミネーター装甲","パッシブ｜提供画面 Lv31/40：自身・味方後衛3体の全被ダメージを7.10%軽減。開始後9秒、自身の通常攻撃被ダメージを47.40%軽減。"],
["Brutal Roar","暴虐の咆哮","バトルスキル・弱体化｜提供画面 Lv30/30：敵後衛3体の会心率7.00%を吸収し、敵前衛2体の被会心ダメージを20秒間7.00%増加（CD10秒）。"],
["Furious Hunt","激怒の追撃","パッシブ・物理｜提供画面 Lv30/30：味方全体の会心15回ごとに、ランダムな敵2体へ攻撃力×242.50%の物理ダメージ（CD1秒）。"],
["Expert Overlord","EXドミネーター","特技｜提供画面 Lv1/1：自身の会心率+20.00%。"]
];
const GORILLA_MAX_LEVELS=[40,40,30,30,1];

// Reference equipment values transcribed from the supplied level-40, five-stage MR screenshots.
// Basic and additional effects are kept separate; avoid assuming additive stacking.
const MR_GEAR={
 "武器":{name:"M6-A「ピューマ」カノン",power:344410,base:[["英雄攻撃力","+10,749"],["英雄防御力","+1,433"],["会心率","30.00%"],["英雄攻撃力増加","+15.00%"]],bonus:[["英雄攻撃力","+750"],["会心率","5.00%"],["英雄攻撃力","+750"],["会心率","5.00%"],["相性有利時与ダメ増","10.00%"]],advice:"主火力の攻撃型に優先。兵種相性で有利な相手には最終追加効果も期待できます。",short:"有利時の与ダメージ＋10%"},
 "チップ":{name:"M6-A「アテナの冠」チップ",power:411146,base:[["英雄攻撃力","+7,166"],["英雄体力","+150,498"],["被ダメージ耐性","12.00%"],["英雄攻撃力増加","+15.00%"]],bonus:[["英雄攻撃力","+750"],["被ダメージ耐性","4.00%"],["英雄攻撃力","+750"],["被ダメージ耐性","4.00%"],["相性有利時被ダメ減","5.00%"]],advice:"主火力を強化しながら耐久も補う。PvPで有利兵種の英雄は最終追加効果も候補に。",short:"有利時の被ダメージ－5%"},
 "装甲":{name:"M6-A「ボレアース」ナノ装甲",power:509726,base:[["英雄防御力","+716"],["英雄体力","+376,245"],["英雄体力増加","+15.00%"],["英雄防御力増加","+15.00%"]],bonus:[["英雄体力","+63,000"],["物理ダメージ耐性","20.00%"],["英雄体力","+63,000"],["物理ダメージ耐性","20.00%"],["会心被弾率減少","15.00%"]],advice:"物理攻撃を受ける前衛、会心被弾を抑えたい英雄に優先。",short:"物理耐性・会心被弾率－15%"},
 "レーダー":{name:"M6-A「神楯」レーダー",power:417560,base:[["英雄防御力","+1,433"],["英雄体力","+225,747"],["英雄体力増加","+15.00%"],["英雄防御力増加","+15.00%"]],bonus:[["英雄防御力","+300"],["エネダメ耐性","20.00%"],["英雄防御力","+300"],["エネダメ耐性","20.00%"],["被会心ダメ軽減","30.00%"]],advice:"エネルギー攻撃を受ける前衛、会心ダメージで早く倒れる英雄に優先。",short:"エネルギー耐性・被会心ダメ－30%"}
};
const GORILLA_VISIBLE_BONUSES=[
 ["追加で25%のダメージを与える"],
 ["被通常攻撃ダメージが5%減少する"],
 ["効果時間を15秒に延長する（星効果欄の表記。提供時Lv30の本文は20秒）","敵の被会心ダメージが1%増加する"],
 ["追加で25%のダメージを与える","追加ダメージが50%に増加する"],
 []
];
const GORILLA_ROLE=["単体攻撃・会心で自己強化","自身と後衛を守るパッシブ","敵の会心を奪い、敵前衛への会心火力を支援","味方の会心に連動する追撃","自身の会心率を上げる特技"];
