"use strict";
// Personal recommendations use registered growth first. Points below are a decision aid, never game power or win probability.
const STRAT_LINKS37=[
 ["scarlett37","Cpt Hedgehog","スカーレットUR昇格とアダム連携","https://cpt-hedge.com/guides/season-3-scarlett-ur-promotion","S3昇格後の連携・対航空向けの戦車混合例。"],
 ["adam37","Cpt Hedgehog","アダム専用武装","https://cpt-hedge.com/guides/season-4-adam-exclusive-weapon","S4の反撃強化・Lv10/30の効果。"],
 ["lucius37","Cpt Hedgehog","ルシウス専用武装","https://cpt-hedge.com/guides/season-4-lucius-exclusive-weapon","エネルギー軽減・シールドの支援。"],
 ["murphy37","Cpt Hedgehog","マーフィー専用武装","https://cpt-hedge.com/guides/season-2-murphy-exclusive-weapon","物理軽減・ダメージ緩和。"],
 ["hybrid37","Cpt Hedgehog","S4混合編成の攻略例","https://cpt-hedge.com/guides/season-4-tactics-cards","4+1カードがあった時期の戦車・航空・ロケランの例。S6以降は別条件。"],
 ["expadam37","プレイヤー検証","S7 世界遠征：戦車・アダム・ルシウス","https://www.reddit.com/r/LastWarMobileGame/comments/1yea5hr/season_7_global_expedition_for_tank_team/","アダム武装Lv20で改善した個人報告。全員に同じ結果を保証しない。"]
];
for(const [id,name,title,url,summary] of STRAT_LINKS37)if(!SOURCES.some(x=>x.id===id))SOURCES.push({id,name,cat:"編成",title,url,summary});
const SPECIAL37=[
 {id:"adasca",label:"対航空特化・アダスカ戦車",ids:["scarlett","murphy","adam","marshall","kimberly"],min:3,type:"戦車",enemy:"航空",src:["scarlett37","adam37","expadam37"],why:"前衛のスカーレットとマーフィーが耐久を支え、後衛アダムの反撃とキンバリーの攻撃・マーシャルの支援を生かす。UR昇格・反撃スキルと防御装備の育成が重要。S7遠征でもアダム混合の改善報告あり（同じ5人・敵航空での検証ではない）。"},
 {id:"lucius-tank",label:"戦車＋ルシウス・エネルギー対策",ids:["murphy","lucius","kimberly","stetmann","marshall"],min:1,type:"戦車",enemy:"航空",src:["lucius37","hybrid37"],why:"ルシウスのエネルギー被ダメ軽減とシールドで前衛を支えながら戦車の火力を維持する。対戦車・対エネルギーにも候補。"},
 {id:"lucius-williams",label:"戦車＋ルシウス・ウィリアムズ耐久型",ids:["murphy","williams","lucius","kimberly","marshall"],min:1,type:"戦車",enemy:"航空",src:["lucius37","expadam37"],why:"火力英雄を一人減らして耐久を試す編成。時間切れなら火力型を比較。実戦報告としてルシウス＋ウィリアムズが挙がる。配置は参考案。"},
 {id:"adam-williams",label:"世界遠征・戦車＋アダム反撃型",ids:["murphy","williams","adam","marshall","kimberly"],min:3,type:"戦車",enemy:"航空",src:["adam37","expadam37"],why:"ルシウスをアダムへ替える遠征改善報告を参考にした耐久・反撃型。武装Lv20は報告例の条件で、必須と断定しない。"},
 {id:"air-murphy",label:"航空＋マーフィー・物理対策",ids:["dva","lucius","murphy","morrison","schuyler"],min:2,type:"航空",enemy:"ロケラン",src:["murphy37","hybrid37"],why:"物理攻撃に対するマーフィーの軽減を活用する例。DVA前衛は特殊配置。ロケラン相手でも全攻撃が物理とは限らないため、攻撃属性と前衛の耐久で判断。"},
 {id:"air-murphy-front",label:"航空＋マーフィー・前衛耐久型",ids:["murphy","lucius","dva","morrison","schuyler"],min:2,type:"航空",enemy:"ロケラン",src:["murphy37","hybrid37"],why:"上記のマーフィー混合の配置違い。マーフィーを前衛に置く試験案。物理対策が必要なときに比較。"},
 {id:"missile-lucius",label:"ロケラン＋ルシウス・エネルギー対策",ids:["lucius","swift","tesla","fiona","adam"],min:1,type:"ロケラン",enemy:"戦車",src:["lucius37","hybrid37"],why:"対戦車でルシウスのエネルギー軽減を使う攻略例。スウィフト前衛は特殊配置。育成・相手の攻撃属性・時間切れを確認。"},
 {id:"missile-lucius-front",label:"ロケラン＋ルシウス・前衛耐久型",ids:["lucius","adam","tesla","fiona","swift"],min:1,type:"ロケラン",enemy:"戦車",src:["lucius37","hybrid37"],why:"混合例の前衛を防御2人にした検証用配置。相手が物理主体なら必ずしも有効ではない。"}
];
const strategyPriorHero37=heroScore,strategyPriorCandidate37=candidate,strategyPriorGenerate37=generate;
const clamp37=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const finite37=x=>x!==null&&x!==undefined&&x!==""&&Number.isFinite(Number(x));
const avg37=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:0;
const sameTeam37=(a,b)=>validTeam26(a)&&validTeam26(b)&&a.every(id=>b.includes(id));
function mainBasis37(ctx){
 if(ctx.mode!=="owned")return null;
 const named=ctx.savedName||ctx.baseSquad;const choices=[...(named?[[named,state.squads[named]?.ids],[named,ctx.current]]:[]),["一軍",state.squads["一軍"]?.ids],["現在の編成",ctx.current]];
 for(let [name,ids] of choices)if(validTeam26(ids)){
  let rec=Object.entries(state.squads).find(([n,r])=>n===name&&r.ids?.join()===ids.join())||Object.entries(state.squads).find(([n,r])=>r.ids?.join()===ids.join());
  return {name:rec?.[0]||name||"現在の編成",ids:[...ids],power:rec?.[1]?.power??null,powerAt:rec?.[1]?.powerAt||""}
 }return null
}
function personalContext37(ctx){
 if(ctx.mode!=="owned")return ctx;
 let b=mainBasis37(ctx);return {...ctx,basis37:b,current:validTeam26(ctx.current)?ctx.current:b?.ids||[],baseSquad:ctx.baseSquad||b?.name||"",_strategy37:true}
}
function scale37(ctx){let a=allHeroes().filter(h=>owned(h)||ctx.basis37?.ids.includes(h.id)).map(h=>Number(roster(h).power)).filter(n=>n>0).sort((a,b)=>b-a).slice(0,5);return Math.max(1,avg37(a)||8)}
function personalHero37(h,ctx){
 let r=roster(h),season=Number(ctx.season||7),items=[],push=(n,v,max,w)=>items.push({n,v:finite37(v)?Number(v):null,max,w});
 push("レベル",r.level>0?r.level:null,175,12);push("星",r.stars,5,19);
 const sw=h.role==="防御"?[6,12,12]:h.role==="支援"?[5,15,10]:[10,13,7];
 for(let i=0;i<3;i++)push(["通常攻撃","戦術スキル","パッシブ"][i],r.skills?.[i],40,sw[i]);
 if(finite37(r.skills?.[3]))push("第4スキル",r.skills[3],40,4);
 const gw=h.role==="防御"?[3,3,8,8]:h.role==="攻撃"?[8,8,3,3]:[5.5,5.5,5.5,5.5];
 for(let i=0;i<4;i++){let lv=r.gear?.[i],st=r.gearStars?.[i],step=r.gearSteps?.[i];push(GEAR_SLOTS[i]+"Lv",lv,40,gw[i]*.6);push(GEAR_SLOTS[i]+"昇格",finite37(st)?clamp37(Number(st)+(finite37(step)&&Number(st)<5?Number(step)/4:0),0,5):finite37(lv)&&Number(lv)<40?0:null,5,gw[i]*.4)}
 if(h.ew&&h.ew<=season||Number(r.ew)>0&&(!h.ew||h.ew<=season)){push("専用武装",r.ew,30,15);if(Number(r.ew)>=30)for(let i=0;i<3;i++)push(["武装・攻撃","武装・体力","武装・防御"][i],r.focus?.[i],300,3)}
 if(h.awake&&h.awake<=season){push("覚醒",r.awakened===true||Number(r.aw)>0?1:r.awakened===false?0:null,1,4);push("覚醒★",r.awakened===false&&!Number(r.aw)?0:r.aw,5,6)}
 let tot=items.reduce((s,x)=>s+x.w,0),known=items.filter(x=>x.v!==null),coverage=known.reduce((s,x)=>s+x.w,0)/tot,development=known.reduce((s,x)=>s+x.w*clamp37(x.v/x.max),0)/tot;
 // Actual measured hero combat power is not the same as squad power. Use it as the anchor when present; no double-adding equipment.
 let power=Number(r.power)>0?Number(r.power):null,rel=power===null?null:clamp37(power/(ctx._scale37||scale37(ctx)),0,1.8);
 let rarity=effectiveRarity(h)==="UR"&&(!h.promo||h.promo<=season)?1:effectiveRarity(h)==="SR"?.65:.82;
 let strength=power!==null?100*(.66*rel+.34*development):100*development*rarity*.84;
 let expertise=growthTypeScore26(h,ctx);strength*=1+clamp37(expertise/100,0,.08);
 return {h,r,power,rel,development,coverage,points:strength,missing:items.filter(x=>x.v===null).map(x=>x.n),items,owned:owned(h)};
}
const _strategyCache37=new WeakMap();
function cacheHero37(h,ctx){let c=_strategyCache37.get(ctx);if(!c){c=new Map();_strategyCache37.set(ctx,c)}if(!c.has(h.id))c.set(h.id,personalHero37(h,{...ctx,_scale37:ctx._scale37||scale37(ctx)}));return c.get(h.id)}
heroScore=function(h,ctx){
 if(ctx.mode!=="owned"||!ctx._strategy37)return strategyPriorHero37(h,ctx);
 let m=cacheHero37(h,ctx),saved=m.points;
 if(isWanted(ctx.event))saved*=h.role==="攻撃"?1.18:h.role==="防御"?.73:1.04;
 return saved
};
function specialFor37(ids,ctx){return SPECIAL37.filter(p=>p.min<=Number(ctx.season||7)&&sameTeam37(p.ids,ids))}
function synergy37(ids,ctx,ms){
 if(isWanted(ctx.event)||isCrystal(ctx.event))return {value:0,notes:[]};
 const get=id=>ms.find(x=>x.h.id===id),a=get("adam"),s=get("scarlett"),l=get("lucius"),m=get("murphy"),notes=[];let value=0;
 let enemy=ctx.enemy,damage=ctx.enemyDamage;
 if(a&&s&&Number(ctx.season)>=3){
  let promoted=effectiveRarity(s.h)==="UR",skill=Math.min(Number(a.r.skills?.[1]||0),Number(a.r.skills?.[2]||0)),star=Number(a.r.stars||0),ew=Number(a.r.ew||0);
  notes.push("アダスカ連携："+(promoted?"スカーレットUR":"スカーレットUR昇格を確認")+"／アダム武装 "+(finite37(a.r.ew)?"Lv"+ew:"未登録")+"・戦術/パッシブ "+(finite37(a.r.skills?.[1])&&finite37(a.r.skills?.[2])?"Lv"+a.r.skills[1]+"/"+a.r.skills[2]:"未登録"));
  if(promoted&&star>=4&&skill>=20&&a.coverage>=.48&&s.coverage>=.48){value+=(enemy==="航空"?.045:.018)*(Number(ctx.season)>=4&&ew>=10?1:.65);if(Number(ctx.season)>=4&&ew>=20)notes.push("武装Lv20以上（S7遠征のプレイヤー改善報告と同じ武装水準）");}
  else notes.push("連携は候補。昇格・星・技能の未確認または不足があるため、特化加点を抑制。");
 }
 if(l){let lvl=Number(l.r.skills?.[1]||0);if(damage==="エネルギー"||enemy==="戦車"||enemy==="航空"){notes.push("ルシウス：エネルギー軽減・盾支援。実際の攻撃属性と発動を確認。");if(lvl>=20&&Number(l.r.stars)>=4)value+=.025*(Number(l.r.ew)>=10?1:.6)}}
 if(m&&damage==="物理"){notes.push("マーフィー：物理軽減の候補。");if(Number(m.r.skills?.[1])>=20)value+=.025}
 return {value:Math.min(.065,value),notes}
}
candidate=function(ids,ctx,label){
 if(ctx.mode!=="owned"||!ctx._strategy37)return strategyPriorCandidate37(ids,ctx,label);
 const hs=ids.map(hero),counts=squadCounts(ids),unfav=!isWanted(ctx.event)&&!isCrystal(ctx.event)?hs.filter(h=>COUNTER[h.type]===ctx.enemy).length:0,fav=!isWanted(ctx.event)&&!isCrystal(ctx.event)?hs.filter(h=>h.type===COUNTER[ctx.enemy]).length:0,dominant=TYPES.slice().sort((a,b)=>counts[b]-counts[a])[0],{n:same,boost:formation,hybrid}=effectiveFormation(ids,ctx);
 const ms=hs.map(h=>cacheHero37(h,ctx)),total=ms.reduce((s,m)=>s+m.points,0),coverage=avg37(ms.map(m=>m.coverage)),powers=ms.filter(m=>m.power!==null),powerSum=powers.reduce((s,m)=>s+m.power,0),sy=synergy37(ids,ctx,ms);
 // Tactical advantages are intentionally bounded; a large development deficit cannot be masked by type advantage.
 let tactic=(formation-15)*.0025+(fav-unfav)*.014+sy.value;
 const applicable=h=>h.tags||[],share=t=>hs.filter(h=>applicable(h).includes(t)).length/5;
 if(ctx.focus&&ctx.focus!=="未設定")tactic+=.025*share(ctx.focus==="耐久"?"軽減":ctx.focus);
 if(["火力不足","時間切れ"].includes(ctx.issue))tactic+=.025*Math.max(share("瞬間火力"),share("継続火力"),share("攻撃バフ"));
 if(["前衛が早く倒れる","後衛が先に倒れる"].includes(ctx.issue))tactic+=.025*Math.max(share("軽減"),share("挑発"),share("妨害"));
 if(groupsFor(ctx.event)==="pve")tactic+=.025*share("対モンスター");
 if(isWanted(ctx.event)){tactic=(hs.filter(h=>h.type===favored(ctx.event)).length-2)*.035+hs.filter(h=>h.role==="攻撃").length*.02-hs.filter(h=>h.role==="防御").length*.04}
 else if(isCrystal(ctx.event)){tactic+=(same===5?.06:-.2)}
 else {let front=hs.slice(0,2).filter(h=>h.role==="防御").length,attack=hs.slice(2).filter(h=>h.role==="攻撃").length;tactic+=(front-2)*.035+(attack===0?-.045:0)}
 if(ctx.useDrone&&typeof pickDroneChips==="function"){let chip=pickDroneChips(ids,ctx.event,ctx.baseSquad||"");tactic+=clamp37(chip.reduce((s,x)=>s+(Number(x.chipScore)||0),0)/1000,0,.025)}
 let mult=clamp37(1+tactic,.83,1.15);
 let c={ids,hs,dominant,same,formation,hybrid,fav,unfav,label,score:total*mult,personal37:{total,coverage,powerSum,powerCount:powers.length,mult,ms,notes:sy.notes,provisional:ms.some(m=>m.power===null&&m.coverage<.65)||coverage<.55}};
 return c
};
function matches37(c,ctx){return (!ctx.type||ctx.type==="自動"||ctx.type===c.dominant)&&!(ctx.mix==="mono"&&c.same!==5)&&!(ctx.mix==="mixed"&&c.same===5)&&!(isCrystal(ctx.event)&&c.same!==5)&&!(ctx.locked||[]).some((id,i)=>id&&c.ids[i]!==id)}
function sourceCandidate37(p,ctx){if((p.min>Number(ctx.season||7))||isWanted(ctx.event)||isCrystal(ctx.event))return null;if(p.id==="adam-williams"&&ctx.event!=="世界遠征")return null;
 if(p.ids.some(id=>!hero(id)||ctx.mode==="owned"&&!owned(hero(id))&&!ctx.basis37?.ids.includes(id)))return null;
 let ids=p.ids.slice();if((ctx.locked||[]).some((x,i)=>x&&x!==ids[i]))return null;
 let c=candidate(ids,ctx,p.label);if(!matches37(c,ctx))return null;
 c.special37=p.id;c.why=p.why;c.src=p.src[0];c.sources37=p.src;c.target37=p.enemy;return c
}
function generate37(ctx){
 let ref=ctx.mode!=="owned",x=ref?{...ctx}:personalContext37(ctx);if(!ref){x._scale37=scale37(x);x.savedCurrentAllowed=!!x.basis37}
 let raw=strategyPriorGenerate37(x);
 if(!ref&&x.mix!=="mixed"&&!isCrystal(x.event)&&(!x.type||x.type==="自動"))for(let t of TYPES){if(!raw.some(c=>c.same===5&&c.dominant===t)){let mono=strategyPriorGenerate37({...x,type:t,mix:"mono"});if(mono[0])raw.push(mono[0])}}
 let b=x.basis37,base=b?candidate(b.ids,x,b.name+"・現在の登録編成"):null;
 if(base){base.isBaseline37=true;base.baselineName37=b.name;base.filtered37=!matches37(base,x);base.why="今の登録編成をそのまま比較。変更の必要がなければ現編成を優先。"}
 let extras=SPECIAL37.filter(p=>p.enemy===x.enemy||p.type===(base?.dominant||x.type)||x.enemy==="不明"&&(p.type===base?.dominant||x.type==="自動")).map(p=>sourceCandidate37(p,x)).filter(Boolean);
 let keyed=new Map();for(let c of [...raw,...extras,...(base?[base]:[])]){let k=c.ids.join();let old=keyed.get(k);if(!old||c.isBaseline37||c.special37)keyed.set(k,c)}
 let rank=c=>c.filtered37?2:base&&!base.filtered37&&!base.personal37?.provisional&&!c.isBaseline37&&(c.personal37?.provisional||c.personal37.total<base.personal37.total*.85)?1:0;let cmpRank=(a,b)=>rank(a)-rank(b)||(Math.abs(b.score-a.score)<.0001?(b.isBaseline37?1:0)-(a.isBaseline37?1:0):b.score-a.score);let sorted=[...keyed.values()].sort(cmpRank);
 let eligible=sorted.filter(c=>!c.filtered37),top=eligible.slice(0,4),needed=[base,...(!ref?TYPES.map(t=>eligible.find(c=>c.same===5&&c.dominant===t)).filter(Boolean):[]),...extras.filter(c=>c.target37===x.enemy&&(!base||c.dominant===base.dominant||x.type!=="自動")).sort((a,b)=>b.score-a.score).slice(0,4)];
 for(let c of needed){if(!c)continue;let found=keyed.get(c.ids.join());if(!top.some(o=>o.ids.join()===found.ids.join()))top.push(found)}
 if(!top.length)top=sorted.slice(0,6);
 top.sort(cmpRank);
 if(!ref){const cmp=base?.personal37;for(let c of top){let p=c.personal37;c.basis37=b;c.baseMetrics37=cmp;c.delta37=cmp&&cmp.total>0?(p.total/cmp.total-1)*100:null;c.swap37=b?b.ids.filter(id=>!c.ids.includes(id)).length:null;if(c.isBaseline37)c.status37="現在の編成";else if(p.provisional)c.status37="育成情報不足・要確認";else if(c.delta37!==null&&c.delta37<=-15)c.status37="育成差あり・現編成優先";else if(base&&c.score<base.score)c.status37="比較候補・現編成優先";else c.status37="実戦検証候補"}}
 return top
}
generate=function(ctx){return generate37(ctx)};
function personalGuideDefaults37(){return allHeroes().filter(owned).length>=5||validTeam26(state.squads["一軍"]?.ids)}
if(personalGuideDefaults37()){buildForm.mode="owned";expForm.mode="owned"}
const oldGuideCtx37=getGuideContext;getGuideContext=function(){return personalContext37(oldGuideCtx37())};
const oldGenerateSaved37=savedResults27;
savedResults27=function(c){
 if(c.mode!=="owned")return oldGenerateSaved37(c);
 let x=personalContext37(c);x._scale37=scale37(x);
 let out=oldGenerateSaved37(x),base=out[0],b=mainBasis37(x);
 if(!base)return out;
 if(c.savedAction!=="keep"){let extra=generate37(x).filter(o=>o.swap37!==null&&o.swap37<=2);for(let o of extra)if(!out.some(a=>a.ids.join()===o.ids.join()))out.push(o)}
 for(let o of out){o.basis37=b;o.baseMetrics37=base.personal37;o.isBaseline37=o===base;o.delta37=base.personal37.total>0?(o.personal37.total/base.personal37.total-1)*100:null;o.swap37=b?b.ids.filter(id=>!o.ids.includes(id)).length:null;o.status37=o===base?"現在の編成":o.personal37.provisional?"育成情報不足・要確認":o.delta37<=-15?"育成差あり・現編成優先":c.savedAction==="keep"?"配置変更候補":o.score<base.score?"比較候補・現編成優先":"実戦検証候補";}
 return [base,...out.slice(1).sort((a,b)=>b.score-a.score).slice(0,7)]
};
function formatPower37(p){return p.toLocaleString("ja-JP",{maximumFractionDigits:2})+"M"}
function fmtGrowth37(v){return finite37(v)?String(v):"未"}
function candidatePanel37(c,ctx){
 let p=c.personal37;
 if(!p)return '<div class="callout info"><b>参考編成・実育成は未評価</b><p>所持英雄モードへ切り替えると、登録した一軍との育成差を比較できます。</p>'+btn("登録済み英雄で診断","usePersonal37()","small primary")+'</div>'+(c.special37?specialLinks37(c):"");
 let b=c.basis37,cp=c.baseMetrics37,delta=c.delta37,removed=b?.ids.filter(id=>!c.ids.includes(id))||[],added=b?c.ids.filter(id=>!b.ids.includes(id)):[];
 let status=c.status37||"育成・相性を比較",weak=!!b&&delta!==null&&delta<=-15;
 let html='<section class="strategy37"><div class="rowbetween"><b>'+E(c.special37?"不利相手への特化候補":"登録育成に基づく比較")+'</b>'+tag(status,weak?"gray":"gold")+'</div>';
 html+='<div class="strat-metrics37"><div><small>英雄戦力・登録分</small><b>'+(p.powerCount?formatPower37(p.powerSum):"未登録")+'</b><small>'+p.powerCount+'/5人（部隊戦力ではない）</small></div><div><small>育成情報の入力率</small><b>'+Math.round(p.coverage*100)+'%</b><small>武装・覚醒・技能・装備など</small></div>';
 if(b){html+='<div><small>'+E(b.name)+'の部隊実測戦力</small><b>'+(Number(b.power)>0?formatPower37(Number(b.power)):"未登録")+'</b><small>記録値のみ・候補の戦力とは別</small></div><div><small>'+E(b.name)+'との育成比較</small><b>'+(!finite37(delta)?"比較不可":(delta>0?"+":"")+Math.round(delta)+"%")+'</b><small>独自指数・戦力差／勝率ではない</small></div>'}
 html+='</div>';
 if(b&&cp){let msg=c.isBaseline37?(c.filtered37?"今指定した診断条件の対象外ですが、比較用に表示しています。":"基準として今の5人を表示。"):weak?"育成差が大きいため、兵種相性だけで入れ替えるのはおすすめしません。":p.provisional?"未登録項目が多く、戦力が足りるか未判定。登録後に比較してください。":c.score>=cp.total*(cp.mult||1)?"育成と相性を比較した試行候補。実戦結果を確認。":"現編成の方が比較指数が高いです。特化編成は検証用。";
 html+='<p class="callout '+(weak?"":"info")+'">'+E(msg)+'</p>';if(cp.powerCount===5&&p.powerCount===5)html+='<p class="tiny">英雄戦力合計（5人実測）：'+formatPower37(cp.powerSum)+' → '+formatPower37(p.powerSum)+'（装備等を重複加算しない）</p>';if(removed.length)html+='<p><b>入替 '+removed.length+'人</b>　外す：'+E(removed.map(id=>hero(id).name).join("・"))+'／入れる：'+E(added.map(id=>hero(id).name).join("・"))+'</p>'}
 html+='<details class="guide-optional" '+(c.special37||weak?"open":"")+'><summary>5人の育成・不足項目を確認</summary><div class="strat-hero37">'+p.ms.map(m=>{let r=m.r,skills=Array.from({length:4},(_,i)=>fmtGrowth37(r.skills?.[i])).join("/"),gear=Array.from({length:4},(_,i)=>fmtGrowth37(r.gear?.[i])+(finite37(r.gearStars?.[i])?"★"+r.gearStars[i]:"")).join(" / ");return '<div class="strat-row37">'+heroThumb(m.h,"small-thumb")+'<div><b>'+E(m.h.name)+'</b> <small>'+E(m.power===null?"戦力未登録":formatPower37(m.power))+'</small><p class="tiny">Lv'+fmtGrowth37(r.level)+' · ★'+fmtGrowth37(r.stars)+' ｜武装 '+fmtGrowth37(r.ew)+' ｜覚醒 '+(r.awakened===true?"★"+fmtGrowth37(r.aw):r.awakened===false?"未覚醒":"未確認")+'</p><p class="tiny">技能 '+E(skills)+' · 装備 '+E(gear)+'</p>'+(Number(r.ew)>=30?'<p class="tiny">武装重点（攻・体・防）：'+E((r.focus||[]).map(fmtGrowth37).join('/'))+'</p>':'')+(m.missing.length?'<small class="tiny">未登録：'+E(m.missing.slice(0,4).join("、"))+(m.missing.length>4?" ほか":"")+'</small>':"")+'</div>'+btn("育成入力","editHero(\''+m.h.id+'\')","small")+'</div>'}).join("")+'</div></details>';
 if(p.notes.length)html+='<ul class="tiny">'+p.notes.map(n=>'<li>'+E(n)+'</li>').join("")+'</ul>';
 if(c.special37)html+=specialLinks37(c);
 html+='<p class="tiny">育成を主評価、兵種相性・役割・連携は補正。未入力をMAX扱いしません。ゲーム内の勝率・部隊戦力の算出ではありません。</p></section>';return html
}
function specialLinks37(c){return '<div class="callout info"><b>特化編成の根拠</b><p>'+E(c.why||"")+'</p><p class="tiny">'+(c.sources37||[]).map(id=>{let s=source(id);return s?'<a href="'+E(s.url)+'" target="_blank" rel="noopener">'+E(s.title)+'</a>':""}).filter(Boolean).join(" · ")+'</p><p class="tiny">S4〜5の4+1カード事例と、S6〜7の条件を区別。世界遠征への適用は実戦で確認。</p></div>'}
function usePersonal37(){if(page==="guide"){quickGuide.mode="owned";runQuickGuide()}else{if(page==="exp")expForm.mode="owned";else buildForm.mode="owned";render();updateCandidates()}}
const priorStrategyResult37=newResultCard;newResultCard=function(c,i,ctx){let h=priorStrategyResult37(c,i,ctx);return h.replace('<div class="listline"><b>作戦メモ</b>',candidatePanel37(c,ctx)+'<div class="listline"><b>作戦メモ</b>')};
const priorStrategyGuide37=guideResultCard;guideResultCard=function(c,i,ctx){let h=priorStrategyGuide37(c,i,ctx);return h.replace('<h3 class="section">なぜこの編成？</h3>',candidatePanel37(c,ctx)+'<h3 class="section">なぜこの編成？</h3>')};
function mainHint37(ctx){let b=mainBasis37(ctx);return '<div class="callout info"><b>'+E(b?b.name+"を比較基準にする":"育成を優先する編成診断")+'</b><p class="tiny">'+E(b?b.ids.map(id=>hero(id).name).join("・"):"英雄の育成と一軍を登録すると、今の編成より育成の劣る候補を識別できます。")+'</p><div class="btnrow">'+btn("登録育成で比較","usePersonal37()","small primary")+btn("一軍を登録・確認","profileOpenRoster29('formations','一軍')","small")+'</div></div>'}
const priorStrategyExp37=exp;exp=function(){return priorStrategyExp37().replace('<h2>遠征条件</h2>','<h2>遠征条件</h2>'+mainHint37({...expForm,mode:"owned"}))};
const priorStrategyBuild37=build;build=function(){return priorStrategyBuild37().replace('<h2>現在の編成・希望英雄</h2>','<h2>現在の編成・希望英雄</h2>'+mainHint37({...buildForm,mode:"owned"}))};
const oldPresetDisplay37=presetDisplay;
presetDisplay=function(s,event){let h=oldPresetDisplay37(s,event);if(isWanted(event)||isCrystal(event))return h;let rows=SPECIAL37.filter(p=>p.min<=Number(s)&&(!["adam-williams","lucius-williams"].includes(p.id)||event==="世界遠征"));return '<h3 class="section">苦手兵種に対する特化編成・検証例</h3><p class="tiny">登録育成で診断すると今の一軍と比較できます。未育成の英雄に無理に変更する必要はありません。</p><div class="grid2">'+rows.map(p=>'<article class="panel"><b>'+E(p.label)+'</b><p class="tiny">主兵種：'+E(p.type)+' ／ 対象：'+E(p.enemy)+'</p>'+lineup(p.ids)+specialLinks37({why:p.why,sources37:p.src})+'</article>').join("")+'</div><h3 class="section">その他の公開編成例</h3>'+h};
render();
