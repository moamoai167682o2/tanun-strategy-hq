"use strict";
// Simple entry flow: the original tools stay available in the detailed menu.
const homeBeforeGuide=home;
const groups25=[
 {title:"作戦を立てる",items:[["guide","◉","かんたん編成","質問に沿っておすすめ5人を探す"],["build","▦","詳細編成診断","固定英雄・混合・細かい条件を指定"],["exp","◎","世界遠征","期・エリア・ステージ・クリア記録"],["seasons","◈","シーズン別編成","S1〜S7の参考編成"],["decks","▥","戦術デッキ","状況別のカード組み合わせ"],["inventory","⚒","装備配分","所持装備を英雄に割り振る"]]},
 {title:"戦闘を振り返る",items:[["reportScan","▧","戦闘報告書の画像解析","スクショから戦力・英雄名候補を読み取る"],["counter","⇄","相手別の対戦対策","攻撃属性・耐性・配置・入れ替え候補"],["compare","⇄","相性・戦闘分析","自分と相手の編成、敗因を比較"]]},
 {title:"自分のデータを管理",items:[["roster","▤","私の英雄・部隊","所持・育成・一軍〜三軍を管理"],["support","⬡","ゴリラ・ドローン","レベル、部品、所持チップを登録"],["inventory","⚒","私の所持装備","赤装備・URなどの登録・付け替え"],["decks","▥","私の戦術カード","所持カード・デッキを登録"]]},
 {title:"図鑑・攻略で調べる",items:[["heroes","♙","英雄図鑑","英雄の役割・スキル・相性"],["gear","⚒","装備・覚醒","赤装備の効果・装備育成・覚醒"],["library","▣","攻略ライブラリ","種類別の攻略と、ぽこたんの資料"]]},
 {title:"設定",items:[["images","▧","画像の管理","英雄や装備の参照画像を確認・変更"],["settings","⚙","設定・バックアップ","テーマ変更・データ保存と復元"]]}
];
function featureTile(id,icon,title,desc){return `<button type="button" class="feature-tile" onclick="openFeature('${id}')"><span class="feature-icon" aria-hidden="true">${E(icon)}</span><span><b>${E(title)}</b><small>${E(desc)}</small></span></button>`}
function openFeature(id){closeModal();go(id)}
function allFeatures(){modal("全機能",`<p class="muted">目的ごとに整理しました。どの機能も今まで通り使えます。</p>${groups25.map(g=>`<section class="feature-section"><h3>${E(g.title)}</h3><div class="feature-grid">${g.items.map(a=>featureTile(...a)).join("")}</div></section>`).join("")}`)}
function ownedCount(){return allHeroes().filter(owned).length}
function personalCounts(){return {heroes:ownedCount(),gear:state.gearInventory.length,chips:Object.values(state.support.drone.chips||{}).filter(c=>c.owned).length,cards:state.cardInventory.length}}
function setHomeMode(m){state.homeMode=m;save();render()}
function modeToggle(){let detailed=state.homeMode==="detail";return `<div class="mode-switch" role="group" aria-label="ホーム表示"><button type="button" aria-pressed="${!detailed}" class="${!detailed?"selected":""}" onclick="setHomeMode('simple')">かんたん</button><button type="button" aria-pressed="${detailed}" class="${detailed?"selected":""}" onclick="setHomeMode('detail')">詳細</button></div>`}
function dataStatus(){let c=personalCounts();return `<section class="panel ready-panel"><div class="section-head"><h2>自分のデータを登録</h2><span class="tiny">必要なものだけでOK</span></div><p class="muted">まずは英雄だけでも大丈夫。登録した情報が増えるほど、提案の条件が詳しくなります。</p><div class="ready-grid">
 <button onclick="startRegistration()"><b>英雄</b><span>${c.heroes}人</span><small>${c.heroes>=5?"登録済み・追加する":"まずは所持英雄を選ぶ"}</small></button>
 <button onclick="go('inventory')"><b>装備</b><span>${c.gear}個</span><small>武器・防具を登録</small></button>
 <button onclick="go('support')"><b>ドローン・ゴリラ</b><span>チップ ${c.chips}種</span><small>ゴリラ・ドローン育成状況</small></button>
 <button onclick="go('decks')"><b>戦術カード</b><span>${c.cards}枚</span><small>所持カードを登録</small></button>
 </div><div class="btnrow">${btn("英雄のLv・星を詳しく登録","go('roster')","small")}</div></section>`}
