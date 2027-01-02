"use strict";
// Screenshot registration: local OCR, editable extraction, explicit review before committing.
const OCR_KINDS30=[["hero","英雄（Lv・星・戦力）"],["gear","英雄の装備"],["skill","英雄スキル"],["ew","専用武装・重点強化"],["drone","ドローン"],["component","ドローン部品"],["chip","ドローンチップ"],["gorilla","ゴリラ"],["gskill","ゴリラスキル"],["research","科学研究"],["building","建造"],["factory","兵種工場"],["troop","兵士・兵装"],["honor","栄誉の殿堂"]];
let growScan30=null;
function scanNorm30(s){return String(s||"").normalize("NFKC").replace(/\r/g,"").replace(/，/g,",").replace(/％/g,"%")}
const scanTight30=s=>scanNorm30(s).replace(/\s/g,"").toLowerCase();
function scanFindHero30(text){let t=scanTight30(text),hits=allHeroes().filter(h=>[h.name,h.en].filter(n=>n&&n.length>=3).some(n=>t.includes(scanTight30(n))));return hits.length===1?hits[0].id:""}
function scanUnique30(text,re){let ms=[...scanNorm30(text).matchAll(re)].map(m=>Number(m[1].replace(/,/g,""))).filter(Number.isFinite);let a=[...new Set(ms)];return a.length===1?String(a[0]):""}
function scanLevel30(t){return scanUnique30(t,/(?:\bLv\.?\s*[:：]?\s*|レベル\s*[:：]?\s*)(\d{1,4})(?!\d)/gi)}
function scanLabel30(text,labels,unit=""){
 let ns=labels.map(scanTight30),arr=[];
 for(let line of scanNorm30(text).split("\n")){let str=scanTight30(line);if(!ns.some(n=>str.includes(n)))continue;let reg=unit==="%"?/(\d{1,3}(?:\.\d+)?)\s*%/g:/(?:lv\.?\s*[:：]?\s*|レベル\s*[:：]?\s*)(\d{1,4})(?!\d)/gi;let v=scanUnique30(line,reg);if(v!=="")arr.push(v)}
 arr=[...new Set(arr)];return arr.length===1?arr[0]:""
}
function scanPower30(t){let a=[...scanNorm30(t).matchAll(/(?:戦力|power)\s*[:：]?\s*([\d,]+(?:\.\d+)?)\s*([MK万億]?)/gi)].map(m=>{let n=Number(m[1].replace(/,/g,""));return m[2].toUpperCase()==="M"?n:m[2].toUpperCase()==="K"?n/1000:m[2]==="万"?n/100:m[2]==="億"?n*100:n/1e6});return a.length===1&&Number.isFinite(a[0])?String(a[0]):""}
function scanStars30(t){return scanUnique30(t,/(?:星|★|star(?:s)?)\s*[:：]?\s*(\d{1,2})(?!\d)/gi)}
function scanCandidates30(kind,t,opt={}){
 let h=opt.hero||scanFindHero30(t),root=["roster",h],d=["support","drone"],g=["support","gorilla"],rows=[];
 let row=(label,path,max,value="",step=1,min=0,choice=null)=>rows.push({label,path,max,value:String(value??""),step,min,choice});
 let lv=scanLevel30(t),st=scanStars30(t),power=scanPower30(t);
 if(kind==="hero"){row("英雄Lv",root.concat("level"),175,lv,1,1);row("星",root.concat("stars"),5,st);row("英雄戦力（M）",root.concat("power"),1000000,power,.000001)}
 if(kind==="gear"){let i=Number(opt.slot||0);row((opt.slot===""?"装備":GEAR_SLOTS[i])+" Lv",root.concat("gear",i),40,lv);row("昇格段階（5＝赤装備）",root.concat("gearStars",i),5,"");row("昇格途中の段階",root.concat("gearSteps",i),4,"")}
 if(kind==="skill"){let heroData=hero(h);for(let i=0;i<4;i++){let sk=heroData?.skills?.[i]?.[0];row(["通常攻撃","戦術スキル","パッシブ","第4スキル"][i]+(sk?"："+sk:""),root.concat("skills",i),40,opt.skill===String(i)?lv:sk?scanLabel30(t,[sk]):"")}}
 if(kind==="ew"){row("専用武装Lv",root.concat("ew"),30,scanLabel30(t,["専用武装","専用武器","exclusive weapon"]));EW_FOCUS28.forEach((n,i)=>row(n+" 重点強化",root.concat("focus",i),300,""))}
 if(kind==="drone"){row("ドローンLv",d.concat("level"),300,scanLabel30(t,["ドローン","drone"]));row("戦闘進化Lv",d.concat("boost"),900,scanLabel30(t,["戦闘進化","combat boost"]));row("戦力（M）",d.concat("power"),1000000,power,.000001)}
 if(kind==="component")COMPONENTS.forEach(([n],i)=>row(n,d.concat("components",i),12,scanLabel30(t,[n])));
 if(kind==="chip"){let id=opt.chip||"";row("チップの星",d.concat("chips",id,"stars"),10,st)}
 if(kind==="gorilla"){row("ゴリラLv",g.concat("level"),300,scanLabel30(t,["ゴリラ","ドミネーター","オーバーロード"]));row("戦力（M）",g.concat("power"),1000000,power,.000001)}
 if(kind==="gskill")GORILLA_SKILLS.forEach(([en,n],i)=>row(n,g.concat("skills",i),GORILLA_MAX_LEVELS[i],scanLabel30(t,[n,en])));
 if(kind==="research")RESEARCH26.forEach(([k,n])=>row(n,["growth","research",k],100,scanLabel30(t,[n],"%"),.01));
 if(kind==="building")BUILD26.forEach(([k,n])=>row(n,["growth","buildings",k],100,scanLabel30(t,[n.split("（")[0]])));
 if(kind==="factory")TYPES.forEach(n=>row(n+"工場（S"+(opt.season||7)+"）",["growth","seasonal",String(opt.season||7),DEVKEY26[n]],100,scanLabel30(t,[n+"工場",n==="航空"?"航空機工場":n+"工場"])));
 if(kind==="troop"){row("兵士レベル",["growth","troop","level"],11,scanUnique30(t,/\bT\s*(\d{1,2})(?!\d)/gi),1,1);row("兵士タイプ",["growth","troop","type"],0,T11TYPES26.find(n=>n!=="不明"&&scanTight30(t).includes(scanTight30(n)))||"",1,0,T11TYPES26);row("兵士の星",["growth","troop","stars"],5,st);ARM26.forEach(([k,n])=>row(n,["growth","troop","arm",k],100,scanLabel30(t,[n.split("（")[0]],"%"),.01))}
 if(kind==="honor")row("栄誉の殿堂Lv",["growth","honor",h],10000,lv);
 // Ambiguous or outside accepted range remains blank. Do not substitute defaults.
 return rows.map(r=>({...r,value:r.choice?r.choice.includes(r.value)?r.value:"":r.value!==""&&Number.isFinite(Number(r.value))&&Number(r.value)>=r.min&&Number(r.value)<=r.max&&(r.step!==1||Number.isInteger(Number(r.value)))?r.value:""}))
}
function scanNeedsHero30(k){return ["hero","gear","skill","ew","honor"].includes(k)}
function scanKindOptions30(v){return OCR_KINDS30.map(([k,n])=>'<option value="'+k+'" '+(v===k?"selected":"")+'>'+E(n)+'</option>').join("")}
function growScanOpen30(kind="hero",h=""){if(growScan30?.busy)return toast("読み取り中です。完了後に開いてください");growScan30={kind,hero:h,files:[],items:[],busy:false,plan:null};modal("スクショから育成登録",'<div id="grow-scan30">'+scanStartHTML30()+'</div>')}
function scanStartHTML30(){return '<p>ゲームの育成画面を最大5枚選択。読み取った候補を確認・修正してからまとめて保存します。</p><div class="field"><label>スクショの種類（画像ごとに変更可能）</label><select id="scan-kind30" onchange="growScan30.kind=this.value">'+scanKindOptions30(growScan30.kind)+'</select></div><div class="field"><label>画像を選ぶ</label><input id="grow-files30" type="file" accept="image/*" multiple onchange="scanSelect30(this)"></div><p id="grow-file-count30" class="tiny">未選択</p><div class="btnrow"><button class="btn primary" id="grow-run30" onclick="scanRun30()">読み取る</button><button class="btn ghost" onclick="scanManual30()">画像なしで入力・確認</button></div><p id="grow-progress30" role="status" class="callout info">画像はブラウザ内で処理します。日本語OCRの言語データ取得時に通信しますが、画像は送信しません。</p><p class="tiny">星や装備の黄色い段階など、絵で表示される項目は自動判別できない場合があります。空欄は既存データを変更しません。</p>'}
function scanSelect30(el){growScan30.files=Array.from(el.files||[]).filter(f=>f.type.startsWith("image/")||/\.(png|jpe?g|webp|heic)$/i.test(f.name)).slice(0,5);$("grow-file-count30").textContent=growScan30.files.length+"枚選択"}
function scanStatus30(s){let e=$("grow-progress30");if(e)e.textContent=s}
function scanItem30(kind,text="",name="手入力",h="",file=null){let opt={hero:h||scanFindHero30(text),slot:GEAR_SLOTS.findIndex(n=>scanTight30(text).includes(scanTight30(MR_GEAR[n]?.name||"__missing__")))>-1?String(GEAR_SLOTS.findIndex(n=>scanTight30(text).includes(scanTight30(MR_GEAR[n]?.name||"__missing__")))):"",skill:"",chip:CHIPS.find(c=>scanTight30(text).includes(scanTight30(c.name)))?.id||"",season:String(state.buildPrefs?.season||7)};return {kind,text,name,opt,file,rows:scanCandidates30(kind,text,opt)}}
function scanManual30(){if(growScan30.busy)return;growScan30.items=[scanItem30(growScan30.kind,"","手入力",growScan30.hero)];scanReview30()}
async function scanRun30(){
 let z=growScan30;if(z.busy||!z.files.length)return toast("画像を選択してください");z.busy=true;let run=$("grow-run30");if(run)run.disabled=true;let worker=null,langNote="";
 try{
 let T=await loadTess(),base=new URL("ocr/",location.href).href,cur=0;
 function worker30(langs,langPath){let opts={workerPath:base+"worker.min.js",corePath:base+"tesseract-core-lstm.js",workerBlobURL:false,cacheMethod:"write",logger:m=>{if(m.status==="recognizing text")scanStatus30("画像 "+(cur+1)+"/"+z.files.length+"を読み取り中 "+Math.round((m.progress||0)*100)+"%")}};if(langPath)opts.langPath=langPath;let timedOut=false;let timeout;let start=T.createWorker(langs,1,opts).then(w=>{if(timedOut){w.terminate();throw Error("OCR準備の時間切れ")}return w});return Promise.race([start,new Promise((_,reject)=>{timeout=setTimeout(()=>{timedOut=true;reject(Error("OCR準備の時間切れ"))},45000)})]).finally(()=>clearTimeout(timeout))}
 scanStatus30("日本語OCRを準備中…");
 try{await fetchModel("https://cdn.jsdelivr.net/npm/@tesseract.js-data/jpn/4.0.0_best_int/jpn.traineddata.gz",18000);worker=await worker30("jpn+eng")}catch{langNote="日本語モデルが利用できず英数字のみ読み取り。";scanStatus30(langNote);worker=await worker30("eng",base)}
 await worker.setParameters({tessedit_pageseg_mode:"11",preserve_interword_spaces:"1"});
 for(let i=0;i<z.files.length;i++){cur=i;let f=z.files[i],canvas=null;try{canvas=await preprocessImage(f);let result=await worker.recognize(canvas);z.items.push(scanItem30(z.kind,result.data.text,f.name,z.hero,f))}catch{z.items.push(scanItem30(z.kind,"",f.name+"（読取失敗・手入力）",z.hero,f))}finally{if(canvas){canvas.width=1;canvas.height=1}}}
 }catch(e){langNote="OCRを開始できませんでした。画像を見ながら手入力できます。";z.items=z.files.map(f=>scanItem30(z.kind,"",f.name,z.hero,f))}
 finally{try{await worker?.terminate()}catch{}z.busy=false;z.note=langNote;if(growScan30===z&&$("grow-scan30")&&$("dialog").open)scanReview30()}
}
function scanReadRow30(item,i,key,v){let a=growScan30.items[item];a.rows[i][key]=v}
function scanRebuild30(i,k,v){let a=growScan30.items[i];if(k==="kind")a.kind=v;else a.opt[k]=v;a.rows=scanCandidates30(a.kind,a.text,a.opt);scanReview30()}
function scanText30(i,v){growScan30.items[i].text=v}
function scanParseAgain30(i){let a=growScan30.items[i];a.rows=scanCandidates30(a.kind,a.text,a.opt);scanReview30()}
function scanPreviewImage30(i){let a=growScan30.items[i],f=a.file;if(!f)return;let img=$("grow-img-"+i);if(img){if(img.src&&img.getAttribute("src")){img.hidden=!img.hidden;return}let url=URL.createObjectURL(f);img.src=url;img.hidden=false;img.onload=()=>URL.revokeObjectURL(url)}}
function scanReview30(){
 let box=$("grow-scan30");if(!box)return;box.innerHTML='<p class="callout info">数値が正しいか確認してください。入力した項目だけ保存します。未読み取り・空欄は変更なし。</p>'+(growScan30.note?'<p class="tiny">'+E(growScan30.note)+'</p>':"")+growScan30.items.map((a,i)=>'<section class="scan-card30"><h3>画像 '+(i+1)+'・'+E(a.name)+'</h3>'+(a.file?'<button class="btn small ghost" onclick="scanPreviewImage30('+i+')">元画像を見る／閉じる</button><img hidden id="grow-img-'+i+'" class="scan-img30" alt="確認用スクリーンショット">':"")+'<label>種類<select onchange="scanRebuild30('+i+',\'kind\',this.value)">'+scanKindOptions30(a.kind)+'</select></label>'+
 (scanNeedsHero30(a.kind)?'<label>登録する英雄<select onchange="scanRebuild30('+i+',\'hero\',this.value)"><option value="">英雄を選択</option>'+allHeroes().map(h=>'<option value="'+E(h.id)+'" '+(h.id===a.opt.hero?"selected":"")+'>'+E(h.name)+'</option>').join("")+'</select></label>':"")+
 (a.kind==="gear"?'<label>装備の種類<select onchange="scanRebuild30('+i+',\'slot\',this.value)"><option value="">装備を選択</option>'+GEAR_SLOTS.map((n,j)=>'<option value="'+j+'" '+(String(j)===String(a.opt.slot)?"selected":"")+'>'+E(n)+'</option>').join("")+'</select></label>':"")+
 (a.kind==="skill"?'<label>スクショのスキル（Lvが1つなら抽出）<select onchange="scanRebuild30('+i+',\'skill\',this.value)"><option value="">自動・複数項目</option>'+["通常攻撃","戦術スキル","パッシブ","第4スキル"].map((n,j)=>'<option value="'+j+'" '+(String(j)===a.opt.skill?"selected":"")+'>'+n+'</option>').join("")+'</select></label>':"")+
 (a.kind==="chip"?'<label>対象チップ<select onchange="scanRebuild30('+i+',\'chip\',this.value)"><option value="">チップを選択</option>'+CHIPS.map(c=>'<option value="'+E(c.id)+'" '+(c.id===a.opt.chip?"selected":"")+'>'+E(c.name)+'</option>').join("")+'</select></label>':"")+
 (a.kind==="factory"?'<label>シーズン<select onchange="scanRebuild30('+i+',\'season\',this.value)">'+Array.from({length:7},(_,n)=>'<option '+(String(n+1)===a.opt.season?"selected":"")+'>'+(n+1)+'</option>').join("")+'</select></label>':"")+
 '<div class="scan-fields30">'+a.rows.map((r,j)=>{let old=bulkPathValue27(r.path);return '<label><span>'+E(r.label)+' <small>現在 '+E(known26(old)?old:old||"未登録")+'</small></span>'+(r.choice?'<select onchange="scanReadRow30('+i+','+j+',\'value\',this.value)"><option value="">変更しない</option>'+r.choice.map(n=>'<option '+(n===r.value?"selected":"")+'>'+E(n)+'</option>').join("")+'</select>':'<input type="number" min="'+r.min+'" max="'+r.max+'" step="'+r.step+'" value="'+E(r.value)+'" placeholder="変更なし" oninput="scanReadRow30('+i+','+j+',\'value\',this.value)">')+'</label>'}).join("")+'</div><details><summary>読み取り文字（修正・再抽出）</summary><textarea rows="4" onchange="scanText30('+i+',this.value)">'+E(a.text)+'</textarea><button class="btn small" onclick="scanParseAgain30('+i+')">この文字から再抽出</button></details></section>').join("")+'<div class="btnrow"><button class="btn primary" onclick="scanConfirm30()">変更内容を確認</button><button class="btn ghost" onclick="growScanOpen30(growScan30.kind)">最初から</button></div>'
}
function scanPlan30(items){let map=new Map(),errors=[];for(let a of items){let active=a.rows.filter(r=>r.value!=="");if(!active.length)continue;if(scanNeedsHero30(a.kind)&&!hero(a.opt.hero)){errors.push(a.name+"：英雄を選んでください");continue}if(a.kind==="gear"&&!["0","1","2","3"].includes(String(a.opt.slot))){errors.push(a.name+"：装備を選んでください");continue}if(a.kind==="chip"&&!chipBy(a.opt.chip)){errors.push(a.name+"：チップを選んでください");continue}for(let r of active){let n=r.choice?r.value:Number(r.value);if(r.choice?!r.choice.includes(n):!Number.isFinite(n)||n<r.min||n>r.max||r.step===1&&!Number.isInteger(n)){errors.push(r.label+"：範囲外です");continue}let key=JSON.stringify(r.path),old=map.get(key);if(old&&old.value!==n){errors.push(r.label+"：画像間で値が異なります");continue}map.set(key,{...r,value:n,old:bulkPathValue27(r.path),item:scanNeedsHero30(a.kind)?hero(a.opt.hero).name:a.kind==="chip"?chipBy(a.opt.chip).name:OCR_KINDS30.find(x=>x[0]===a.kind)[1]})}
 if(scanNeedsHero30(a.kind)&&a.kind!=="honor"){let p=["roster",a.opt.hero,"owned"];map.set(JSON.stringify(p),{label:"所持登録",path:p,value:true,old:bulkPathValue27(p),item:hero(a.opt.hero).name})}
 if(a.kind==="chip"){let p=["support","drone","chips",a.opt.chip,"owned"];map.set(JSON.stringify(p),{label:"所持登録",path:p,value:true,old:bulkPathValue27(p),item:chipBy(a.opt.chip).name})}}
 let changes=[...map.values()].filter(r=>r.old!==r.value);return {changes,errors}}
