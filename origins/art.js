// Original small terrain and settlement drawings in local, point-up hex coordinates.
const pigments=['#214f7a','#3175a0','#459aaf','#cfe4df','#998770','#909756','#e1b369','#497456','#618849','#9eae5e','#a4aa8b','#bfad56','#6ca483','#b3a463']
const terrainNames=['Open water','Nearshore water','Shore water','Ice and snow','Mountains','Hills','Desert','Conifer forest','Broadleaf forest','Open plains','Tundra','Savanna','Wetlands','Scrubland']
const spriteCache=new Map()
function sprite(t,v,city=-1,lod=2,sight="",boat=false){
let code=[t,v,city,lod,lod===3?sight:'',lod===3&&boat].join('/')
if(spriteCache.has(code))return spriteCache.get(code)
let c=document.createElement('canvas');let scale=[0,.45,1.12,2.25][lod];c.width=c.height=160*scale
let g=c.getContext('2d'),seed=1421+v*31441+13*t
g.translate(80*scale,80*scale);g.scale(scale,scale)
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function fill(path,color,line,w=1){let p=new Path2D(path);if(color){g.fillStyle=color;g.fill(p)}if(line){g.lineWidth=w;g.strokeStyle=line;g.stroke(p)}}
function oval(x,y,w,h,c){g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fillStyle=c;g.fill()}
function place(x,y,z,f){g.save();g.translate(x,y);g.scale(z,z);f();g.restore()}
function grad(x,y,u,w,...cs){let b=g.createLinearGradient(x,y,u,w);cs.forEach((c,i)=>b.addColorStop(i/(cs.length-1),c));return b}
function tree(){
oval(4,0,11,3,'#152b2059');fill('M-1 0L0 -22L2 0Z','#60411e','#47321e',.8)
if(t===7){for(let i=0;i<3;i++)place(0,-7*i,1-i*.13,()=>{fill('M-10 -6L0 -25L10 -6Q1 -1 -10 -6',grad(-7,0,7,1,'#94b15c','#376445','#1c403a'),'#234333',.9);fill('M-9 -6L0 -25L-2 -11Z','#dce88d75')});return}
for(let i of [-1,1,0]){let x=i*5,y=i?-14:-21,r=i?7:9,b=g.createRadialGradient(x-3,y-3,1,x,y,r)
b.addColorStop(0,i===-1?'#d0ce6b':'#accd68');b.addColorStop(.6,'#649137');b.addColorStop(1,'#284b29')
oval(x,y,r,r,b);fill('M'+(x-5)+' '+y+'q1 -5 5 -5',null,'#ebefad9a',1.3)}}
function peak(){
oval(5,1,25,5,'#201e2730');fill('M-26 1L-15 -11L-12 -19L-7 -23L0 -40L12 -22L14 -14L27 0L10 4L-9 5Z',grad(-16,-25,12,3,'#e9ce93','#927861','#695647'),'#594b3b',.9)
fill('M0 -40L12 -22L14 -14L27 0L12 -4L5 -16L2 -9L-3 -15Z','#554d49')
fill('M-22 0L-12 -17L-10 -14L-1 -33L-6 -12L-11 -9L-13 -5Z','#f4dcab')
fill('M-11 -20L-7 -24L0 -40L12 -22L6 -25L4 -20L0 -27L-6 -18L-5 -24Z','#fff6df')
fill('M0 -40L12 -22L5 -26L3 -22Z','#a3c0cc')}
function building(tall){
let h=tall?17+rand()*24:6+rand()*5,w=tall?7:6
g.save();g.scale(w/7,1);oval(3,0,10,3,'#412b2244')
fill('M-7 0V-'+h+'l7 3.5V4Z',tall?'#99bec7':'#ffe1ad','#695746',.55)
fill('M7 0V-'+h+'l-7 3.5V4Z',tall?'#40627b':'#aa7052','#55473c',.55)
place(0,-h,1,()=>{fill('M-7 0L0 -4L7 0L0 4Z',tall?'#daebeb':'#98462b','#59463a',.6);if(!tall)fill('M-7 0L-3 -6L4 -3L0 4Z','#de7344')})
if(tall){for(let j=3;j<h-2;j+=3)fill('M-6 '+(-j)+'l6 3 6 -3',null,'#172e45aa',1.35)}
else fill('M-5 0V-4L-3 -3V1Z','#493324')
g.restore()}
function atlasIcon(){
 if(city>=0){
  oval([0,-3,2,0][v],4,22+v*2,11,'#20271964')
  oval(0,0,14+city*2,14+city*2,'#182d37')
  oval(0,0,9+city*2,9+city*2,'#ffdf99')
  if(city>1)oval(0,0,6,6,'#804426')
  oval([-4,4,-4,4][v],[-4,-4,4,4][v],3,3,'#fff6d7')
 }else if(t<=2){
  for(let i=0;i<(v%2)+1;i++)place((i?14:-7)+v*3,i?12:-6,.7+v*.1,()=>fill('M-26 3q13 -13 26 0q13 -13 26 0',null,'#9fd5db8a',5))
 }
 else if(t===3||t===4||t===5||t===6){
  for(let i=0;i<2+v%2;i++)place(i*30-20-v*3,[9,0,14][i],.9+rand()*.5,()=>{
   if(t===3){fill('M-24 1L-11 -16L9 -9L22 1L0 9Z','#fff','#8aafb9',2);fill('M-11 -16L22 1L0 9Z','#94bbc7')}
   else if(t===4)peak()
   else fill('M-20 1Q0 -26 20 1Z',t===5?'#636d37':'#bb803f',t===5?'#414e31':'#b77c36',2)
  })
 }else if(t===7||t===8||t===11){
  for(let j=0;j<(t===11?1:3);j++)place((j-1)*23+(t===11?22:0),j===1?4:24,1.5+rand()*.4,tree)
 }else for(let i=0;i<3;i++)place(rand()*50-25,rand()*32-10,1,()=>fill('M-7 0L0 -12L6 0',null,t===12?'#2e7566':'#666e348c',5))
}
function monument(){
 oval(2,4,25,7,'#17212755')
 if(sight==='pyramids'){
  for(let j=0;j<3;j++)place((j-1)*16,j===1?-1:7,j===1?1:.66,()=>{
   fill('M-19 0L1 -32L20 1L4 6Z','#ffe094','#624b36',1)
   fill('M1 -32L4 6L20 1Z','#aa6838')
   for(let i=0;i<5;i++)fill('M'+(-15+3*i)+' '+(-5-i*5)+'l'+(18-i*3)+' 3',null,'#c4944e',.8)
  })
 }else if(sight==='tower'||sight==='tokyo'){
  let color=sight==='tokyo'?'#be4528':'#664334'
  fill('M-17 6Q-6 -8 -1 -49H1Q6 -8 17 6H10Q0 -12 -10 6Z',color,'#352f2a',1.4)
  for(let i=0;i<6;i++)fill('M'+(-10+i*1.5)+' '+(-6-i*6)+'l'+(20-3*i)+' -6',null,'#eabf82',1)
  fill('M-13 -7H13M-8 -19H8M0 -48V-56',null,'#3e3130',2)
 }else if(sight==='temple'){
  fill('M-27 7H27V2H-27Z M-24 2V-18H24V2Z','#a47851','#60472e')
  for(let x=-22;x<=22;x+=6)g.fillStyle='#fff1c3',g.fillRect(x,-19,4,22)
  fill('M-27 -18L0 -31L27 -18Z','#ffde9e','#895438')
  fill('M-18 -20L0 -27L18 -20Z','#b98855')
 }else if(sight==='arena'){
  fill('M-25 -13L-25 1Q0 18 25 1V-13Z','#d29558','#74442c')
  oval(0,-13,25,10,'#ffdb92');oval(0,-13,19,6,'#794835')
  for(let x=-22;x<=22;x+=5)for(let j=0;j<2;j++)place(x,8-x*x/70-6*j,1,()=>fill('M-1 0V-3Q0 -6 2 -3V0Z','#583a2a'))
 }else{
  for(let i=0;i<4;i++){g.fillStyle='#e7e1c2';g.fillRect(-10+i*2,-12-i*11,20-4*i,14);g.fillStyle='#587281';g.fillRect(0,-12-i*11,10-i*2,14)}
  for(let i=0;i<4;i++){let w=9-i*2
    for(let j=0;j<4;j++){let y=-i*11-j*2.5-1
    g.fillStyle='#948967';g.fillRect(-w,y,w-1,1);g.fillStyle='#294357';g.fillRect(1,y,w-1,1)}
    g.fillStyle='#f4e2b6';g.fillRect(-w-1,-12-i*11,2*w+2,1)}
  fill('M0 -44V-58',null,'#ffebba',2)
 }
}
function town(){
 // Streets laid out around an isometric town centre
 let blockAngle=[0,.085,-.085,0][v]
 g.save();g.translate(0,6);g.transform(.94,blockAngle,0,.94,0,0)
 fill('M-55 0L0 -30L55 0L0 30Z','#a5aa75','#e2c895',1.2)
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
  let x=(i-j)*10,y=(i+j)*5.5
  place(x,y,1,()=>{
   fill('M-9 0L0 -5L9 0L0 5Z',city<=1&&rand()>.42?['#d3b44f','#b58841','#9fa73a','#cace68'][v]:'#8d9f63')
  })
 }
 for(let i=-2;i<=3;i++)for(let side of [-1,1]){
  let street='M'+(-25+(i-.5)*10)+' '+(side*(-13.75-(i-.5)*5.5))+'l50 '+side*27.5
  fill(street,null,'#715942',2.2);fill(street,null,'#f3dbad',1.5)
 }
 let cells=[]
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)cells.push([(i-j)*10,(i+j)*5.5])
 cells.sort((a,b)=>a[1]-b[1])
 for(let [x,y] of cells){
  let core=Math.abs(x)+Math.abs(y*1.7)<(city===3?24:13),z=rand()
  if(sight&&core)continue
  if(!core&&(z<.78-city*.2)){
   if(z<.2)place(x,y+2,.25,tree)
   else for(let j=0;j<4;j++)fill('M'+(x-8+j*2)+' '+(y-j)+'l8 4',null,'#f7df8799',.9)
  }else{
   let tower=(core&&city>=2)||(city===3&&z>.74)
   place(x,y+2,.55+rand()*.32,()=>building(tower))
   if(!tower&&z>.38)place(x+4,y+4,.32,()=>building(false))
  }
 }
 if(sight)place(0,3,1,monument)
 g.restore()
}
function flourish(){
 for(let j=0;j<24;j++){
  let q=rand()*6.28,d=rand()*47,x=Math.cos(q)*d,y=Math.sin(q)*d
  oval(x,y,.5+rand()*1.5,.55,t<3?'#c2ffff49':'#fff5b639')
 }
 if(t===7||t===8||t===11){
  for(let i=0;i<6;i++)place(rand()*55-27,rand()*50-15,.28+rand()*.16,tree)
 }else if(t===4||t===5||t===3){
  for(let i=0;i<6;i++)place(rand()*48-24,rand()*12+22,.12+rand()*.14,t===3?()=>oval(0,0,10,8,'white'):peak)
 }else if(t===6){
  for(let i=0;i<7;i++)place(rand()*50-25,rand()*49-23,1,()=>fill('M-8 2Q-1 -1 10 0',null,'#ffdf91aa',.7))
 }else if(t<3){
  for(let i=0;i<4;i++)place(rand()*68-34,rand()*52-26,.4+rand()*.5,()=>fill('M-3 0H3M0 -4V4',null,'#fff9ccaa',1))
  if(boat){
   oval(2,8,17,4,'#16436399')
   fill('M-15 4H15L10 10H-9Z','#a25130','#492d1c')
   fill('M-1 6V-24',null,'#623c26',1.6)
   fill('M-3 -21L-3 2L-16 2Z M1 -19Q11 -9 12 1H1Z','#fff1bf','#ac8b61',.6)
   fill('M-20 9L-9 11M8 11L19 8',null,'#d1f6ef',1.3)
  }
 }else for(let i=0;i<7;i++)place(rand()*64-32,rand()*54-27,.6,()=>{oval(0,0,4,2,'#48462c44');oval(-1,-2,3,2,t===10?'#8b8b74':'#607b39');oval(-2,-3,1,.8,'#f2d577')})
}
if(lod===1)atlasIcon()
else if(lod===3&&city>=0)town()
else if(city>=0){
let rows=[2,3,4,5][city];g.scale(.96,.96)
if(city<2){
g.save();g.scale(v%2?-1:1,1);g.translate(0,v<2?-5:4)
for(let i=0;i<3;i++)place(-26+i*14,8+i*6,1,()=>{
fill('M-12 0L1 -7L14 0L1 7Z',['#c1c865','#efc05c','#97ae52'][i],'#f5d79a',.65)
for(let j=-7;j<=1;j+=3)fill('M'+j+' '+(-(j+12)*.5)+'l12 6',null,'#90653388',.65)})
g.restore()}
g.translate([0,-4,4,0][v],[2,-3,2,-1][v])
fill('M-46 0L0 -24L46 0L0 25Z','#b6a475c9','#e1cf99',1.5)
for(let i=-2;i<=2;i++)for(let side of [-1,1])fill('M'+(-24+i*10)+' '+(side*(-12-i*5))+'l48 '+side*24,null,'#f3e4c1',1.2)
let points=[];for(let i=0;i<rows;i++)for(let j=0;j<rows;j++)points.push([(i-j)*10,(i+j-rows+1)*5+6])
points.sort((a,b)=>a[1]-b[1]).forEach(([x,y],i)=>{let core=Math.hypot(x,y-6)<(city===3?17:10)
place(x+(v%2?2:-2),y,.8+rand()*.3,()=>{if(!core&&rand()<.18)place(0,0,.44,tree);else building(core&&city>=2||city===3&&rand()<.24)})})
if(city<2)place(0,4,1.1,()=>building(false))
}else if(t<3||t===12){
for(let i=0;i<4;i++)place(rand()*60-30,rand()*65-32,.45+rand()*.65,()=>{fill('M-8 1q4 -5 8 0q4 -5 8 0',null,'#133c6166',2);fill('M-8 0q4 -5 8 0q4 -5 8 0',null,'#a4e3ed99',1.4)})
if(t===12)for(let i=0;i<8;i++)place(rand()*64-32,rand()*55-22,.75,()=>fill('M-4 -11L0 0L1 -16L2 -3L7 -10',null,'#5d732e',2))
}else if(t===4||t===3){let peaks=[[[0,3,1.28],[-23,19,.7],[15,23,.93]],[[-18,8,.97],[13,13,1.24],[0,25,.55]],[[0,10,1.38],[21,15,.63]],[[12,0,1.12],[-14,14,1],[16,24,.84]]][v]
for(let [x,y,z] of peaks)place(x,y,z,()=>{if(t===4)peak();else {fill('M-20 1L-10 -10L1 -6L8 -12L18 0L5 6Z','#fff','#aed2d8');fill('M-20 1L4 2L8 -12L18 0L5 6Z','#97bdcb')}})
}else if(t===7||t===8||t===11){
let trees=[];for(let i=0;i<(t===11?3:9+v*2);i++){let angle=i*2.4+v,d=Math.sqrt(rand())*39;trees.push([Math.cos(angle)*d,Math.sin(angle)*d*.84+9,.5+rand()*.5])}
trees.sort((a,b)=>a[1]-b[1]).forEach(p=>place(...p,tree))
}else if(t===5||t===6){
for(let i=0;i<4;i++)place((i%2?15:-16)+rand()*12-6,i*10-15,.65+rand()*.5,()=>{
if(t===6){fill('M-26 4Q-17 3 2 -10Q9 -3 25 4Q3 -1 -26 4',grad(0,-9,3,5,'#ffe59c','#e1ac62'));fill('M2 -10Q12 0 25 4L-4 2Z','#b77338bb')}
else fill('M-26 6Q-5 -29 25 6Q5 2 -26 6',grad(-12,-6,15,4,'#c3c675','#87934a','#4f6236'),'#54663480')})
}else{for(let i=0;i<13;i++)place(rand()*68-34,rand()*57-27,.5+rand()*.7,()=>{if(t===10||t===13){oval(2,0,5,2,'#57422955');oval(0,-2,4,3,t===10?'#777d6f':'#677636');oval(-1,-3,2,1,'#cec588')}else{fill('M-4 -5L0 0L0 -8M1 0L5 -5',null,'#627127',1.4);fill('M-1 -1L-2 -6',null,'#e1d783',1)}})}
if(lod===3&&city<0)flourish();spriteCache.set(code,c);return c}