home=function(){
 let t=modeToggle();
 if(state.homeMode==="detail")return `<div class="home-mode-row"><span>詳細ホーム</span>${t}</div>`+homeBeforeGuide();
 return `<div class="home-mode-row"><span>ホーム</span>${t}</div>
 <section class="welcome25"><div class="welcome-copy"><h2>今日は何をしたい？</h2><p>編成や相性、装備を覚えなくても大丈夫。目的を選ぶところから始めよう。</p></div>
 <button class="welcome-primary" onclick="startGuide()"><span class="welcome-icon">▦</span><span><b>おすすめの編成を知りたい</b><small>3ステップで診断。登録なしでも試せます。</small></span></button>
 <div class="welcome-minor"><button class="btn ghost" onclick="showHowTo()">初めての方へ・使い方</button><button class="btn ghost" onclick="go('build')">細かい条件で診断</button></div></section>
 <section class="section"><h2>やりたいことから探す</h2><div class="feature-grid home-feature-grid">
 <button class="feature-tile" onclick="startGuide('世界遠征')"><span class="feature-icon">◎</span><span><b>世界遠征を攻略したい</b><small>期・エリア別の編成や戦術カード</small></span></button>
 ${`<button class="feature-tile" onclick="startGuide('賞金首 Code87（戦車）')"><span class="feature-icon">◉</span><span><b>賞金首・ボスで火力を出したい</b><small>戦闘に合う火力編成を提案</small></span></button>`}
 ${featureTile("counter","⇄","今の編成でどう勝つ？","相手の編成に合わせた対策")}
 ${featureTile("reportScan","▧","負けた理由を調べたい","戦闘報告書のスクリーンショット")}
 ${featureTile("inventory","⚒","装備を誰に渡すか知りたい","所持装備の割り振り案")}
 ${featureTile("decks","▥","戦術デッキを組みたい","カードの役割とおすすめデッキ")}
 ${featureTile("library","▣","攻略や英雄を調べたい","分類された攻略・動画")}
 </div></section>
 ${dataStatus()}
 <section class="section"><div class="section-head"><h2>すぐ調べる</h2>${btn("全機能を開く","allFeatures()","primary small")}</div><div class="feature-grid">
 ${featureTile("heroes","♙","英雄図鑑","兵種・役割・スキル")}
 ${featureTile("gear","⚒","装備・覚醒図鑑","赤装備や育成の考え方")}
 ${featureTile("support","⬡","ドローン・ゴリラ","チップ写真とスキル")}
 ${featureTile("seasons","◈","シーズン別の編成","染め・混合の例")}
 </div></section>`;
}
function showHowTo(){modal("初めての方へ",`<div class="howto-list">
 <div><span>1</span><div><b>まずは目的を選ぶ</b><p>ホームの「おすすめの編成を知りたい」から、PvP・世界遠征・賞金首などを選択。</p></div></div>
 <div><span>2</span><div><b>持っている英雄を選ぶ（任意）</b><p>まだ登録していなければ写真から選択。すぐ試したい場合は「登録なしで参考編成」を選んでOK。</p></div></div>
 <div><span>3</span><div><b>おすすめの5人を確認</b><p>写真と前衛・後衛の位置、選んだ理由を確認。装備や戦術デッキは候補から調べられます。</p></div></div>
 <div><span>+</span><div><b>必要になったら追加登録</b><p>英雄のレベル・星・装備・ドローン・ゴリラ・戦術カードなどは後から入力できます。</p></div></div>
 </div><div class="callout info">ゲームとは連携していません。データは端末に保存され、提案は参考順位です。間違えた情報はいつでも修正できます。</div><div class="btnrow">${btn("かんたん編成を始める","closeModal();startGuide()","primary")} ${btn("英雄を登録する","closeModal();startRegistration()","small")}</div>`)}
