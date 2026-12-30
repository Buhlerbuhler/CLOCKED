const states=['','Rome','Carthage','Greek cities','Egypt','Persia','Seleucids','Alexander’s empire','Western Rome','Eastern Rome','Vandals','Visigoths','Ostrogoths','Franks','Burgundians','Numidia','Etruscans','Dacia','Pergamon','Nabataea','Odoacer’s Italy','Soissons']
const ink='000000 b81830 7625ac 008a89 f3ac14 2455b8 077685 108b91 b91836 753798 136996 087a67 d27c1c 3256b5 785332 a46427 795134 516d2a 3f617e a97935 a04a17 656544'.split(' ').map(c=>'#'+c)
const cityData=[
['Rome',12.49,41.9,-750,1,-500,2,-275,3,-100,4,400,3,455,2],
['Carthage',10.32,36.85,-750,2,-500,3,-300,4,-146,0,-29,2,100,3],
['Athens',23.73,37.98,-750,2,-500,3,-86,2],
['Alexandria',29.91,31.2,-331,1,-280,3,-100,4],
['Byzantion',28.98,41,-650,1,-300,2,330,3,400,4],
['Syracuse',15.29,37.07,-734,1,-480,3,-212,2],
['Antioch',36.16,36.2,-300,1,-200,3,100,4],
['Londinium',-.09,51.51,50,1,100,2,410,1,450,0],
['Gades',-6.29,36.53,-750,1,-200,2],
['Massalia',5.37,43.3,-600,1,-350,2],
['Lugdunum',4.83,45.76,-43,1,50,2],
['Tarraco',1.25,41.12,-218,1,-27,2],
['Ephesus',27.34,37.94,-750,1,-300,2,-100,3],
['Corinth',22.88,37.91,-750,2,-146,0,-44,1,60,2],
['Tyre',35.2,33.27,-750,2],
['Jerusalem',35.23,31.78,-750,2,-586,0,-515,1,-100,2,70,0,135,1],
['Memphis',31.25,29.85,-750,3,-300,2],
['Neapolis',14.25,40.85,-470,1,-200,2],
['Ravenna',12.2,44.42,-200,1,402,2],
['Mediolanum',9.19,45.46,-400,1,-89,2,286,3,402,2],
['Lutetia',2.35,48.85,-50,1,300,2],
['Eboracum',-1.08,53.96,71,1,200,2],
['Carthago Nova',-.98,37.6,-228,1,-200,2],
['Panormus',13.36,38.12,-700,1,-350,2],
['Messana',15.55,38.19,-730,1,-480,2],
['Agrigentum',13.59,37.29,-580,1,-480,2,-406,1],
['Lilybaeum',12.44,37.8,-397,1,-241,2],
['Tarentum',17.23,40.47,-706,1,-400,2,-272,1],
['Pompeii',14.49,40.75,-600,1,-80,2,79,0],
['Capua',14.25,41.08,-600,1,-350,2],
['Ostia',12.29,41.75,-350,1,50,2,400,1],
['Sparta',22.43,37.07,-750,2,-300,1],
['Genoa',8.93,44.41,-500,1],
['Hippo Regius',7.75,36.88,-500,1,100,2],
['Leptis Magna',14.29,32.64,-600,1,100,2,200,3,365,1],
['Aquileia',13.37,45.77,-181,1,100,2,452,1],
['Augusta Treverorum',6.64,49.75,-16,1,300,3,420,1],
['Colonia Agrippina',6.96,50.94,-19,1,50,2],
['Vindobona',16.37,48.21,100,1],
['Corduba',-4.78,37.88,-169,1,-27,2],
['Emerita Augusta',-6.34,38.92,-25,1,100,2],
['Nicaea',29.72,40.43,-300,1,100,2],
['Pergamon',27.18,39.13,-400,1,-250,2],
['Rhodes',28.22,36.44,-408,1,-250,2],
['Damascus',36.29,33.51,-750,2],
['Palmyra',38.27,34.55,-200,1,100,2,273,1],
['Petra',35.44,30.33,-300,1,-50,2,363,1],
['Ctesiphon',44.58,33.09,-100,1,100,3],
['Babylon',44.42,32.54,-750,3,-300,2,-100,1,100,0]]
const scrub=$('scrub'),run=$('run'),years=[-3700,-3000,-2500,-2000,-1500,-1000,-500,1,500,1000,1500,endYear]
const firstYear=-3700,percentAt=t=>100*(toSlider(t)-firstYear)/(Number(scrub.max)-firstYear)
boundaryChanges[0][1]=earlyClear.concat(boundaryChanges[0][1])
boundaryChanges.unshift(...earlyChanges)
globeRegions.push(...earlyGroups)
regionViews.push(['Europe',14,49,55,33],['West Africa',-2,14,41,25],['Silk Roads',80,38,109,50],['Constantinople',29,41,24,13],['Mexico',-102,23,32,22],['India',79,22,38,33],['Sahara',8,22,72,32],['Sahul',138,-12,56,34],['North Sea',3,55,32,21],['Sundaland',111,0,49,30],['Beringia',-174,59,80,44],['First cities',49,32,55,23],['Mesopotamia',45,32.5,13,9],['Indus Valley',71.5,28,18,14],['Yellow River',113,35,24,15])
const yearText=t=>(Math.abs(t)>=10000?Math.abs(t).toLocaleString('en-US'):Math.abs(t))+(t<0?' BCE':' CE'),toSlider=t=>t>0?t-1:t,fromSlider=t=>t>=0?t+1:t
let current=location.search.includes("prehistory")?-100000:location.search.includes("rome")||location.search.includes("north-america")?117:firstYear,clockTimer=0,pace=1,beforeTime,territories=true,ancientCities=true,stampYear,paths,info=null
const ownership=new Uint16Array(1080*625)
function stateName(n){
 if(n===24&&current>=9&&current<=23)return "Xin"
 if(n===1)return current< -509?'Rome':current< -27?'Roman Republic':'Roman Empire'
 if(n===3&&current>=-300&&current< -146)return 'Macedon & Greek cities'
 if(n===5&&current>=-100&&current<224)return 'Parthia'
 if(n===5&&current>=224)return 'Sasanian Persia'
 if(n===5)return 'Achaemenid Persia'
 if(n===4&&current>=-300)return 'Ptolemaic Egypt'
 return states[n]
}
// Colour families are a teaching aid. Preserve polity IDs for inspection.
let detailed=false
const families=[0,1,2,3,4,5,3,7,8,9,10,10,10,10,10,0,16,0,3,0,10,0]
const keyCities=new Set(['Rome','Carthage','Athens','Alexandria','Byzantion','Syracuse','Londinium','Jerusalem','Sparta','Pompeii','Ravenna','Babylon'])
const cultureIds=new Set()
for(let [name,hue] of globeRegions){
 let id=states.length
 if(name.startsWith('~'))cultureIds.add(id)
 states.push(name.replace('~',''));ink.push('#'+hue);families.push(id)
}
cityData.push(...globalCities)
globalCities.forEach(c=>keyCities.add(c[0]))
const firstSettlements=new Map()
for(const row of earlyCities.sort((a,b)=>Number(b[8])-Number(a[8]))){
 const c=row.slice(0,7)
 firstSettlements.set(c,row[7])
 cityData.push(c)
 if(row[8])keyCities.add(c[0])
}
const lateBase=states.length-1
const lateHighlights=new Set(['Constantinople','Rome','Baghdad','Cairo','Tenochtitlan','Cusco','Great Zimbabwe','Timbuktu','Gao','Cahokia','Tikal','Chang’an','Kaifeng','Delhi','Angkor','Kyoto','London','Paris','Córdoba','Samarkand','Hangzhou','Moscow','Beijing','Marrakech','Venice','Kilwa Kisiwani','Mecca','Damascus','Seville','Alexandria','Calicut','Kano','Jerusalem','Vijayanagara','Teotihuacan','Tiwanaku','Luoyang','Ctesiphon','Nanjing','Aksum'])
for(const [name,hue] of laterStates){
 const id=states.length;states.push(name);ink.push('#'+hue);families.push(id)
 if(/Maya city-states|Ancestral Pueblo communities/.test(name))cultureIds.add(id)
}
for(const [year,changes] of laterChanges){
 for(let i=1;i<changes.length;i+=2)if(changes[i])changes[i]+=lateBase
 boundaryChanges.push([year,changes])
}
// Keep the source IDs for local inspection. Only the overview merges borders.
const overviewGroups=new Map()
const sourceEnd=states.length
families.fill(0,lateBase+1)
function overview(title,colour,names){
 const members=names.split('|').map(name=>states.indexOf(name,lateBase+1)).filter(id=>id>lateBase&&id<sourceEnd)
 if(!members.length)return
 const id=states.length
 states.push(title);ink.push(typeof colour==='number'?ink[colour]:colour);families.push(id)
 overviewGroups.set(id,members)
 for(const n of members)families[n]=id
 if(members.some(n=>cultureIds.has(n)))cultureIds.add(id)
}
overview('Germanic kingdoms',10,'Visigothic Kingdom|Ostrogothic Kingdom|Burgundian Kingdom|Vandal Kingdom|Kingdom of the Suebi|Lombards|Kingdom of the Lombards|Kingdoms of the Lombards|Salian Franks|Ripuarian Franks|Kingdom of the Franks')
overview('Eastern Rome',9,'Byzantine Empire')
overview('Sasanian Persia',5,'Sasanian Empire')
overview('Northern & southern states',27,'Northern Wei|Southern Qi|Western Wei|Eastern Wei|Northern Qi|Northern Zhou|Liang Dynasty|Chen Dynasty|Protectorate of the Western Regions')
overview('Five Dynasties and Ten Kingdoms',27,'Yan Kingdom|Later Jin|Later Liang Dynasty|Later Tang|Later Han|Later Zhou|Qi Kingdom|Former Shu|Later Shu|Southern Wu|Wuyue|Southern Chu|Min|Southern Han|Jingnan|Southern Tang|Northern Han')
overview('Gupta',33,'Gupta Empire')
overview('Korean kingdoms',39,'Goguryeo|Baekje|Silla|Kaya confederacy|Unified Silla|Goryeo|Joseon')
overview('Japan',41,'Asuka Japan|Nara Japan|Heian Japan|Kamakura Shogunate|Ashikaga Shogunate|Warring States Japan')
overview('Himyar',38,'Himyarite Kingdom')
overview('Aksum',36,'Kingdom of Axum')
overview('Funan',42,'Funan')
overview('Sri Lanka',54,'Anurādhapura|Polonnaruwa')
overview('Champa',55,'Chámpa')
overview('Maya city-states',45,'Maya city-states')
overview('Zapotec',44,'Zapotec Civilization')
overview('Teotihuacan',46,'Teotihuacan')
overview('Anglo-Saxon kingdoms','#967030','Anglo-Saxon England|Kingdom of Kent|Kingdom of Sussex|Kingdom of Wessex|Kingdom of Mercia|Kingdom of Northumbria|Kingdom of Essex|Kingdom of East Anglia')
overview('England','#b53d52','Kingdom of England|Norman England|Denmark-England')
overview('France',13,'West Franks|Kingdom of France')
overview('Holy Roman Empire','#996521','Holy Roman Empire|Holy Roman Empire Minor States')
overview('Scandinavian kingdoms','#2c7486','Kingdom of Sweden|Kingdom of Denmark|Old Kingdom of Norway|Kalmar Union')
overview('Iberian kingdoms','#635ab3','Kingdom of Castile|Crown of Castile|Kingdom of León|Crown of Aragon|Kingdom of Aragon|Kingdom of Portugal|Kingdom of Navarre|Kingdom of Asturias')
overview('Al-Andalus','#158967','Emirate of Córdoba|Caliphate of Córdoba|Emirate of Granada|'+laterStates.map(a=>a[0]).filter(n=>n.startsWith('Taifa of ')).join('|'))
overview('Rashidun Caliphate','#088968','Rashidun Caliphate')
overview('Umayyad Caliphate','#088968','Umayyad Caliphate')
overview('Abbasid Caliphate','#088968','Abbasid Caliphate|Abbasid Caliphate/Buyid Dynasty')
overview('Delhi Sultanate','#962b7e','Mamluk Dynasty|Khalji Dynasty|Tughlaq Dynasty|Sayyid Dynasty|Lodi Dynasty')
overview('Indian kingdoms','#ac6421','Chola Empire|Rashtrakuta Dynasty|Gurjara-Pratihara Dynasty|Pala Empire|Chalukya Dynasty|Yadava Dynasty|Kakatiya Dynasty|Vijayanagara Empire|Pallava Dynasty|Chaulukya Dynasty|Sena Dynasty')
overview('Nubian kingdoms','#a8642d','Nobatia|Makuria|Alodia')
overview('Mongol successor states','#964748','Ilkhanate|Chagatai Khanate|Golden Horde|Blue Horde|White Horde|Northern Yuan')
overview('Ancestral Pueblo communities','#824783','Puebloans - Chaco Regional System|Ancestral Pueblo communities')
overview('Chimú','#84306f','Chimu Empire|Chimor')
for(let id=lateBase+1;id<sourceEnd;id++){
 const name=states[id]
 if(!families[id]&&/^(Latin Empire|East Franks|Kingdom of Poland|Kingdom of Hungary|Kievan Rus'|Grand Principality of Moscow|Ottoman Empire|Kingdom of Jerusalem|First Bulgarian Empire|Second Bulgarian Empire|Great Seljuk Empire|Seljuk Dynasty|Fatimid Caliphate|Ayyubid Sultanate|Mamluk Sultanate|Almoravid Dynasty|Almohad Caliphate|Timurid Empire|Mongol Empire|Yuan Dynasty|Sui Dynasty|Tang Dynasty|Northern Song|Southern Song|Liao Dynasty|Great Jin|Ming Dynasty|Tibetan Empire|Khmer Empire|Srivijaya|Pagan Kingdom|Đại Việt|Majapahit|Sultanate of Malacca|Ghana Empire|Mali Empire|Songhai Empire|Empire of Kanem|Kingdom of Kongo|Ethiopian Empire|Toltec|Aztec Triple Alliance|Inca Empire)$/.test(name))families[id]=id
}
const frankishId=states.indexOf('Kingdom of the Franks',lateBase+1)

const modern=initModern()
let laterLabels=[]
function lateGrowth(c){
 if(current<c[3]||current>c[4])return null
 if(current>=1950){
  const pop=urbanValue(c)
  if(!pop)return null
  return {pop,scale:clamp(1.3+Math.log2(pop/100000)*.49,1,5),points:[]}
 }
 const points=c[5],value=interpolate(points,current)
 const pop=current<points[0][0]||current>points.at(-1)[0]?null:value
 let scale=clamp(1.5+Math.log2(value/(25000*Math.pow(2,Math.max(0,current-1700)/80)))*.61,1,5)
 if(current<points[0][0])scale=1+(scale-1)*(current-c[3])/(points[0][0]-c[3])
 return {scale,pop,points}
}
function latePriority(c){
 return (current>1500?modernHighlights:lateHighlights).has(c[0])&&(current<1950||urbanValue(c)>=400000||c[0]==='Winnipeg')?2:0
}
const legendCells=new Map()
const keyToggle=document.createElement('button')
keyToggle.id='keyToggle';$('key').prepend(keyToggle)
let expanded=false
keyToggle.onclick=()=>{expanded=!expanded;keySignature='';request()}
let keySignature='',mapVersion=0
function drawKey(){
 if(!territories)return
 const ids=[],dx=W/(2*s),dy=H/(2*s)
 for(let [id,points] of legendCells){
 if(shapeVisible(points,dx+.15,dy+.15))ids.push(id)
 }
 ids.sort((a,b)=>a-b)
 let sig=mapVersion+'-'+ids.join()+'-'+expanded
 if(sig===keySignature)return
 keySignature=sig
 keyToggle.hidden=ids.length<=6
 keyToggle.textContent=expanded?'Hide colour key −':'Colour key  +'
 keyToggle.setAttribute('aria-expanded',expanded)
 $('swatches').hidden=ids.length>6&&!expanded
 $('swatches').replaceChildren()
 if(ids.length>6&&!expanded)return
 for(let i of ids){
 let b=document.createElement('button')
 b.innerHTML='<i style="background:'+ink[i]+';border-radius:'+(cultureIds.has(i)?'50%':'3px')+'"></i>'+familyTitle(i)
 b.onclick=()=>showFamily(i);$('swatches').append(b)
 }
}
function drawHeritage(project,fits){
 if(!ancientCities)return
 for(let site of placesOfHistory){
 let [title,lon,lat,from,to]=site
 if(current<from||current>to)continue
 let [u,v]=project(lon,lat),size=clamp(s*.35,5,11)
 if(!fits(u,v,size*2,size*2))continue
 ctx.save();ctx.translate(u,v);ctx.rotate(Math.PI/4);ctx.lineWidth=2;ctx.strokeStyle='#172838';ctx.fillStyle='#ffefae'
 ctx.fillRect(-size,-size,size*2,size*2);ctx.strokeRect(-size,-size,size*2,size*2);ctx.fillStyle='#193348';ctx.fillRect(-size*.42,-size*.42,size*.84,size*.84);ctx.restore()
 hit.push({heritage:site,u,v,w:12,h:12})
 if(!labels||s<3||s<7&&['Head-Smashed-In','Plain of Jars','Mozu tombs','Nukuleka'].includes(title))continue
 let yy=v-size-11;title=title.toUpperCase();mapType(12,850);let w=ctx.measureText(title).width+8
 if(fits(u,yy,w,17)){ctx.strokeStyle='#0a0a0ae0';ctx.lineWidth=3.5;ctx.strokeText(title,u,yy);ctx.fillStyle='#fffdf2';ctx.fillText(title,u,yy);hit.push({heritage:site,u,v:yy,w:w/2,h:9})}
 }
}
function family(id){return detailed||id===frankishId&&current>=550?id:families[id]}
function familyTitle(i){
 if(detailed)return stateName(i)
 return ({1:'Rome',2:'Carthage',3:current< -323?'Greek cities':'Greek & Hellenistic states',4:'Egypt',5:current>=-100&&current<224?'Parthia':'Persia',7:'Alexander’s empire',8:'Western Rome',9:'Eastern Rome',10:'Germanic kingdoms',16:'Etruscans'})[i]||stateName(i)
}
function displayCity(c){return detailed||s>=46||firstSettlements.has(c)&&(s>=32||current<=-3000)||keyCities.has(c[0])}
function setDetailMode(value){
 detailed=value;stampYear=null;setTime(current)
}
// Keep the raw grid even when only the population layer is visible.
// Apply only new deltas going forward. A backward seek starts at its era's base.
let appliedSeries,appliedIndex=0,geometryYear,geometryDetail
const sourceCounts=new Uint32Array(states.length)
function syncGrid(){
 const series=current>1500?modern.changes:current>500?laterChanges:boundaryChanges
 if(series!==appliedSeries||appliedIndex&&series[appliedIndex-1][0]>current){
  ownership.fill(0);sourceCounts.fill(0);sourceCounts[0]=ownership.length
  appliedSeries=series;appliedIndex=0
 }
 while(appliedIndex<series.length&&series[appliedIndex][0]<=current){
  const delta=series[appliedIndex++][1]
  for(let j=0;j<delta.length;j+=2){
   const k=delta[j],id=delta[j+1]
   sourceCounts[ownership[k]]--;sourceCounts[id]++;ownership[k]=id
  }
 }
 if(current>=1204&&current<=1500){
  const id=states.indexOf(current<1261?'Latin Empire':current<1453?'Byzantine Empire':'Ottoman Empire',lateBase+1)
  sourceCounts[ownership[183146]]--;sourceCounts[id]++;ownership[183146]=id
 }
}
// Each vertex is an integer pair in units of 1/6 degree and 1/(6√3) degree.
// Within a group, every exposed edge has one successor. Holes wind in reverse.
const painted=new Uint16Array(ownership.length),nextHex=new Int32Array(ownership.length)
const stride=2164,corner=[1-stride,1+stride,2*stride,-1+stride,-1-stride,-2*stride,1-stride]
const neighbours=[[1,1080,1079,-1,-1081,-1080],[1,1081,1080,-1,-1080,-1079]]
const links=new Int8Array(stride*1880),edgeStarts=[]
const noShape={count:0}
function buildMap(){
 syncGrid()
 if(current>1500&&!detailed)modern.simplify(modern.changes[appliedIndex-1][0],sourceCounts)
 paths=new Array(states.length).fill(noShape)
 legendCells.clear()
 const group=new Uint16Array(states.length)
 for(let i=1;i<group.length;i++)group[i]=family(i)
 // Reverse insertion retains the original scan order for label tie breaking.
 for(let k=ownership.length-1;k>=0;k--){
  const id=painted[k]=group[ownership[k]]
  if(!id)continue
  let p=paths[id]
  if(p===noShape)p=paths[id]={count:0,head:-1,sx:0,sy:0,minX:181,maxX:-181,minY:91,maxY:-91}
  nextHex[k]=p.head;p.head=k;p.count++
 }
 for(let id=1;id<paths.length;id++){
  const p=paths[id]
  if(!p.count)continue
  const shape=p.fill=p.edge=new Path2D()
  legendCells.set(id,p)
  edgeStarts.length=0
  for(let k=p.head;k!==-1;k=nextHex[k]){
   const j=Math.floor(k/1080),i=k-j*1080,odd=j&1,u=2*i+odd
   const lon=u/6-180,lat=90-j*dyHex
   p.sx+=lon;p.sy+=lat
   p.minX=Math.min(lon,p.minX);p.maxX=Math.max(lon,p.maxX)
   p.minY=Math.min(lat,p.minY);p.maxY=Math.max(lat,p.maxY)
   const centre=(j*3+3)*stride+u+2,nb=neighbours[odd]
   for(let a=0;a<6;a++){
    const other=k+nb[a]
    if(painted[other]===id&&((i!==0&&i!==1079)||Math.abs(other%1080-i)<=1))continue
    const v=centre+corner[a]
    links[v]=a+1;edgeStarts.push(v)
   }
  }
  for(let j=0;j<edgeStarts.length;j++){
   let v=edgeStarts[j]
   if(!links[v])continue
   shape.moveTo((v%stride-2)/6-180,(Math.floor(v/stride)-3)/(6*root3)-90)
   do{
    const a=links[v]-1;links[v]=0
    v+=corner[a+1]-corner[a]
    if(links[v])shape.lineTo((v%stride-2)/6-180,(Math.floor(v/stride)-3)/(6*root3)-90)
   }while(links[v])
   shape.closePath()
  }
 }
 geometryYear=stampYear;geometryDetail=detailed
}
function nearestOwned(p,lon,lat){
 let best=Infinity,anchor
 for(let k=p.head;k!==-1;k=nextHex[k]){
  const d=(cellLon(k)-lon)**2+(cellLat(k)-lat)**2
  if(d<best){best=d;anchor=k}
 }
 return [cellLon(anchor),cellLat(anchor)]
}
function locateLaterLabels(){
 laterLabels=[]
 for(const [id,p] of legendCells){
  if(p.count<10)continue
  laterLabels.push([id,...nearestOwned(p,p.sx/p.count,p.sy/p.count),states[id].toUpperCase(),p.count])
 }
 laterLabels.sort((a,b)=>b[4]-a[4])
}
function shapeVisible(p,dx,dy){
 if(p.minY>y+dy||p.maxY<y-dy)return false
 if(Math.abs(wrap((p.minX+p.maxX)/2-x))>dx+(p.maxX-p.minX)/2)return false
 for(let k=p.head;k!==-1;k=nextHex[k])if(Math.abs(wrap(cellLon(k)-x))<dx&&Math.abs(cellLat(k)-y)<dy)return true
 return false
}
function drawEmpire(){
 if(!territories){$('swatches').hidden=keyToggle.hidden=true;keySignature=''}
 if(!territories)return
 if(geometryYear!==stampYear||geometryDetail!==detailed||!paths){
  buildMap();if(current>500)locateLaterLabels()
 }
 drawKey()
 for(let off of [-360,0,360]){
 if(Math.abs(x-off)>=180+W/(2*s))continue
 ctx.save();ctx.translate(W/2+(off-x)*s,H/2+y*s);ctx.scale(s,s)
 ctx.lineCap='round'
 for(const [i,p] of legendCells)if(p.minX+off<x+W/(2*s)+1&&p.maxX+off>x-W/(2*s)-1&&p.minY<y+H/(2*s)+1&&p.maxY>y-H/(2*s)-1){
 ctx.fillStyle=ink[i];ctx.globalAlpha=cultureIds.has(i)?.44:s>85?.39:.62;ctx.fill(paths[i].fill)}
 ctx.globalAlpha=.95
 for(const [i,p] of legendCells)if(p.minX+off<x+W/(2*s)+1&&p.maxX+off>x-W/(2*s)-1&&p.minY<y+H/(2*s)+1&&p.maxY>y-H/(2*s)-1){
 let cultural=cultureIds.has(i),w=clamp(s*.07,1.35,4)
 if(cultural){
  if(s<10)continue
  ctx.globalAlpha=.68;ctx.strokeStyle=ink[i];ctx.lineWidth=w/s
  ctx.setLineDash([.105,.10]);ctx.stroke(paths[i].edge);ctx.setLineDash([])
 }else{
  ctx.globalAlpha=.9;ctx.strokeStyle='#211e29';ctx.lineWidth=(w+(s<10?.3:1.4))/s;ctx.stroke(paths[i].edge)
  ctx.strokeStyle=ink[i];ctx.lineWidth=w/s;ctx.stroke(paths[i].edge)
 }}
 ctx.restore()}
}
// Keep disappearance and rebuilding as separate settlement periods.
const curves=new Map()
for(const c of cityData){
 let segments=[],seg
 for(let j=3;j<c.length;j+=2){
  let t=c[j],tier=c[j+1]
  if(!tier){if(seg)seg.until=t;seg=null;continue}
  if(!seg){seg={from:t,until:501,tiers:[]};segments.push(seg)}
  seg.tiers.push([t,tier])
 }
 for(const seg of segments){
  let pts=(firstSettlements.get(c)||popSeries[c[0]]||[]).filter(([y])=>y>=seg.from&&y<seg.until)
  // The pre-Constantinople and imperial phases have different scales.
  if(c[0]==='Byzantion')pts=pts.filter(([y])=>y>=330)
  seg.points=pts
  seg.visual=pts.map(([y,p])=>[y,clamp(1.5+Math.log2(p/25000)*.61,1,5)])
  for(let [y,tier] of seg.tiers){
   if(!pts.length||y<pts[0][0]||y>pts.at(-1)[0])seg.visual.push([y,tier])
  }
  seg.visual.sort((a,b)=>a[0]-b[0])
 }
 curves.set(c,segments)
}
function interpolate(points,t){
 let i=points.findIndex(p=>p[0]>=t)
 if(i<0)return points.at(-1)[1]
 if(!i)return points[0][1]
 const [a,p]=points[i-1],[b,q]=points[i]
 return p+(q-p)*(toSlider(t)-toSlider(a))/(toSlider(b)-toSlider(a))
}
function growth(c){
 if(current>500)return lateGrowth(c)
 let seg=curves.get(c).find(d=>d.from<=current&&current<d.until)
 if(!seg)return null
 const pts=seg.points,scale=interpolate(seg.visual,current)
 const pop=pts.length&&current>=pts[0][0]&&current<=pts.at(-1)[0]?interpolate(pts,current):null
 return {scale,pop,points:pts}
}
function sizeAt(city){
 let n=0;for(let j=3;j<city.length&&city[j]<=current;j+=2)n=city[j+1];return n
}
function cityName(city){
 if(current>1500){
  if(city[0]==='Tenochtitlan'&&current>=1521)return 'Mexico City'
  if(city[0]==='Constantinople'&&current>=1930)return 'Istanbul'
  if(city[0]==='Tokyo'&&current<1868)return 'Edo'
 }
 if(current>500&&city[0]==="Cairo"&&current<969)return "Fustat";if(current>907&&city[0]==="Chang’an")return "Xi’an";return city[0]==='Byzantion'&&current>=330?'Constantinople':city[0]}
const cityCells=new Map()
function landCity(c){
 let k=closestHex(c[1],c[2])
 if(!hexData)return k
 if(cityCells.has(c))return cityCells.get(c)
 let best=k,dist=Infinity
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
  let m=k+i+j*1080
  if(hexData[m]<3)continue
  let d=(cellLon(m)-c[1])**2+(cellLat(m)-c[2])**2
  if(d<dist){dist=d;best=m}
 }
 cityCells.set(c,best);return best
}
let cityYear,cityCache,cityWide
function visibleTowns(forMap=false){
 const wide=forMap&&!detailed&&s<9&&current>1500
 if(cityYear!==current||cityWide!==wide){
  cityYear=current;cityWide=wide
  const list=[]
  for(const c of cityRows()){
   if(current<c[3]||current>c[4])continue
   const pop=current>=1950?urbanValue(c):interpolate(c[5],current)
   if(current>=1950&&!pop)continue
   const priority=latePriority(c)
   if(wide&&!priority&&(current<1950||pop<12000000))continue
   list.push([c,priority,pop])
  }
  cityCache=list.sort((a,b)=>b[1]-a[1]||b[2]-a[2]).map(r=>r[0])
 }
 return cityCache
}
function drawPast(project,fits,boxes){
 peopleUI()
 if(current<firstYear)return drawDeep(project,fits,boxes)
 if(peopleActive())drawPeople();else drawEmpire();if(illustrated&&mini&&!movingMap){waterLines();traceCoast(s/3)}ctx.save();ctx.textAlign='center';ctx.textBaseline='middle'
 for(const el of [$('key'),document.querySelector(".tools")]){let a=el.getBoundingClientRect(),b=canvas.getBoundingClientRect();if(a.width)boxes.push([a.left-b.left-5,a.top-b.top-5,a.right-b.left+5,a.bottom-b.top+5])}
 if(current<=500)drawHeritage(project,fits)
 const visible=[]
 const medieval=current>500
 const candidates=!ancientCities?[]:medieval?visibleTowns(true):cityData
 if(ancientCities)for(let city of candidates){
 if(current>1500&&!detailed&&s<9&&!latePriority(city)&&(current<1950||urbanValue(city)<12000000))continue
 if(current>=1950&&(Math.abs(city[2]-y)>H/(2*s)+1||Math.abs(wrap(city[1]-x))>W/(2*s)+1))continue
 let g=growth(city);if(!g||(!medieval&&!displayCity(city)))continue
 if(medieval&&!detailed&&!latePriority(city)&&s<32&&g.scale<(s<9?3.3:s<17?2.5:1.6))continue
 let level=g.scale,n=Math.round(level);if(!medieval&&current>=-750&&s<8&&n<3&&!globalCities.includes(city)&&city[0]!=="Rome"&&city[0]!=="Carthage")continue
 let cell=landCity(city),[u,v]=illustrated?project(cellLon(cell),cellLat(cell)):project(city[1],city[2]),r=clamp((s-10)*.55,0,54)*(.25+level*.26)
 if(u<0||v<0||u>W||v>H)continue
 let big=r>16,sz=big?r:s<8?1.8+level*.83:1.4+level*2.05
 if(!fits(u,v,sz*1.65,sz*1.45))continue
 ctx.save();ctx.translate(u,v)
 if(!big&&level>=4){ctx.beginPath();ctx.arc(0,0,sz+2,0,7);ctx.strokeStyle='#fff6cd';ctx.lineWidth=1.7;ctx.stroke()}
 if(big&&current>=1950){ctx.drawImage(sprite(9,cell%4,clamp(n-1,0,3),3),-r,-r,2*r,2*r)}
 else if(big){ctx.scale(r/100,r/100);pastArt(n===1?3:n===2?5:n>=4?7:6,city)}
 else{ctx.beginPath();ctx.arc(0,0,sz,0,7);ctx.fillStyle=n>2?'#ffce4b':'#fff2bd';ctx.fill();ctx.strokeStyle='#261824';ctx.lineWidth=1.8;ctx.stroke()}
 ctx.restore()
 hit.push({past:city,u,v,w:Math.max(9,sz),h:Math.max(9,sz*.75)})
 visible.push([city,u,v,sz,n])
 }
 if(labels&&territories&&!peopleActive())for(let [id,lon,lat,word] of medieval?laterLabels:[...globeRegions.map((a,j)=>[22+j,a[2],a[3]]),[1,2.3,46.7],[8,2,46.8,'WESTERN ROME'],[9,33,39,'EASTERN ROME'],[2,9.5,34.8],[5,45,35],[6,39,35],[7,38,35],[4,30,27,'EGYPT'],[11,-4,40],[13,3,49],[10,6,35],[12,11,45],[15,4,35],[17,24,45]]){
 if(!detailed&&[6,10,11,12,13,15,17].includes(id))continue
 if(!paths[id].count||s>105||(!medieval&&s<12))continue
 if(medieval&&paths[id].count*s*s<(detailed?28000:57000))continue
 if(id>=56&&family(ownership[closestHex(lon,lat)])!==id){let near=nearestOwned(legendCells.get(id),lon,lat);[lon,lat]=near}
 let [u,v]=project(lon,lat)
 if(family(ownership[closestHex(lon,lat)])!==id)continue
 let title=word||(!detailed&&id===5?'':stateName(id).toUpperCase());if(!title)continue
 if(current>1500&&!detailed)title=({'UNION OF SOVIET SOCIALIST REPUBLICS':'SOVIET UNION','UNITED STATES OF AMERICA':'UNITED STATES','RUSSIAN FEDERATION':'RUSSIA','COMMONWEALTH OF AUSTRALIA':'AUSTRALIA',"PEOPLE'S REPUBLIC OF CHINA":'CHINA','REPUBLIC OF INDIA':'INDIA','REPUBLIC OF BRAZIL':'BRAZIL','ARGENTINE REPUBLIC':'ARGENTINA'})[title]||title
 if(current>1500&&lon< -15&&lat>58&&lon> -75&&/Denmark|Scandinavian/.test(states[id]))title="GREENLAND"
 mapType(clamp(s*.72,14,21),950,.5)
 if(!fits(u,v,ctx.measureText(title).width+6,21))continue
 ctx.strokeStyle='#0a0a0ad9';ctx.lineWidth=4;ctx.strokeText(title,u,v);ctx.fillStyle='#fffdf2';ctx.fillText(title,u,v)
 }
 ctx.letterSpacing='0px'
 if(labels)for(let [city,u,v,r,n] of visible){
 if(medieval&&s<9&&!latePriority(city)&&n<4)continue
 if(!medieval&&current>=-750&&s<9&&!['Rome','Carthage','Pataliputra','Luoyang','Chang’an','Meroë','Tikal','Teotihuacan','Chavín de Huántar','Djenné-Djenno','La Venta','Moche valley','Cahuachi','Aksum','Monte Albán','Alexandria','Persepolis','Susa'].includes(city[0]))continue
 if(s>=9&&s<22&&n<2&&!latePriority(city)&&!keyCities.has(city[0]))continue
 let title=cityName(city).toUpperCase();mapType(n>=3?13:12,900)
 let w=ctx.measureText(title).width+14
 for(let t of [v-r-12,v+r+12])if(fits(u,t,w+3,21)){
 mapBadge(title,u,t,w,20,n>=3);hit.push({past:city,u,v:t,w:w/2,h:10});break}
 }
 ctx.restore()
}
function explain(title,content){
 pauseTime();closeMenus();detail.innerHTML=close+'<small>'+yearText(current)+'</small><h2>'+title+'</h2>'+content;detail.hidden=false;detail.scrollTop=0
}
function showFamily(id){
 if(!detailed&&overviewGroups.has(id)){
  const active=new Set(ownership)
  const names=overviewGroups.get(id).filter(n=>active.has(n)&&family(n)===id).map(stateName)
  return explain(states[id],'<p>'+yearText(stampYear)+'</p><p>'+names.join(' · ')+'</p><p>Shared colours can include separate governments and colonial claims. Choose Detailed kingdoms in Layers to see individual borders.</p>')
 }
 if(id>=22||detailed)return explainState(id)
 let members=[...new Set(ownership)].filter(n=>family(n)===id).map(stateName)
 let note=({1:'Rome and its allies. See pp. 146–151.',2:'Hannibal and the struggle with Rome. See p. 151.',3:'Greek cities and later kingdoms shared cultural links. They often fought one another. See pp. 140–142.',4:'Egypt is shown separately so you can follow its history across changes of government.',5:'Different empires ruled this region over time. See pp. 140–142 for the Persian wars and Alexander.',7:'Alexander and the division of his empire. See pp. 141–142.',8:'The western imperial government. See pp. 168–170.',9:'The eastern empire continued after the fall of the west. See pp. 166–167.',10:'These kingdoms had separate rulers and borders. See pp. 168–170 for the movements and conflicts of different peoples.',16:'The Etruscans and early Rome. See pp. 146–148.'})[id]
 explain(familyTitle(id),romanFacts(id)+'<p>'+note+'</p><p>'+members.join(' · ')+'</p><p>Click the map for a local name.</p>')
}
function romanFacts(id){
 if(![1,8,9].includes(id))return ''
 const area=romanArea.findLast(([y,i])=>y<=current&&i===id)
 let text=area?'<p>About <b>'+Number(area[2].toPrecision(2)).toLocaleString('en-US')+' km²</b> of territory</p>':''
 if(id===1&&current>=1&&current<=200){
 let [y,low,high]=empirePeople.findLast(p=>p[0]<=current)
 text+='<p>About <b>'+low/1e6+(high?' to '+high/1e6:'')+' million people</b> across the empire in '+yearText(y)+'</p>'
 }
 return text
}
function explainState(id){
 if(id>lateBase){
  const towns=visibleTowns().filter(c=>ownership[landCity(c)]===id).map(cityName)
  explain(stateName(id),'<p>'+yearText(stampYear)+' · '+(cultureIds.has(id)?'Approximate cultural region. Communities could govern themselves.':'Approximate territory or area of influence.')+'</p>'+(towns.length?'<p>Selected cities<br>'+towns.slice(0,10).join(' · ')+'</p>':'')+'<a href="history/sources.html#'+(current>1500?'modern':'medieval')+'" target="_blank" rel="noopener">Map sources ↗</a>');return
 }
 if(id>=22){
 let kind=cultureIds.has(id)?'The shading marks a broad archaeological or cultural region. Communities here did not necessarily share a government.':'This colour shows an approximate area of control or influence. Separate rulers may share a colour.'
 let towns=cityData.filter(c=>sizeAt(c)&&ownership[landCity(c)]===id).map(cityName)
 explain(stateName(id),'<p>'+kind+'</p><p>'+towns.join(' · ')+'</p>');return
 }
 explain(stateName(id),romanFacts(id)+'<p>Approximate territory on the '+yearText(stampYear)+' map. Colours group areas of control or influence. Frontiers were often contested.</p><p>'+cityData.filter(c=>displayCity(c)&&sizeAt(c)&&ownership[landCity(c)]===id).map(cityName).join(' · ')+'</p>')
}
function pickPast(h,lon,lat){
 if(peopleActive()&&!h?.pastSite&&!h?.past&&!h?.heritage)return popInfo(lon,lat)
 if(current<firstYear){if(h?.pastSite)deepInfo(h.pastSite);else readTerrain(lon,lat);return}
 if(h?.heritage){
 let [name,,,from,to,desc,url]=h.heritage
 explain(name,'<p>'+desc+'</p><p>Site marker · Dates indicate the part of the timeline shown here.</p><a href="'+url+'" target="_blank" rel="noopener">Read more ↗</a>');return
 }
 if(h?.past){let c=h.past
 let {pop,scale,points}=growth(c)
 const rounded=p=>Number(p.toPrecision(2)).toLocaleString('en-US')
 let summary=pop?'<p>About <b>'+rounded(pop)+' people</b></p>':'<p>'+['','Small settlement','Town','City','Major city','Major city'][Math.round(scale)]+'</p>'
 if(current>=1950){
  const label=current>2025?'projected':'estimated'
  summary='<p><b>'+Number(pop).toLocaleString('en-US')+'</b> people<br>'+yearText(current)+' · '+label+'</p>'
  const past=current-10
  if(past>=c[3]&&c[5][past-c[3]])summary+='<p>'+yearText(past)+' · '+(c[5][past-c[3]]*1000).toLocaleString('en-US')+'</p>'
  summary+='<p>UN '+(current<1975?'urban agglomeration':'urban centre')+'. City boundaries change between datasets in 1975.</p><a href="history/sources.html#urban" target="_blank" rel="noopener">City sources ↗</a>'
 }
 if(!pop&&points.length){
 const [year,p]=current<points[0][0]?points[0]:points.at(-1)
 summary+='<p>About '+rounded(p)+' people in '+yearText(year)+'</p>'
 }
 if(current>500){
  if(pop&&points.length&&!points.some(p=>p[0]===current))summary+='<p>Estimated between '+yearText(points.findLast(p=>p[0]<current)[0])+' and '+yearText(points.find(p=>p[0]>current)[0])+'.</p>'
  if(territories&&peopleActive()){syncGrid();geometryYear=null}
  const id=ownership[landCity(c)]
  if(id&&territories)summary+='<p>Mapped area · '+stateName(id)+'</p>'
 }
 explain(cityName(c),summary+'<p>'+coord(c[1],c[2])+'</p>');return}
 let id=ownership[closestHex(lon,lat)]
 if(current>1500&&lon< -15&&lat>58&&lon> -75&&territories&&/Denmark/.test(states[id]))explain('Greenland','<p>Mapped with '+states[id]+' in '+yearText(stampYear)+'.</p>');else if(family(id)&&territories)explainState(id);else detail.hidden=true
}
$('stamp').onclick=()=>current<firstYear?deepNotes():current>500?explain('Cities and empires','<p>Colours show approximate control or influence at the last map update. The overview groups related kingdoms and leaves smaller states off the map. Choose Detailed kingdoms in Layers for individual borders. Unshaded areas can also mean missing records. Larger city symbols indicate larger population estimates.</p><p>Colonial claims often overlapped Indigenous homelands. From 1950, city sizes follow UN estimates. The UN uses different city boundaries from 1975. The final boundary map is from 2024.</p><p>Zoom in for more cities. A marker can disappear when estimates stop. Tap a city or territory to explore it.</p><a href="history/sources.html#'+(current>1500?'modern':'medieval')+'" target="_blank" rel="noopener">Sources and methods ↗</a>'):explain('Reading the map','<p>Larger settlements show more people or greater local importance. Select a city to see its estimated population when available.</p><p>Dates, populations and borders are approximate. Early cities appear when estimates begin and may disappear when records run out. City growth between estimates is gradual. Colours can group several kingdoms or cultures. Unshaded land may still be inhabited and governed.</p><p>Diamonds mark cultural sites. The earliest coastlines are estimates. Rivers use modern courses.</p><a href="history/sources.html" target="_blank" rel="noopener">Sources and methods ↗</a>')
let deepMode=null
function configureTrack(deep){
 deepMode=deep;stampYear=null;keySignature='';expanded=false
 document.body.classList.toggle('deep',deep)
 $('switchEra').textContent=deep?'First cities →':'Prehistory'
 scrub.min=deep?0:firstYear;scrub.max=deep?800:endYear-1
 $('pins').replaceChildren()
 for(let t of deep?deepPins:years){
  let b=document.createElement('button')
  b.style.left=(deep?deepPosition(t)/8:percentAt(t))+'%'
  b.title=b.ariaLabel=t===endYear?'Present':yearText(t);b.innerHTML='<span>'+b.title+'</span>'
  b.onclick=()=>goTime(t);$('pins').append(b)
 }
 if(deep){keyToggle.hidden=true;$('swatches').hidden=false;$('swatches').replaceChildren()}
}
function setTime(t){
 if(deepMode!==(t<firstYear))configureTrack(t<firstYear)

 document.body.classList.toggle('medieval',t>500)
 if((current>500)!==(t>500)||(current>1500)!==(t>1500)||stampYear===null){
 $('med').textContent=t>500?'Europe':'Rome'
 $('sicily').textContent=t>1500?'Americas':t>500?'West Africa':'Sicily'
 $('italy').textContent=t>1500?'Asia':t>500?'Silk Roads':'Italy'
 }
 current=t;detail.hidden=true;$('dateChoice').value=String(t)
 if(deepMode){
  let v=deepPosition(t);scrub.value=Math.round(v);scrub.style.setProperty('--pct',v/8+'%')
  $('year').textContent=yearText(t);scrub.setAttribute('aria-valuetext',yearText(t))
  $('backtime').disabled=t<=deepPins[0];$('nexttime').disabled=false
  const entries=[['Possible routes','#fed500',showPaths],['Evidence','#fffce2',ancientCities],['Ice','#cfe4df',showIce],['Forest','#618849',showIce],['Grassland','#9eae5e',showIce],['Desert','#e1b369',showIce],['Farming & villages','#ffb832',showFood&&t>=-9500]]
  $('swatches').innerHTML=entries.filter(e=>e[2]).map(([n,col])=>'<span><i style="background:'+col+'"></i>'+n+'</span>').join('')

  request();return
 }
 scrub.value=toSlider(t);scrub.style.setProperty('--pct',percentAt(t)+'%')
 $('year').textContent=yearText(t);scrub.setAttribute('aria-valuetext',yearText(t))
 $('backtime').disabled=false;$('nexttime').disabled=t===endYear
 let d=boundaryChanges.findLast(a=>a[0]<=t)[0]
 if(d!==stampYear)$('stamp').textContent=(t>=1950?'Borders · ':'Map update · ')+yearText(d)+' / Map notes ↗'
 if(d===stampYear&&t!==-509&&t!==-27&&t!==224&&$('swatches').dataset.period===stateName(1)+stateName(5)+familyTitle(3)+stateName(24)){request();return}
 stampYear=d
 $('swatches').dataset.period=stateName(1)+stateName(5)+familyTitle(3)+stateName(24)

 mapVersion++
 request()
}
function pauseTime(){clearInterval(clockTimer);clockTimer=0;run.textContent='▶';run.ariaLabel='Play'}
function moveTrack(t){
 const changed=deepMode!==(t<firstYear)
 setTime(t)
 if(changed&&era&&!peopleActive()){if(deepMode)frameTime();else if(t< -750)visitRegion(regionViews.findIndex(v=>v[0]==='First cities'))}
}
function goTime(t){pauseTime();moveTrack(t)}
$('switchEra').onclick=()=>goTime(deepMode?firstYear:deepPins[0])
for(const y of [...new Set([...deepSteps,-10000,...years,-3500,-3400,-3200,-2300,-1800,-1600,-1200,-750,-264,-146,-27,117,235,395,476,565,600,633,661,710,750,762,800,843,900,962,1066,1099,1100,1187,1200,1206,1227,1250,1258,1279,1300,1326,1368,1400,1429,1438,1452,1453,1492,1501,1517,1521,1526,1533,1550,1588,1600,1608,1644,1648,1700,1750,1763,1776,1783,1789,1800,1812,1815,1830,1848,1850,1861,1867,1871,1884,1900,1914,1918,1919,1922,1933,1939,1942,1945,1947,1949,1950,1955,1960,1965,1967,1970,1974,1975,1976,1980,1985,1989,1990,1991,1995,2000,2005,2010,2011,2014,2015,2020,2022,2024,2025])].sort((a,b)=>a-b))$('dateChoice').add(new Option(y===endYear?'Present':yearText(y),y))
$('dateChoice').onchange=e=>goTime(Number(e.target.value))
scrub.oninput=()=>{
 if(deepMode&&+scrub.value===800)return pauseTime()
 goTime(deepMode?deepYear(+scrub.value):fromSlider(+scrub.value))
}
scrub.onchange=()=>{if(deepMode&&+scrub.value===800)goTime(firstYear)}
$('backtime').onclick=()=>goTime(current<=firstYear?(deepSteps.findLast(t=>t<current)??deepPins[0]):boundaryChanges.findLast(a=>a[0]<current)?.[0]??firstYear)
$('nexttime').onclick=()=>goTime(deepMode?deepSteps.find(t=>t>current):boundaryChanges.find(a=>a[0]>current)?.[0]??endYear)
$('rate').onclick=()=>{pace=pace===4?1:pace*2;$('rate').textContent=pace+'×'}
run.onclick=()=>{
 if(clockTimer)return pauseTime()
 if(current===endYear)setTime(firstYear)
 let hold=0
 clockTimer=setInterval(()=>{
 if(document.hidden)return
 if(hold>0){hold-=pace;return}
 if(deepMode){
  const next=deepSteps.find(v=>v>current)
  const t=Math.min(next,deepYear(Math.min(800,Math.round(deepPosition(current))+pace)))
  moveTrack(t);if(t===next)hold=6;return
 }
 let next=boundaryChanges.find(a=>a[0]>current)?.[0]??endYear
 let t=Math.min(next,fromSlider(toSlider(current)+(current< -750?9:2)*pace))
 setTime(t);if(t===next&&years.includes(t))hold=4
 if(t===endYear)pauseTime()
 },90)
 run.textContent='Ⅱ';run.ariaLabel='Pause'
}
function visitRegion(i){
 let [,lon,lat,w,h]=regionViews[i];closeMenus();detail.hidden=true;fly(lon,lat,Math.max(w,h*W/H))
}
function frameTime(){visitRegion(0)}
regionViews.push(['Americas',-88,9,145,132],['Asia',93,34,115,71])
const medievalView=name=>visitRegion(regionViews.findIndex(v=>v[0]===name))
$('med').onclick=()=>current>500?medievalView('Europe'):visitRegion(1)
$('viewsPast').add(new Option('Jump to region', ''))
regionViews.forEach(([label],i)=>$('viewsPast').add(new Option(label,i)))
$('viewsPast').onchange=e=>{if(e.target.value!=='')visitRegion(+e.target.value);e.target.value=''}
$('basin').onclick=frameTime;$('sicily').onclick=()=>current>1500?medievalView('Americas'):current>500?medievalView('West Africa'):fly(13.2,37.6,Math.max(8.6,5*W/H))
$('italy').onclick=()=>current>1500?medievalView('Asia'):current>500?medievalView('Silk Roads'):fly(12.6,41.5,Math.max(17,13*W/H))
$('home').onclick=()=>era?frameTime():jump(0)
function startTime(){
 beforeTime=[x,y,s,active,cityLayer,illustrated,labels,showRivers,grid]
 era=true;cityLayer=false;illustrated=showRivers=labels=true;focusIndex=chosenCell=-1;selected=null;closeMenus()
 document.body.classList.add('past');$('dock').hidden=$('key').hidden=$('lens').hidden=false
 const initialYear=Number(new URLSearchParams(location.search).get('year'))
 resize();goTime(initialYear&&Number.isInteger(initialYear)&&initialYear>=deepPins[0]&&initialYear<=endYear?initialYear:current);animation++;x=0;y=0;s=min;request()
 if(deepMode||peopleActive()||current>500){let region=new URLSearchParams(location.search).get('region');let i=regionViews.findIndex(v=>v[0].toLowerCase().replaceAll(' ','-')===region);if(i>=0)visitRegion(i)}
 else if(new URLSearchParams(location.search).has('rome'))visitRegion(1)
 else if(current< -750)visitRegion(regionViews.findIndex(v=>v[0]==='First cities'))
 else if(new URLSearchParams(location.search).get('region')==='north-america')fly(-97,39,Math.max(64,32*W/H))
}
$('begin').onclick=startTime
$('atlas').onclick=()=>{
 pauseTime();era=false;document.body.classList.remove('past','deep','medieval');deepMode=null;$('dock').hidden=$('key').hidden=$('lens').hidden=detail.hidden=true;closeMenus();resize()
 animation++;[x,y,s,active,cityLayer,illustrated,labels,showRivers,grid]=beforeTime;mark(active);chosenCell=-1;request()
}
if(new URLSearchParams(location.search).has('timeline'))startTime()
function pastArt(k,city){
 const c=ctx
 c.lineJoin='round';c.lineWidth=1;c.strokeStyle='#593a28'
 function poly(col,...pts){c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();c.fillStyle=col;c.fill();c.stroke()}
 function oval(x,y,a,b,col){c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fillStyle=col;c.fill()}
 function block(x,y,a,h,roof='#ffe2a3',door=true){
 let b=a*.46,t=y-h
 oval(x+4,y+2,a+3,b,'#462f2170')
 poly('#dda464',x-a,y,x,y+b,x,t+b,x-a,t)
 poly('#ac673e',x,y+b,x+a,y,x+a,t,x,t+b)
 poly(roof,x-a,t,x,t-b,x+a,t,x,t+b)
 if(door){c.fillStyle='#583423';c.fillRect(x-a*.65,y+a*.23-h*.6,a*.32,h*.58);c.fillRect(x+a*.43,t+b*.74,a*.23,h*.24)}
 }
 function palm(x,y){oval(x+3,y,9,3,'#49382066');c.fillStyle='#804329';c.fillRect(x-1.8,y-18,3.6,18);for(let i=-2;i<=2;i++)poly(i%2?'#4b773e':'#99ab46',x,y-16,x+5*i,y-27+Math.abs(i)*2,x+7*i,y-24+Math.abs(i)*5)}
 c.shadowColor='#21170877';c.shadowBlur=10;c.shadowOffsetY=5
 oval(0,2,98,54,'#6f4827');c.shadowBlur=c.shadowOffsetY=0
 oval(0,-2,98,54,'#f6d692');oval(0,-2,94,51,'#d4ab67')
 for(let j=1;j<65;j++)oval(87*Math.sin(j*13)*Math.sqrt(j/65),45*Math.cos(j*13)*Math.sqrt(j/65),2,1,j%3?'#bd8c4d':'#f9d98f')
 {
 let count=[0,0,0,2,2,3,5,7][k],a=65/count
 for(let i=0;i<count*2-1;i++)for(let j=0;j<count;j++){
 let m=i-j;if(m<0||m>=count)continue
 let x=(j-m)*a,y=(i-count+1)*a*.46

 if(k>=5&&Math.abs(x)<26&&Math.abs(y)<12)continue
 block(x,y,a*(k===3?1:.84),10+(j*7+i*13)%14,['#f7ce8b','#fff0bb','#e5a66c','#f6d596'][(i+j)%4])
 }
 if(k>=6){for(let j=0;j<14;j++){let a=j*2*Math.PI/14;block(72*Math.cos(a),36*Math.sin(a),9,8+j%4*2,j%2?"#f5c485":"#ffeabd")}}
 if(k>=5&&firstSettlements.has(city)&&city[1]<100){
 for(let j=0;j<3;j++)block(0,5-j*11,34-j*8,11,j===2?'#fff3cd':'#d89455',false)
 }else if(k>=5&&(globalCities.includes(city)||firstSettlements.has(city))){
  if(city[1]<-65){
   for(let j=0;j<5;j++)block(0,7-j*8,39-j*6,8,j%2?'#fff1d5':'#e3aa6e',false)
   block(0,-33,13,16,'#ce6134')
   poly('#f3d39e',-11,21,-2,27,2,-27,-5,-29)
  }else if(city[1]>100){
   block(0,5,32,10,'#e8c08b',false)
   for(let j=0;j<2;j++){
    let h=-6-j*22,w=36-j*9
    block(0,h,w*.64,15,'#be5534')
    poly('#2d5960',-w,h-16,-12,h-32,12,h-32,w,h-16,0,h-8)
    poly('#54887b',-w,h-16,-12,h-32,0,h-8)
   }
  }else if(city[1]>72){
   block(0,5,35,9,'#ebbc78',false)
   oval(0,-10,24,21,'#ffe8b6');oval(-5,-14,16,14,'#fff6db')
   block(0,-30,8,9,'#edc58f',false)
  }else{
   block(-16,3,22,25);block(15,9,18,28);block(0,-8,16,32)
  }
 }else if(k>=5){block(0,4,30,10,"#fbe2be",false);for(let j=-2;j<=2;j++)block(j*8,-4,3,24,"#fff6db",false);poly("#b2512e",-28,-28,0,-45,28,-28);poly("#ffebbe",-28,-28,0,-40,28,-28,28,-24,-28,-24)}
 }
 if(city[2]<38&&city[1]>0&&city[1]<100){palm(-69,18);palm(68,9);palm(57,19)}
}
