"use strict";
// The alliance duel changes at 02:00 UTC (11:00 JST), not phone midnight.
const VS_TASKS35={
 drone:["ドローンLv・戦闘進化","ドローン","profileSupport29('drone')","drone"],
 chips:["ドローンチップ","チップ","profileSupport29('chips')","chip"],
 components:["ドローン部品","部品","profileSupport29('drone')","component"],
 hero:["英雄Lv・星・戦力","英雄","profileOpenRoster29('heroes')","hero"],
 skills:["スキル・専用武装・覚醒","スキル・武装","profileOpenRoster29('heroes')","skill"],
 gear:["英雄の装備","装備","profileOpenRoster29('heroes')","gear"],
 honor:["栄誉の殿堂","殿堂","profileGrowth29('honor')","honor"],
 buildings:["建造・兵種工場","建造","profileGrowth29('buildings')","building"],
 troop:["兵士・兵装","兵士・兵装","profileGrowth29('troop')","troop"],
 research:["科学研究","研究","profileGrowth29('research')","research"],
 gorilla:["ゴリラの育成","ゴリラ","profileSupport29('gorilla')","gorilla"],
 army:["部隊戦力・編成","部隊","profileOpenRoster29('formations')",null]
};
const VS_DAYS35=[
 {name:"日曜・振り返り",theme:"休息・今週の成長",msg:"一週間おつかれさま！ 今週の育成記録を振り返ってみよっか。",keys:["army"]},
 {name:"月曜・レーダー訓練",theme:"ドローン・レーダー",msg:"今日はドローンの日！ Lvや戦闘進化、チップを上げた？",keys:["drone","chips","hero"]},
 {name:"火曜・基地建設",theme:"建造・兵装",msg:"今日は建造の日やね！ 本部や施設、兵装に変化があった？",keys:["buildings","troop"]},
 {name:"水曜・科学研究",theme:"研究・ドローン部品",msg:"研究とドローン部品の日！ 進んだところだけ更新しよ〜。",keys:["research","components"]},
 {name:"木曜・英雄訓練",theme:"英雄・武装",msg:"今日は英雄の日！ 英雄Lv、星、スキル、武装など何か強化した？",keys:["hero","skills","honor","gear"]},
 {name:"金曜・総力戦",theme:"ゴリラ・兵士・加速",msg:"ゴリラや兵士、研究・建造は強くなった？ 変わったとこだけ教えてね。",keys:["gorilla","troop","research","buildings"]},
 {name:"土曜・敵軍討伐",theme:"戦争日",msg:"今日は戦争日！ 育成更新は無理せんでOK。戦力や編成が変わったら記録しよっか。",keys:["army","troop"]}
];
function vsDate35(now=Date.now()){let d=new Date(Number(now)-2*3600000);return {key:d.toISOString().slice(0,10),day:d.getUTCDay(),spec:VS_DAYS35[d.getUTCDay()]}}
function vsStore35(){if(!plain30(state.vs35))state.vs35={};let v=state.vs35;if(!plain30(v.days))v.days={};if(!plain30(v.snapshots))v.snapshots={};return v}
function vsCurrent35(now=Date.now()){let {key,day,spec}=vsDate35(now),v=vsStore35(),r=v.days[key];if(!plain30(r))r={status:"open",checks:[]};return {key,day,spec,r}}
function vsSnapshot35(){
 let d=state.support.drone,g=state.support.gorilla,t=growth26(),metric={},put=(key,val)=>{if(known26(val)&&Number.isFinite(Number(val))&&Number(val)>0)metric[key]=Number(val)};
 put("ドローンLv",d.level);put("戦闘進化Lv",d.boost);put("ゴリラ昇格Lv",g.level);put("ゴリラ実測戦力",rawPower31(g.power));put("ドローン実測戦力",rawPower31(d.power));put("兵士T",t.troop.level);
 for(let i=0;i<3;i++)put("ゴリラ"+["攻撃","防御","体力"][i]+"訓練Lv",g.training?.[i]);
 COMPONENT_NAMES34.forEach((name,i)=>put(name+"Lv",d.components?.[i]));
 SQUADS28.forEach(n=>put(n+"実測戦力",rawPower31(squadRecord28(n).power)));
 let ownedHeroes=allHeroes().filter(owned);for(let h of ownedHeroes){let r=roster(h);put(h.name+"Lv",r.level);put(h.name+"星",r.stars);put(h.name+"武装Lv",r.ew);put(h.name+"戦力",rawPower31(r.power));put(h.name+"覚醒",r.aw);(r.skills||[]).forEach((v,i)=>put(h.name+" "+(SKILL_SLOTS33[i]?.[1]||"スキル"+(i+1))+"Lv",v));(r.focus||[]).forEach((v,i)=>put(h.name+" "+EW_FOCUS28[i]+"重点Lv",v));(r.gear||[]).forEach((v,i)=>put(h.name+" "+GEAR_SLOTS[i]+"Lv",v));(r.gearStars||[]).forEach((v,i)=>put(h.name+" "+GEAR_SLOTS[i]+"昇格",v));put(h.name+" 殿堂Lv",t.honor[h.id])}
 for(let [k,n] of RESEARCH26)if(known26(t.research[k]))metric[n+"（%）"]=Number(t.research[k]);
 for(let [k,n] of BUILD26)put(n+"Lv",t.buildings[k]);
 for(let [k,n] of ARM26)put(n+"（兵装）",t.troop.arm[k]);
 (g.skills||[]).forEach((v,i)=>put(GORILLA_SKILLS[i]?.[1]+"Lv",v));
 (g.stars||[]).forEach((v,i)=>put(GORILLA_SKILLS[i]?.[1]+"星",v));
 for(let i=1;i<=4;i++){let x=chipSet34(i);for(let [k,slot] of Object.entries(x.slots||{}))if(slot?.id&&known26(slot.stars))metric["セット"+i+" "+k+" "+(chipBy(slot.id)?.name||"チップ")+"星"]=Number(slot.stars)}
 return metric;
}
function saveVS35(change,snapshot=false){let old=clone26(state),{key,r}=vsCurrent35(),v=vsStore35();v.days[key]={...r,...change,updatedAt:new Date().toISOString()};if(snapshot)v.snapshots[key]={at:new Date().toISOString(),values:vsSnapshot35()};for(let k of Object.keys(v.days).sort().slice(0,-56))delete v.days[k];for(let k of Object.keys(v.snapshots).sort().slice(0,-56))delete v.snapshots[k];if(!save()){state=old;return false}return true}
function vsStatus35(status){if(!["open","later","none","done"].includes(status))return;if(saveVS35({status},status==="none"||status==="done")){render();if(status==="done"||status==="none")toast("今日の確認を記録したよ！")}}
function vsCheck35(k){let {r,spec}=vsCurrent35();if(!spec.keys.includes(k))return;let a=Array.isArray(r.checks)?r.checks:[];let checks=a.includes(k)?a.filter(x=>x!==k):[...a,k];if(saveVS35({checks,status:"open"}))render()}
function vsGo35(k,ocr=false){let t=VS_TASKS35[k];if(!t)return;if(ocr&&t[3]){growScanOpen30(t[3]);return}let routes={drone:()=>profileSupport29("drone"),chips:()=>profileSupport29("chips"),components:()=>profileSupport29("drone"),hero:()=>profileOpenRoster29("heroes"),skills:()=>profileOpenRoster29("heroes"),gear:()=>profileOpenRoster29("heroes"),honor:()=>profileGrowth29("honor"),buildings:()=>profileGrowth29("buildings"),troop:()=>profileGrowth29("troop"),research:()=>profileGrowth29("research"),gorilla:()=>profileSupport29("gorilla"),army:()=>profileOpenRoster29("formations")};routes[k]?.()}
function vsDetail35(k){let d=state.support.drone,g=state.support.gorilla,t=growth26();switch(k){
 case "drone":return "現在 "+positiveLevel29(d.level)+" · 戦闘進化 "+positiveLevel29(d.boost);
 case "components":return (d.components||[]).filter(x=>Number(x)>0).length+"/6 部品Lv登録";
 case "chips":return [1,2,3,4].filter(i=>Object.values(chipSet34(i).slots||{}).some(x=>x.id)).length+"/4 セット登録";
 case "hero":return allHeroes().filter(h=>owned(h)&&Number(roster(h).level)>0).length+"人のLv登録";
 case "skills":return allHeroes().filter(h=>owned(h)&&roster(h).skills?.some(x=>Number(x)>0)).length+"人のスキル登録";
 case "gear":return allHeroes().filter(h=>owned(h)&&roster(h).gear?.some(x=>Number(x)>0)).length+"人の装備登録";
 case "honor":return Object.values(t.honor).filter(known26).length+"人登録";
 case "buildings":return profileCount29(t.buildings,BUILD26.map(x=>x[0]))+"施設登録";
 case "research":return profileCount29(t.research,RESEARCH26.map(x=>x[0]))+"項目登録";
 case "troop":return Number(t.troop.level)>0?"T"+t.troop.level:"兵士 未登録";
 case "gorilla":return positiveLevel29(g.level)+" · "+powerLabel28(g.power);
 case "army":return "一軍 "+powerLabel28(squadRecord28("一軍").power);
 default:return "";
}}
function week35(now=Date.now()){
 let {key,day}=vsDate35(now),end=new Date(key+"T00:00:00Z"),start=new Date(+end-((day+6)%7)*86400000).toISOString().slice(0,10),v=vsStore35();
 let days=Object.keys(v.days).filter(k=>k>=start&&k<=key),snaps=Object.keys(v.snapshots).sort().filter(k=>k<=key),inWeek=snaps.filter(k=>k>=start),prior=snaps.filter(k=>k<start).pop(),bkey=prior||inWeek[0],lkey=inWeek[inWeek.length-1],changes=[];
 if(bkey&&lkey&&bkey!==lkey){let a=v.snapshots[bkey]?.values||{},b=v.snapshots[lkey]?.values||{};for(let k of Object.keys(b))if(Number.isFinite(a[k])&&Number.isFinite(b[k])&&a[k]!==b[k])changes.push({name:k,a:a[k],b:b[k]})}
 return {start,key,days,done:days.filter(k=>["none","done"].includes(v.days[k]?.status)).length,bkey,lkey,changes,hasBaseline:!!bkey&&!!lkey&&bkey!==lkey};
}
function weekNum35(n){return Number.isFinite(n)?n.toLocaleString("ja-JP",{maximumFractionDigits:3}):"未確認"}
function weekHTML35(now=Date.now()){let w=week35(now);return '<div class="vs-week35"><h3>今週の成長記録</h3><p class="tiny">'+E(w.start)+'〜'+E(w.key)+' · 確認済み '+w.done+'日</p>'+
 (w.hasBaseline?'<p class="tiny">比較：'+E(w.bkey)+' → '+E(w.lkey)+'</p>'+(w.changes.length?'<div class="vs-changes35">'+w.changes.map(x=>'<div><span>'+E(x.name)+'</span><b>'+weekNum35(x.a)+' → '+weekNum35(x.b)+'</b><small>'+(x.b>x.a?"+":"")+weekNum35(x.b-x.a)+'</small></div>').join("")+'</div>':'<p>比較できる登録数値に変化はまだないよ。</p>'):'<p>最初の確認記録が比較のスタート地点。2回目以降、変化が見えるようになるよ。</p>')+
 '<p class="tiny">未登録だった値・測定していない値は増減として集計しません。比較は保存した日のスナップショット同士です。</p></div>'}