function scanValidate30(next,changes){let touched=new Set(changes.filter(x=>x.path[0]==="roster").map(x=>x.path[1]));for(let id of touched){let r=next.roster[id];for(let i=0;i<4;i++){if((r.gearStars?.[i]>0||r.gearSteps?.[i]>0)&&r.gear?.[i]!==40)return hero(id).name+"：装備昇格にはLv40が必要です";if(r.gearStars?.[i]===5&&r.gearSteps?.[i]>0)return hero(id).name+"：赤装備の昇格途中は0にしてください"}if(r.focus?.some(x=>x>0)&&r.ew!==30)return hero(id).name+"：重点強化には専用武装Lv30が必要です"}return ""}
function scanConfirm30(){let p=scanPlan30(growScan30.items);if(p.errors.length)return toast(p.errors[0]);if(!p.changes.length)return toast("変更する値を入力してください");growScan30.plan=p;$("grow-scan30").innerHTML='<h3>保存する内容 '+p.changes.length+'項目</h3><p>既存値と違う項目だけ更新します。画像自体は保存しません。</p><div class="scan-changes30">'+p.changes.map(r=>'<div><b>'+E(r.item+" · "+r.label)+'</b><span>'+E(r.old??"未登録")+' → '+E(r.value===true?"所持":r.value)+'</span></div>').join("")+'</div><div class="btnrow"><button class="btn primary" onclick="scanSave30()">確認して保存</button><button class="btn ghost" onclick="scanReview30()">修正する</button></div>'}
function scanSave30(){let p=growScan30?.plan;if(!p?.changes.length)return;let old=clone26(state);try{p.changes.forEach(r=>bulkPut27(r.path,r.value));let error=scanValidate30(state,p.changes);if(error)throw Error(error);if(!save()){state=old;return}}catch(e){state=old;toast(e.message);return}closeModal();growScan30=null;render();toast(p.changes.length+"項目を保存しました")}
function scanButton30(k,h=""){return btn("スクショから登録","growScanOpen30('"+k+"','"+E(h)+"')","small")}
const scanProfile30=myProfile29;myProfile29=function(){return '<section class="panel scan-entry30"><div><h2>スクショから育成登録</h2><p>育成画面を読み取り、数値を確認してまとめて保存。</p></div>'+btn("スクショを選ぶ","growScanOpen30()","primary")+'</section>'+scanProfile30()};
const scanRoster30=rosterPage;rosterPage=function(){let h=scanRoster30();return rosterTab28==="heroes"?'<div class="btnrow">'+scanButton30("hero")+'</div>'+h:h};
const scanSupport30=support;support=function(){return '<div class="btnrow">'+scanButton30("drone")+scanButton30("gorilla")+'</div>'+scanSupport30()};
const scanGrowth30=growthPage;growthPage=function(){let k={research:"research",buildings:"building",troop:"troop",honor:"honor"}[growthTab26]||"research";return '<div class="btnrow">'+scanButton30(k)+'</div>'+scanGrowth30()};
