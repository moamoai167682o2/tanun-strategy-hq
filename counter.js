"use strict";
// Matchup planner: transparent, qualitative scenarios; never a combat simulator.
const validTeam26=ids=>Array.isArray(ids)&&ids.length===5&&ids.every(hero)&&new Set(ids).size===5;
const emptyFive26=()=>Array(5).fill("");
const clone26=x=>JSON.parse(JSON.stringify(x));
const COUNTER_ISSUES=["不明・まだ戦っていない","兵種が不利","ダメージが通りにくい","後衛に攻撃が届かない","前衛が早く倒れる","後衛が先に倒れる","スキルを発動できない","火力不足","時間切れ","戦力が上なのに敗北"];
// Target descriptions summarized from linked individual skill references; no hit probability inferred.
const TARGET26={
 kimberly:{group:"random",desc:"通常攻撃はランダムな敵1体。戦術スキルも個々の弾がランダムな敵へ向かうため、特定の敵1人を集中攻撃するとは限らない。",url:"https://lastwarsurvival.com/guides/kimberly-build-guide"},
 stetmann:{group:"random",desc:"通常攻撃は電撃の通り道、戦術スキルはランダムな敵へ。専用武装Lv10の充電条件を満たした追加攻撃は後衛3体が対象。",url:"https://lastwarsurvival.com/guides/stetmann-guide"},
 dva:{group:"all",desc:"通常攻撃は敵1体、戦術スキルは敵全体。専用武装や覚醒の追加攻撃には別の対象条件がある。",url:"https://lastwarsurvival.com/heroes/dva"},
 morrison:{group:"random",desc:"戦術スキルは複数回のランダム攻撃と防御低下。専用武装Lv30では現在HPの高い敵への追加攻撃がある。",url:"https://lastwarsurvival.com/heroes/morrison"},
 schuyler:{group:"rear",desc:"戦術スキルは後衛を優先し、スタンによる妨害が発生する場合がある。",url:"https://lastwarsurvival.com/heroes/schuyler"},
 tesla:{group:"rear",desc:"戦術スキルは後衛を優先する複数対象のエネルギー攻撃。",url:"https://lastwarsurvival.com/heroes/tesla"},
 fiona:{group:"all",desc:"戦術スキルは敵全体への物理攻撃。専用武装の条件を満たすと敵の強化効果を解除する。",url:"https://lastwarsurvival.com/heroes/fiona"},
 swift:{group:"hp",desc:"通常攻撃は現在HP割合が最も低い敵を狙う小範囲攻撃。戦術スキルはランダムな3体が対象。",url:"https://lastwarsurvival.com/heroes/swift"},
 lucius:{group:"front",desc:"通常攻撃は前衛の敵1体を優先。戦術スキルは味方のエネルギー耐性を支える。",url:"https://lastwarsurvival.com/guides/lucius-guide"},
 mcgregor:{group:"taunt",desc:"挑発により攻撃先へ干渉する。S7覚醒時は高攻撃力の敵の戦術スキルを引きつける。",url:"https://lastwarrank.com/guides/hero-mcgregor"}
};
function targetLine26(h,f,e){let t=TARGET26[h.id];if(!t)return "";let targets=t.group==="rear"?f.enemy.slice(2).map(hero).filter(Boolean):t.group==="front"?e.front:t.group==="all"?e.known:[];let extra=targets.length&&f.enemyMode==="heroes"&&!isWanted(f.purpose)&&!isCrystal(f.purpose)?" 確認済み対象候補："+targets.map(x=>x.name+"（"+(typeMatch26(h.type,x.type)<0?"兵種不利":typeMatch26(h.type,x.type)>0?"兵種有利":"同兵種")+"）").join("、")+"。":"";if(h.id==="stetmann"&&(roster(h).ew||0)>=10&&Number(f.season)>=h.ew)extra+=" 登録済み専用武装Lv"+roster(h).ew+"：充電時の後衛攻撃を確認。";return `<p class="target-note26"><b>攻撃・スキル対象：</b>${E(t.desc+extra)} <a href="${t.url}" target="_blank" rel="noopener">出典</a></p>`}
const counterDefaults=()=>({own:validTeam26(state.squads["一軍"]?.ids)?[...state.squads["一軍"].ids]:emptyFive26(),enemy:emptyFive26(),enemyType:"不明",enemyMode:"heroes",purpose:"PvP",season:String(state.buildPrefs?.season||7),issue:COUNTER_ISSUES[0],enemyDamage:"不明",enemyResistance:"不明",ownPower:"",enemyPower:"",reference:false,obs:{},note:"",firstDown:"",skillHero:"",hybrid:false,report:"",result:"不明"});
let counterForm=counterDefaults(), counterResult26=null, counterDirty=false;
function counterSet(k,v){counterForm[k]=v;counterDirty=true;markCounterDirty()}
function markCounterDirty(){let a=$("counter-status");if(a)a.textContent=counterDirty?"条件が変わりました。もう一度分析してください。":""}
function counterSetHero(side,i,id){counterForm[side][i]=id;counterDirty=true;render();let d=$("ct-detail-"+side);if(d)d.open=true}
function counterTeam(side,ids){counterForm[side]=[...ids];if(side==="enemy")counterForm.enemyMode="heroes";counterDirty=true;render()}
function counterSaved(n){if(state.squads[n])counterTeam("own",state.squads[n].ids)}
function counterMode(v){counterForm.enemyMode=v;counterDirty=true;render()}
function counterInputTeam(side){
 const f=counterForm,own=side==="own",ids=f[side],saved=Object.keys(state.squads).filter(n=>validTeam26(state.squads[n].ids));
 return `<section class="panel counter-team"><h3>${own?"自分の編成":"相手の編成"}</h3>
 ${own?`<div class="btnrow">${saved.length?field("登録部隊",`<select onchange="counterSaved(this.value)"><option value="">部隊を選ぶ</option>${saved.map(n=>`<option value="${E(n)}">${E(n)}</option>`).join("")}</select>`):""}${validTeam26(buildForm.current)?btn("現在の編成を呼び出す","counterTeam('own',buildForm.current)","small"):""}</div>`:`<div class="tabs"><button class="${f.enemyMode==="heroes"?"active":""}" onclick="counterMode('heroes')">英雄名が分かる</button><button class="${f.enemyMode==="type"?"active":""}" onclick="counterMode('type')">兵種だけ分かる</button></div>`}
 ${!own&&f.enemyMode==="type"?`${field("相手の主な兵種",sel("ctEnemyType",["不明",...TYPES],f.enemyType,"counterSet('enemyType',this.value)"))}<p class="tiny">同兵種5人と仮定した参考分析。混合編成やスキルは判定しません。</p>`:`${ids.some(hero)?`<div class="counter-team-preview">${lineup(ids,false)}</div>`:""}<p class="tiny">編成例（任意）</p><div class="tabs">${TYPES.map(t=>`<button onclick="counterTeam('${side}',STANDARD['${t}'])">${t}の見本</button>`).join("")}</div><details class="guide-optional" id="ct-detail-${side}"><summary>${own?"英雄を手動で選ぶ・変更する":"分かる英雄だけ選ぶ（空欄可）"}</summary>${position.map((p,i)=>field(p,heroSelect("ct"+side+i,ids[i]).replace("<select ","<select onchange=\"counterSetHero('"+side+"',"+i+",this.value)\" "))).join("")}</details>`}
 ${field("部隊戦力（M・任意）",input("ctPower"+side,f[side+"Power"],"例：60.5","number",`min="0" step="0.01" oninput="counterSet('${side}Power',this.value)"`))}</section>`
}
function counterObs(){let f=counterForm;return `<details class="guide-optional"><summary>戦闘報告書の数値・倒れた順などを追加（任意）</summary><p class="tiny">ゲーム内の実測値を入力すると、確認すべき原因を絞れます。入力しない場合は編成からの仮説だけです。</p>
 <div class="grid2">${field("最初に倒れた自分の英雄",`<select onchange="counterSet('firstDown',this.value)"><option value="">不明</option>${f.own.filter(hero).map(id=>`<option value="${E(id)}" ${selected(id,f.firstDown)}>${E(hero(id).name)}</option>`).join("")}</select>`)}
 ${field("スキル発動の問題があった英雄",`<select onchange="counterSet('skillHero',this.value)"><option value="">不明</option>${f.own.filter(hero).map(id=>`<option value="${E(id)}" ${selected(id,f.skillHero)}>${E(hero(id).name)}</option>`).join("")}</select>`)}
 ${field("相手の攻撃属性（分かる場合）",sel("ctDamage",dmgList,f.enemyDamage,"counterSet('enemyDamage',this.value)"))}
 ${field("相手の耐性についての観察",sel("ctResist",["不明","物理耐性が高い","エネルギー耐性が高い","両方の耐性が高い"],f.enemyResistance,"counterSet('enemyResistance',this.value)"))}</div>
 ${f.own.some(hero)?`<h3>自分の英雄別 与ダメージ（M）</h3><div class="counter-obs">${f.own.filter(hero).map((id,i)=>`<div class="inline-picture">${heroThumb(hero(id),"small-thumb")}<div><label for="ctobs${i}">${E(hero(id).name)}</label><input id="ctobs${i}" type="number" min="0" step="0.01" placeholder="未入力" value="${E(f.obs[id]??"")}" oninput="counterForm.obs['${E(id)}']=this.value;counterDirty=true;markCounterDirty()"></div></div>`).join("")}</div>`:""}
 ${field("気になったこと・その他の観察",`<textarea oninput="counterSet('note',this.value)">${E(f.note)}</textarea>`)}</details>`}