function vsCard35(){let {key,day,spec,r}=vsCurrent35(),done=["none","done"].includes(r.status),later=r.status==="later",a=Array.isArray(r.checks)?r.checks:[],date=key.slice(5).replace("-","/");
 return '<section class="my-panel29 vs-panel35"><div class="vs-head35"><span class="vs-mascot35" aria-label="たぬき参謀">🦝</span><div><h2>たぬき参謀</h2><span class="tiny">'+E(date+" · "+spec.name)+'</span></div><span class="vs-state35 '+(done?"checked35":"")+'">'+(done?"確認済み":later?"あとで":"今日の確認")+'</span></div>'+
 (done?'<p class="vs-bubble35">今日はもう確認済み！ '+(r.status==="none"?"強化なしの日もあるよ。":"記録おつかれさま♡")+' 追加で強化したらまた開いてね。</p>'+btn("追加で更新","vsStatus35('open')","small ghost"):
 later?'<p class="vs-bubble35">はーい、あとでね。準備できたらここを開いてくれたらOK！</p>'+btn("今日の確認を開く","vsStatus35('open')","primary small"):
 '<p class="vs-bubble35">'+E(spec.msg)+'</p><p class="tiny">変わった項目だけ開いて入力。保存後に戻り、確認済みにしてね。</p><div class="vs-tasks35">'+spec.keys.map(k=>{let t=VS_TASKS35[k],checked=a.includes(k);return '<article class="vs-task35"><div class="vs-taskhead35"><div><b>'+E(t[0])+'</b><small>'+E(vsDetail35(k))+'</small></div><label class="vs-check35"><input type="checkbox" '+(checked?"checked":"")+' onchange="vsCheck35(\''+k+'\')"> 確認済</label></div><div class="btnrow">'+btn("入力・確認","vsGo35('"+k+"')","small ghost")+(t[3]?btn("スクショ","vsGo35('"+k+"',true)","small ghost"):"")+'</div></article>'}).join("")+'</div><div class="vs-actions35">'+btn("今日の更新完了","vsStatus35('done')","primary")+btn("今日は強化なし","vsStatus35('none')","ghost")+btn("あとで","vsStatus35('later')","ghost")+'</div>')+
 (day===0?weekHTML35():'<details class="guide-optional"><summary>今週の成長を見る</summary>'+weekHTML35()+'</details>')+
 '<details class="guide-optional"><summary>VS週間スケジュール・切替時刻</summary><div class="vs-schedule35">'+VS_DAYS35.map((_,i)=>VS_DAYS35[(i+1)%7]).map(s=>'<div><b>'+E(s.name)+'</b><small>'+E(s.theme)+'</small></div>').join("")+'</div><p class="tiny">日本時間11:00に切り替え（UTC 02:00）。VS項目はサーバー進行・シーズン等で異なる場合があります。表は育成記録用の目安で、全項目が得点対象とは限りません。</p><p class="tiny"><a href="https://lw-spy.com/game-data/events/alliance-duel/" target="_blank" rel="noopener">LW Spy</a> · <a href="https://lastrank.fun/guide/alliance-duel-scoring" target="_blank" rel="noopener">LastRank</a></p></details></section>';
}
const beforeVSProfile35=myProfile29;myProfile29=function(){return vsCard35()+beforeVSProfile35()};
const beforeBackupShape35=backupShape30;backupShape30=function(s){if(!beforeBackupShape35(s))return false;if(!("vs35" in s))return true;if(!plain30(s.vs35))return false;return ["days","snapshots"].every(k=>!(k in s.vs35)||plain30(s.vs35[k]))};
const beforeCount35=dataCounts30;dataCounts30=function(s){let c=beforeCount35(s);return {...c,other:c.other+Object.keys(s.vs35?.days||{}).length}};
let vsShownDate35=vsDate35().key;
function checkDay35(){let k=vsDate35().key;if(k!==vsShownDate35){if(page==="profile"&&!$("dialog")?.open){vsShownDate35=k;render()}else if(page!=="profile")vsShownDate35=k}}
if(typeof setInterval==="function")setInterval(checkDay35,60000);
render();
