let illustrated=true,cityLayer=true,showRivers=true,hexData,chosenCell=-1,mini
const root3=Math.sqrt(3),dyHex=root3/6,placesByCell=new Map(settlements.map(c=>[c[0],c]))
const cellLon=k=>((k%1080)+((Math.floor(k/1080)%2)*.5))/3-180,cellLat=k=>90-Math.floor(k/1080)*dyHex
const indexAt=(i,j)=>j*1080+(i%1080+1080)%1080
function closestHex(lon,lat){
let b=Math.round((90-lat)/dyHex),best=1,k
for(let j=Math.max(0,b-1);j<=Math.min(624,b+1);j++){
let v=(lon+180)*3-j%2*.5,i=Math.round(v),d=(v-i)**2+9*(cellLat(j*1080)-lat)**2
if(d<best){best=d;k=indexAt(i,j)}}return k}
function variation(k){let a=Math.imul(k+9151,0x45d9f3b);a=Math.imul(a^(a>>>16),0x45d9f3b);return (a^(a>>>16))&3}
const colors=["#153653","#2c638e","#408cb3",...pigments.slice(3)].map((p,t)=>[-1.5,-.5,.5,1.5].map(i=>'rgb('+p.slice(1).match(/../g).map(n=>Math.max(0,Math.min(255,Math.round(parseInt(n,16)+i*(t<3?1.6:5))))).join(',')+')'))
function polygon(g,u,v,w){let r=w/root3;g.beginPath?.();g.moveTo(u,v-r);g.lineTo(u+w/2,v-r/2);g.lineTo(u+w/2,v+r/2);g.lineTo(u,v+r);g.lineTo(u-w/2,v+r/2);g.lineTo(u-w/2,v-r/2);g.closePath()}
function overview(){
mini=document.createElement('canvas');mini.width=4320;mini.height=2160
let g=mini.getContext('2d'),swatches=colors.map(row=>row.map(col=>{let c=document.createElement('canvas');c.width=c.height=6;let p=c.getContext('2d');p.fillStyle=col;polygon(p,3,3,5);p.fill();return c}))
for(let k=0;k<hexData.length;k++){let j=Math.floor(k/1080),i=k%1080,b=swatches[hexData[k]][variation(k)],v=Math.round(j*root3*2)-3;g.drawImage(b,i*4+j%2*2-3,v);if(i===0)g.drawImage(b,4320+j%2*2-3,v)}
}
fetch('hex.bin').then(r=>r.arrayBuffer()).then(b=>{hexData=new Uint8Array(b);overview();request();let name=new URLSearchParams(location.search).get("city");if(name){let entry=settlements.find(v=>v[1].toLowerCase()===name.toLowerCase());if(entry)tileInfo(entry[0],true)}}).catch(()=>{illustrated=false;request()})
const riverPaths=streams.map(([rank,p])=>{
let a=180,b=-180,c=90,d=-90,path=new Path2D()
for(let [l,t] of p){a=Math.min(a,l);b=Math.max(b,l);c=Math.min(c,t);d=Math.max(d,t);path.lineTo(l,-t)}
return {a,b,c,d,path,rank}})
function waterLines(){
if(!showRivers||s<6)return
ctx.save();ctx.translate(W/2,H/2);ctx.scale(s,s);ctx.translate(-x,y);ctx.lineJoin=ctx.lineCap='round'
let r=W/(2*s),h=H/(2*s)
for(let off of [-360,0,360]){
if(Math.abs(x-off)>180+r)continue
ctx.save();ctx.translate(off,0)
for(let m of riverPaths){if(m.a+off>x+r||m.b+off<x-r||m.c>y+h||m.d<y-h||m.rank>Math.min(12,Math.log2(s)*1.7-2))continue
let size=clamp(s*.019,s<11?.85:1.85,6)*Math.max(.42,1-m.rank*.045)
if(s>=10){ctx.strokeStyle='#163e4eaa';ctx.lineWidth=(size+1.45)/s;ctx.stroke(m.path)}
ctx.strokeStyle='#54b2d2';ctx.lineWidth=size/s;ctx.stroke(m.path)}
ctx.restore()}ctx.restore()}
// Aggregate the interior terrain only. Water, locations and borders keep their native grid.
const districtCache=new Uint8Array(1080*625)
const districtColors=colors.map((row,t)=>row.map((_,f)=>{
 let base=['#153653','#2c638e','#408cb3','#d4dfd7','#95836e','#96935b','#deb878','#406b50','#588245','#b5ba60'][t]||pigments[t]
 return 'rgb('+base.slice(1).match(/../g).map(n=>parseInt(n,16)+(f-1.5)*(t===4?16:9)).join(',')+')'
}))
function district(i,j){
 let k=indexAt(i,j)
 if(districtCache[k])return districtCache[k]
 let best=0,score=0,votes=[]
 for(let d of [0,1,-1,1080,1079,-1080,-1081]){
  let t=hexData[k+d];if(!(t>=3))continue
  let n=votes[t]=(votes[t]||0)+(d===0?1.65:1)
  if(n>score){best=t;score=n}
 }
 return districtCache[k]=best||255
}
let lastCoast
function traceCoast(step){
 if(!lastCoast)return
 ctx.save();ctx.lineCap='round'
 for(let [ratio,minWidth,c] of [[.13,4.4,'#13495680'],[.096,3.1,'#78c9c3'],[.054,1.55,'#fff0bc']]){
 ctx.lineWidth=Math.max(minWidth,step*ratio);ctx.strokeStyle=c;ctx.stroke(lastCoast)}
 ctx.restore()
}
function hexDraw(ox,oy,width){
let step=s/3,r=step/root3,medium=step<12,art=!medium,coasts=[],drawings=[]
lastCoast=null
if(step<3.5){for(let i=-1;i<=1;i++)ctx.drawImage(mini,ox+i*width,oy,width,width/2)}
else{
let first=Math.max(0,Math.floor(-oy/(1.5*r))-2),last=Math.min(624,Math.ceil((H-oy)/(1.5*r))+2)
if(medium){
 ctx.fillStyle=colors[0][1];ctx.fillRect(0,0,W,H)
 for(let j=first-first%2;j<=last;j+=2){
  let shift=(j/2)%2,v=oy+j*r*1.5
  for(let i=2*Math.floor(-ox/(2*step))-4+shift;i<(W-ox)/step+3;i+=2){
   let t=district(i,j);if(t===255)continue
   polygon(ctx,ox+i*step,v,step*2+1);ctx.fillStyle=districtColors[t][variation(indexAt(i,j))];ctx.fill()
  }
 }
}
for(let j=first;j<=last;j++){
let v=oy+j*r*1.5,o=ox+(j%2)*step/2
for(let i=Math.floor(-o/step)-1;i<=(W-o)/step+1;i++){
let k=indexAt(i,j),u=o+i*step,t=hexData[k],f=variation(k)
if(medium&&(t>=3||t===0))continue
polygon(ctx,u,v,step+1.05);ctx.fillStyle=colors[t][f];ctx.fill()
if(!medium&&grid&&step>9){ctx.strokeStyle='rgba(35,39,24,'+(.14*clamp((step-9)/15,0,1))+')';ctx.lineWidth=1.15;ctx.stroke()}
if(t===2||t===1)coasts.push([i,j,u,v])
if(art)drawings.push([u,v,k,t,f])
}}}
ctx.save();ctx.lineCap='round'
const corners=new Map(),shorePath=new Path2D()
function join(u,v,m,n,i,j){
let key=Math.round(u)+','+Math.round(v),pair=corners.get(key)
if(!pair){corners.set(key,[m,n,i,j]);return}
let [p,q,ii,jj]=pair
let path=new Path2D();path.moveTo(m,n);path.quadraticCurveTo(u,v,p,q)
let wedge=new Path2D(path);wedge.lineTo(u,v);wedge.closePath()
ctx.fillStyle=i===ii&&j===jj?'#87a458':'#459aaf'
ctx.fill(wedge)
shorePath.addPath(path)
}
for(let [i,j,u,v] of coasts){
for(let a=0;a<6;a++){
let dj=[0,1,1,0,-1,-1][a],di=[1,j%2,j%2-1,-1,j%2-1,j%2][a]
if(!(hexData[indexAt(i+di,j+dj)]>=3))continue
let b=(a*60-30)*Math.PI/180,e=b+Math.PI/3
let X=u+Math.cos(b)*r,Y=v+Math.sin(b)*r,A=u+Math.cos(e)*r,B=v+Math.sin(e)*r
join(X,Y,(X+A)/2,(Y+B)/2,i,j);join(A,B,(X+A)/2,(Y+B)/2,i,j)
}}
if(coasts.length)lastCoast=shorePath
ctx.restore()
if(!era){waterLines();traceCoast(step)}
if(art)drawBands(drawings,step)
if(chosenCell>=0){let u=W/2+wrap(cellLon(chosenCell)-x)*s,v=H/2+(y-cellLat(chosenCell))*s;polygon(ctx,u,v,Math.max(8,step));ctx.strokeStyle='#fff2b4';ctx.lineWidth=3;ctx.stroke()}
}
function cityNames(project,fits){
if(!cityLayer||!illustrated||!labels||s<32)return
ctx.save();mapType(12,900)
for(let [k,n,c,size] of settlements){
if(k!==chosenCell&&s<[280,170,83,32][size])continue
n=n.toUpperCase();let [u,v]=project(cellLon(k),cellLat(k)),w=ctx.measureText(n).width+22
if(u<-w||u>W+w||v<0||v>H)continue
let top=v-s*.146-13
if(!fits(u,top,w+14,44))continue
mapBadge(n,u,top,w,23,size>=3,k===chosenCell)
hit.push({city:k,u,v:top,w:w/2,h:13})
}ctx.restore()}
function tileInfo(k,flyTo=false){
closeMenus();selected=null;focusIndex=-1;chosenCell=k;mark(-1)
let lon=cellLon(k),lat=cellLat(k),city=cityLayer&&placesByCell.get(k),terrain=terrainNames[hexData[k]]
detail.hidden=false;detail.innerHTML=close+'<small>'+(city?'Present-day settlement':'Terrain cell')+'</small><h2></h2><p class="region"></p><p>'+coord(lon,lat)+' · Hex '+k+'</p><button class=gold onclick="changeLevel(3)">See tile detail</button>'
detail.querySelector('h2').textContent=city?city[1]:terrain
detail.querySelector('.region').textContent=city?city[2]+' · '+terrain:'Approximate terrain at this scale.'
if(city&&sights[k])detail.querySelector('.region').textContent+=' · Local landmark symbol: '+sights[k][0]
if(flyTo)fly(lon,lat,Math.min(W,H*2)/400)
request()}
