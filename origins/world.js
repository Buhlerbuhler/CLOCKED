let era=false
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),bar=$('regions'),detail=$('detail'),menu=$('menu'),query=$('query'),results=$('results')
const wrap=x=>((x+180)%360+360)%360-180,clamp=(x,l,h)=>Math.max(l,Math.min(x,h))
let focusIndex=-1,W,H,D,min,s,x=0,y=0,grid=true,labels=true,sites=true,selected=null,cover,hit=[],raf=0,animation=0,active=0
const tiles=new Map(),bg=new Image()
function request(){if(!raf)raf=requestAnimationFrame(draw)}
bg.onload=request;bg.src='world.webp'
fetch('cover.bin').then(r=>r.arrayBuffer()).then(b=>cover=new Uint8Array(b)).catch(()=>{})
function resize(){let ratio=s/min||1;W=canvas.clientWidth;H=canvas.clientHeight;D=Math.min(devicePixelRatio,2);canvas.width=W*D;canvas.height=H*D;ctx.setTransform(D,0,0,D,0,0);min=Math.min(W/360,H/180);s=min*ratio;request()}
function constrain(){s=clamp(s,min,540);x=wrap(x);let lim=Math.max(0,90-H/(2*s));y=clamp(y,-lim,lim)}
function base(ox,oy,width){
if(!bg.naturalWidth)return
ctx.drawImage(bg,ox,oy,width,width/2)
let level=s*D>15?4:s*D>7?2:1
if(level===1)return
let size=width/(2*level)
for(let j=0;j<level;j++)for(let i=0;i<2*level;i++){
let left=ox+i*size,top=oy+j*size;if(left>W||top>H||left+size<0||top+size<0)continue
let key=level+'-'+i+'-'+j,p=tiles.get(key)
if(!p){p=new Image();p.onload=request;p.src='tiles/'+key+'.webp'}tiles.delete(key);tiles.set(key,p)
if(p.naturalWidth)ctx.drawImage(p,left,top,size+.4,size+.4)
}}
// Canvas labels use the same local variable font and palette as the controls.
function mapType(px,weight=850,spacing=-.25){
 ctx.font=weight+' '+px+'px Inter, Arial, sans-serif'
 ctx.letterSpacing=spacing+'px';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round'
}
function mapBadge(text,u,v,w,h,accent=false,selected=false){
 ctx.save()
 ctx.fillStyle=selected?'#fed500':'#0a0a0a'
 ctx.beginPath();ctx.roundRect(u-w/2,v-h/2,w,h,5);ctx.fill()
 ctx.strokeStyle=selected?'#0a0a0a':accent?'#fed500':'#fffdf2bc';ctx.lineWidth=selected?2.5:1;ctx.stroke()
 ctx.fillStyle=selected?'#0a0a0a':accent?'#fed500':'#fffdf2';ctx.fillText(text,u,v+.6)
 ctx.restore()
}
document.fonts.load('900 15px Inter').then(request,request)
// Cache one stationary illustrated view. Motion uses an overview only at the
// scales where tens of thousands of individual terrain tiles would be painted.
let movingMap=false,settleMap,groundCache,groundKey='',cachedCoast
function cameraMotion(){
 movingMap=true;clearTimeout(settleMap)
 settleMap=setTimeout(()=>{movingMap=false;request()},120)
}
function renderGround(ox,oy,width){
 if(!era||current< -2000||s<10.5||canvas.width*canvas.height>8500000){
  groundKey=''
  return terrainDraw(ox,oy,width)
 }
 if(pastDrawn){pastDrawn=false;districtCache.fill(0)}
 const key=[x,y,s,W,H,D,grid,cityLayer,chosenCell].join('/')
 if(key===groundKey){
  lastCoast=cachedCoast
  ctx.drawImage(groundCache,0,0,W,H);return
 }
 if(movingMap&&s<62){
  lastCoast=null
  for(let i=-1;i<=1;i++)if(ox+i*width<W&&ox+(i+1)*width>0)ctx.drawImage(mini,ox+i*width,oy,width,width/2)
  return
 }
 terrainDraw(ox,oy,width)
 if(movingMap)return
 if(!groundCache)groundCache=document.createElement('canvas')
 if(groundCache.width!==canvas.width||groundCache.height!==canvas.height){
  groundCache.width=canvas.width;groundCache.height=canvas.height
 }
 groundCache.getContext('2d').drawImage(canvas,0,0)
 cachedCoast=lastCoast;groundKey=key
}

