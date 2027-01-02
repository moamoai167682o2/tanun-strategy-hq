"use strict";
// v3.1: roster viewing preferences are independent of the saved growth data.
const rosterSorts31=[["power","戦力順"],["level","レベル順"],["stars","星順"],["ew","武装順"],["aw","覚醒順"],["skills","スキル順"],["gear","装備順"]];
const rosterViews31=[["overview","概要"],["power","戦力"],["level","レベル・星"],["ew","専用武装"],["aw","覚醒"],["skills","スキル"],["gear","装備"]];
let rosterUI31={rank:"すべて",type:"すべて",role:"すべて",status:"all",view:"overview",sort:"power",dir:"desc",layout:"cards",query:""};
const numeric31=v=>known26(v)&&Number.isFinite(Number(v))?Number(v):null;
const positive31=v=>numeric31(v)>0?Number(v):null;
function rawPower31(v){return positive31(v)===null?null:Math.round(Number(v)*1000000)}
function parseRawPower31(s){let raw=String(s??"").normalize("NFKC").trim().replace(/[\s,]/g,"");if(!raw)return null;if(!/^\d+$/.test(raw)||!Number.isSafeInteger(Number(raw))||Number(raw)<1||Number(raw)>1000000000000)throw Error("英雄戦力はゲームに表示された1〜1兆の整数で入力してください");return Number(raw)/1000000}
function heroPowerInput31(id,v){return field("英雄戦力（数値）・任意",'<div class="power-input31">'+input(id,rawPower31(v)??"","例：11954807","text",'inputmode="numeric" maxlength="19" oninput="previewHeroPower31(this.value)" autocomplete="off"')+'<small id="hero-power-preview31" aria-live="polite">'+(rawPower31(v)!==null?E(rawPower31(v).toLocaleString("ja-JP")+"（"+Number(v).toLocaleString("ja-JP",{maximumFractionDigits:6})+"M）"):"ゲームの数字をそのまま入力")+'</small></div>')}
function previewHeroPower31(value){let el=$("hero-power-preview31");if(!el)return;try{let m=parseRawPower31(value);el.textContent=m===null?"ゲームの数字をそのまま入力":rawPower31(m).toLocaleString("ja-JP")+"（約 "+m.toLocaleString("ja-JP",{maximumFractionDigits:3})+"M）"}catch(e){el.textContent=e.message}}
function sumKnown31(arr,n){let values=Array.from({length:n},(_,i)=>numeric31(arr?.[i])).filter(v=>v!==null);return {value:values.length?values.reduce((a,b)=>a+b,0):null,count:values.length,total:n}}
function awakenKnown31(r){return r.awakened===true||r.awakened===false||numeric31(r.aw)>0}
function weaponRelevant31(h,r){return Number(h.ew)>0||Number(r.ew)>0||r.focus?.some(x=>Number(x)>0)}
function awakenRelevant31(h,r){return Number(h.awake)>0||r.awakened===true||Number(r.aw)>0}
function growthStatus31(h){let r=roster(h),fields=[["英雄Lv",positive31(r.level)!==null],["星",numeric31(r.stars)!==null],["戦力",positive31(r.power)!==null]];
 // Completion describes the checklist, NOT maxed-out growth. Fourth skill and promotion substeps are optional.
 fields.push(["基本3スキル",sumKnown31(r.skills,3).count===3],["4装備Lv",sumKnown31(r.gear,4).count===4],["4装備昇格",Array.from({length:4},(_,i)=>numeric31(r.gearStars?.[i])!==null||numeric31(r.gear?.[i])!==null&&Number(r.gear[i])<40).every(Boolean)]);
 if(weaponRelevant31(h,r))fields.push(["専用武装",numeric31(r.ew)!==null]);
 if(awakenRelevant31(h,r))fields.push(["覚醒",awakenKnown31(r)]);
 let done=fields.filter(x=>x[1]).length,hasAny=positive31(r.level)!==null||numeric31(r.stars)!==null||positive31(r.power)!==null||numeric31(r.ew)!==null||awakenKnown31(r)||[r.skills,r.gear,r.gearStars,r.focus].some(a=>Array.isArray(a)&&a.some(x=>numeric31(x)!==null));
 let code=!owned(h)?"none":done===fields.length?"complete":hasAny?"partial":"owned";
 return {code,label:{none:"未登録",owned:"所持のみ登録",partial:"一部入力済",complete:"入力完了"}[code],done,total:fields.length,missing:fields.filter(x=>!x[1]).map(x=>x[0])}
}
function rankClass31(h){return effectiveRarity(h)==="UR"?"ur31":effectiveRarity(h)==="SSR"?"ssr31":"sr31"}
function sortMetrics31(h,key){let r=roster(h);switch(key){
 case "power":return [positive31(r.power)];
 case "level":return [positive31(r.level)];
 case "stars":return [numeric31(r.stars)];
 case "ew":return [numeric31(r.ew),sumKnown31(r.focus,3).value];
 case "aw":return [awakenKnown31(r)?(r.awakened||Number(r.aw)>0?1+(Number(r.aw)||0):0):null];
 case "skills":{let a=sumKnown31(r.skills,4);return [a.value,a.count]}
 case "gear":{let a=Array.from({length:4},(_,i)=>{let lv=numeric31(r.gear?.[i]),s=numeric31(r.gearStars?.[i]),step=numeric31(r.gearSteps?.[i]);return lv===null&&s===null&&step===null?null:(lv||0)+5*(s||0)+(step||0)}).filter(x=>x!==null);return [a.length?a.reduce((x,y)=>x+y,0):null,a.length]}
 default:return [null]}}
