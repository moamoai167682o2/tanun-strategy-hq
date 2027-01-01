"use strict";
// A single personal-data hub, backed by the existing local roster, support and growth records.
nav.splice(nav.findIndex(n=>n[0]==="roster"),0,["profile","▤","自分について"]);
bottom.splice(1,0,["profile","▤","自分"]);
// Keep expeditions accessible from the home and complete-function menus.
const expeditionTab291=bottom.findIndex(x=>x[0]==="exp");if(expeditionTab291>=0)bottom.splice(expeditionTab291,1);
const personalGroup29=groups25.find(x=>x.title==="自分のデータを管理");
personalGroup29.items.unshift(["profile","▤","自分について","部隊・育成・研究などの登録状況を確認"]);
const prevProfileHome29=home;
home=function(){return prevProfileHome29().replace("Ver.2.8","Ver.2.9.1").replace("戦略ナビ 2.8","戦略ナビ 2.9.1")};
function profileNum29(n,suffix=""){return known26(n)?Number(n).toLocaleString("ja-JP")+suffix:"未登録"}
function positiveLevel29(n){return Number(n)>0?"Lv"+Number(n).toLocaleString("ja-JP"):"未登録"}
function profileOpenRoster29(tab="formations",squad=""){rosterTab28=tab;if(SQUADS28.includes(squad))activeSquad28=squad;if(page==="roster"){render();window.scrollTo(0,0)}else go("roster")}
function profilePresets29(){profileOpenRoster29("formations");$("my-presets29")?.scrollIntoView({block:"start",behavior:"auto"})}
const prevRosterPage29=rosterPage;
rosterPage=function(){return prevRosterPage29().replace("<h2>編成プリセット</h2>",'<h2 id="my-presets29" class="my-scroll-target29">編成プリセット</h2>')};
const prevSupport29=support;
support=function(){return prevSupport29().replace("<h2>ドローンの登録</h2>",'<h2 id="my-drone29" class="my-scroll-target29">ドローンの登録</h2>').replace("<h2>ゴリラ（オーバーロード）</h2>",'<h2 id="my-gorilla29" class="my-scroll-target29">ゴリラ（オーバーロード）</h2>').replace("<h2>ドローンスキルチップ 32種</h2>",'<h2 id="my-chips29" class="my-scroll-target29">ドローンスキルチップ 32種</h2>')};
function profileSupport29(section){go("support");$("my-"+section+"29")?.scrollIntoView({block:"start",behavior:"auto"})}
function profileGrowth29(kind){growthTab26=kind;if(page==="growth"){render();window.scrollTo(0,0)}else go("growth")}
function profileTile29(icon,title,value,detail,action){return `<button type="button" class="my-tile29" onclick="${E(action)}"><span class="my-tile-label29"><span class="my-icon29" aria-hidden="true">${E(icon)}</span><b>${E(title)}</b></span><span class="my-tile-value29">${E(value)}</span><span class="my-tile-detail29">${E(detail)}</span></button>`}
function profileTeam29(name){let record=squadRecord28(name),valid=validTeam26(record.ids),count=(record.ids||[]).filter(id=>!!hero(id)).length;return `<button type="button" class="my-team29" onclick="profileOpenRoster29('formations','${name}')"><span class="my-team-head29"><b>${name}</b><small>${valid?"5人編成":count?count+" / 5人":"未登録"}</small></span><strong>${powerLabel28(record.power)}</strong>${valid?`<div class="my-team-faces29">${record.ids.map(id=>heroThumb(hero(id),"my-face29")).join("")}</div>`:`<span class="my-team-empty29">編成を設定</span>`}</button>`}
function profileCount29(obj,keys){return keys.filter(k=>known26(obj?.[k])).length}
function myProfile29(){
 let c=personalCounts(),g=growth26(),d=state.support.drone,o=state.support.gorilla,t=g.troop;
 let rcount=profileCount29(g.research,RESEARCH26.map(x=>x[0])),completed=RESEARCH26.filter(([k])=>known26(g.research[k])&&Number(g.research[k])===100).length;
 let buildings=profileCount29(g.buildings,BUILD26.map(x=>x[0])),honors=Object.values(g.honor).filter(known26).length,season=String(state.buildPrefs?.season||7),seasonal=Object.values(g.seasonal[season]||{}).filter(known26).length;
 let armyCount=SQUADS28.filter(n=>validTeam26(state.squads[n]?.ids)).length,presets=squadPresets28().length;
 let heroLvCount=allHeroes().filter(h=>owned(h)&&Number(roster(h).level)>0).length;
 let troopLabel=known26(t.level)&&Number(t.level)>0?"T"+Number(t.level):"未登録";
 let troopDetail=Number(t.level)===11?(t.type&&t.type!=="不明"?t.type:"兵士形態 未登録")+(known26(t.stars)?" · ★"+t.stars:""):"兵士・兵装研究";
 let gorillaRegistered=!!o.enabled||Number(o.level)>0||Number(o.power)>0||o.skills?.some(x=>Number(x)>0);
 return `<section class="my-panel29 my-armies29">
 <div class="my-heading29"><div><h2>部隊・編成</h2><small>${armyCount}/4軍登録済み</small></div>${btn("編成一覧","profileOpenRoster29('formations')","small ghost")}</div>
 <div class="my-team-grid29">${SQUADS28.map(profileTeam29).join("")}</div>
 <button type="button" class="my-preset-link29" onclick="profilePresets29()"><span class="my-icon29" aria-hidden="true">▦</span><span><b>編成プリセット</b><small>用途別の編成を確認・保存</small></span><strong>${presets}件</strong></button>
 </section>
 <section class="my-panel29"><div class="my-heading29"><h2>育成状況</h2>${btn("まとめて入力","bulkOpen27('heroes')","small")}</div>
 <div class="my-tiles29">
 ${profileTile29("♙","英雄",c.heroes+"人",heroLvCount+"人のLv登録済み","profileOpenRoster29('heroes')")}
 ${profileTile29("⬡","ドローン",positiveLevel29(d.level),"戦闘進化 "+positiveLevel29(d.boost),"profileSupport29('drone')")}
 ${profileTile29("◇","ゴリラ",gorillaRegistered?positiveLevel29(o.level):"未登録",o.enabled?"出撃可能 · "+powerLabel28(o.power):"スキル・訓練・昇格","profileSupport29('gorilla')")}
 ${profileTile29("▥","科学研究",rcount+" / "+RESEARCH26.length+" 項目","100%達成 "+completed+"項目","profileGrowth29('research')")}
 ${profileTile29("▧","建造・工場",buildings+"項目",seasonal?"S"+season+"施設 "+seasonal+"項目":known26(g.buildings.hq)?"本部 Lv"+g.buildings.hq:"常設・季節の施設","profileGrowth29('buildings')")}
 ${profileTile29("▰","兵士・兵装",troopLabel,troopDetail,"profileGrowth29('troop')")}
 ${profileTile29("◈","栄誉の殿堂",honors+"人","英雄ごとの殿堂Lv","profileGrowth29('honor')")}
 ${profileTile29("⚒","所持装備",c.gear+"個","装備Lv・昇格・配分","go('inventory')")}
 ${profileTile29("▩","ドローンチップ",c.chips+"種","チップの所持・星","profileSupport29('chips')")}
 ${profileTile29("▣","戦術カード",c.cards+"枚","カード・デッキの登録","go('decks')")}
 </div>
 </section>
 <section class="my-panel29 my-actions29"><h2>データ管理</h2><div class="btnrow">${btn("設定・バックアップ","go('settings')","ghost")}${btn("最新版を読み込む","reloadLatest29()","ghost")}</div><p class="tiny">入力内容はこの端末に保存されます。最新版の読み込みや更新時には、念のためバックアップを取っておくと安心です。</p></section>`;
}
function reloadLatest29(){let u=new URL(window.location.href);u.searchParams.set("refresh",Date.now().toString());window.location.replace(u.toString())}
const priorProfileRender29=render;
render=function(){priorProfileRender29();let personalPages=["profile","roster","growth","support","inventory","decks"];if(personalPages.includes(page)){let b=$("bottom")?.querySelector?.('button[data-page="profile"]')||Array.from($("bottom")?.querySelectorAll?.(".bot-btn")||[]).find(el=>el.textContent.trim().endsWith("自分"));if(b){b.classList.add("active");b.setAttribute("aria-current","page")}}};
render();
