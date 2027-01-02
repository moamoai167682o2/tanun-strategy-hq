"use strict";
// Local, source-bounded calculations. Never add overlapping hero / support / gear values to squad power.
const POWER_LINKS35=[
 ["Cpt Hedgehog・専用武装重点強化","https://cpt-hedge.com/ja/calculators/ew-specialized-upgrades"],
 ["Cpt Hedgehog・ドローン戦闘進化","https://cpt-hedge.com/ja/calculators/drone-combat-boost"],
 ["LW Spy・レベル・部品","https://lw-spy.com/game-data/drone/components/"],
 ["LW Spy・特別訓練","https://lw-spy.com/game-data/systems/overlord/"],
 ["LW Spy・戦闘進化","https://lw-spy.com/game-data/drone/combat-boost/"],
 ["LW Spy・ドローンLvと素材","https://lw-spy.com/game-data/drone/levels/"]
];
const RADAR_POWER35=[null,4000,8000,16000,38400,60000,139000,180000,336000,447500,600000,779000,880000];
const RADAR_HP35=[null,2700,4050,9113,19400,56439,160050,405878,640700,1009886,1405585,1955888,2701291];
// Training milestone reference values in attack, defense, HP order.
const TRAIN35=[[0,0,0,0],[50,1880,376,78947],[100,3760,752,157894],[150,5640,1128,236841],[200,7519,1504,315788],[250,9399,1880,394735],[300,11279,2256,473682],[350,13158,2632,552629],[400,15038,3008,631576],[450,16918,3384,710523],[500,18797,3760,789470],[550,20677,4136,868417],[600,22557,4512,947364],[650,24436,4888,1026311],[700,26316,5264,1105258],[750,28196,5640,1184205],[800,30076,6016,1263152]];
const BOOST35=[[1,0,12500,298,60],[25,34500,49481,1178,236],[50,127000,71211,1696,339],[75,282000,86143,2051,410],[100,598500,110110,2622,524],[125,1058500,137020,3262,652],[150,1643500,168029,4001,800],[175,2484000,203870,4854,971],[200,3586500,248270,5911,1182],[225,4876500,292295,6960,1392],[250,6418500,338847,8068,1614],[275,8288500,390949,9308,1862],[300,10408500,443763,10566,2113],[325,12778500,496614,11824,2365],[350,15398500,550319,13103,2621],[375,18268500,606644,14444,2889],[400,21388500,664706,15826,3165],[425,25038500,725774,17280,3456],[450,29001000,795597,18943,3789],[475,33276000,883804,21043,4209],[500,37863500,975894,23236,4647],[525,42763500,1061265,25268,5054],[550,47976000,1148052,27335,5467],[575,55263500,1248979,29738,5948],[600,65288500,1372840,32687,6537],[625,77188500,1498077,35668,7134],[650,90963500,1618838,38544,7709],[675,106379500,1725696,41088,8218],[700,122029500,1821677,43373,8675],[725,137679500,1904304,45341,9068],[750,153329500,1985352,47270,9454],[775,168979500,2041896,48617,9723],[800,184919500,2108378,50200,10040],[825,204919500,2515304,59888,11978],[850,231169500,3031564,72180,14436],[875,263669500,3632572,86490,17298],[900,302419500,4387806,104472,20894]];
// Costs to advance from level 240 through 299, grouped by 5-level brackets.
const DRONE_COST35=[[2520000,1400],[2520000,1400],[3800000,2000],[4500000,2250],[5250000,2500],[6050000,2750],[6900000,3000],[7800000,3250],[8750000,3500],[9375000,3750],[10000000,4000],[10625000,4250]];
function droneCost35(a,b){if(a<240||b>300||b<a)return null;let cost=[0,0];for(let i=a;i<b;i++){let x=DRONE_COST35[Math.floor((i-240)/5)];cost[0]+=x[0];cost[1]+=x[1]}return cost}
const DRONE_CAP35=300;
const DRONE_MILE35=[[50,"ドローン攻撃力 +5,000"],[100,"全英雄攻撃力 +5%"],[150,"全英雄スキルダメージ +2%"]];
function fmt35(n){return Number.isFinite(n)?Math.round(n).toLocaleString("ja-JP"):"未確認"}
function measuredRaw35(v){let n=rawPower31(v);return n==null?"未登録":fmt35(n)+"（"+powerLabel28(v)+"）"}
function lv35(v,max){return known26(v)&&Number.isInteger(Number(v))&&Number(v)>=0&&Number(v)<=max?Number(v):null}
function interp35(rows,l,i){if(l==null)return null;let exact=rows.find(r=>r[0]===l);if(exact)return {v:exact[i],exact:true};let a=rows.findLast?rows.findLast(r=>r[0]<l):[...rows].reverse().find(r=>r[0]<l),b=rows.find(r=>r[0]>l);if(!a||!b)return null;return {v:Math.round(a[i]+(b[i]-a[i])*(l-a[0])/(b[0]-a[0])),exact:false}}
function train35(i,v){let n=lv35(v,800);return interp35(TRAIN35,n,i+1)}
function stat35(x){return x?(x.exact?"":"約 ")+fmt35(x.v):"未確認"}
function powerSources35(){return '<details class="guide-optional"><summary>計算の根拠・参考サイト（2027/01/02確認）</summary><ul>'+POWER_LINKS35.map(([n,u])=>'<li><a href="'+E(u)+'" target="_blank" rel="noopener">'+E(n)+'</a></li>').join("")+'</ul><p class="tiny">公開資料の節目値とゲーム内の装備画面を参照。外部サイトへの登録データ送信・ログイン・API連携は行いません。ドローン本体の公開戦力表には段差や空欄があるため、自動の戦力総合計には使っていません。</p></details>'}
function powerArmy35(name,rec=squadRecord28(name)){
 let ids=(rec.ids||[]).filter(id=>hero(id)),h=ids.map(id=>({h:hero(id),r:roster(hero(id))})),known=h.filter(x=>rawPower31(x.r.power)!=null);
 let sum=known.length?known.reduce((s,x)=>s+rawPower31(x.r.power),0):null,gears=h.flatMap(({r})=>GEAR_SLOTS.filter((_,i)=>Number(r.gear?.[i])===40&&Number(r.gearStars?.[i])===5));
 let d=state.support.drone,g=state.support.gorilla,s=setForArmy34(name),gor=g.enabled&&g.assignment===name;
 return {h,known,sum,gears,gearPower:gears.reduce((n,k)=>n+(MR_GEAR[k]?.power||0),0),d,g,s,gor,rec};
}
function powerMetric35(label,v,note=""){return '<div class="power-metric35"><span>'+E(label)+'</span><b>'+E(v)+'</b>'+(note?'<small>'+E(note)+'</small>':"")+'</div>'}
function powerArmyHTML35(name,rec=squadRecord28(name),compact=false){
 const a=powerArmy35(name,rec),{d,g,s,gor}=a;
 let radar=lv35(d.components?.[0],12),boost=BOOST35.find(r=>r[0]===Number(d.boost)),mr=a.gears.length;
 return '<div class="power-metrics35">'+powerMetric35("部隊の実測戦力",measuredRaw35(rec.power),rec.powerAt?"記録日 "+rec.powerAt:"ゲームで確認した値を入力")+
 powerMetric35("英雄戦力の登録分合計",a.sum==null?"未登録":fmt35(a.sum)+"（"+powerLabel28(a.sum/1000000)+"）",a.known.length+"/5人分 · 部隊戦力とは別")+
 powerMetric35("ドローン戦力（実測）",measuredRaw35(d.power),"全軍共通")+
 powerMetric35("ゴリラ戦力（実測）",gor?measuredRaw35(g.power):"出撃なし",gor?"この部隊に出撃":"特別訓練・連携評価は共通")+
 powerMetric35("チップセット",s?"セット"+s.number+" · "+setType34(s):"未登録",s?Object.values(s.slots||{}).filter(x=>x.id).length+"/4枠":"部隊へ適用")+
 powerMetric35("登録済みMR装備",mr?fmt35(a.gearPower):"未確認",mr?mr+"個の装備単体・参考戦力":"Lv40 / 赤MAX の登録分のみ")+'</div>'+
 (compact?"":'<h3>全部隊共通の育成効果（参考）</h3><div class="power-metrics35">'+
 powerMetric35("レーダー単体戦力",fmt35(RADAR_POWER35[radar]),radar?"Lv"+radar+"・HP "+fmt35(RADAR_HP35[radar]):"未登録")+
 powerMetric35("ゴリラ特別訓練・攻撃",stat35(train35(0,g.training?.[0])),"全英雄への攻撃力参考値")+
 powerMetric35("ゴリラ特別訓練・防御",stat35(train35(1,g.training?.[1])),"全英雄への防御力参考値")+
 powerMetric35("ゴリラ特別訓練・体力",stat35(train35(2,g.training?.[2])),"全英雄への体力参考値")+
 powerMetric35("戦闘進化（節目）",Number(d.boost)>0?"Lv"+d.boost:"未登録",boost?"HP "+fmt35(boost[2])+" / 攻撃 "+fmt35(boost[3])+" / 防御 "+fmt35(boost[4]):"正確な掲載節目以外は未確認")+'</div>')+
 '<p class="tiny">※実測値には装備・研究・バフ等が含まれる可能性があります。各値を重複合算しません。参考値はゲームの総戦力ではありません。</p>';
}
function priority35(name){
 let a=powerArmy35(name),out=[],add=(title,why,action,rank)=>out.push({title,why,action,rank});
 if(!a.h.length)add("部隊を登録しよう","5人を設定すると、今の編成から育成候補を提案できるよ。","profileOpenRoster29('formations','"+name+"')",100);
 for(let {h,r} of a.h){let action="editHero('"+E(h.id)+"')";
 if(!Number(r.level)||!known26(r.stars))add(h.name+"の育成を登録","Lv・星が分かれば、育成の伸びしろを確かめられるよ。",action,90);
 else if(Number(r.stars)<5)add(h.name+"の星を上げる候補","星でスキル効果・上限が変わる。まずゲーム内の解放効果を確認。",action,78);
 else if(Number(r.level)<175)add(h.name+"のレベル","Lv"+r.level+" → 175まで育成余地あり。",action,65);
 let slots=h.role==="攻撃"?["武器","チップ"]:["装甲","レーダー"];
 for(let slot of slots){let i=GEAR_SLOTS.indexOf(slot),v=r.gear?.[i],star=r.gearStars?.[i];if(known26(v)&&Number(v)<40)add(h.name+"の"+slot, "Lv"+v+" → 40。"+(h.role==="攻撃"?"主火力を伸ばす。":"耐久を確保する。"),action,60);else if(Number(v)===40&&known26(star)&&Number(star)<5)add(h.name+"の"+slot+"昇格",promotionLabel28(Number(star))+" → "+promotionLabel28(Number(star)+1)+"。"+(MR_GEAR[slot]?.advice||""),action,62)}
 if(weaponRelevant31(h,r)&&known26(r.ew)&&Number(r.ew)<30)add(h.name+"の専用武装","Lv"+r.ew+" → 30へ。対応スキルと解放条件を確認。",action,58);
 let skillIndex=h.role==="攻撃"?1:2,v=r.skills?.[skillIndex];if(known26(v)&&Number(v)<30&&Number(r.stars)===5)add(h.name+"の"+SKILL_SLOTS33[skillIndex][1],"現在Lv"+v+"。"+(h.role==="攻撃"?"攻撃型の戦術スキルで火力を支える。":"パッシブ効果で味方の耐久・支援を確認。"),action,55);
 }
 if(Number(a.d.level)>0&&Number(a.d.level)<300)add("ドローンLv","全4軍に関係。現在Lv"+a.d.level+"。次のレベルや節目の必要素材を確認。","profileSupport29('drone')",68);
 if(!Number(a.d.level))add("ドローンを登録","全部隊共通。Lv・部品・進化を入れると参考計算できる。","profileSupport29('drone')",85);
 if(a.g.enabled){let train=a.g.training||[],known=train.every(x=>known26(x));if(known&&Math.min(...train)<800){let i=train.indexOf(Math.min(...train)),n=["攻撃","防御","体力"][i],target=Math.min(800,(Math.floor(train[i]/50)+1)*50);add("ゴリラの"+n+"訓練","Lv"+train[i]+" → "+target+"。低い訓練を揃えると連携評価の条件にも近づく。","profileSupport29('gorilla')",69)}}
 let g=growth26();if(known26(g.research.hero)&&g.research.hero<100)add("英雄研究","現在 "+g.research.hero+"%。英雄育成への長期的な効果を確認。","profileGrowth29('research')",54);
 if(!a.s)add(name+"のチップセット","実際のセットを登録して、兵種と星の組み合わせを確認。","profileSupport29('chips')",72);
 return out.sort((x,y)=>y.rank-x.rank).slice(0,7);
}
function priorityHTML35(name){let a=priority35(name);return a.length?'<div class="priority35">'+a.map(x=>'<article><b>'+E(x.title)+'</b><p>'+E(x.why)+'</p>'+btn("確認・登録","closeModal();"+x.action,"small ghost")+'</article>').join("")+'</div>':'<p class="tiny">登録済み項目から明確な候補は見つからなかったよ。未登録の育成項目を見直してね。</p>'}
let powerArmySelected35="一軍",simKind35="radar",simHero35="murphy";
const SIM_KINDS35=[["radar","ドローン・レーダー"],["boost","ドローン・戦闘進化"],["drone","ドローン・本体Lv"],["train0","ゴリラ・攻撃訓練"],["train1","ゴリラ・防御訓練"],["train2","ゴリラ・体力訓練"],["focus0","英雄武装・攻撃重点"],["focus1","英雄武装・体力重点"],["focus2","英雄武装・防御重点"],["gear","英雄装備・MR化"]];
function simSpec35(){let d=state.support.drone,g=state.support.gorilla,k=simKind35,h=hero(simHero35),r=h?roster(h):{};
 if(k==="radar")return {v:lv35(d.components?.[0],12),max:12,min:1};
 if(k==="drone")return {v:lv35(d.level,300),max:300,min:1};
 if(k==="boost")return {v:lv35(d.boost,900),max:900,min:1,steps:BOOST35.map(x=>x[0])};
 if(k.startsWith("train"))return {v:lv35(g.training?.[Number(k.at(-1))],800),max:800,min:0};
 if(k.startsWith("focus"))return {v:lv35(r.focus?.[Number(k.at(-1))],300),max:300,min:0};
 if(k==="gear")return {v:null,max:5,min:0};return {v:null,max:1,min:0};
}
function simValues35(){let s=simSpec35(),base=s.v!=null&&s.v>=s.min?s.v:null,next=base===null?null:Math.min(s.max,base+1);if(s.steps&&base!==null)next=s.steps.find(x=>x>base)??s.max;return {s,base,next}}
function simForm35(){let {s,base,next}=simValues35(),isHero=simKind35.startsWith("focus")||simKind35==="gear",a=powerArmy35(powerArmySelected35),hs=a.h.length?a.h.map(x=>x.h):allHeroes().filter(owned);if(!hs.length)hs=allHeroes();if(!hs.some(h=>h.id===simHero35))simHero35=hs[0]?.id||"murphy";({s,base,next}=simValues35());
 return field("強化する項目",opt34("sim-target35",SIM_KINDS35,simKind35,"simKind35=this.value;drawSim35()"))+
 (isHero?field("英雄",opt34("sim-hero35",hs.map(h=>[h.id,h.name]),simHero35,"simHero35=this.value;drawSim35()")):"")+
 (simKind35==="gear"?field("装備枠",opt34("sim-slot35",GEAR_SLOTS.map(x=>[x,x]),GEAR_SLOTS[0],"drawSimResult35()")):"<div class=\"grid2\">"+field("現在Lv（登録値）",n34("sim-before35",base,s.max,"未登録",1,"drawSimResult35()"))+field("目標Lv",n34("sim-after35",next,s.max,"目標を入力",1,"drawSimResult35()"))+"</div>")+
 '<div id="sim-result35" aria-live="polite"></div><p class="tiny">試算だけ。登録内容・実測戦力は一切変更しません。</p>';
}
function simLine35(label,a,b,approx=false){return powerMetric35(label,fmt35(a)+" → "+fmt35(b),(approx?"概算 ":"")+(b>=a?"+":"")+fmt35(b-a))}
function simResult35(k,a,b,id=simHero35,slot="武器"){
 if(k==="gear"){let h=hero(id),r=h&&roster(h),i=GEAR_SLOTS.indexOf(slot),v=MR_GEAR[slot];if(!r||!v)return "英雄を選んでね。";let lv=r.gear?.[i],star=r.gearStars?.[i];return '<div class="power-metrics35">'+powerMetric35("現在",known26(lv)?"Lv"+lv+" / "+promotionLabel28(star):"未登録")+
 powerMetric35("MR Lv40・★5 装備単体戦力",fmt35(v.power),"ゲーム内の参照値。差分は未確認")+'</div><p>'+E(v.advice)+'</p>'}
 let s=simSpec35();if(a===null||b===null||!Number.isInteger(a)||!Number.isInteger(b)||a<s.min||b<a||b>s.max)return '<p class="callout info">有効な現在Lvと目標Lvを入力してね（登録値がなければ手入力できます）。</p>';
 let html="";
 if(k==="radar"){html=simLine35("部品単体戦力",RADAR_POWER35[a],RADAR_POWER35[b])+simLine35("ドローン体力",RADAR_HP35[a],RADAR_HP35[b])+simLine35("被会心率減少（%）",Math.max(0,a-7),Math.max(0,b-7));}
 else if(k.startsWith("train")){let i=Number(k.at(-1)),x=train35(i,a),y=train35(i,b);if(x&&y)html=simLine35(["攻撃力","防御力","体力"][i],x.v,y.v,!x.exact||!y.exact);let t=state.support.gorilla.training||[];if(t.every(known26)){let from=Math.min(...t),copy=[...t];copy[i]=b;let to=Math.min(...copy);html+=powerMetric35("3訓練の最低Lv",from+" → "+to,"連携評価の条件を確認")}}
 else if(k==="boost"){let x=BOOST35.find(r=>r[0]===a),y=BOOST35.find(r=>r[0]===b);if(x&&y)html=simLine35("必要EXP（累計差）",x[1],y[1])+simLine35("体力",x[2],y[2])+simLine35("攻撃力",x[3],y[3])+simLine35("防御力",x[4],y[4]);else html=powerMetric35("数値差分","掲載節目のみ確認","Lv1または25の倍数を選ぶと計算");let unlock=[10,150,300,450].filter(x=>x>a&&x<=b);if(unlock.length)html+=powerMetric35("チップセット解放",unlock.map(x=>"Lv"+x).join(" / "),"ゲーム内条件を確認");}
 else if(k==="drone"){let m=DRONE_MILE35.filter(x=>x[0]>a&&x[0]<=b);html=powerMetric35("Lv",a+" → "+b,"Lv250以降は上限解放研究が必要")+m.map(x=>powerMetric35("Lv"+x[0],x[1],"モデル解放の効果（参考）")).join("")+powerMetric35("本体戦力差分","未確認","公開表の不整合・未掲載値があるため算出しない");let cost=droneCost35(a,b);if(cost)html+=powerMetric35("必要バトルデータ",fmt35(cost[0]),"Lv"+a+" → "+b)+powerMetric35("必要ドローン部品",fmt35(cost[1]),"Lv"+a+" → "+b);else html+=powerMetric35("必要素材","Lv240〜300の範囲で計算","その他のLvは確認元リンクを参照");}
 else if(k.startsWith("focus")){let i=Number(k.at(-1)),h=hero(id),r=h?roster(h):{},same=id==="murphy"||(id==="kimberly"&&i===0);html=powerMetric35("重点強化Lv",a+" → "+b,"専用武装Lv30で解放");if(same){let unit=[4,200,1][i],mil=[1750,42000,150][i];html+=simLine35("全英雄"+EW_FOCUS28[i]+"（参考）",a*unit,b*unit)+simLine35("本人の節目ボーナス（参考）",Math.floor(a/50)*mil,Math.floor(b/50)*mil);}
 else html+=powerMetric35("効果の数値","未確認","英雄ごとの画面表示を優先");let focus=[...(r.focus||[null,null,null])];focus[i]=b;let w=focusWarning28(focus);if(w)html+=powerMetric35("解放条件","要確認",w);if(Number(r.ew)!==30)html+=powerMetric35("専用武装","Lv30が必要","登録値を確認");}
 return '<div class="power-metrics35">'+html+'</div>';
}
function drawSimResult35(){let box=$("sim-result35");if(!box)return;let av=$("sim-before35")?.value,bv=$("sim-after35")?.value;box.innerHTML=simResult35(simKind35,av==null||av===""?null:Number(av),bv==null||bv===""?null:Number(bv),simHero35,$("sim-slot35")?.value||"武器")}
function drawSim35(){let box=$("sim-form35");if(box){box.innerHTML=simForm35();drawSimResult35()}}
function openPower35(name="一軍"){if(SQUADS28.includes(name))powerArmySelected35=name;if($("dialog")?.open)closeModal();modal("戦力・育成分析",'<p class="tiny">登録した数値から自動で更新。部隊の実測、参考効果、試算は別々に表示するよ。</p><div class="power-army-tabs35">'+SQUADS28.map(n=>btn(n,"openPower35('"+n+"')",n===powerArmySelected35?"primary small":"small ghost")).join("")+'</div>'+powerArmyHTML35(powerArmySelected35)+'<div class="power-block35"><h3>次の育成シミュレーション</h3><div id="sim-form35">'+simForm35()+'</div></div><div class="power-block35"><h3>たぬき参謀の育成優先候補</h3><p class="tiny">登録状況と役割からの候補。資源や対戦相手で優先度は変わります。</p>'+priorityHTML35(powerArmySelected35)+'</div>'+powerSources35());drawSimResult35()}
function powerPeek35(){return '<section class="my-panel29 power-peek35"><div class="my-heading29"><div><h2>戦力・育成分析</h2><small>実測値と参考計算を区別</small></div>'+btn("詳しく見る","openPower35()","small primary")+'</div><div class="power-squad-grid35">'+SQUADS28.map(n=>{let a=powerArmy35(n);return '<button class="my-team29" onclick="openPower35(\''+n+'\')"><b>'+n+'</b><strong>'+powerLabel28(a.rec.power)+'</strong><small>英雄 '+(a.sum==null?"未登録":powerLabel28(a.sum/1000000))+' / '+a.known.length+'人</small></button>'}).join("")+'</div><p class="tiny">部隊戦力は実測。英雄合計は登録分のみ。ドローン・ゴリラ・チップ・MR装備の数値、強化前後の比較、育成候補を確認できます。</p></section>'}
const priorPowerProfile35=myProfile29;myProfile29=function(){return powerPeek35()+priorPowerProfile35()};
const priorPowerArmy35=profile28;profile28=function(rec,key){let n=rec.baseSquad||key,p=priorPowerArmy35(rec,key);return p+'<div class="power-block35"><h3>戦力の内訳（登録・参考）</h3>'+powerArmyHTML35(n,rec,true)+(SQUADS28.includes(n)?btn("育成シミュレーション","if($(\'dialog\').open)closeModal();openPower35(\'"+n+"\')","small ghost"):"")+'</div>'};