function enemyData26(f){const known=f.enemyMode==="heroes"?f.enemy.map(hero).filter(Boolean):[],types=f.enemyMode==="type"&&TYPES.includes(f.enemyType)?Array(5).fill(f.enemyType):known.map(h=>h.type),front=f.enemyMode==="heroes"?f.enemy.slice(0,2).map(hero).filter(Boolean):[];let counts=Object.fromEntries(TYPES.map(t=>[t,types.filter(x=>x===t).length])),max=Math.max(...Object.values(counts)),dom=max>0&&TYPES.filter(t=>counts[t]===max).length===1?TYPES.find(t=>counts[t]===max):"不明";
 let energy=known.filter(h=>h.role==="攻撃"&&h.damage==="エネルギー"),physical=known.filter(h=>h.role==="攻撃"&&h.damage==="物理"),damage=f.enemyDamage!=="不明"?f.enemyDamage:energy.length&&!physical.length?"エネルギー":physical.length&&!energy.length?"物理":"不明";
 let energyRes=known.filter(h=>h.tags.includes("エネルギー耐性")),physRes=known.filter(h=>h.tags.includes("物理耐性")),ctrl=known.filter(h=>h.tags.some(t=>["挑発","妨害","後衛狙い"].includes(t)));
 return {known,types,front,counts,dom,energy,physical,damage,energyRes,physRes,ctrl,energyPressure:energyRes.length>0||f.enemyResistance.includes("エネルギー")||f.enemyResistance.includes("両方"),physicalPressure:physRes.length>0||f.enemyResistance.includes("物理")||f.enemyResistance.includes("両方"),assumed:f.enemyMode==="type"}
}
function typeMatch26(a,b){return COUNTER[b]===a?1:COUNTER[a]===b?-1:0}
function metrics26(ids,f,e){let hs=ids.map(hero),adv=0,dis=0;for(let h of hs)for(let t of e.types){let m=typeMatch26(h.type,t);if(m>0)adv++;if(m<0)dis++}
 const atk=hs.filter(h=>h.role==="攻撃"),row=hs.slice(0,2).filter(h=>h.role==="防御").length,formation=effectiveFormation(ids,{season:f.season,hybrid:f.hybrid}).boost;
 return {adv,dis,total:hs.length*e.types.length,row,formation,atk:atk.length,physical:atk.filter(h=>h.damage==="物理").length,energy:atk.filter(h=>h.damage==="エネルギー").length,unknown:atk.filter(h=>!["物理","エネルギー"].includes(h.damage)).length,protect:hs.filter(h=>e.damage==="物理"?h.tags.includes("物理耐性"):e.damage==="エネルギー"?h.tags.includes("エネルギー耐性"):false).length,retained:ids.filter(x=>f.own.includes(x)).length,unregistered:ids.filter(x=>!owned(hero(x))&&!f.own.includes(x)).length}
}
function counterScore26(ids,f,e){let m=metrics26(ids,f,e),boss=isWanted(f.purpose)||isCrystal(f.purpose),pvp=!boss;let ctx={season:f.season,event:f.purpose,mode:"owned",enemy:e.dom,enemyDamage:e.damage,issue:f.issue,useGorilla:state.support.gorilla.enabled,useDrone:true};
 let s=ids.reduce((a,id,i)=>a+heroScore(hero(id),ctx)+positionScore(hero(id),i,ctx),0)+m.formation*1.1+(pvp&&m.total?(m.adv-m.dis)*22/m.total:0)+m.protect*3;
 if(!boss){if(e.energyPressure&&!e.physicalPressure)s+=m.physical*4-m.energy*2;if(e.physicalPressure&&!e.energyPressure)s+=m.energy*4-m.physical*2;if(f.issue==="前衛が早く倒れる")s+=m.row*4}
 if(f.issue==="後衛に攻撃が届かない")s+=ids.reduce((n,id)=>n+(TARGET26[id]?.group==="rear"?6:TARGET26[id]?.group==="all"?3:0),0);if(isCrystal(f.purpose)&&m.formation<20)s-=30;
 return s;
}
function counterTargets26(f,e){let m=metrics26(f.own,f,e),boss=isWanted(f.purpose)||isCrystal(f.purpose),advice=[];
 const add=(kind,title,detail)=>advice.push({kind,title,detail});
 if(!boss&&m.total&&m.dis>m.adv)add("priority","兵種相性の見直し",`現在は不利な組み合わせが多い（${m.dis}/${m.total}）。${e.dom!=="不明"?COUNTER[e.dom]+"の育成済み英雄・部隊を比較。":"敵の前衛と主要火力の兵種を確認。"} 相性で被ダメージが軽減される側がいるため、攻撃が外れることとは別です。`);
 if(!boss&&m.total&&m.adv>=m.dis)add("ok","兵種だけが敗因とは限らない",`有利 ${m.adv}、不利 ${m.dis}（比較対象${m.total}組）。育成差・耐性・攻撃対象・スキル発動を次に確認しましょう。`);
 if(!boss&&!m.total)add("check","相手の兵種は未確認","相手の兵種または英雄名を入れると不利相性を確かめられます。現在は自分の配置・攻撃属性だけを分析します。");
 if(e.energyPressure&&m.energy)add("priority","エネルギー火力が抑えられる可能性",`${e.energyRes.map(h=>h.name).join("、")||"申告されたエネルギー耐性"}。エネルギー攻撃役が${m.energy}人。物理火力役（例：モリソン、スウィフト）の育成・兵種効果を比べ、耐性の対象・発動条件と与ダメージを確認。`);
 if(e.physicalPressure&&m.physical)add("priority","物理火力が抑えられる可能性",`${e.physRes.map(h=>h.name).join("、")||"申告された物理耐性"}。物理攻撃役が${m.physical}人。エネルギー火力役と比較し、耐性の対象や発動時間をゲーム内で確認。`);
 for(let h of e.ctrl){let t=h.tags;if(t.includes("挑発"))add("check",h.name+"の挑発に注意","狙いたい英雄とは別の敵に攻撃が向く可能性。対象・発動条件を確認し、主火力の影響や敵前衛を崩す案を比較。マクレガーの覚醒効果は相手が覚醒済みか要確認。");else if(t.includes("後衛狙い")||t.includes("妨害"))add("check",h.name+"の妨害・攻撃対象を確認","後衛の生存、戦術スキルが発動できたか、妨害のタイミングを戦闘報告で確認。対象・確率・配置別の命中は未計算。")}
 let enemyRear=e.known.filter(h=>TARGET26[h.id]?.group==="rear");if(enemyRear.length)add("priority","相手の後衛を優先する攻撃",enemyRear.map(h=>h.name).join("、")+"の戦術スキルは後衛優先の対象条件があります。後衛の耐久とスキル発動を確認。左右移動だけで必ず回避できるわけではありません。");
 if(f.issue==="後衛に攻撃が届かない"){let ownRear=f.own.map(hero).filter(h=>TARGET26[h.id]?.group==="rear"||TARGET26[h.id]?.group==="all");let available=allHeroes().filter(h=>owned(h)&&!f.own.includes(h.id)&&TARGET26[h.id]?.group==="rear");add("check","後衛に届く攻撃の候補",ownRear.length?"現編成の "+ownRear.map(h=>h.name).join("、")+" は後衛優先または全体攻撃の対象条件があります。発動前に倒れなかったか確認。":available.length?"登録英雄の "+available.map(h=>h.name).join("、")+" は後衛優先攻撃の候補。役割・兵種・育成と合わせて比較。":"固定の後衛優先攻撃が確認できた英雄が現編成にはいません。所持英雄を追加するか参考案で対象条件を確認。")}
 if(!boss&&m.row<2)add("priority","前衛に防御役が不足",`前衛の防御型は${m.row}人。まず現在の5人の位置を見直し、防御・軽減を前に置く。特別なボーナスや狙いがある戦闘は例外。`);
 if(e.damage==="物理")add("check","物理攻撃への耐久対策","前衛の装甲・物理耐性、被会心率減少を確認。既存装備の割り振りを先に比較。");
 if(e.damage==="エネルギー")add("check","エネルギー攻撃への耐久対策","前衛のレーダー・エネルギー耐性を確認。ルシウスなどの軽減効果やドローンの防御・先制チップを比較。");
 if(f.issue==="前衛が早く倒れる"||f.firstDown&&f.own.indexOf(f.firstDown)<2&&f.own.includes(f.firstDown))add("priority","前衛を長持ちさせる","最初に倒れた英雄の装甲・レーダー・防御スキル・ゴリラ装甲・先制シールドを確認。");
 if(f.issue==="後衛が先に倒れる"||f.firstDown&&f.own.indexOf(f.firstDown)>=2)add("priority","後衛の生存を優先","後衛を狙う敵スキル、挑発や妨害、被ダメージ耐性を確認。単純に左右を入れ替えて確実に避けられるとは断定できません。");
 if(f.issue==="後衛に攻撃が届かない")add("priority","攻撃対象の確認","通常攻撃と戦術スキルでは対象が異なる場合があります。敵前衛・挑発・対象選択の条件を確認し、後衛に圧力をかける特性の英雄や前衛突破火力を比較。");
 if(f.issue==="スキルを発動できない"||f.skillHero)add("priority","戦術スキルの発動を確かめる",(hero(f.skillHero)?.name||"主力英雄")+"が早く倒れたのか、妨害を受けたのか、クールダウン前に戦闘が終了したのかを確認。英雄の生存時間と発動ログが必要。");
 if(["ダメージが通りにくい","火力不足","時間切れ","戦力が上なのに敗北"].includes(f.issue))add("check","主火力の装備と実測値を比較","攻撃役の武器・チップ・戦術スキル・専用武装、支援の攻撃バフ、敵の装甲・レーダーを確認。与ダメージが低い要因を兵種だけと決めつけない。");
 if(f.ownPower!==""&&f.enemyPower!==""&&Number(f.ownPower)>0&&Number(f.enemyPower)>0){let d=Number(f.ownPower)-Number(f.enemyPower);add("check","部隊戦力の差",(d>=0?"+":"")+d.toFixed(2)+"M。戦力は育成の参考で、勝率の計算ではありません。研究・兵士・ドローン・ゴリラ・装備・バフも確認。")}
 if(isWanted(f.purpose))add("priority","賞金首は対人戦と別の評価","敵兵種から単純に有利不利を判定しません。対象コードの火力・支援と対モンスター効果を重視し、ボスのダメージ記録で比較。");
 if(isCrystal(f.purpose))add("priority","晶石ボス専用条件","対象の防御英雄・染め編成と有効バフを確認。通常の対人戦相性は勝敗判定に使いません。");
 if(f.purpose==="世界遠征")add("check","遠征固有の条件","期・エリア効果、戦術カードの強化、敵固有の条件を確認。相手の英雄名からだけでは遠征の勝敗は確定できません。");
 if(!advice.length)add("check","追加で確認したいこと","相手の編成、主な攻撃と耐性、戦闘報告の実測値を入力して対策を絞ってください。");
 return advice.sort((a,b)=>({priority:0,check:1,ok:2}[a.kind]-{priority:0,check:1,ok:2}[b.kind]));
}
function arrange26(ids,f){const ctx={event:f.purpose,season:f.season,mode:"owned",locked:[]};return packSlots(ids,ctx)||ids}
function counterOptions26(f,e){let base=counterScore26(f.own,f,e),pool=[...new Set([...f.own,...allHeroes().filter(h=>f.reference||owned(h)).map(h=>h.id)])],out=[];
 const add=(ids,kind)=>{if(!validTeam26(ids)||ids.join()===f.own.join())return;let score=counterScore26(ids,f,e);if(score>base+.05)out.push({ids,kind,score,m:metrics26(ids,f,e)})};
 add(arrange26(f.own,f),"配置だけ変更");
 for(let i=0;i<5;i++)for(let id of pool)if(!f.own.includes(id)){let ids=[...f.own];ids[i]=id;add(arrange26(ids,f),"1人だけ入れ替え")}
 // 2人入れ替えを、育成・役割スコア上位の候補に限定して比較する。
 let ctx={season:f.season,event:f.purpose,mode:"owned",enemy:e.dom,enemyDamage:e.damage,issue:f.issue,useGorilla:state.support.gorilla.enabled,useDrone:true};
 let alternatives=pool.filter(id=>!f.own.includes(id)).sort((a,b)=>heroScore(hero(b),ctx)-heroScore(hero(a),ctx)).slice(0,12);
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let a=0;a<alternatives.length;a++)for(let b=a+1;b<alternatives.length;b++){let ids=[...f.own];ids[i]=alternatives[a];ids[j]=alternatives[b];add(arrange26(ids,f),"2人入れ替え")}
 for(let t of TYPES){let ids=STANDARD[t];if(ids.every(x=>pool.includes(x)))add([...ids],"兵種を切り替え")}
 return ["配置だけ変更","1人だけ入れ替え","2人入れ替え","兵種を切り替え"].flatMap(kind=>out.filter(x=>x.kind===kind).sort((a,b)=>b.score-a.score).slice(0,1));
}
function analyzeCounter26(){
 let f=counterForm;if(!validTeam26(f.own))return toast("自分の英雄を重複せず5人選んでください");
 let enemy=f.enemy.filter(Boolean);if(f.enemyMode==="heroes"&&(enemy.some(id=>!hero(id))||new Set(enemy).size!==enemy.length))return toast("相手の英雄が重複しています");
 if(f.ownPower!==""&&Number(f.ownPower)<0||f.enemyPower!==""&&Number(f.enemyPower)<0)return toast("戦力は0以上で入力してください");
 f=clone26(f);let e=enemyData26(f);counterResult26={f,e,m:metrics26(f.own,f,e),advice:counterTargets26(f,e),options:counterOptions26(f,e)};counterDirty=false;render();$("counter-output")?.scrollIntoView?.({behavior:"smooth",block:"start"});
}
function counterRows26(r){let {f,e}=r,known=e.types.length;return `<section class="panel section"><h3>自分の英雄ごとに確認する</h3><p class="muted">相性は兵種の組み合わせを数えた参考値。攻撃先の確定、命中率、実際のダメージ量ではありません。</p><div class="counter-rows">${f.own.map((id,i)=>{let h=hero(id),bad=e.types.filter(t=>typeMatch26(h.type,t)<0).length,good=e.types.filter(t=>typeMatch26(h.type,t)>0).length,issues=[];if(h.role==="攻撃"){if(h.damage==="エネルギー"&&e.energyPressure)issues.push("敵のエネルギー耐性に注意");if(h.damage==="物理"&&e.physicalPressure)issues.push("敵の物理耐性に注意");if(h.damage==="要確認")issues.push("攻撃属性の詳細はゲーム内で確認")}if(h.role==="防御"&&i>=2||h.role!=="防御"&&i<2)issues.push("役割と配置を確認");if(h.tags.includes("後衛狙い"))issues.push("後衛に圧力をかける特性");if(h.tags.includes("低HP狙い"))issues.push("弱った敵を狙う特性");if(h.tags.includes("範囲"))issues.push("複数対象の攻撃特性");if(f.firstDown===id)issues.push("最初に倒れた（入力済み）");if(f.skillHero===id)issues.push("スキルの問題あり（入力済み）");let observed=f.obs[id]!==undefined&&f.obs[id]!==""&&Number(f.obs[id])>=0;return `<div class="counter-row"><div class="inline-picture">${heroThumb(h)}<div><b>${E(h.name)}</b><small>${E(position[i])} · ${E(h.role)} · ${E(h.damage)}</small></div></div><div>${known&&!isWanted(f.purpose)&&!isCrystal(f.purpose)?`<div class="counter-pairs"><span class="good">有利 ${good}</span><span class="bad">不利 ${bad}</span><span class="muted">同等 ${known-good-bad}</span></div>`:""}${observed?`<p class="tiny">報告書の与ダメージ：${E(f.obs[id])}M</p>`:""}<p>${E(issues.join("。")||"特に判定できる攻撃阻害条件なし。育成・詳細スキルを確認。")}</p>${targetLine26(h,f,e)}</div></div>`}).join("")}</div></section>`}
function counterOptionCard26(x,i,r){let names=x.ids.filter(id=>!r.f.own.includes(id)).map(id=>hero(id).name);let removed=r.f.own.filter(id=>!x.ids.includes(id)).map(id=>hero(id).name);
 return `<article class="panel counter-option"><div class="section-head"><h3>${E(x.kind)}</h3>${x.m.unregistered?tag("未登録英雄を含む","gold"):tag("現編成・登録英雄から","green")}</div>${names.length?`<p>外す：${E(removed.join("、"))}<br>入れる：${E(names.join("、"))}</p>`:"<p>英雄を変更せず、役割に合った位置を比較。</p>"}${lineup(x.ids)}<div class="counter-compare-values"><span>属性効果 <b>+${r.m.formation}% → +${x.m.formation}%</b></span>${r.m.total&&!isWanted(r.f.purpose)&&!isCrystal(r.f.purpose)?`<span>不利な組み合わせ <b>${r.m.dis} → ${x.m.dis}</b></span>`:""}<span>前衛防御 <b>${r.m.row} → ${x.m.row}人</b></span><span>物理 / エネルギー攻撃役 <b>${x.m.physical} / ${x.m.energy}人</b></span></div><div class="btnrow">${btn("この案の装備配分",`counterEquipment26(${i})`,"primary small")}${btn("この案の戦術デッキ",`counterDeck26(${i})`,"small")}${btn("この案を比較し直す",`counterApply26(${i})`,"small")}</div></article>`
}
function counterOutput26(){let r=counterResult26;if(!r)return '<div class="panel empty">条件を入力して「対策を分析する」を押すと、ここに結果が出ます。</div>';let {f,e,m}=r,boss=isWanted(f.purpose)||isCrystal(f.purpose),label=!m.total?"相手兵種未確認":boss?"ボス専用評価":m.adv>m.dis?"兵種は有利寄り":m.adv<m.dis?"兵種は不利寄り":"兵種は同等・混合";
 return `${counterDirty?'<div class="callout">条件が変更されています。以下は前回の分析です。</div>':""}<div class="panel"><div class="section-head"><h2>対戦対策の結果</h2>${tag(label,m.dis>m.adv?"red":"gold")}</div><p>${E(f.purpose)} · S${E(f.season)} · ${E(f.issue)}</p><div class="grid3">${stat("相性の比較",!m.total||boss?"未判定":m.adv+" 有利 / "+m.dis+" 不利",boss?"対人兵種相性を適用しない":e.assumed?"相手5人を同兵種と仮定":e.types.length+"人の確認済み兵種")}${stat("編成属性効果","+"+m.formation+"%","現在の5人")}${stat("前衛防御役",m.row+" / 2","攻撃・支援型の特殊配置に注意")}</div>
 <h3 class="section">まず試してほしい対策</h3><div class="counter-advice">${r.advice.map(a=>`<article class="counter-advice-card ${a.kind}"><span class="tiny">${a.kind==="priority"?"優先して確認":a.kind==="ok"?"現状の傾向":"確認ポイント"}</span><h3>${E(a.title)}</h3><p>${E(a.detail)}</p></article>`).join("")}</div><div class="btnrow">${btn("現在の編成の装備配分","counterEquipment26(-1)","primary small")}${btn("現在の編成の戦術デッキ","counterDeck26(-1)","small")}</div></div>
 ${counterRows26(r)}<section class="section"><h2>編成をどう変える？</h2><p class="muted">${f.reference?"未登録英雄を含む参考案です。":"現在選んだ5人と所持登録済みの英雄だけで比較。"} 変更の少ない案から表示します。育成・役割・相性・属性効果を用いた参考評価で、勝率ではありません。</p>${r.options.length?r.options.map((x,i)=>counterOptionCard26(x,i,r)).join(""):'<div class="panel empty">条件内で明確に評価が上がる案は見つかりませんでした。現在の編成を維持し、装備や育成、実戦報告を比較してください。参考英雄を含めるか、所持英雄を追加すると比較範囲が広がります。</div>'}</section>
 <div class="callout info">攻撃が実際にどこへ当たったか、スキルの発動回数、敵の装備・研究・覚醒・ドローン・ゴリラ等は報告書だけではすべて確認できません。ここに表示するのは確認材料と試す候補です。<p class="tiny">参照：${sourceLink("mechanic")} ／ ${sourceLink("poco-pos")} ／ <a href="https://lastwarsurvival.com/guides/lucius-guide" target="_blank" rel="noopener">ルシウスの耐性</a> ／ <a href="https://lastwarrank.com/guides/hero-mcgregor" target="_blank" rel="noopener">マクレガーの挑発・覚醒</a></p></div>`;
}
function counterResultTeam26(i){let r=counterResult26;return r?(i<0?r.f.own:r.options[i]?.ids):null}
function counterEquipment26(i){let ids=counterResultTeam26(i),r=counterResult26;if(!ids)return;Object.assign(eqForm,{ids:[...ids],event:r.f.purpose,enemy:r.e.dom,damage:r.e.damage,season:r.f.season});go("inventory")}
function counterDeck26(i){let ids=counterResultTeam26(i),r=counterResult26;if(!ids)return;let c=squadCounts(ids),dominant=TYPES.slice().sort((a,b)=>c[b]-c[a])[0];Object.assign(deckForm,{season:r.f.season,event:r.f.purpose,type:dominant,enemy:r.e.dom,mode:state.cardInventory.length?"owned":"reference",mix:c[dominant]===4});go("decks")}
function counterApply26(i){let ids=counterResultTeam26(i);if(!ids)return;counterForm.own=[...ids];counterDirty=true;render();$("counter-input")?.scrollIntoView?.({behavior:"smooth"})}
function counterPage(){let f=counterForm;return `<section class="panel"><h2>今の編成で、相手にどう勝ちやすくする？</h2><p>自分の5人と相手の編成を指定。攻撃が通りにくい理由や、英雄の入れ替え・装備・配置の対策を探します。相手の兵種だけでもOK。</p>${f.report?`<div class="callout info">他の機能から引き継ぎ：${E(f.report)}・${E(f.result)}</div>`:""}<div class="grid2">${field("戦闘目的",sel("ctPurpose",BATTLE_MODES,f.purpose,"counterSet('purpose',this.value)"))}${field("シーズン",sel("ctSeason",["1","2","3","4","5","6","7"],f.season,"counterSet('season',this.value)"))}</div>${field("困っていること",sel("ctIssue",COUNTER_ISSUES,f.issue,"counterSet('issue',this.value)"))}<div class="btnrow">${btn("報告書のスクショから入力","go('reportScan')","small ghost")}</div></section><div class="section grid2" id="counter-input">${counterInputTeam("own")}${counterInputTeam("enemy")}</div><section class="panel">${counterObs()}<label class="checkline"><input type="checkbox" ${f.reference?"checked":""} onchange="counterSet('reference',this.checked)"> 未登録の英雄も参考編成として比較する</label><p class="tiny">チェックなしなら、現在の5人と登録済み英雄のみで候補を作ります。</p><button class="btn primary guide-next" onclick="analyzeCounter26()">対策を分析する</button><p class="tiny" id="counter-status">${counterDirty?"条件が変わりました。もう一度分析してください。":""}</p></section><div id="counter-output" class="section">${counterOutput26()}</div>`}
function counterFromData26(x,label){let convert=COUNTER_ISSUES.includes(x.issue)?x.issue:COUNTER_ISSUES[0];counterForm={...counterDefaults(),own:[...(x.own||emptyFive26())],enemy:[...(x.enemy||emptyFive26())],purpose:x.purpose||"PvP",issue:convert,enemyDamage:x.damage||x.enemyDamage||"不明",ownPower:x.ownPower??"",enemyPower:x.enemyPower??"",note:x.note||"",report:label,result:x.result||"不明"};counterResult26=null;counterDirty=false;go("counter")}
function counterFromCandidate26(i){let c=latestCandidates[i],x=latestContext;if(!c)return;counterForm={...counterDefaults(),own:[...c.ids],purpose:x?.event||"PvP",season:String(x?.season||7),enemyType:x?.enemy||"不明",enemyMode:"type",enemyDamage:x?.enemyDamage||"不明",hybrid:!!x?.hybrid};counterResult26=null;counterDirty=false;go("counter")}
function counterFromBuild26(){counterForm={...counterDefaults(),own:[...buildForm.current],purpose:buildForm.event,season:String(buildForm.season),enemyMode:"type",enemyType:buildForm.enemy,enemyDamage:buildForm.enemyDamage,hybrid:buildForm.hybrid};counterResult26=null;counterDirty=false;go("counter")}
function counterFromScan26(){counterFromData26(scan,"今回の解析")}
function counterFromHistory26(id){let s=state.scanReports.find(x=>x.id===id);if(s)counterFromData26(s,s.date||"保存済み報告書")}
function counterFromCompare26(){counterFromData26({...comp,purpose:"PvP",damage:comp.enemyDamage},"編成比較")}
