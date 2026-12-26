// 地方区分は8地方。三重県は近畿に分類。県境をまたぐカメラは両県で検索。
const JP_AREAS={
 "北海道":["北海道"],
 "東北":["青森県","岩手県","宮城県","秋田県","山形県","福島県"],
 "関東":["茨城県","栃木県","群馬県","埼玉県","千葉県","東京都","神奈川県"],
 "中部":["新潟県","富山県","石川県","福井県","山梨県","長野県","岐阜県","静岡県","愛知県"],
 "近畿":["三重県","滋賀県","京都府","大阪府","兵庫県","奈良県","和歌山県"],
 "中国":["鳥取県","島根県","岡山県","広島県","山口県"],
 "四国":["徳島県","香川県","愛媛県","高知県"],
 "九州・沖縄":["福岡県","佐賀県","長崎県","熊本県","大分県","宮崎県","鹿児島県","沖縄県"]
};
const JP_PREFS=Object.values(JP_AREAS).flat();
const JP_ALIASES=Object.fromEntries(JP_PREFS.flatMap(p=>[[p,p],[p==="北海道"?p:p.slice(0,-1),p]]));
Object.assign(JP_ALIASES,{"札幌":"北海道","札幌市":"北海道","北広島":"北海道"});
function cameraPrefectures(c){
 if(c.country!=="日本")return [];
 if(Array.isArray(c.prefectures)){const valid=c.prefectures.filter(p=>JP_PREFS.includes(p));if(valid.length)return [...new Set(valid)]}
 return [...new Set(String(c.city||"").split(/[・、/／]/).map(p=>JP_ALIASES[p]).filter(p=>JP_PREFS.includes(p)))];
}
function matchesJapan(c,area,pref){
 if(!area&&!pref)return true;
 if(c.country!=="日本")return false;
 const ps=cameraPrefectures(c);
 return (!area||ps.some(p=>JP_AREAS[area]?.includes(p)))&&(!pref||(pref==="unknown"?!ps.length:ps.includes(pref)));
}
function cameraPlace(c){
 const ps=cameraPrefectures(c);
 return c.country+" · "+(ps.length&&!ps.some(p=>c.city.includes(p)||c.city===p.slice(0,-1))?ps.join("・")+" · ":"")+c.city;
}
function searchCamera(c,q){
 const hay=[c.name,c.city,c.country,c.provider,...cameraPrefectures(c)].join(" ").toLowerCase();
 return q.trim().toLowerCase().split(/\s+/).filter(Boolean).every(word=>hay.includes(word));
}
function fillOptions(select,all,items,prior=select.value){
 select.replaceChildren();
 for(const [v,t] of [["",all],...items]){const o=document.createElement("option");o.value=v;o.textContent=t;select.append(o)}
 select.value=items.some(([v])=>v===prior)?prior:"";
}
function updateJapanFilters(prefix="",reset=false){
 const group=document.getElementById(prefix+"jp-filters"),area=document.getElementById(prefix+"jp-area"),pref=document.getElementById(prefix+"jp-pref");
 const isJapan=document.getElementById(prefix+"region").value==="jp";
 group.hidden=!isJapan;
 if(!isJapan||reset){area.value="";pref.value=""}
 fillOptions(area,"すべての地方",Object.keys(JP_AREAS).map(a=>[a,a]));
 const ps=JP_AREAS[area.value]||JP_PREFS;
 const items=ps.map(p=>[p,p+" ("+cameras.filter(c=>cameraPrefectures(c).includes(p)).length+")"]);
 if(!area.value&&cameras.some(c=>c.country==="日本"&&!cameraPrefectures(c).length))items.push(["unknown","都道府県未登録"]);
 fillOptions(pref,"すべての都道府県",items);
}
function domesticMatch(c,prefix=""){
 return document.getElementById(prefix+"region").value!=="jp"||matchesJapan(c,document.getElementById(prefix+"jp-area").value,document.getElementById(prefix+"jp-pref").value)
}
