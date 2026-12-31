"use strict";
// In-app back stack; local storage is never reverted by navigation.
nav.splice(nav.findIndex(n=>n[0]==="compare"),0,["counter","⇄","相手別の対戦対策"]);
let trail26=[],modalTrail26=[],returning26=false,modalRestoring26=false;
const forms26={
 home:()=>({}),growth:()=>({growthTab26,growthSeason26,honorType26}),guide:()=>({quickGuide:clone26(quickGuide)}),
 build:()=>({buildForm:clone26(buildForm)}),exp:()=>({expForm:clone26(expForm)}),
 heroes:()=>({filter:clone26(filter)}),library:()=>({srcFilter:clone26(srcFilter)}),
 compare:()=>({comp:clone26(comp)}),inventory:()=>({eqForm:clone26(eqForm)}),
 decks:()=>({deckForm:clone26(deckForm),cardFilter:clone26(cardFilter)}),
 counter:()=>({counterForm:clone26(counterForm),counterResult26:counterResult26?clone26(counterResult26):null,counterDirty}),
 reportScan:()=>({scanAnalyzed:!!$("scan-analysis")?.innerHTML})
};
function captureFields26(root){if(!root?.querySelectorAll)return {fields:[],details:[]};return {fields:Array.from(root.querySelectorAll("input[id], select[id], textarea[id]")).filter(el=>el.type!=="file"&&el.type!=="password").map(el=>({id:el.id,value:el.value,checked:el.checked,type:el.type})),details:Array.from(root.querySelectorAll("details")).map(el=>el.open)}}
function restoreFields26(root,s){if(!root?.querySelectorAll||!s)return;for(let x of s.fields){let el=$(x.id);if(root.contains(el)&&el.type===x.type){if(x.type==="checkbox"||x.type==="radio")el.checked=x.checked;else el.value=x.value}}Array.from(root.querySelectorAll("details")).forEach((el,i)=>{if(s.details[i]!==undefined)el.open=s.details[i]})}
function stamp26(){return {page,scroll:Number(window.scrollY)||0,values:forms26[page]?.()||{},dom:captureFields26($("view"))}}
function remember26(frame=stamp26()){trail26.push(frame);if(trail26.length>60)trail26.shift()}
function applyFrame26(frame){let v=frame.values;for(let k of ["buildForm","expForm","filter","srcFilter","comp","eqForm","deckForm","cardFilter"]){if(v[k])Object.assign(({buildForm,expForm,filter,srcFilter,comp,eqForm,deckForm,cardFilter})[k],v[k])}if(v.growthTab26){growthTab26=v.growthTab26;growthSeason26=v.growthSeason26;honorType26=v.honorType26}if(v.quickGuide)quickGuide=v.quickGuide;if(v.counterForm){counterForm=v.counterForm;counterResult26=v.counterResult26;counterDirty=v.counterDirty}}
const go26Before=go;
go=function(p){if(p==="more"){go26Before(p);return}if(!returning26&&page!==p)remember26();if($("dialog")?.open)closeModal();go26Before(p);updateBack26()};
function title26(frame){if(!frame)return "";if(frame.page==="guide"&&frame.values.quickGuide){let q=frame.values.quickGuide;return q.registrationOnly?"所持英雄の登録":(["","戦闘目的","使う英雄","相手の情報","編成結果"][q.step]||"かんたん編成")}return nav.find(n=>n[0]===frame.page)?.[2]||"前の画面"}
function updateBack26(){let bar=$("backbar");if(!bar)return;bar.hidden=!trail26.length;let el=$("back-destination");if(el)el.textContent=trail26.length?"戻る先："+title26(trail26.at(-1)):""}
function back26(){if($("dialog")?.open){modalBack26();return}let frame=trail26.pop();if(!frame)return;returning26=true;try{applyFrame26(frame);go26Before(frame.page);restoreFields26($("view"),frame.dom);if(frame.page==="reportScan"){showScanPreviews();if(frame.values.scanAnalyzed)analyzeScan()}window.scrollTo(0,frame.scroll)}finally{returning26=false;updateBack26()}}
const oldStartGuide26=startGuide,oldStartRegistration26=startRegistration,oldGuideMove26=guideMove;
startGuide=function(event){if(page==="guide"&&!returning26)remember26();oldStartGuide26(event);updateBack26()};
startRegistration=function(){if(page==="guide"&&!returning26)remember26();oldStartRegistration26();updateBack26()};
guideMove=function(step){if(page==="guide"&&quickGuide.step!==step&&!returning26)remember26();oldGuideMove26(step);updateBack26()};
// Explicit previous-question controls use the same history, instead of generating a new entry.
function previousQuestion26(step){let last=trail26.at(-1),q=last?.values?.quickGuide;if(last?.page==="guide"&&q?.step===step&&!q.registrationOnly){back26();return}quickGuide.step=step;render();updateBack26()}
const modal26Before=modal,close26Before=closeModal;
function addDialogBack26(){let body=$("dialog-body"),head=body?.querySelector?.(".rowbetween");if(!head||head.querySelector(".dialog-back26"))return;let b=document.createElement("button");b.className="btn small ghost dialog-back26";b.type="button";b.textContent="ひとつ戻る";b.onclick=modalBack26;head.insertBefore(b,head.firstChild)}
modal=function(title,html){let d=$("dialog"),body=$("dialog-body");if(d?.open&&!modalRestoring26)modalTrail26.push({html:body.innerHTML,dom:captureFields26(body),scroll:d.scrollTop||0});modal26Before(title,html);addDialogBack26();if(d)d.scrollTop=0};
closeModal=function(){modalTrail26=[];close26Before()};
function modalBack26(){let f=modalTrail26.pop();if(!f){closeModal();return}let d=$("dialog"),body=$("dialog-body");modalRestoring26=true;try{body.innerHTML=f.html;let b=body.querySelector(".dialog-back26");if(b)b.onclick=modalBack26;else addDialogBack26();restoreFields26(body,f.dom);d.scrollTop=f.scroll}finally{modalRestoring26=false}}
$("dialog")?.addEventListener("close",()=>{modalTrail26=[]});
const render26Before=render;
render=function(){render26Before();updateBack26();if(page==="reportScan"&&scan.files.length)showScanPreviews()};
const compare26Before=compare;
compare=function(){return pageHelp("相手別の対戦対策","相性だけでなく、攻撃属性・耐性・妨害・配置と英雄の入れ替えを比較します。","counterFromCompare26()","対戦対策へ")+compare26Before()};
const compareResult26Before=compareResult;
compareResult=function(){return compareResult26Before()+`<div class="btnrow">${btn("この2部隊の勝ち方を分析","counterFromCompare26()","primary")}</div>`};
render();
leaveRegistration=function(){if(trail26.length){back26();return}quickGuide=newGuide();returning26=true;try{go26Before("home")}finally{returning26=false;updateBack26()}};
