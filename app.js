"use strict";
const $=id=>document.getElementById(id);
const store={get(k,f){try{return JSON.parse(localStorage.getItem("lwe."+k))??f}catch{return f}},set(k,v){try{localStorage.setItem("lwe."+k,JSON.stringify(v));window.lweSyncChanged?.(k,v)}catch{}}};
// Only developer-reviewed entries may be placed in this registry. No entry qualified in v0.17.
const externalCatalog = Object.freeze([]);
const externalById = new Map(externalCatalog.map(c=>[c.id,c]));
function externalFor(c){return externalById.get(c?.id)}
function isYoutube(c){return !externalFor(c)}
function sourceMatch(c){const v=$("source-filter").value;return !v||(v==="youtube"?isYoutube(c):!!externalFor(c))}
function sourceName(c){return isYoutube(c)?"YouTube":"YouTube以外"}
let custom=store.get("custom",[]).filter(c=>c&&/^[\w-]{11}$/.test(c.id)), cameras=[...new Map([...seed,...custom,...externalCatalog].map(c=>[c.id,c])).values()], favorites=new Set(store.get("favorites",[])), slots=[], active=0, layout=1, favoriteOnly=false,tour=false,timer=null,deadline=0,sound=false,toastTimer;
let api=false;
let immersive=false, ownFullscreen=false, fullscreenBusy=false;
const fullscreenRoot=()=>document.fullscreenElement||document.webkitFullscreenElement||null;
function refreshImmersiveLabel(){
 const native=fullscreenRoot()===document.documentElement&&!!document.documentElement;
 $("full").textContent=immersive?"通常表示":"全画面";
 $("full").setAttribute("aria-pressed",String(immersive));
 $("immersive-status").hidden=!immersive;
 $("immersive-status").textContent=native?"全画面表示": "アプリ内拡大表示（ブラウザのバーは残る場合があります）";
}
function setImmersive(value){
 immersive=value;
 document.body.classList.toggle("immersive",value);
 $("catalog").classList.remove("open");
 refreshImmersiveLabel();
}
function fullscreenChanged(){
 const el=fullscreenRoot(),root=document.documentElement;
 if(el===root&&root&&immersive){ownFullscreen=true;refreshImmersiveLabel();return}
 // A video may enter its own fullscreen; don't confuse it with the app's fullscreen.
 if(!el&&ownFullscreen){ownFullscreen=false;if(immersive)setImmersive(false)}
 else refreshImmersiveLabel();
}
async function toggleImmersive(){
 if(fullscreenBusy)return;
 fullscreenBusy=true;
 try{
  const root=document.documentElement;
  if(immersive){
   if(root&&fullscreenRoot()===root){
    const exit=document.exitFullscreen||document.webkitExitFullscreen||document.webkitCancelFullScreen;
    if(!exit){toast("ブラウザの全画面解除操作をご利用ください");return}
    try{await exit.call(document)}catch{toast("全画面解除はブラウザの操作をご利用ください");return}
    if(fullscreenRoot()===root){toast("全画面解除はブラウザの操作をご利用ください");return}
   }
   ownFullscreen=false;setImmersive(false);return;
  }
  setImmersive(true);
  // The request stays in the original trusted tap; no browser settings are changed.
  const request=root&&(root.requestFullscreen||root.webkitRequestFullscreen||root.webkitRequestFullScreen);
  if(request&&!fullscreenRoot()){
   try{await request.call(root);if(fullscreenRoot()===root)ownFullscreen=true}catch{/* CSS fallback remains active */}
  }
  refreshImmersiveLabel();
 }finally{fullscreenBusy=false}
}
document.addEventListener("fullscreenchange",fullscreenChanged);
document.addEventListener("webkitfullscreenchange",fullscreenChanged);