function compareHero31(a,b){let av=sortMetrics31(a,rosterUI31.sort),bv=sortMetrics31(b,rosterUI31.sort),dir=rosterUI31.dir==="asc"?1:-1;for(let i=0;i<Math.max(av.length,bv.length);i++){let x=av[i]??null,y=bv[i]??null;if(x===null&&y!==null)return 1;if(y===null&&x!==null)return -1;if(x!==null&&y!==null&&x!==y)return dir*(x-y)}
 return (owned(b)?1:0)-(owned(a)?1:0)||a.name.localeCompare(b.name,"ja")}
function filteredRoster31(){let f=rosterUI31,q=f.query.trim().toLowerCase();return allHeroes().filter(h=>{let status=growthStatus31(h).code;return (f.rank==="すべて"||effectiveRarity(h)===f.rank)&&(f.type==="すべて"||h.type===f.type)&&(f.role==="すべて"||h.role===f.role)&&(f.status==="all"||f.status==="owned"&&owned(h)||f.status==="needs"&&["partial","owned"].includes(status)||f.status==="partial"&&status==="partial"||f.status==="ownedonly"&&status==="owned"||f.status==="complete"&&status==="complete"||f.status==="none"&&status==="none")&&(!q||[h.name,h.en].some(v=>String(v??"").toLowerCase().includes(q))) }).sort(compareHero31)}
function rosterSet31(k,v){if(k in rosterUI31)rosterUI31[k]=v;let pos=window.scrollY;render();window.scrollTo(0,pos)}
function rosterSearch31(v){rosterUI31.query=v;let el=$("roster-results31");if(el)el.innerHTML=rosterResults31()}
function rosterReset31(){rosterUI31={...rosterUI31,rank:"すべて",type:"すべて",role:"すべて",status:"all",query:""};render()}
function rosterOption31(id,label,key,opts){return '<label class="roster-field31"><span>'+E(label)+'</span><select id="'+id+'" onchange="rosterSet31(\''+key+'\',this.value)">'+opts.map(([v,l])=>'<option value="'+E(v)+'" '+(rosterUI31[key]===v?"selected":"")+'>'+E(l)+'</option>').join("")+'</select></label>'}
function valueLv31(v){return numeric31(v)===null?"—":"Lv."+Number(v)}
function awLabel31(r){return !awakenKnown31(r)?"未入力":r.awakened||Number(r.aw)>0?(Number(r.aw)>0?"★"+r.aw:"解放済み・星なし"):"未覚醒"}
function levelLabel31(r){return positive31(r.level)===null?"未入力":"Lv."+r.level+(Number(r.level)===175?" MAX":"")}
function starLabel31(r){return numeric31(r.stars)===null?"未入力":"★"+r.stars+(Number(r.stars)===5?" MAX":"")}
function ewLabel31(r){return numeric31(r.ew)===null?"未入力":Number(r.ew)===0?"未解放":"Lv."+r.ew}
function powerText31(r){return rawPower31(r.power)===null?"未入力":rawPower31(r.power).toLocaleString("ja-JP")}
function gearLevelLabel31(r,i){let lv=numeric31(r.gear?.[i]),s=numeric31(r.gearStars?.[i]);return (lv===null?"Lv.—":"Lv."+lv)+" · "+(s===null?(lv!==null&&lv<40?"昇格なし":"昇格未入力"):s===5?"赤 MAX":s===0?"昇格なし":"黄"+s)}
function stat31(label,value){return '<div class="roster-stat31"><small>'+E(label)+'</small><b>'+E(value)+'</b></div>'}
function metricView31(h){let r=roster(h),s=sumKnown31(r.skills,4),g=sumKnown31(r.gear,4),m=rosterUI31.view;
 if(m==="power")return '<div class="roster-power31"><small>英雄戦力</small><strong>'+E(powerText31(r))+'</strong>'+(rawPower31(r.power)!==null?'<small>約 '+E(Number(r.power).toLocaleString("ja-JP",{maximumFractionDigits:3}))+'M</small>':"")+'</div>';
 if(m==="level")return '<div class="roster-metrics31">'+stat31("英雄レベル",levelLabel31(r))+stat31("星",starLabel31(r))+'</div>';
 if(m==="ew")return '<div class="roster-power31"><small>専用武装</small><strong>'+E(ewLabel31(r))+'</strong></div><div class="roster-metrics31 three31">'+EW_FOCUS28.map((n,i)=>stat31(n,valueLv31(r.focus?.[i]))).join("")+'</div>';
 if(m==="aw")return '<div class="roster-power31"><small>覚醒</small><strong>'+E(awLabel31(r))+'</strong></div>';
 if(m==="skills")return '<div class="roster-sum31">登録Lv合計 <b>'+E(s.value??"—")+'</b> <small>('+s.count+'/4)</small></div><div class="roster-metrics31">'+["通常攻撃","戦術スキル","パッシブ","熟練・覚醒"].map((n,i)=>stat31(n,valueLv31(r.skills?.[i]))).join("")+'</div>';
 if(m==="gear")return '<div class="roster-equip31">'+GEAR_SLOTS.map((n,i)=>'<div><span>'+E(n)+'</span><b>'+E(gearLevelLabel31(r,i))+'</b>'+(numeric31(r.gearSteps?.[i])>0?'<small>途中 '+E(r.gearSteps[i])+'/4</small>':"")+'</div>').join("")+'</div>';
 return '<div class="roster-power31"><small>英雄戦力</small><strong>'+E(powerText31(r))+'</strong></div><div class="roster-metrics31">'+stat31("レベル",levelLabel31(r))+stat31("星",starLabel31(r))+stat31("専用武装",ewLabel31(r))+stat31("覚醒",awLabel31(r))+stat31("スキル",s.count?s.value+" Lv（"+s.count+"/4）":"未入力")+stat31("装備",g.count?g.count+"/4 Lv登録":"未入力")+'</div>'
}
function rosterHeroCard31(h){let st=growthStatus31(h),r=roster(h);return '<button class="roster-hero31 '+rankClass31(h)+'" type="button" onclick="editHero(\''+E(h.id)+'\')" aria-label="'+E(h.name+"・"+st.label+"・育成状況を編集")+'"><div class="roster-card-head31">'+heroThumb(h,"roster-portrait31")+'<div class="roster-identity31"><div class="roster-name31"><b>'+E(h.name)+'</b><span class="rarity31">'+E(effectiveRarity(h))+'</span></div><div>'+typeTag(h.type)+tag(h.role)+'</div><span class="roster-status31 '+st.code+'">'+st.label+'</span></div></div><div class="roster-card-data31">'+metricView31(h)+'</div><div class="roster-card-foot31"><span>'+E(st.code==="none"?"所持・育成を登録":st.code==="complete"?"主要項目 "+st.done+"/"+st.total+" 入力済み":st.code==="owned"?"育成データ未入力":"主要項目 "+st.done+"/"+st.total)+'</span><span class="roster-edit31">編集</span></div></button>'}
const sortHelp31={power:"英雄戦力の実測値",level:"英雄レベル",stars:"英雄の星",ew:"専用武装Lv → 重点強化3項目の登録Lv合計",aw:"覚醒の解放・星",skills:"4スキルの登録Lv合計（未入力は合計に含めない）",gear:"4装備の基本Lv＋昇格1段階につき5＋途中強化回数の合計（比較用。戦力とは異なります）"};
function rosterResults31(){let a=filteredRoster31(),f=rosterUI31;return '<div class="roster-results-head31"><b>'+a.length+'人表示</b><span>'+E(rosterSorts31.find(x=>x[0]===f.sort)[1])+' · '+(f.dir==="desc"?"高い順":"低い順")+'</span></div><p class="roster-sort-help31">'+E(sortHelp31[f.sort])+'。未入力は最後に表示。</p><div class="roster-cards31 '+(f.layout==="compact"?"compact31":"")+'">'+(a.length?a.map(rosterHeroCard31).join(""):'<div class="empty">条件に一致する英雄はいません。<br><button class="btn small ghost" onclick="rosterReset31()">絞り込みを解除</button></div>')+'</div>'}
function rosterPageContent31(){let a=allHeroes(),stats={complete:0,partial:0,owned:0,none:0};a.forEach(h=>stats[growthStatus31(h).code]++);let f=rosterUI31;
 return '<section class="panel roster-control31"><div class="roster-heading31"><div><h2>私の英雄</h2><p class="tiny">所持 '+(a.length-stats.none)+' / '+a.length+'人</p></div><button class="btn small ghost" onclick="bulkRoster()">主力UR15人を一括登録</button></div><div class="roster-counts31">'+[["complete","入力完了"],["partial","一部入力済"],["owned","所持のみ"],["none","未登録"]].map(([k,n])=>'<button class="roster-count31 '+k+'" onclick="rosterSet31(\'status\',\''+({complete:"complete",partial:"partial",owned:"ownedonly",none:"none"}[k])+'\')"><b>'+stats[k]+'</b><small>'+n+'</small></button>').join("")+'</div><div class="roster-actions31">'+btn("まとめて入力","bulkOpen27('heroes')","primary small")+scanButton30("hero")+'</div><div class="rank-tabs31" aria-label="レア度">'+["すべて","UR","SSR","SR"].map(n=>'<button class="'+(f.rank===n?"chosen":"")+'" aria-pressed="'+(f.rank===n)+'" onclick="rosterSet31(\'rank\',\''+n+'\')">'+n+'</button>').join("")+'</div><div class="roster-filter-grid31">'+rosterOption31("roster-view31","表示項目","view",rosterViews31)+rosterOption31("roster-sort31","並び替え","sort",rosterSorts31)+'</div><div class="roster-filter-grid31">'+rosterOption31("roster-dir31","並び順","dir",[["desc","高い順（降順）"],["asc","低い順（昇順）"]])+rosterOption31("roster-layout31","表示形式","layout",[["cards","詳細カード"],["compact","コンパクト一覧"]])+'</div><div class="roster-filter-grid31">'+rosterOption31("roster-type31","兵種","type",["すべて",...TYPES].map(x=>[x,x]))+rosterOption31("roster-role31","役割","role",["すべて",...ROLE].map(x=>[x,x]))+'</div><div class="roster-filter-grid31">'+rosterOption31("roster-status31","登録状況","status",[["all","すべて"],["owned","所持英雄のみ"],["needs","育成未入力あり（所持）"],["complete","入力完了"],["partial","一部入力済"],["ownedonly","所持のみ登録"],["none","未登録"]])+'<label class="roster-field31"><span>英雄名</span><input type="search" placeholder="名前で検索" value="'+E(f.query)+'" oninput="rosterSearch31(this.value)"></label></div><div class="rowbetween"><button class="btn ghost small" onclick="rosterReset31()">絞り込み解除</button><details class="roster-help31"><summary>登録状況の基準</summary><p>入力完了：Lv・星・戦力、基本3スキル、4装備Lvと必要な昇格、図鑑上の対象英雄の専用武装・覚醒を記録済み。MAXとは異なります。未解放・昇格なしの0も入力として扱います。重点強化や第4スキル・途中強化は任意です。</p><p>一部入力済：一部の項目が未入力。所持のみ：育成項目が未登録。未登録：所持登録なし。昇格済み英雄のランクは現在のランクを使います。</p></details></div></section><div id="roster-results31">'+rosterResults31()+'</div>'
}
const oldRoster31=rosterPage;
rosterPage=function(){if(rosterTab28!=="heroes")return oldRoster31();return '<div class="roster-switch28"><button onclick="rosterTab28=\'formations\';render()">部隊・プリセット</button><button class="chosen" onclick="rosterTab28=\'heroes\';render()">英雄の育成</button></div>'+rosterPageContent31()};