function draw(){
raf=0;constrain();updateLevel();ctx.fillStyle='#0a2435';ctx.fillRect(0,0,W,H)
let width=360*s,ox=W/2-(180+x)*s,oy=H/2+(y-90)*s
ctx.save();ctx.beginPath();ctx.rect(Math.max(0,(W-width)/2),oy,Math.min(width,W),width/2);ctx.clip()
if(illustrated&&mini)renderGround(ox,oy,width)
else {for(let i=-1;i<2;i++)if(ox+i*width<W&&ox+(i+1)*width>0)base(ox+i*width,oy,width)
while(tiles.size>26)tiles.delete(tiles.keys().next().value)}
let boxes=[];hit=[]
function fits(u,v,w,h){let a=[u-w/2,v-h/2,u+w/2,v+h/2];if(a[0]<0||a[1]<0||a[2]>W||a[3]>H||boxes.some(b=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1]))return false;boxes.push(a);return true}
const project=(lon,lat)=>[W/2+wrap(lon-x)*s,H/2+(y-lat)*s]
if(focusIndex>=0&&labels){let [n,l,t]=names[focusIndex], [u,v]=project(l,t);n=n.toUpperCase();mapType(15,900);let w=ctx.measureText(n).width+24;fits(u,v-25,w,46);mapBadge(n,u,v-30,w,29,true,true);ctx.fillStyle='#fed500';ctx.beginPath();ctx.arc(u,v,5,0,7);ctx.fill()}
if(era)drawPast(project,fits,boxes);if(!era&&sites&&(s<95||selected!==null))for(let i of [selected,...stops.keys()]){
if(i===null)continue
let [name,lon,lat]=stops[i],[u,v]=project(lon,lat),on=i===selected
if(!fits(u,v,22,22))continue
ctx.save();ctx.translate(u,v);ctx.shadowBlur=5;ctx.shadowColor='#030b11';ctx.fillStyle='#112431';ctx.strokeStyle='#ffe29a';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(0,0,on?10:6.5,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#ffcf6b';ctx.rotate(Math.PI/4);ctx.fillRect(-2.5,-2.5,5,5);ctx.restore();hit.push({i,u,v,w:15,h:15})
if(labels&&(s>=13||on)){name=name.toUpperCase();mapType(13,900);let w=ctx.measureText(name).width+20
if(fits(u,v-28,w+5,27)){mapBadge(name,u,v-28,w,24,true,on);hit.push({i,u,v:v-28,w:w/2,h:13})}}
}
cityNames(project,fits);if(labels)names.forEach(([n,lon,lat,angle=0],i)=>{
if(i===focusIndex||era&&i<7)return;let [u,v]=project(lon,lat),cont=i<7,sea=i>=7&&i<28,river=i>=54
if(era&&deepMode&&pastDrawn&&sea&&ancientGrid[closestHex(lon,lat)]>=3)return; if(cont&&s>13||i>=7&&i<13&&s>20||i>=13&&s<(river?16:i>=43?9:7))return
let fs=cont?clamp(s*4.2,13,21):sea&&i<13?clamp(s*3.6,12,18):river?12:13
ctx.save();mapType(fs,cont?950:sea||river?750:850,cont?1.2:sea?1.1:river?.25:.3)
let title=n.toUpperCase(),lines=cont?title.split(' '):[title],w=Math.max(...lines.map(t=>ctx.measureText(t).width))
let rad=angle*Math.PI/180,co=Math.abs(Math.cos(rad)),si=Math.abs(Math.sin(rad)),h=lines.length*fs*1.1
let ok=false;for(let off of (cont||river?[0,-24,24,-46,46]:[0])){if(fits(u,v+off,co*w+si*h+7,si*w+co*h+5)){v+=off;ok=true;break}}if(!ok){ctx.restore();return}
ctx.translate(u,v);ctx.rotate(rad);ctx.fillStyle=sea?'#c0e5fa':river?'#123951':'#fffdf2';ctx.strokeStyle=sea?'#0a2539cc':river?'#fffdf2dc':'#0a0a0ade';ctx.lineWidth=cont?4:3
lines.forEach((t,j)=>{let offset=(j-(lines.length-1)/2)*fs*1.1;ctx.strokeText(t,0,offset);ctx.fillText(t,0,offset)})
ctx.restore()})
ctx.restore();$('zoom').textContent=(s/min).toFixed(1)+'×';$('coords').textContent=coord(x,y)
}
function coord(lon,lat){return Math.abs(lat).toFixed(1)+'° '+(lat<0?'S':'N')+'   '+Math.abs(lon).toFixed(1)+'° '+(lon<0?'W':'E')}
function fly(lon,lat,span){
let from=[x,y,s],diff=wrap(lon-x),z=Math.max(min,Math.min(W/span,H*2/span)),start=performance.now(),id=++animation
function frame(t){if(id!==animation)return;cameraMotion();let f=matchMedia('(prefers-reduced-motion: reduce)').matches?1:clamp((t-start)/640,0,1),e=f*f*(3-2*f);x=from[0]+diff*e;y=from[1]+(lat-from[1])*e;s=from[2]*(z/from[2])**e;request();if(f<1)requestAnimationFrame(frame)}
requestAnimationFrame(frame)}
function closeMenus(){menu.hidden=results.hidden=true;$('layers').ariaExpanded=$('help').ariaExpanded='false'}
function mark(i){active=i;[...bar.children].forEach((b,j)=>b.classList.toggle('active',j===i))}
function jump(i){chosenCell=-1;focusIndex=-1;closeMenus();detail.hidden=true;selected=null;mark(i);fly(...views[i].slice(1))}
views.forEach(([name],i)=>{let b=document.createElement('button');b.textContent=name;b.onclick=()=>jump(i);bar.append(b)})
const close='<button class=close aria-label="Close" onclick="this.parentNode.hidden=true;closeMenus();selected=null;chosenCell=-1;request()">×</button>'
function visit(i){chosenCell=-1;focusIndex=-1;closeMenus();query.value='';mark(-1);selected=i;sites=true;let [name,lon,lat,span,ch,q]=stops[i];fly(lon,lat,span)
detail.hidden=false;detail.innerHTML=close+'<small>'+(ch?'Textbook · Chapter '+ch:'Regional study')+'</small><h2>'+name+'</h2><p>'+coord(lon,lat)+'</p><p class=question>'+q+'</p><button class=gold onclick="visit('+((i+1)%stops.length)+')">Next stop &nbsp; →</button>'}
function inspect(lon,lat){if(illustrated&&hexData)return tileInfo(closestHex(lon,lat));focusIndex=-1;
let k=Math.min(539,Math.floor((90-lat)*3))*1080+Math.min(1079,Math.floor((lon+180)*3)),type=cover?['Water','Ice or snow','Rugged terrain','Green lowlands','Dry terrain','Open land'][cover[k]]:'Map location'
detail.hidden=false;detail.innerHTML=close+'<small>Terrain sample · approximate</small><h2>'+type+'</h2><p>'+coord(lon,lat)+'</p><button class=gold onclick="fly('+lon+','+lat+',18)">Zoom here</button>';selected=null;chosenCell=-1;request()}
function magnify(f,u=W/2,v=H/2){cameraMotion();animation++;let old=s;s*=f;constrain();x+=(u-W/2)*(1/old-1/s);y-=(v-H/2)*(1/old-1/s);request()}
$('home').onclick=()=>jump(0);$('plus').onclick=()=>magnify(1.6);$('minus').onclick=()=>magnify(1/1.6)
let points=new Map(),moved=false
canvas.onpointerdown=e=>{animation++;closeMenus();canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,e);moved=points.size>1}
canvas.onpointermove=e=>{
let o=points.get(e.pointerId)
if(!o){$('coords').textContent=coord(wrap(x+(e.offsetX-W/2)/s),clamp(y-(e.offsetY-H/2)/s,-90,90));canvas.style.cursor=match(e)?'pointer':'grab';return}
if(!moved&&Math.hypot(o.clientX-e.clientX,o.clientY-e.clientY)<4)return
cameraMotion();moved=true;points.set(e.pointerId,e)
if(points.size===2){let p=[...points.values()].find(t=>t!==e),d=t=>Math.hypot(t.clientX-p.clientX,t.clientY-p.clientY);magnify(d(e)/Math.max(1,d(o)),(e.offsetX+p.offsetX)/2,(e.offsetY+p.offsetY)/2)}
else{x+=(o.clientX-e.clientX)/s;y+=(e.clientY-o.clientY)/s;constrain();request()}}
function match(e){return hit.find(p=>Math.abs(p.u-e.offsetX)<p.w&&Math.abs(p.v-e.offsetY)<p.h)}
canvas.onpointercancel=e=>points.delete(e.pointerId)
canvas.onpointerup=e=>{points.delete(e.pointerId);if(moved)return;let h=match(e),lat=y-(e.offsetY-H/2)/s;if(era)pickPast(h,wrap(x+(e.offsetX-W/2)/s),lat);else if(h?.city!=null)tileInfo(h.city);else if(h)visit(h.i);else if(Math.abs(lat)<=90&&Math.abs(e.offsetX-W/2)<=s*180)inspect(wrap(x+(e.offsetX-W/2)/s),lat)}
canvas.onwheel=e=>{e.preventDefault();magnify(Math.exp(-clamp(e.deltaY,-180,180)*.0025),e.offsetX,e.offsetY)}
onkeydown=e=>{if(e.key==='Escape'){closeMenus();detail.hidden=true;selected=null;query.blur();request()}if(e.target===query||e.target===scrub||e.target.tagName==="SELECT")return
if(['+','='].includes(e.key))magnify(1.5);if(e.key==='-')magnify(1/1.5);if(e.key==='Home')era?frameTime():jump(0)
if(e.key.startsWith('Arrow')){cameraMotion();animation++;x+=((e.key==='ArrowRight')-(e.key==='ArrowLeft'))*70/s;y+=((e.key==='ArrowUp')-(e.key==='ArrowDown'))*70/s;request();e.preventDefault()}}
const catalog=[...stops.map(([n,,,z,ch],i)=>[n,ch?'Ch. '+ch:'Study',()=>visit(i)]),...views.map(([n],i)=>[n,'View',()=>jump(i)]),...names.slice(7).map(([n,lon,lat],i)=>[n,kind(i+7),()=>{jumpToPlace(lon,lat,i+7)}])]
function jumpToPlace(lon,lat,i){chosenCell=-1;focusIndex=i;closeMenus();selected=null;detail.hidden=true;mark(-1);labels=true;fly(lon,lat,i<13?98:i>=54?17:31)}
function find(){closeMenus();results.hidden=false;results.innerHTML='';let term=query.value.trim().toLowerCase().replace(/^chapter /,'ch. ')
for(let [n,k,fn] of catalog.filter(([n,k])=>(n+' '+k).toLowerCase().includes(term))){let b=document.createElement('button');b.innerHTML=n+'<span>'+k+'</span>';b.onclick=()=>{query.value='';fn()};results.append(b)}
if(!era&&term.length>=2&&hexData){let found=settlements.filter(a=>a[1].toLowerCase().includes(term)).sort((a,b)=>a[1].length-b[1].length)
for(let [k,n,c] of found.slice(0,20)){let b=document.createElement('button');b.textContent=n;let m=document.createElement('span');m.textContent=c;b.append(m);b.onclick=()=>{query.value='';illustrated=cityLayer=true;tileInfo(k,true)};results.append(b)}}
if(term.length>1){let exact=[...results.children].find(b=>b.firstChild.textContent.toLowerCase()===term);if(exact)results.prepend(exact)}if(!results.children.length)results.textContent='No match. Try Nile, Andes or Egypt.'}
query.onfocus=query.oninput=query.onclick=find;query.onkeydown=e=>{if(e.key==='Enter'){results.querySelector('button')?.click();query.blur()}}
function show(id,title,body){let toggle=!menu.hidden&&menu.dataset.id===id;closeMenus();if(toggle)return;menu.dataset.id=id;menu.hidden=false;$(id).ariaExpanded='true';menu.innerHTML=close+'<small>ORIGINS</small><h2>'+title+'</h2>'+body}
$('layers').onclick=()=>era&&deepMode?deepLayers():show('layers','Map layers',(era?('<label><input type=checkbox '+(peopleOn?'checked':'')+' onchange="changePeople(this.checked)">Population density</label>')+'<label><input type=checkbox '+(detailed?'checked':'')+' onchange="setDetailMode(this.checked)">Detailed kingdoms</label><hr>':'')+[['Illustrated terrain',illustrated,'illustrated'],...(era?[['Historical territories',territories,'territories'],['Cities & sites',ancientCities,'ancientCities']]:[['Modern settlements',cityLayer,'cityLayer']]),['Rivers',showRivers,'showRivers'],['Place names',labels,'labels'],...(era?[]:[['Study locations',sites,'sites']]),['Hex grid',grid,'grid']].map(([n,on,key])=>'<label><input type=checkbox '+(on?'checked':'')+' onchange="'+key+'=this.checked;request()">'+n+'</label>').join('')+ (era?'<hr><p>Shared colours group related states. Select an area for its name, or zoom in for more cities.</p>':'<hr><p>Gold markers open geography questions. Use the four zoom shortcuts to compare the same place. Zoom in for terrain and buildings. Try searching Winnipeg or New York. Switch off illustrated terrain to see the relief map. Settlements, rivers and hex outlines are layers of the illustrated view.</p>'))
$('help').onclick=()=>show('help','Explore the world','<p>Select Timeline below to explore ancient societies worldwide. Drag the year or use the arrows to compare borders. Choose Atlas to return.</p><p>Drag to pan. Scroll, pinch or use + and − to zoom. Select a gold marker for a question or click the terrain to inspect it.</p><p>Search by place or chapter number. The globe button returns to the world view.</p><hr><small>About this map</small><p>Modern physical geography in a plate carrée projection. Polar areas appear stretched. Terrain samples are broad visual estimates. Hexes are a visual guide and vary in actual area.</p><p>Each cell covers roughly a third of a degree of longitude. Cities are snapped to nearby land and limited to one per cell. The art represents broad terrain and settlement size, not actual buildings or a land survey. Forests show potential vegetation. Water colours show coastal proximity. Fields, boats and streets are illustrative. Landmark symbols represent the surrounding area.</p><p>Biomes adapted from <a href="https://ecoregions.appspot.com/" target="_blank">Dinerstein et al., Ecoregions 2017</a>. Map and settlement data from <a href="https://www.naturalearthdata.com/" target="_blank">Natural Earth</a>. Chapter references follow <i>World History: Societies of the Past</i>.</p>')
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
$('full').hidden=!document.fullscreenEnabled
document.addEventListener('click',e=>{if(!e.target.closest('.search'))results.hidden=true})
onresize=resize;mark(0);resize()