let channels=store.get("channels",[]), health=store.get("health",{}), recent=[], channel="";
if(!Array.isArray(channels))channels=[];if(!health||typeof health!=="object"||Array.isArray(health))health={};
const errorReasons={"2":"動画IDまたは指定が無効","5":"プレイヤー再生エラー","100":"動画削除・非公開の可能性","101":"配信元が埋め込み再生を禁止","150":"配信元が埋め込み再生を禁止","153":"参照元情報不足（ブラウザ設定等）"};
function healthReason(h){return h?.state==="ended"?"動画終了（配信終了の可能性）":errorReasons[String(h?.code)]||"再生エラー（"+String(h?.code||"不明")+"）"}
function blocked(c){const h=health[c.id];return !!h&& (h.state==="ended"||h.state==="error")&&Date.now()-h.at<86400000*(h.state==="ended"||["2","100","101","150"].includes(String(h.code))?7:1)}
let hideFailed=store.get("hideFailed",false)===true;
$("hide-failed").checked=hideFailed;
$("hide-failed").onchange=()=>{hideFailed=$("hide-failed").checked;store.set("hideFailed",hideFailed);renderList()};
const themes={night:"世界の夜景（現地時刻目安）",snow:"日本の雪景色候補",beach:"世界のビーチ",airport:"世界の空港",rail:"世界の鉄道",animals:"動物・野生生物"};
function localHour(c){try{return +new Intl.DateTimeFormat("en-GB",{timeZone:c.tz,hour:"2-digit",hourCycle:"h23"}).format(new Date())}catch{return -1}}
let history=store.get("history",[]), presets=store.get("presets",[]);
if(!Array.isArray(history))history=[];if(!Array.isArray(presets))presets=[];
function dayMatch(c){let v=$("day-filter").value,h=localHour(c);return !v||(h>=0&&(v==="day"?h>=6&&h<18:h<6||h>=18))}
function recordHistory(c){history=[{id:c.id,at:Date.now()},...history.filter(x=>x.id!==c.id)].slice(0,100);store.set("history",history)}
function showHistory(){let list=$("history-results");list.replaceChildren();for(let x of history){let c=cameras.find(c=>c.id===x.id);if(!c)continue;let r=el("div","manage-row");r.append(el("span","",c.name+" ｜ "+new Date(x.at).toLocaleString("ja-JP")),btn("再視聴",()=>{stopTour();$("history-dialog").close();setCamera(active,c)}));list.append(r)}if(!list.children.length)list.append(el("p","muted","履歴はありません"))}
function showPresets(){let list=$("preset-results");list.replaceChildren();for(let x of presets){let r=el("div","manage-row");r.append(el("span","",x.name+" ｜ "+x.ids.length+"画面"),btn("復元",()=>restorePreset(x)),btn("削除",()=>{presets=presets.filter(p=>p.id!==x.id);store.set("presets",presets);showPresets()}));list.append(r)}}
function savePreset(){let name=$("preset-name").value.trim();if(!name){toast("設定名を入力してください");return}presets.push({id:Date.now()+"-"+Math.random(),name,ids:slots.map(s=>s.camera.id),active});store.set("presets",presets);$("preset-name").value="";showPresets()}
function restorePreset(x){let cs=x.ids.map(id=>cameras.find(c=>c.id===id));if(![1,2,4].includes(cs.length)||cs.some(c=>!c)){toast("保存したカメラが見つかりません");return}stopTour();setLayout(cs.length);cs.forEach((c,i)=>setCamera(i,c));selectSlot(Math.max(0,Math.min(x.active||0,cs.length-1)));$("preset-dialog").close()}
function channelMatch(c){let t=c.name+" "+c.city;switch(channel){case "":return true;case "night":{let h=localHour(c);return [0,2].includes(c.cat)&&(h>=18||(h>=0&&h<6))}case "snow":return c.country==="日本"&&/雪|スキー|ニセコ|白馬|蔵王|八甲田|札幌|山形/.test(t);case "beach":return /ビーチ|海岸|海水浴|砂浜|beach/i.test(t);case "airport":return /空港|滑走路|airport/i.test(t);case "rail":return /鉄道|駅|列車|新幹線|rail/i.test(t)&&c.cat===4;case "animals":return c.cat===5;default:return !!channels.find(x=>x.id===channel)?.ids.includes(c.id)}}
function refreshChannels(){let e=$("channel");e.replaceChildren();for(let [v,n] of [["","すべてのカメラ"],...Object.entries(themes),...channels.map(x=>[x.id,x.name])]){let o=el("option","",n);o.value=v;e.append(o)}e.value=channel;renderList()}
function recordHealth(c,state,code){let old=health[c.id]||{};health[c.id]={...old,state,code,at:Date.now(),...(state==="playing"?{lastSuccess:Date.now()}:{})};store.set("health",health);renderList()}
function showHealth(){let list=$("health-results");list.replaceChildren();let rows=cameras.filter(c=>["error","ended"].includes(health[c.id]?.state));$("health-summary").textContent=rows.length+" 件の最終観測がエラーまたは終了（配信停止の確定ではありません）";for(let c of rows){let h=health[c.id],r=el("div","manage-row");r.append(el("span","",c.name+" ｜ "+healthReason(h)+" ｜ "+new Date(h.at).toLocaleString("ja-JP")+" ｜ 最終再生: "+(h.lastSuccess?new Date(h.lastSuccess).toLocaleString("ja-JP"):"未記録")),btn("再確認",()=>{$("health-dialog").close();setCamera(active,c,true)}));list.append(r)}}
function showChannelEditor(){let select=$("edit-channel");select.replaceChildren();for(let [v,n] of [["","新規作成"],...channels.map(x=>[x.id,x.name])]){let o=el("option","",n);o.value=v;select.append(o)}select.value="";loadChannelEditor();$("channel-dialog").showModal()}
function loadChannelEditor(){let x=channels.find(x=>x.id===$("edit-channel").value);$("channel-name").value=x?.name||"";let list=$("channel-items");list.replaceChildren();for(let c of cameras){let label=el("label","channel-item"),check=el("input");check.type="checkbox";check.value=c.id;check.checked=!!x?.ids.includes(c.id);label.append(check,el("span","",c.name+" ｜ "+c.country));list.append(label)}}
function saveChannel(){let name=$("channel-name").value.trim(),ids=$("channel-items").children;let chosen=Array.from(ids).map(x=>x.children[0]).filter(x=>x.checked).map(x=>x.value);if(!name||!chosen.length){$("channel-error").textContent="名前とカメラを選択してください";return}let id=$("edit-channel").value||"my-"+Date.now();channels=channels.filter(x=>x.id!==id);channels.push({id,name,ids:chosen});store.set("channels",channels);channel=id;refreshChannels();$("channel-dialog").close()}

