"use strict";
let liveMap=null, markerLayer=null, detailedLayer=null, mapFavoriteOnly=false, mapSelected=null, mapDetail=true, mapRows=[], mapZoomHandler=null;
const MAP_COLORS=["#4aa9f8","#36c88a","#dcac50","#c388ea","#f28064","#67c9cd"];
const MAP_ICONS=["街","景","旅","気","交","動"];
const MAP_WORLD=[[ -62,-180],[82,180]];
const MAP_JAPAN=[[24,122],[46,146]];
function mapFilter(){let q=$("map-search").value.trim().toLowerCase().split(/\s+/).filter(Boolean),r=$("map-region").value,cat=$("map-category").value;return cameras.filter(c=>matchesRegion(c,r)&&(!cat||String(c.cat)===cat)&&(!mapFavoriteOnly||favorites.has(c.id))&&domesticMatch(c,"map-")&&searchCamera(c,q.join(" ")))}
function groupMapPoints(rows,project,radius=42){let groups=[];for(let c of rows){let coords=cameraCoordinates(c);if(!coords)continue;const p=project(coords);if(!Number.isFinite(p.x)||!Number.isFinite(p.y))continue;let g=groups.find(a=>Math.hypot(a.x-p.x,a.y-p.y)<=radius);if(!g){g={x:p.x,y:p.y,rows:[]};groups.push(g)}g.rows.push(c);const n=g.rows.length;g.x+=(p.x-g.x)/n;g.y+=(p.y-g.y)/n;}return groups}
function mapSelectCamera(c){if(tour)stopTour();selectCameraFromList(c);$("map-dialog").close();toast(c.name+" を選択")}
function renderMapResults(rows,title){let list=$("map-camera-results");list.replaceChildren();$("map-result-title").textContent=title;$("map-result-count").textContent=rows.length+"件";for(let c of rows){let b=btn("",()=>mapSelectCamera(c),"map-camera-row");let thumb=el("span","map-category-chip",MAP_ICONS[c.cat]||"●");thumb.style.background=MAP_COLORS[c.cat]||"#56718b";let copy=el("span","map-camera-text");copy.append(el("strong","",c.name),el("small","",cameraPlace(c)+" · "+(CATEGORIES[c.cat]||"")));let play=el("span","map-play","▶");b.append(thumb,copy,play);list.append(b)}if(!rows.length)list.append(el("p","muted","該当するカメラがありません。"))}
function drawMapPins(){
 if(!liveMap||!markerLayer)return;markerLayer.clearLayers();
 let groups=groupMapPoints(mapRows,coords=>liveMap.latLngToContainerPoint(coords),42);
 for(let g of groups){
  let c=g.rows[0],n=g.rows.length,at=liveMap.containerPointToLatLng([g.x,g.y]);
  let color=n>1?"#2677a8":MAP_COLORS[c.cat]||"#577a96",inner=n>1?String(n):(MAP_ICONS[c.cat]||"●");
  let icon=L.divIcon({className:"map-pin-wrap",html:'<span class="map-pin" style="--pin:'+color+'">'+inner+'</span>',iconSize:[32,32],iconAnchor:[16,16]});
  let label=n>1?n+"か所のカメラ":c.name;
  let m=L.marker(at,{icon,title:label,alt:label,keyboard:true,riseOnHover:true}).addTo(markerLayer);
  m.on("click",()=>{mapSelected=g.rows.map(x=>x.id);renderMapResults(g.rows,n>1?"周辺のカメラ":c.city);});
  m.bindTooltip(el("span","",label),{direction:"top",offset:[0,-15]});
 }
 const missing=mapRows.filter(c=>!cameraCoordinates(c)).length;
 $("map-status").textContent=(mapRows.length-missing)+"件を地図に表示"+(missing?" · 位置未登録 "+missing+"件":"");
}
function refreshMap(fit=false){mapRows=mapFilter();mapSelected=null;renderMapResults(mapRows,"該当カメラ");if(liveMap){if(fit)fitMapRows();else drawMapPins()}}
function fitMapRows(){if(!liveMap)return;const coords=mapRows.map(cameraCoordinates).filter(Boolean);if(!coords.length){drawMapPins();return}if(coords.length===1)liveMap.setView(coords[0],8);else liveMap.fitBounds(L.latLngBounds(coords),{padding:[40,40],maxZoom:8,animate:false});drawMapPins()}
function toggleDetail(){if(!liveMap)return;mapDetail=!mapDetail;applyDetail()}
function applyDetail(){if(!liveMap)return;if(mapDetail){if(!detailedLayer){detailedLayer=L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',noWrap:true,keepBuffer:1});detailedLayer.on("tileerror",()=>{$("map-status").textContent="詳細地図を読めない場合も、同梱地図で探索できます"})}detailedLayer.addTo(liveMap)}else if(detailedLayer)liveMap.removeLayer(detailedLayer);$("map-detail").textContent="詳細地図 "+(mapDetail?"ON":"OFF");$("map-detail").setAttribute("aria-pressed",mapDetail)}
function initLiveMap(){if(liveMap)return;if(typeof L==="undefined"||typeof WORLD_DATA==="undefined"){ $("map-status").textContent="地図を読み込めませんでした。一覧から視聴できます。";return}
 liveMap=L.map("world-map",{minZoom:1,maxZoom:18,worldCopyJump:false,maxBounds:[[-85,-180],[85,180]],maxBoundsViscosity:0.7,scrollWheelZoom:true,attributionControl:true,zoomControl:true});
 liveMap.createPane("baseVector");liveMap.getPane("baseVector").style.zIndex=180;
 L.geoJSON(WORLD_DATA,{pane:"baseVector",interactive:false,style:{color:"#637e80",weight:0.75,fillColor:"#506b67",fillOpacity:0.92}}).addTo(liveMap);
 liveMap.attributionControl.addAttribution('<a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a>');
 markerLayer=L.layerGroup().addTo(liveMap); liveMap.setView([20,15],2);
 liveMap.on("moveend zoomend",drawMapPins);
 applyDetail();
}
function openLiveMap(){
 $("map-slot").textContent="選んだカメラを現在の枠（"+(active+1)+"）で再生";
 $("map-dialog").showModal();
 // 一覧の絞り込み条件を引き継ぎ、地図内でも自由に変更できる。
 $("map-region").value=$("region").value;$("map-category").value=$("category").value;$("map-search").value=[$("search").value,$("country").value].filter(Boolean).join(" ");mapFavoriteOnly=favoriteOnly;$("map-favorites").setAttribute("aria-pressed",mapFavoriteOnly);
 updateJapanFilters("map-");$("map-jp-area").value=$("jp-area").value;updateJapanFilters("map-");$("map-jp-pref").value=$("jp-pref").value;initLiveMap();refreshMap();if(liveMap){liveMap.invalidateSize({animate:false});if($("map-region").value==="jp"&&!$("map-jp-area").value&&!$("map-jp-pref").value)liveMap.fitBounds(MAP_JAPAN,{padding:[18,18],animate:false});else if(mapRows.length<cameras.length&&mapRows.length)fitMapRows();else liveMap.fitBounds(MAP_WORLD,{padding:[12,12],animate:false});drawMapPins()}
}
$("open-map").onclick=openLiveMap;
$("map-close").onclick=()=>$("map-dialog").close();
$("map-world").onclick=()=>{$("map-region").value="";updateJapanFilters("map-",true);refreshMap();if(liveMap)liveMap.fitBounds(MAP_WORLD,{padding:[12,12],animate:false})};
$("map-japan").onclick=()=>{$("map-region").value="jp";updateJapanFilters("map-",true);refreshMap();if(liveMap)liveMap.fitBounds(MAP_JAPAN,{padding:[18,18],animate:false})};
$("map-fit").onclick=fitMapRows;
$("map-clear").onclick=()=>{mapSelected=null;renderMapResults(mapRows,"該当カメラ")};
$("map-favorites").onclick=()=>{mapFavoriteOnly=!mapFavoriteOnly;$("map-favorites").setAttribute("aria-pressed",mapFavoriteOnly);refreshMap()};
$("map-detail").onclick=toggleDetail;
$("map-region").onchange=()=>{updateJapanFilters("map-",true);refreshMap(true)};
$("map-jp-area").onchange=()=>{updateJapanFilters("map-");refreshMap(true)};
$("map-jp-pref").onchange=()=>refreshMap(true);
$("map-category").onchange=()=>refreshMap(true);
$("map-search").oninput=()=>refreshMap();
CATEGORIES.forEach((c,i)=>{let o=el("option","",c);o.value=i;$("map-category").append(o)});
$("map-legend").append(...CATEGORIES.map((c,i)=>{let e=el("span","map-legend-item",c);e.style.setProperty("--legend",MAP_COLORS[i]);return e}));