function newGuide(event="PvP"){
 return {step:1,event:BATTLE_MODES.includes(event)?event:"PvP",season:String(state.buildPrefs?.season||"7"),mode:null,add:[],search:"",heroType:"すべて",showPicker:false,registrationOnly:false,enemy:"不明",damage:"不明",issue:"特になし",type:"自動",mix:"both",hybrid:false,round:expForm.round||"1",area:expForm.area||"1",stage:"",results:[],context:null};
}
let quickGuide=newGuide();
function startGuide(event="PvP"){quickGuide=newGuide(event);go("guide")}
function startRegistration(){quickGuide=newGuide();Object.assign(quickGuide,{step:2,mode:"owned",showPicker:true,registrationOnly:true});go("guide")}
function guideMove(step){quickGuide.step=step;go("guide")}
function setGuideEvent(event){if(BATTLE_MODES.includes(event)){quickGuide.event=event;render()}}
function selectGuideMode(mode){quickGuide.mode=mode;if(mode==="reference"){quickGuide.showPicker=false;guideMove(3)}else{quickGuide.showPicker=ownedCount()<5;render()}}
function guideHeroList(){
 let q=quickGuide.search.trim().toLowerCase(),pending=new Set(quickGuide.add);
 let hs=allHeroes().filter(h=>(quickGuide.heroType==="すべて"||h.type===quickGuide.heroType)&&[h.name,h.en,h.type,h.role].join(" ").toLowerCase().includes(q));
 return `<div class="guide-hero-grid">${hs.map(h=>{let has=owned(h),add=pending.has(h.id);return `<button class="guide-hero ${has||add?"chosen":""}" aria-pressed="${has||add}" ${has?"disabled":""} onclick="toggleGuideHero('${E(h.id)}')">${heroThumb(h)}<span><b>${E(h.name)}</b><small>${E(h.type)} · ${E(h.role)}</small></span><span class="guide-tick">${has?"✓":add?"✓":"＋"}</span></button>`}).join("")||'<p class="muted">該当する英雄はいません。</p>'}</div>`;
}
function refreshGuideHeroes(){if($("guide-heroes"))$("guide-heroes").innerHTML=guideHeroList();if($("guide-count"))$("guide-count").textContent=ownedCount()+"人登録済み ＋ "+quickGuide.add.length+"人追加予定";for(const id of ["guide-save-heroes","guide-save-heroes-top"]){if($(id)){$(id).disabled=quickGuide.registrationOnly?quickGuide.add.length===0:ownedCount()+quickGuide.add.length<5;$(id).textContent=quickGuide.registrationOnly?"選んだ英雄を登録":quickGuide.add.length?"選んだ英雄を登録して次へ":"登録済みの英雄で次へ"}}}
function toggleGuideHero(id){let h=hero(id);if(!h||owned(h))return;quickGuide.add=quickGuide.add.includes(id)?quickGuide.add.filter(x=>x!==id):[...quickGuide.add,id];refreshGuideHeroes()}
function saveGuideHeroes(){let additions=quickGuide.add.filter(id=>hero(id)&&!owned(hero(id)));if(!quickGuide.registrationOnly&&ownedCount()+additions.length<5)return toast("5人以上選ぶか、参考編成で試してください");
 let before={...state.roster};for(const id of additions)state.roster[id]={...(state.roster[id]||{}),owned:true};if(additions.length&&!save()){state.roster=before;return}
 quickGuide.add=[];if(additions.length)toast(additions.length+"人の所持英雄を登録しました");
 if(quickGuide.registrationOnly){leaveRegistration();return}guideMove(3)
}
function leaveRegistration(){quickGuide=newGuide();go("home")}
function guideChooseHeroes(){
 let r=quickGuide.registrationOnly,n=ownedCount(),picked=quickGuide.add.length;
 return `<section class="panel guide-panel"><h2>${r?"持っている英雄を選ぶ":"どの英雄で編成を作る？"}</h2>${r?"":`<div class="guide-choice-grid">
 <button class="guide-choice ${quickGuide.mode==="owned"?"chosen":""}" onclick="selectGuideMode('owned')"><b>自分の英雄から提案</b><small>${n}人登録済み。所持英雄の中から探します。</small></button>
 <button class="guide-choice" onclick="selectGuideMode('reference')"><b>登録なしで参考編成</b><small>全英雄から見本を見る。すぐ試したい人向け。</small></button>
 </div>`}
 ${r||quickGuide.mode==="owned"?`<div class="section-head section"><h3>所持英雄の登録</h3><span class="tiny" id="guide-count">${n}人登録済み ＋ ${picked}人追加予定</span></div><p>持っている英雄をタップ。既存の登録内容は変更せず、所持だけを追加します。</p><p class="tiny">育成Lv・星・装備は後から入力できます。防御型2人と攻撃・支援型3人以上が基本です。</p>
 ${!r&&!quickGuide.showPicker?`<div class="btnrow">${btn("登録済みの英雄で次へ","saveGuideHeroes()","primary")} ${btn("英雄を追加したい","quickGuide.showPicker=true;render()","small")}</div>`:`<div class="filters"><input aria-label="英雄名検索" placeholder="英雄名で検索" value="${E(quickGuide.search)}" oninput="quickGuide.search=this.value;refreshGuideHeroes()"><select aria-label="兵種" onchange="quickGuide.heroType=this.value;refreshGuideHeroes()">${opt(["すべて",...TYPES],quickGuide.heroType)}</select></div><div class="guide-submit top-submit"><button id="guide-save-heroes-top" class="btn primary" onclick="saveGuideHeroes()" ${(r?picked===0:n+picked<5)?"disabled":""}>${r?"選んだ英雄を登録":picked?"選んだ英雄を登録して次へ":"登録済みの英雄で次へ"}</button></div><div id="guide-heroes">${guideHeroList()}</div><div class="guide-submit"><button id="guide-save-heroes" class="btn primary" onclick="saveGuideHeroes()" ${(r?picked===0:n+picked<5)?"disabled":""}>${r?"選んだ英雄を登録":picked?"選んだ英雄を登録して次へ":"登録済みの英雄で次へ"}</button></div>`}
 <div class="btnrow">${btn("レベルや星の登録はこちら","go('roster')","small")}</div>`:""}
 <div class="btnrow">${btn(r?"ホームに戻る":"前の質問へ",r?"leaveRegistration()":"previousQuestion26(1)","ghost")}</div></section>`;
}
function guidePurpose(){
 let options=[["PvP","対人戦・PvP"],["世界遠征","世界遠征"],["賞金首 Code87（戦車）","賞金首・火力挑戦"],["晶石ボス","晶石ボス"],["ゾンビ討伐","ゾンビ討伐"],["基地防衛","基地防衛"]];
 let selectedGroup=isWanted(quickGuide.event)?"賞金首 Code87（戦車）":quickGuide.event;
 return `<section class="panel guide-panel"><h2>何の戦闘をしたい？</h2><p class="muted">戦う目的によっておすすめの編成が変わります。</p><div class="guide-choice-grid">${options.map(([v,n])=>`<button class="guide-choice ${v===selectedGroup?"chosen":""}" aria-pressed="${v===selectedGroup}" onclick="setGuideEvent('${v}')"><b>${E(n)}</b></button>`).join("")}</div>
 ${isWanted(quickGuide.event)?field("賞金首の種類",sel("guideBoss",BATTLE_MODES.filter(isWanted),quickGuide.event,"setGuideEvent(this.value)")):""}
 <details class="guide-optional" ${options.some(([v])=>v===selectedGroup)?"":"open"}><summary>その他の戦闘・イベントを選ぶ</summary>${field("戦闘の種類",sel("guideEvent",BATTLE_MODES,quickGuide.event,"setGuideEvent(this.value)"))}</details>
 ${field("今のシーズン",sel("guideSeason",["1","2","3","4","5","6","7"],quickGuide.season,"quickGuide.season=this.value"))}
 <button class="btn primary guide-next" onclick="guideMove(2)">次へ：使う英雄を選ぶ</button></section>`;
}
function guideConditions(){
 let q=quickGuide,w=q.event==="世界遠征";
 return `<section class="panel guide-panel"><h2>相手のことを教えて</h2><p class="muted">分からない項目は「不明」のままで大丈夫です。</p><div class="guide-conditions">
 ${w?`<div class="grid2">${field("遠征の開催期",sel("gRound",["1","2","3"],q.round,"quickGuide.round=this.value"))}${field("エリア",sel("gArea",["1","2","3","4"],q.area,"quickGuide.area=this.value"))}</div>${field("挑戦ステージ（任意）",input("gStage",q.stage,"例：800","number",'min="1" oninput="quickGuide.stage=this.value"'))}`:""}
 ${field("相手の兵種",sel("gEnemy",["不明",...TYPES],q.enemy,"quickGuide.enemy=this.value"))}
 ${field("今困っていること",sel("gIssue",issues,q.issue,"quickGuide.issue=this.value"))}
 <details class="guide-optional"><summary>もっと条件を指定する（任意）</summary>${field("相手の攻撃属性",sel("gDamage",dmgList,q.damage,"quickGuide.damage=this.value"))}${field("使いたい兵種",sel("gType",["自動",...TYPES],q.type,"quickGuide.type=this.value"))}${field("編成タイプ",`<select onchange="quickGuide.mix=this.value"><option value="both" ${selected("both",q.mix)}>染め・混合を両方比較</option><option value="mono" ${selected("mono",q.mix)}>同じ兵種だけ（染め）</option><option value="mixed" ${selected("mixed",q.mix)}>混合編成</option></select>`)}${Number(q.season)>=4&&Number(q.season)<=5?`<label class="checkline"><input type="checkbox" ${q.hybrid?"checked":""} onchange="quickGuide.hybrid=this.checked"> 4+1戦術カードを装備している</label>`:""}</details>
 </div><button class="btn primary guide-next" onclick="runQuickGuide()">おすすめの編成を見る</button><div class="btnrow">${btn("前の質問へ","previousQuestion26(2)","ghost")}</div></section>`;
}
function getGuideContext(){
 let q=quickGuide,w=q.event==="世界遠征";
 if(w){Object.assign(expForm,{season:q.season,round:q.round,area:q.area,enemy:q.enemy,enemyDamage:q.damage,mode:q.mode,mix:q.mix,issue:q.issue,useDrone:q.mode==="owned",useGorilla:q.mode==="owned"&&state.support.gorilla.enabled});if(q.stage)expForm.stage=num(q.stage,1)}
 let buff=w?getBuff():null;
 return {season:q.season,event:q.event,enemy:q.enemy,enemyDamage:q.damage,issue:q.issue,type:q.type,mix:q.mix,hybrid:q.hybrid,mode:q.mode||"reference",locked:[],current:[],useDrone:q.mode==="owned",useGorilla:q.mode==="owned"&&state.support.gorilla.enabled,focus:buff?.focus||"",buff};
}
function runQuickGuide(){
 let q=quickGuide;if(q.mode==="owned"&&ownedCount()<5){toast("所持英雄を5人以上登録してください");guideMove(2);return}
 q.context=getGuideContext();q.results=generate(q.context);latestCandidates=q.results;latestContext=q.context;guideMove(4)
}
function goGuideDetailed(){
 let q=quickGuide,c=q.context||getGuideContext();
 if(c.event==="世界遠征"){go("exp");return}
 Object.assign(buildForm,{season:c.season,event:c.event,enemy:c.enemy,enemyDamage:c.enemyDamage,issue:c.issue,type:c.type,mix:c.mix,mode:c.mode,hybrid:c.hybrid,useDrone:c.useDrone,useGorilla:c.useGorilla});
 go("build")
}
function guideResultCard(c,i,ctx){
 let same=c.same,why=c.why||"",
 reasons=[isWanted(ctx.event)?"攻撃・支援型の火力や対ボス効果を優先":`前衛と後衛の役割を考慮`,same===5?"同兵種5人の属性効果を活用":`混合編成：兵種・役割・育成のバランス`,ctx.enemy==="不明"?"相手兵種が不明のため相性は未判定":c.fav>c.unfav?"指定した相手兵種に有利な傾向":c.fav<c.unfav?"兵種相性は不利傾向。育成や配置も比較":"指定した相手兵種との相性は同等・混合"];
 if(ctx.mode==="owned")reasons.push("登録された英雄の育成と所持チップを参考評価");
 return `<article class="panel guide-result"><div class="section-head"><h3>${i===0?"第一候補":(i+1)+"番候補"} · ${E(c.label)}</h3>${typeTag(c.dominant)}</div>${lineup(c.ids)}<div class="rowbetween"><span>編成属性効果</span><b class="textgold">+${c.formation}%</b></div><h3 class="section">なぜこの編成？</h3><ul class="result-reasons">${reasons.map(r=>`<li>${E(r)}</li>`).join("")}</ul>${why?`<p class="callout info">${E(why)}</p>`:""}
 <div class="btnrow">${btn("装備の割り振りを見る",`candidateEquipment(${i})`,"primary small")}${btn("戦術デッキを見る",`candidateDeck(${i})`,"small")}${btn("部隊に保存",`saveCandidateModal(${i})`,"small")}${ctx.event==="世界遠征"?btn("遠征結果を記録",`recordModal(${i})`,"small"):""}${btn("相手別の勝ち方を分析",`counterFromCandidate26(${i})`,"small")}</div></article>`
}
function guideResult(){
 let q=quickGuide,c=q.context||getGuideContext(),xs=q.results;latestCandidates=xs;latestContext=c;
 return `<section class="panel guide-panel"><div class="section-head"><h2>おすすめの編成</h2>${tag(c.mode==="owned"?"所持英雄から":"全英雄の参考","gold")}</div><p>${E(c.event)} · S${E(c.season)}${c.event==="世界遠征"?" · 第"+E(q.round)+"期・エリア"+E(q.area):""}</p><p class="tiny">${c.mode==="owned"?"未入力の育成項目は評価に使いません。":"所持状況を問わない見本です。"} 勝利を保証する計算ではありません。</p></section>
 ${xs.length?`<div class="section">${guideResultCard(xs[0],0,c)}${xs.length>1?`<details class="guide-optional other-results"><summary>他の編成候補を見る（${xs.length-1}件）</summary><div class="section">${xs.slice(1).map((x,i)=>guideResultCard(x,i+1,c)).join("")}</div></details>`:""}</div>`:`<div class="panel empty section"><h3>条件に合う5人が見つかりませんでした</h3><p>所持英雄が足りない、役割や兵種が揃わない場合があります。条件を変えるか、参考編成で試してみてね。</p><div class="btnrow">${btn("英雄を追加・選び直す","guideMove(2)","primary")}${btn("参考編成で試す","quickGuide.mode='reference';runQuickGuide()","small")}</div></div>`}
 <div class="panel section"><h3>さらに詳しく調べる</h3><p class="muted">固定したい英雄や細かな条件は、詳細診断で設定できます。</p><div class="btnrow">${btn("詳細条件を開く","goGuideDetailed()","primary")}${btn("条件を変える","guideMove(3)","small")}${btn("最初からやり直す","startGuide()","small ghost")}</div></div>`;
}
function guide(){
 let g=quickGuide;
 if(g.registrationOnly)return guideChooseHeroes();
 let labels=["戦闘目的","使う英雄","相手の情報"];
 return `<div class="guide-header"><div class="guide-steps" aria-label="診断の進み具合">${labels.map((n,i)=>`<div class="${g.step>i+1?"done":g.step===i+1?"current":""}"><span>${g.step>i+1?"✓":i+1}</span><b>${E(n)}</b></div>`).join("")}</div><button class="btn ghost small" onclick="go('home')">ホーム</button></div>${g.step===1?guidePurpose():g.step===2?guideChooseHeroes():g.step===3?guideConditions():guideResult()}`;
}
nav.splice(1,0,["guide","◉","かんたん編成"]);
bottom.splice(0,bottom.length,["home","⌂","ホーム"],["guide","▦","編成案"],["exp","◎","遠征"],["heroes","♙","英雄"],["library","▣","攻略"],["more","☰","全機能"]);
const goBeforeGuide=go;
go=function(p){if(p==="more"){allFeatures();return}goBeforeGuide(p)};
const renderBeforeGuide=render;
render=function(){
 renderBeforeGuide();
 let side=$("nav");if(side){let rendered=new Set();side.innerHTML=`<button class="nav-btn ${page==="home"?"active":""}" onclick="go('home')"><span class="ni">⌂</span>ホーム</button>`+groups25.map(g=>{let items=g.items.filter(([id])=>{if(rendered.has(id))return false;rendered.add(id);return true});return items.length?`<div class="nav-group-title">${E(g.title)}</div>${items.map(([id,icon,title])=>`<button class="nav-btn ${page===id?"active":""}" onclick="go('${id}')"><span class="ni">${E(icon)}</span>${E(title)}</button>`).join("")}`:""}).join("")}
};
function pageHelp(title,message,action,label){return `<div class="page-help"><div><b>${E(title)}</b><p>${E(message)}</p></div>${btn(label,action,"small ghost")}</div>`}
const buildDetailed25=build;build=function(){return pageHelp("細かく条件を指定したい方へ","目的・相手兵種を選び、必要なら使いたい英雄を固定。簡単に始めたい場合は3ステップで診断できます。","startGuide()","かんたん編成")+buildDetailed25()};
const expDetailed25=exp;exp=function(){return pageHelp("遠征を初めて診断する方へ","まず開催期・エリア・相手兵種を選ぶだけ。所持英雄から作りたい場合は登録を済ませてください。","startGuide('世界遠征')","質問で遠征診断")+expDetailed25()};
const rosterDetailed25=rosterPage;rosterPage=function(){return pageHelp("所持英雄だけ先に登録できます","写真でまとめて選択した後、レベル・星・専用武装などを個別に入力できます。","startRegistration()","写真でかんたん登録")+rosterDetailed25()};
const inventoryDetailed25=inventory;inventory=function(){return pageHelp("装備配分の使い方","所持装備を登録して、右側または下の編成選択で5人を選ぶと割り振り案が表示されます。","startGuide()","編成から選ぶ")+inventoryDetailed25()};
const decksDetailed25=decks;decks=function(){return pageHelp("戦術デッキの使い方","目的と主力兵種を選択。所持カードを登録するか、参考モードで候補を試せます。","startGuide()","編成から考える")+decksDetailed25()};
const supportDetailed25=support;support=function(){return pageHelp("ドローン・ゴリラの登録","分かる項目だけ入力し保存。所持チップは写真をタップして星を登録すると所持英雄の診断に活かせます。","startGuide()","かんたん編成へ")+supportDetailed25()};
const settingsDetailed25=settings;settings=function(){return `<div class="panel section"><h2>ホームの表示</h2><p>かんたん・詳細はいつでも切り替えられます。</p>${modeToggle()}${btn("ホームを開く","go('home')","small")}</div>`+settingsDetailed25()};
render();
