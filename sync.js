// Local-first, authenticated per-user Firestore synchronization.
// Existing Firestore paths, payload format, local keys and owner protection are unchanged.
const keys=['favorites','custom','channels','history','presets'];
const labels={favorites:'お気に入り',custom:'追加カメラ',channels:'チャンネル',history:'視聴履歴',presets:'保存画面構成'};
const $s=id=>document.getElementById(id);
const say=t=>$s('sync-status').textContent=t;
let auth,db,api,uid,unsub=[],epoch=0,sessionMessage='未ログイン（端末内保存）',states=new Map();
const marker=k=>'lwe.sync.'+uid+'.'+k;
const recoveryKey=k=>'lwe.sync.recovery.'+uid+'.'+k;
function valid(k,v){return Array.isArray(v)&&v.every(x=>k==='favorites'?typeof x==='string':x&&typeof x==='object'&&typeof x.id==='string');}
function decode(k,raw){let v=JSON.parse(raw===null?'[]':raw);if(!valid(k,v))throw Error('データ形式が不正です');return v}
function localRaw(k){return localStorage.getItem('lwe.'+k)??'[]'}
function canonical(k,raw){return JSON.stringify(decode(k,raw))}
function count(k,raw){if(raw===undefined)return '未確認';try{return decode(k,raw).length+'件'+(raw===null?'（未登録）':'')}catch{return '形式不正'}}
function remoteRaw(k,s){if(!s.exists())return null;const r=s.data().payload;if(typeof r!=='string')throw Error('クラウドのデータ形式が不正です');decode(k,r);return r}
function newState(){return {status:'確認中',detail:'クラウドからの応答待ち',remote:undefined,busy:false,explicitEmpty:false,forceHold:false,holdReason:'',revision:0}}
function el(t,txt){let n=document.createElement(t);if(txt!==undefined)n.textContent=txt;return n}
function button(txt,f){let b=el('button',txt);b.type='button';b.onclick=f;return b}
function safeLocal(k){try{return count(k,localRaw(k))}catch{return '読み取り不可'}}
function draw(){
 const box=$s('sync-items');box.replaceChildren();
 for(const k of keys){
  const s=states.get(k),row=el('div');row.className='sync-row';
  const head=el('div');head.className='sync-row-head';head.append(el('strong',labels[k]),el('span',s?.status||'未確認'));row.append(head);
  row.append(el('small','端末：'+safeLocal(k)+' ／ Firebase：'+count(k,s?.remote)));
  if(s?.detail)row.append(el('small',s.detail));
  if(uid&&s?.status==='同期保留'&&s.remote!==undefined&&!s.busy){
   let actions=el('div');actions.className='sync-actions';
   if(k==='favorites')actions.append(button('安全に統合',()=>resolve(k,'merge')));
   else actions.append(button('統合を試す',()=>resolve(k,'merge')));
   actions.append(button('端末を使用',()=>resolve(k,'local')),button('クラウドを使用',()=>resolve(k,'remote')));
   row.append(actions);
  }
  box.append(row);
 }
 $s('sync-retry').disabled=!uid||[...states.values()].some(s=>s.busy);
 if(!uid){say(sessionMessage);return}
 let list=[...states.values()],ok=list.filter(s=>s.status==='同期済み').length;
 say(ok===keys.length?'自動同期中（5/5項目）':list.some(s=>s.status==='同期保留'||s.status==='エラー')?'一部同期保留（'+ok+'/5項目 同期済み）':'同期確認中（'+ok+'/5項目 同期済み）');
}
function setState(k,status,detail){let s=states.get(k);if(!s)return;s.status=status;s.detail=detail;draw()}
function stop(){epoch++;unsub.forEach(f=>f());unsub=[];states=new Map();uid=null;}
function saveBase(k,raw){if(raw===null)localStorage.removeItem(marker(k));else localStorage.setItem(marker(k),raw)}
function archive(k,local,remote,base,reason){
 // Retain the latest 5 pre-change snapshots per item; refuse a potentially destructive change if saving fails.
 let name=recoveryKey(k),old=JSON.parse(localStorage.getItem(name)||'[]');
 if(!Array.isArray(old))throw Error('復旧バックアップを確認できません');
 const record={at:new Date().toISOString(),reason,local,remote,base};
 localStorage.setItem(name,JSON.stringify([record,...old].slice(0,5)));
}
function applyLocal(k,raw){let data=decode(k,raw);localStorage.setItem('lwe.'+k,JSON.stringify(data));window.lweApplySync?.(k,data)}
function conflict(k,detail){setState(k,'同期保留',detail)}
function evaluate(k){
 let s=states.get(k);if(!uid||!s||s.busy||s.remote===undefined)return;
 try{
  let local=localRaw(k),base=localStorage.getItem(marker(k)),remote=s.remote;
  let l=canonical(k,local),r=canonical(k,remote),b=base===null?null:canonical(k,base);
  if(s.forceHold){conflict(k,s.holdReason||'同期中に別の変更が発生しました。再確認または復旧を選択してください。');return}
  if(l===r){
   if(l==='[]'&&b!==null&&b!=='[]'){conflict(k,'端末とクラウドが空ですが、以前の同期データが残っています。バックアップを確認してください。');return}
   saveBase(k,remote);s.explicitEmpty=false;setState(k,'同期済み',remote===null?'両方未登録':'端末とクラウドが一致');return
  }
  if(remote===null){
   if(base===null&&l!=='[]'){write(k,l,local,remote,false);return}
   conflict(k,'クラウド文書が見つかりません。端末データを保持しています。');return
  }
  if(base===null){
   if(l==='[]'&&r!=='[]'){archive(k,local,remote,base,'初回クラウド取込');applyLocal(k,remote);saveBase(k,remote);setState(k,'同期済み','クラウドから取得しました');return}
   conflict(k,'初回の端末・クラウドデータが異なります。端末データを保持しています。');return
  }
  if(r===b&&l!==b){
   if(l==='[]'&&r!=='[]'&&!s.explicitEmpty){conflict(k,'空の端末データでクラウドを上書きしないよう保護しました。');return}
   write(k,l,local,remote,false);return
  }
  if(l===b&&r!==b){
   if(r==='[]'&&l!=='[]'){conflict(k,'クラウドが空のため端末データを保護しました。');return}
   archive(k,local,remote,base,'クラウド変更の取込');applyLocal(k,remote);saveBase(k,remote);setState(k,'同期済み','クラウドから取得しました');return
  }
  conflict(k,'端末とクラウドの両方に変更があります。端末データを保持しています。');
 }catch(e){setState(k,'エラー',String(e.message||e))}
}
function refFor(k,u=uid){return api.doc(db,'liveWorldExplorerUsers',u,'settings',k)}
async function refreshKey(k,e=epoch){
 let s=states.get(k);if(!s||!uid||e!==epoch)return;
 const revision=s.revision;try{let snap=await api.getDocFromServer(refFor(k));if(e!==epoch||states.get(k)!==s||s.busy||s.revision!==revision)return;
  // Do not act on an older one-shot read if the realtime listener has advanced.
  accept(k,snap,e);
 }catch(err){if(e===epoch&&states.get(k)===s&&!s.busy&&s.revision===revision){s.remote=undefined;setState(k,'エラー',(s.holdReason?s.holdReason+' ／ ':'')+'クラウド再確認不可：'+(err.code||err.message))}}
}
function accept(k,snap,e){
 let s=states.get(k);if(e!==epoch||!s)return;
 if(snap.metadata.fromCache||snap.metadata.hasPendingWrites)return;
 s.revision++;if(s.busy){s.needsRefresh=true;return}
 try{s.remote=remoteRaw(k,snap);evaluate(k)}catch(err){s.remote=undefined;setState(k,'エラー',String(err.message||err))}
}
async function write(k,value,expectedLocal,expectedRemote,manual){
 let s=states.get(k);if(!uid||!s||s.busy)return;
 const e=epoch,u=uid,ref=refFor(k,u);
 try{decode(k,value);if(value.length>=500000)throw Error('同期データが上限を超えています');archive(k,expectedLocal,expectedRemote,localStorage.getItem(marker(k)),manual?'手動復旧前':'自動送信前')}
 catch(err){setState(k,'エラー','バックアップ・検証失敗：'+err.message);return}
 s.busy=true;s.needsRefresh=false;setState(k,'同期中','保護付き送信中');
 let didWrite=false;
 try{
  await api.runTransaction(db,async tx=>{
   const remote=remoteRaw(k,await tx.get(ref));
   if(remote!==expectedRemote&&remote!==value)throw Error('クラウドが変更されました');
   if(remote!==value)tx.set(ref,{payload:value});
  });
  didWrite=true;if(e!==epoch||states.get(k)!==s)return;
  s.remote=value;
  if(manual&&localRaw(k)!==expectedLocal){
   s.forceHold=true;s.holdReason='復旧中に端末データが変わりました。新しい端末データは保持しています。';conflict(k,s.holdReason);return
  }
  if(manual&&canonical(k,localRaw(k))!==value)applyLocal(k,value);
  saveBase(k,value);s.explicitEmpty=false;s.forceHold=false;
  setState(k,'同期済み','クラウドへの送信を確認しました');
 }catch(err){
  if(e===epoch&&states.get(k)===s){s.forceHold=true;s.holdReason=(didWrite?'送信後の端末反映保留：':'送信保留：')+String(err.code||err.message||err);conflict(k,s.holdReason);}
 }finally{
  if(e===epoch&&states.get(k)===s){s.busy=false;draw();
   // Re-read the server after a transaction: cached or in-flight listener events are not authoritative.
   await refreshKey(k,e);
  }
 }
}
function mergeValues(k,l,r){
 if(k==='favorites')return [...new Set([...l,...r])];
 let items=new Map(l.map(v=>[v.id,v]));
 for(const v of r){
  const old=items.get(v.id);
  if(k==='history'&&old){if(!Number.isFinite(v.at)||!Number.isFinite(old.at))throw Error('履歴の日付を確認できません');if(v.at>old.at)items.set(v.id,v);continue}
  if(old&&JSON.stringify(old)!==JSON.stringify(v))throw Error('同じIDの内容が異なるため、自動統合できません');
  items.set(v.id,v);
 }
 let a=[...items.values()];if(k==='history')a=a.sort((a,b)=>b.at-a.at).slice(0,100);return a;
}
async function resolve(k,mode){
 const s=states.get(k);if(!uid||!s||s.busy||s.remote===undefined||s.status!=='同期保留')return;
 try{
  const local=localRaw(k),remote=s.remote,l=decode(k,local),r=decode(k,remote);
  let result=mode==='merge'?mergeValues(k,l,r):mode==='local'?l:r;
  if(mode==='merge'&&k==='history'&&new Set([...l,...r].map(v=>v.id)).size>100&&!confirm('履歴は最新100件までです。元データはバックアップに保存します。統合しますか？'))return;
  if(mode!=='merge'&&!confirm(labels[k]+'：'+(mode==='local'?'端末':'クラウド')+'の'+result.length+'件を両方に反映します。元データは端末内に復旧用保存します。よろしいですか？'))return;
  if(mode==='merge'&&k!=='history'&&!confirm(labels[k]+'を統合し、'+result.length+'件にします。元データも復旧用に保存します。よろしいですか？'))return;
  s.forceHold=false;await write(k,JSON.stringify(result),local,remote,true);
 }catch(err){conflict(k,String(err.message||err)+'。バックアップ後に使用する側を選んでください。')}
}
function connect(user){
 stop();
 if(!user){sessionMessage='未ログイン（端末内保存）';draw();return}
 try{
  let owner=localStorage.getItem('lwe.sync.owner');
  if(owner&&owner!==user.uid){sessionMessage='別アカウントの端末データを保護中。元のアカウントでログインしてください';draw();return}
  localStorage.setItem('lwe.sync.owner',user.uid);uid=user.uid;
  for(let k of keys)states.set(k,newState());draw();let e=epoch;
  for(let k of keys){unsub.push(api.onSnapshot(refFor(k),{includeMetadataChanges:true},snap=>accept(k,snap,e),err=>{if(e===epoch){let s=states.get(k);s.revision++;s.remote=undefined;setState(k,'エラー',String(err.code||err.message||err))}}))}
 }catch(err){stop();sessionMessage='同期開始不可：'+err.message;draw()}
}
window.lweSyncChanged=(k,v)=>{
 if(!keys.includes(k))return;
 let s=states.get(k);
 if(uid&&s){if(s.remote!==undefined&&!s.busy&&s.status==='同期済み'&&Array.isArray(v)&&v.length===0)s.explicitEmpty=true;evaluate(k)}
 draw();
};
function downloadBackup(){
 try{
  const data={format:'LIVE WORLD EXPLORER sync backup',version:'0.16.1',created:new Date().toISOString(),items:{}};
  let owner=uid||localStorage.getItem('lwe.sync.owner');
  for(let k of keys){
   let base=owner?localStorage.getItem('lwe.sync.'+owner+'.'+k):null;
   let recovery=owner?localStorage.getItem('lwe.sync.recovery.'+owner+'.'+k):null;
   data.items[k]={local:localRaw(k),cloud:states.get(k)?.remote??null,cloudConfirmed:states.get(k)?.remote!==undefined,lastSynced:base,recovery:recovery?JSON.parse(recovery):[]};
  }
  let url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'})),a=el('a');a.href=url;a.download='live_world_explorer_sync_backup_'+Date.now()+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
  $s('sync-backup-note').textContent='バックアップのダウンロードを開始しました。保存先にファイルがあるか確認してください。';
 }catch(e){$s('sync-backup-note').textContent='バックアップ失敗：'+e.message}
}
$s('sync-open').onclick=()=>{draw();$s('sync-dialog').showModal()};
$s('sync-close').onclick=()=>$s('sync-dialog').close();
$s('sync-backup').onclick=downloadBackup;
$s('sync-retry').onclick=()=>{if(uid&&auth?.currentUser&&![...states.values()].some(s=>s.busy))connect(auth.currentUser)};
$s('sync-login').onclick=async()=>{try{if(!auth)throw Error('Firebase設定が必要です');await api.signInWithEmailAndPassword(auth,$s('sync-email').value,$s('sync-password').value);$s('sync-password').value=''}catch(e){say(e.message)}};
$s('sync-logout').onclick=async()=>{if(auth)await api.signOut(auth)};
window.addEventListener('online',()=>{if(uid&&auth?.currentUser&&![...states.values()].some(s=>s.busy))connect(auth.currentUser)});
draw();
(async()=>{if(!window.LWE_FIREBASE_CONFIG){sessionMessage='Firebase未設定（端末内保存）';draw();return}try{let root='https://www.gstatic.com/firebasejs/11.10.0/';let [a,b,c]=await Promise.all([import(root+'firebase-app.js'),import(root+'firebase-auth.js'),import(root+'firebase-firestore.js')]);api={...b,...c};let app=a.initializeApp(window.LWE_FIREBASE_CONFIG,'live-world-explorer');auth=b.getAuth(app);db=c.getFirestore(app);b.onAuthStateChanged(auth,connect)}catch(e){sessionMessage='Firebase接続不可：端末内保存を継続';draw()}})();