function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
function btn(txt,fn,cls){const b=el("button",cls,txt);b.type="button";b.onclick=fn;return b}
function toast(msg){$("toast").textContent=msg;$("toast").style.display="block";clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").style.display="none",2600)}
const regions={asia:["中国","台湾","韓国","タイ","香港","シンガポール","インドネシア","フィリピン"],europe:["オランダ","オーストリア","チェコ","フィンランド","アイルランド","スロベニア","スイス","イタリア","イギリス","スペイン","アイスランド","ドイツ","クロアチア","ポルトガル","ノルウェー","フランス","スウェーデン","ギリシャ"],north:["アメリカ","カナダ"],latin:["パナマ","アルバ","ジャマイカ","キュラソー","シント・マールテン","ブラジル","イギリス領ケイマン諸島","メキシコ"],africa:["ナミビア","南アフリカ","ケニア","ボツワナ","タンザニア","ジンバブエ"],oceania:["オーストラリア","ニュージーランド"],middle:["イスラエル"]};
function matchesRegion(c,region){return !region|| (region==="jp"?c.country==="日本":region==="other"?c.country!=="日本":(regions[region]||[]).includes(c.country))}
function updateCountries(){let select=$("country"),prior=select.value,region=$("region").value;let countries=[...new Set(cameras.filter(c=>matchesRegion(c,region)).map(c=>c.country))].sort((a,b)=>a.localeCompare(b,"ja"));select.replaceChildren();let all=el("option","","すべての国・地域");all.value="";select.append(all);for(let c of countries){let o=el("option","",c);o.value=c;select.append(o)}select.value=region!=="jp"&&countries.includes(prior)?prior:"";select.hidden=region==="jp";updateJapanFilters();}
function filtered(){let q=$("search").value.trim().toLowerCase(),cat=$("category").value,region=$("region").value,country=$("country").value;return cameras.filter(c=>sourceMatch(c)&&dayMatch(c)&&channelMatch(c)&&searchCamera(c,q)&&(!cat||String(c.cat)===cat)&&matchesRegion(c,region)&&domesticMatch(c)&&(!country||c.country===country)&&(!favoriteOnly||favorites.has(c.id)))}
// Catalog order is a device-local preference, independent of tour order and Firebase.
const CATALOG_ORDERS=["random","jp","overseas","region","new","favorite","original"];
let catalogOrder=store.get("catalogOrder","random");
if(!CATALOG_ORDERS.includes(catalogOrder))catalogOrder="random";
const shuffledIds=cameras.map(c=>c.id);
for(let i=shuffledIds.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[shuffledIds[i],shuffledIds[j]]=[shuffledIds[j],shuffledIds[i]]}
if(shuffledIds.length>1&&shuffledIds[0]===store.get("lastStartupCamera",""))[shuffledIds[0],shuffledIds[1]]=[shuffledIds[1],shuffledIds[0]];
const sessionRank=new Map(shuffledIds.map((id,i)=>[id,i]));
function orderedCameras(rows,mode=catalogOrder){
 // Newly registered or synced IDs get a rank once, without shuffling existing IDs.
 for(const c of cameras)if(!sessionRank.has(c.id))sessionRank.set(c.id,sessionRank.size);
 const rank=c=>sessionRank.get(c.id)??Number.MAX_SAFE_INTEGER;
 const byRandom=(a,b)=>rank(a)-rank(b);
 const index=new Map(cameras.map((c,i)=>[c.id,i]));
 const byRegistration=(a,b)=>(index.get(a.id)??0)-(index.get(b.id)??0);
 const prefRank=c=>{let p=cameraPrefectures(c).map(p=>JP_PREFS.indexOf(p)).filter(i=>i>=0);return p.length?Math.min(...p):JP_PREFS.length};
 const jp=c=>c.country==="日本"?0:1;
 return [...rows].sort((a,b)=>{
  switch(mode){
   case "jp":return jp(a)-jp(b)||byRandom(a,b);
   case "overseas":return jp(b)-jp(a)||byRandom(a,b);
   case "region":return a.country.localeCompare(b.country,"ja")||(a.country==="日本"?prefRank(a)-prefRank(b):String(a.city).localeCompare(String(b.city),"ja"))||a.name.localeCompare(b.name,"ja")||byRegistration(a,b);
   case "new":return byRegistration(b,a);
   case "favorite":return Number(favorites.has(b.id))-Number(favorites.has(a.id))||byRandom(a,b);
   case "original":return byRegistration(a,b);
   default:return byRandom(a,b);
  }
 });
}
function startupCamera(){const eligible=orderedCameras(cameras.filter(c=>isYoutube(c)&&!blocked(c)),"random"),last=store.get("lastStartupCamera","");const c=eligible.length>1&&eligible[0].id===last?eligible[1]:eligible[0];if(c)store.set("lastStartupCamera",c.id);return c}
$("catalog-order").value=catalogOrder;
$("catalog-order").onchange=()=>{const v=$("catalog-order").value;catalogOrder=CATALOG_ORDERS.includes(v)?v:"random";$("catalog-order").value=catalogOrder;store.set("catalogOrder",catalogOrder);$("results").scrollTop=0;renderList()};
function updateFavorite(c){if(favorites.has(c.id))favorites.delete(c.id);else favorites.add(c.id);store.set("favorites",[...favorites]);renderList();slots.forEach(s=>{s.fav.textContent=favorites.has(s.camera.id)?"★":"☆";s.fav.classList.toggle("on",favorites.has(s.camera.id))})}
function renderList(){
 const list=$("results"), prior=list.scrollTop; list.replaceChildren();
 let arr=orderedCameras(filtered().filter(c=>!hideFailed||!blocked(c)));$("count").textContent=cameras.length+" カメラ候補";$("list-empty").hidden=arr.length>0;$("list-empty").textContent=$("source-filter").value==="external"&&!externalCatalog.length?"YouTube以外のリアルタイム動画は、配信許可・再生条件を確認中です（登録0件）。":"条件に合うカメラがありません。";$("result-count").textContent=arr.length+" 件 ／ 全 "+cameras.length+" 件";
 for(let c of arr){let row=el("div","camera"+(slots[active]?.camera.id===c.id?" active":""));
  let im;if(isYoutube(c)){im=el("img","thumb");im.src="https://i.ytimg.com/vi/"+c.id+"/mqdefault.jpg";im.alt="";im.loading="lazy";im.onerror=()=>im.style.visibility="hidden"}else im=el("span","thumb external-thumb","LIVE");
  let b=btn("",()=>{selectCameraFromList(c);if(immersive||innerWidth<=1024)$("catalog").classList.remove("open")},"camera-copy");
  b.append(el("strong","",c.name),el("small","",cameraPlace(c)+" · "+CATEGORIES[c.cat]+" · "+sourceName(c)));
  if(blocked(c))b.append(el("small","health-warning",healthReason(health[c.id])));
  else if(c.pendingPlayback&&!health[c.id]?.lastSuccess)b.append(el("small","health-warning","実再生未確認"));
  let star=btn(favorites.has(c.id)?"★":"☆",()=>updateFavorite(c),"star"+(favorites.has(c.id)?" on":""));star.setAttribute("aria-label",c.name+" お気に入り");
  row.append(im,b,star);list.append(row);
 }list.scrollTop=prior;
}
function selectCameraFromList(c){const existing=slots.findIndex(s=>s.camera.id===c.id);if(existing>=0){selectSlot(existing);return}setCamera(active,c)}
function status(s,txt,cls=""){s.status.textContent=txt;s.status.className="status "+cls}
function destroy(s){if(!s)return;clearTimeout(s.wait);s.dead=true;try{s.player?.destroy()}catch{}}
function selectSlot(i){if(i<0||i>=slots.length)return;active=i;slots.forEach((s,j)=>{s.tile.classList.toggle("active",j===i);try{if(sound&&i===j)s.player?.unMute();else s.player?.mute()}catch{};s.audio.textContent=isYoutube(s.camera)?((sound&&i===j)?"音声 ON":"消音"):"音声は配信元"});renderList()}
function setCamera(i,c,force=false){if(!c)return;const s=slots[i];if(s&&!force&&s.camera.id===c.id)return;const detailsOpen=!!s?.detailsOpen;if(s)destroy(s);
 const tile=el("article","tile"),screen=el("div","screen"),info=el("div","info"),left=el("div","info-main"),controls=el("div","tile-buttons");
 const ext=externalFor(c);
 const frame=el("iframe","player");frame.title=ext?.title||c.name+" YouTube プレイヤー";frame.allow=ext?"fullscreen":"accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";frame.allowFullscreen=true;frame.referrerPolicy="strict-origin-when-cross-origin";
 const params=new URLSearchParams({autoplay:"1",mute:"1",playsinline:"1",enablejsapi:"1",rel:"0"});if(location.protocol.startsWith("http"))params.set("origin",location.origin);
 frame.src=ext?ext.embedUrl:"https://www.youtube.com/embed/"+c.id+"?"+params;screen.append(frame);if(ext&&tour)stopTour();
 const st={camera:c,tile,frame,status:el("span","status",ext?"配信元のプレイヤーで再生・確認":"接続中…"),dead:false,detailsOpen,clock:el("small"),weather:el("small","weather-line")};
 let title=el("h3","",c.name),meta=el("small","",cameraPlace(c)),link=el("a","","配信元で見る");link.href=ext?ext.sourceUrl:"https://www.youtube.com/watch?v="+c.id;link.target="_blank";link.rel="noopener noreferrer";
 const details=el("div","info-details");details.id="camera-details-"+i;
 details.append(el("small","",CATEGORIES[c.cat]+" ｜ "+c.provider),st.clock,st.weather,link);
 const toggle=btn("",()=>{st.detailsOpen=!st.detailsOpen;applyDetails()},"detail-toggle");
 function applyDetails(){details.hidden=!st.detailsOpen;toggle.textContent=st.detailsOpen?"詳細 ▲":"詳細 ▼";toggle.setAttribute("aria-expanded",String(st.detailsOpen))}
 toggle.setAttribute("aria-controls",details.id);st.details=details;st.detailToggle=toggle;applyDetails();
 left.append(title,meta,st.status);if(ext){const credit=el("a","external-credit",ext.credit);credit.href=ext.sourceUrl;credit.target="_blank";credit.rel="noopener noreferrer";left.append(credit,el("small","","外部サイトの映像です。再生・広告は配信元の仕様に従います。"))}
 st.fav=btn(favorites.has(c.id)?"★":"☆",()=>updateFavorite(c),"star"+(favorites.has(c.id)?" on":""));st.fav.setAttribute("aria-label","お気に入り");
 st.audio=btn(ext?"音声は配信元":"消音",()=>{if(ext){toast("音声は配信元のプレイヤーで操作してください");return}if(!st.player){toast("音量はYouTubeプレイヤーで操作してください");return}sound=!(sound&&active===i);selectSlot(i);},"");
 const pick=btn("選択",()=>{selectSlot(i);if(immersive||innerWidth<=1024)$("catalog").classList.add("open")},"slot-pick");const retry=btn("↻",()=>setCamera(i,c,true));retry.title="再接続";
 controls.append(pick,st.fav,st.audio,retry,toggle);info.append(left,controls,details);tile.append(screen,info);
 if(s)s.tile.replaceWith(tile);else $("view").append(tile);slots[i]=st;recent=[c.id,...recent.filter(id=>id!==c.id)].slice(0,40);
 tile.classList.toggle("active",i===active);clock();renderList();updateWeather(st);
 if(api&&!ext)attach(st);
 if(!ext)st.wait=setTimeout(()=>{if(!st.dead&&st.status.textContent==="接続中…")status(st,"プレイヤーで配信状態を確認")},12000);
}
function attach(s){if(s.dead||s.player||!isYoutube(s.camera))return;try{s.player=new YT.Player(s.frame,{events:{
 onReady:e=>{if(s.dead)return;try{e.target.mute();e.target.playVideo()}catch{}status(s,"配信元プレイヤー準備完了")},
 onStateChange:e=>{if(s.dead)return;const n=e.data;if(n===1){recordHistory(s.camera);recordHealth(s.camera,"playing","再生成功");status(s,"再生中・ライブ表示はプレイヤーで確認","playing");clearTimeout(s.wait)}else if(n===0){recordHealth(s.camera,"ended","動画終了");status(s,"配信終了または動画終了","error");if(tour)skipFailed(s)}else if(n===2)status(s,"一時停止");else if(n===3)status(s,"読み込み中…");},
 onError:e=>{if(s.dead)return;recordHealth(s.camera,"error",String(e.data));status(s,healthReason(health[s.camera.id])+"（"+e.data+"）","error");if(tour)skipFailed(s)},
 onAutoplayBlocked:()=>{if(!s.dead)status(s,"プレイヤーの再生ボタンを押してください")}
 }})}catch{status(s,"プレイヤーで配信状態を確認")}}
const failed=new Set();
function skipFailed(s){failed.add(s.camera.id);let ix=slots.indexOf(s);if(ix<0)return;setTimeout(()=>{if(tour&&slots[ix]===s){let c=choose(ix,1,true,true);if(c)setCamera(ix,c);else{stopTour();toast("再生可能な候補を確認してください")}}},1500)}
window.onYouTubeIframeAPIReady=()=>{api=true;slots.forEach(attach)};
let script=el("script");script.src="https://www.youtube.com/iframe_api";script.async=true;script.onerror=()=>slots.filter(s=>isYoutube(s.camera)).forEach(s=>status(s,"プレイヤーで配信状態を確認"));document.head.append(script);
function choose(i,dir=1,random=false,skip=false){let a=orderedCameras(filtered());a=a.filter(c=>!blocked(c));if(skip)a=a.filter(c=>isYoutube(c)&&!failed.has(c.id));let current=slots[i]?.camera.id,occupied=new Set(slots.filter((s,j)=>j!==i).map(s=>s.camera.id));let avoid=a.filter(c=>c.id!==current&&!occupied.has(c.id));if(!avoid.length)avoid=a.filter(c=>c.id!==current);if(!avoid.length)return null;if(random){if($("order").value==="smart"){let fresh=avoid.filter(c=>!recent.includes(c.id));if(fresh.length)avoid=fresh;let daylight=avoid.filter(c=>{let h=localHour(c);return h>=7&&h<18});if(daylight.length&&channel!=="night"&&Math.random()<0.7)avoid=daylight}return avoid[Math.floor(Math.random()*avoid.length)]}let start=a.findIndex(c=>c.id===current);for(let j=1;j<=a.length;j++){let ix=(start<0?(dir>0?j-1:a.length-j):(start+j*dir+a.length*2)%a.length);let c=a[ix];if(avoid.includes(c))return c}return avoid[0]}
function move(dir,random=false){const c=choose(active,dir,random);if(c)setCamera(active,c);else toast("切り替え先のカメラがありません")}
function setLayout(n){layout=n;active=Math.min(active,n-1);while(slots.length>n){let s=slots.pop();destroy(s);s.tile.remove()}while(slots.length<n){let i=slots.length;let c=choose(i,1,false)||cameras.find(c=>!blocked(c));if(!c){n=slots.length;layout=n;break}setCamera(i,c)}$("view").className="view layout"+n;document.querySelectorAll("[data-layout]").forEach(b=>b.classList.toggle("active",+b.dataset.layout===n));selectSlot(active)}
function clock(){for(let s of slots)s.clock.textContent=localInfo(s.camera)}
setInterval(()=>slots.forEach(updateWeather),900000);
function schedule(){clearTimeout(timer);deadline=Date.now()+Number($("interval").value)*1000;timer=setTimeout(()=>{if(!tour)return;for(let i=0;i<slots.length;i++){let c=choose(i,1,$("order").value!=="sequence",true);if(c)setCamera(i,c)}schedule()},Number($("interval").value)*1000)}
function stopTour(){tour=false;clearTimeout(timer);$("tour").textContent="▶ 開始";$("tour-status").textContent="停止中"}
$("tour").onclick=()=>{if(tour){stopTour();return}if(!filtered().some(c=>isYoutube(c)&&!blocked(c))){toast("自動周遊できるカメラがありません");return}tour=true;failed.clear();for(let i=0;i<slots.length;i++){if(blocked(slots[i].camera)||!isYoutube(slots[i].camera)||!filtered().some(c=>c.id===slots[i].camera.id)){let c=choose(i,1,$("order").value!=="sequence",true);if(c)setCamera(i,c)}}$("tour").textContent="■ 停止";schedule()};
$("interval").onchange=()=>{if(tour)schedule()};
setInterval(()=>{clock();if(tour){let s=Math.max(0,Math.ceil((deadline-Date.now())/1000));$("tour-status").textContent="次の切り替えまで "+Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}},1000);
CATEGORIES.forEach((c,i)=>{for(let id of ["category","add-cat"]){let o=el("option","",c);o.value=i;$(id).append(o)}});
$("source-filter").onchange=()=>{if(tour&&!filtered().some(c=>isYoutube(c)&&!blocked(c)))stopTour();renderList()};
$("search").oninput=renderList;$("category").onchange=renderList;$("region").onchange=()=>{updateCountries();renderList()};$("country").onchange=()=>{if($("country").value==="日本"){$("region").value="jp";updateCountries()}renderList()};$("jp-area").onchange=()=>{updateJapanFilters();renderList()};$("jp-pref").onchange=renderList;
$("favorites").onclick=()=>{favoriteOnly=!favoriteOnly;$("favorites").setAttribute("aria-pressed",favoriteOnly);renderList()};
$("prev").onclick=()=>move(-1);$("next").onclick=()=>move(1);$("shuffle").onclick=()=>move(1,true);
document.querySelectorAll("[data-layout]").forEach(b=>b.onclick=()=>setLayout(+b.dataset.layout));
$("full").onclick=toggleImmersive;
$("immersive-list").onclick=()=>$("catalog").classList.toggle("open");
$("immersive-map").onclick=()=>$("open-map").click();
$("toggle-list").onclick=()=>$("catalog").classList.toggle("open");$("close-list").onclick=()=>$("catalog").classList.remove("open");
fillOptions($("add-pref"),"未指定",JP_PREFS.map(p=>[p,p]));
$("add").onclick=()=>$("add-dialog").showModal();$("cancel").onclick=()=>$("add-dialog").close();
function videoId(raw){try{let u=new URL(raw),h=u.hostname.toLowerCase(),id=null;if(h==="youtu.be")id=u.pathname.split("/")[1];else if(["www.youtube.com","youtube.com","m.youtube.com"].includes(h))id=u.searchParams.get("v")||(/^\/(live|embed)\//.test(u.pathname)?u.pathname.split("/")[2]:null);return /^[\w-]{11}$/.test(id||"")?id:null}catch{return null}}
$("add-form").onsubmit=e=>{e.preventDefault();let f=new FormData(e.currentTarget),id=videoId(f.get("url")),err=$("form-error");err.textContent="";if(!id){err.textContent="YouTube 動画URLを入力してください。";return}if(cameras.some(c=>c.id===id)){err.textContent="すでに登録済みです。";return}let tz=String(f.get("tz")).trim();try{new Intl.DateTimeFormat("ja-JP",{timeZone:tz})}catch{err.textContent="タイムゾーンを確認してください。";return}let c={id,name:String(f.get("name")).trim(),country:String(f.get("country")).trim(),city:String(f.get("city")).trim(),cat:+f.get("cat"),tz,provider:"ユーザー登録"};if(c.country==="日本"&&JP_PREFS.includes(f.get("pref")))c.prefectures=[f.get("pref")];let latRaw=String(f.get("lat")??"").trim(),lonRaw=String(f.get("lon")??"").trim();if(latRaw||lonRaw){let lat=Number(latRaw),lon=Number(lonRaw);if(!latRaw||!lonRaw||!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180){err.textContent="緯度・経度は両方を正しい範囲で入力してください。";return}c.lat=lat;c.lon=lon;}custom.push(c);cameras.push(c);store.set("custom",custom);updateCountries();$("add-dialog").close();e.currentTarget.reset();setCamera(active,c);toast("カメラを登録しました")};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&immersive&&!fullscreenRoot()&&!document.querySelector?.("dialog[open]")){if($("catalog").classList.contains?.("open"))$("catalog").classList.remove("open");else toggleImmersive();return}if(["INPUT","SELECT","TEXTAREA","BUTTON"].includes(document.activeElement?.tagName)||$("add-dialog").open||$("map-dialog").open||$("channel-dialog").open||$("health-dialog").open||$("history-dialog").open||$("preset-dialog").open)return;if(e.key==="ArrowLeft"){e.preventDefault();move(-1)}if(e.key==="ArrowRight"){e.preventDefault();move(1)}if(e.key.toLowerCase()==="f")$("full").click()});
$("channel").onchange=()=>{channel=$("channel").value;renderList()};
$("manage-channels").onclick=showChannelEditor;$("edit-channel").onchange=loadChannelEditor;$("channel-save").onclick=saveChannel;$("channel-close").onclick=()=>$("channel-dialog").close();
$("channel-delete").onclick=()=>{let id=$("edit-channel").value;if(!id)return;channels=channels.filter(x=>x.id!==id);store.set("channels",channels);if(channel===id)channel="";refreshChannels();$("channel-dialog").close()};
$("health-open").onclick=()=>{showHealth();$("health-dialog").showModal()};$("health-close").onclick=()=>$("health-dialog").close();
$("day-filter").onchange=renderList;
setInterval(()=>{if($("day-filter").value||channel==="night")renderList()},60000);
$("history-open").onclick=()=>{showHistory();$("history-dialog").showModal()};$("history-close").onclick=()=>$("history-dialog").close();
$("history-clear").onclick=()=>{history=[];store.set("history",history);showHistory()};
$("preset-open").onclick=()=>{showPresets();$("preset-dialog").showModal()};$("preset-close").onclick=()=>$("preset-dialog").close();$("preset-save").onclick=savePreset;
updateCountries();refreshChannels();setCamera(0,startupCamera()||cameras[0]);renderList();
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).catch(()=>{});

window.lweApplySync=(k,v)=>{if(k==="favorites"){favorites=new Set(v);slots.forEach(s=>{s.fav.textContent=favorites.has(s.camera.id)?"★":"☆";s.fav.classList.toggle("on",favorites.has(s.camera.id))})}if(k==="custom"){custom=v;cameras=[...new Map([...seed,...custom,...externalCatalog].map(c=>[c.id,c])).values()];updateCountries()}if(k==="channels"){channels=v;refreshChannels()}if(k==="history"){history=v;if($("history-dialog").open)showHistory()}if(k==="presets"){presets=v;if($("preset-dialog").open)showPresets()}renderList()};
