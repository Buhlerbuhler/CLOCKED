// Illustrative geography, signed BCE dates. No line represents an exclusive route.
const deepPins=[-100000,-75000,-60000,-45000,-30000,-19000,-12000,-8000,-3700]
function deepYear(v){
 const i=Math.min(7,Math.floor(v/100))
 return Math.round(deepPins[i]+(deepPins[i+1]-deepPins[i])*(v-i*100)/100)
}
function deepPosition(t){
 const i=Math.max(0,deepPins.findIndex(y=>y>=t)-1)
 return 100*(i+(t-deepPins[i])/(deepPins[i+1]-deepPins[i]))
}
let showPaths=true,showIce=true,showFood=true
const traces=[
 // y, longitude, latitude, title, explanation, reference, category
 [-100000,28.5,-26,'Southern Africa','People hunted animals and gathered plants. Their knowledge of seasons and water helped them decide when to move camp. Homo sapiens had already lived in Africa for a very long time.','https://humanorigins.si.edu/evidence/human-fossils/species/homo-sapiens','region'],
 [-100000,35.3,32.7,'Qafzeh','Human remains and red ochre in a cave show that some people buried their dead here. People moved beyond Africa more than once.','https://humanorigins.si.edu/evidence/behavior/burial/qafzeh-oldest-intentional-burial'],
 [-98000,21.22,-34.42,'Blombos Cave','People mixed ochre with other materials and stored it in shells. The tools and containers show how people planned their work.','https://pubmed.ncbi.nlm.nih.gov/21998386/'],
 [-88000,29.6,-.2,'Katanda','People shaped bone into sharp points with barbs. These tools helped them catch large fish in the river.','https://humanorigins.si.edu/evidence/behavior/getting-food/katanda-bone-harpoon-point'],
 [-50000,133,-15,'Sahul','Lower seas joined Australia and New Guinea. The ancestors of Aboriginal Australians and Papuan peoples still had to cross open water to reach this land.','https://www.smithsonianmag.com/smart-news/modern-humans-reached-australia-around-60000-years-ago-via-two-routes-genetic-analysis-suggests-180987821/','region'],
 [-34000,4.42,44.39,'Chauvet Cave','People drew animals including lions and rhinoceroses. The pictures give us clues about animals people knew and how they made art.','https://whc.unesco.org/en/list/1426/'],
 [-21000,-106.2,32.8,'White Sands','Footprints preserved in ancient lakeshore mud show people living in North America during the Ice Age. They do not tell us the route those people took.','https://www.nps.gov/whsa/learn/nature/fossilized-footprints.htm'],
 [-11000,-70.67,-47.15,'Cueva de las Manos','In Patagonia, people left hand stencils and painted animals and hunting scenes on rock. Evidence like this helps us understand life in South America.','https://whc.unesco.org/en/list/936/'],
 [-9500,39.5,37.2,'Fertile Crescent','Communities began cultivating cereals such as wheat and barley. Planting and storing food could let people stay longer in one place. Hunting and gathering continued.','https://pmc.ncbi.nlm.nih.gov/articles/PMC5125436/','crop'],
 [-8500,35.44,31.87,'Jericho','A spring supplied water for a settled community. Layers of buildings on the same mound show how people returned and rebuilt.','https://whc.unesco.org/en/list/1687/','village'],
 [-8000,114.1,36.6,'Northern China','People grew millet and stored it in pits. Stored grain could feed a village long after the harvest.','https://pmc.ncbi.nlm.nih.gov/articles/PMC2678631/','crop'],
 [-7400,32.83,37.67,'Çatalhöyük','Closely spaced mud-brick homes grew into a large settlement. People farmed, raised animals and painted the walls of their homes.','https://whc.unesco.org/en/list/1405/','village'],
 [-6700,-99.96,18.75,'Balsas Valley','Tiny plant remains on stone tools show that people in this part of Mexico processed early maize and squash. Farming developed in several parts of the world.','https://pmc.ncbi.nlm.nih.gov/articles/PMC2664021/','crop'],
 [-5000,144.33,-5.78,'Kuk wetlands','In the highlands of New Guinea, farmers changed wet ground into growing areas. Mounds and drainage channels preserved in soil tell us how people managed water.','https://whc.unesco.org/en/list/887/','crop']
]
const crossings=[
 [-100000,-86000,[[32,6],[32,16],[32,26],[34,30],[35,33]]],
 [-74000,-61000,[[38,9],[41,13],[44,15],[50,19],[55,25],[55,30]]],
 [-61000,-52000,[[55,30],[65,26],[73,22],[82,19],[90,23],[98,19],[103,7],[108,-4]]],
 [-54000,-49000,[[108,-4],[117,-8],[124,-9],[132,-14]]],
 [-54000,-43000,[[55,30],[45,36],[34,39],[27,41],[20,45],[13,48],[3,46],[-5,41]]],
 [-51000,-40000,[[68,25],[77,30],[89,24],[103,27],[116,32],[122,41]]],
 [-48000,-32000,[[55,30],[65,39],[84,48],[104,54],[126,56],[144,62],[164,65]]],
 [-32500,-24000,[[164,65],[178,64],[190,64],[201,65],[211,64]]],
 [-24000,-20500,[[-151,62],[-141,59],[-133,54],[-127,49],[-124,42],[-121,35],[-113,30],[-105,24]]],
 [-20500,-12500,[[-105,24],[-98,18],[-86,13],[-80,8],[-78,1],[-77,-12],[-71,-28],[-70,-45]]],
 [-17000,-12000,[[-81,8],[-68,4],[-58,-3],[-48,-12]]]
]
const bering=['Beringia','Lower sea levels exposed a wide area of land linking Asia and North America. People and animals lived here. Rising seas eventually covered the connection. The route and timing of travel into the Americas are still debated.','https://www.nps.gov/bela/learn/historyculture/other-migration-theories.htm']
const deepSteps=[...new Set([...deepPins,...traces.map(v=>v[0]),-33500,-9000])].sort((a,b)=>a-b)
function deepInfo(info){
 explain(info[0],'<p>'+info[1]+'</p><a target="_blank" rel="noopener" href="'+info[2]+'">Explore the evidence ↗</a>')
}
function deepNotes(){
 explain('Reading prehistory','<p>Follow the dashed arrows for possible movements of Homo sapiens across many generations. People also stayed, returned and travelled in other directions.</p><p>Ice, coastlines and vegetation are estimates. Tap terrain to compare it with today. The Green Sahara illustration adds grassland where the climate model stays too dry. Turn it off under Layers to compare. Symbols stay as evidence accumulates. Select one to see what people left behind.</p><p>Dates are approximate. The timeline slows down near the present. Farming and hunting overlapped, and many societies continued gathering food.</p><a href="history/sources.html" target="_blank" rel="noopener">Sources and methods ↗</a>')
}
function drawDeep(project,fits,boxes){
 const g=ctx,t=current
 g.save();g.textAlign='center';g.textBaseline='middle';g.lineJoin=g.lineCap='round'
 drawPeople()
 if(illustrated&&mini){waterLines();traceCoast(s/3)}
 for(const el of [$('key'),document.querySelector('.tools')]){
  let a=el.getBoundingClientRect(),b=canvas.getBoundingClientRect()
  if(a.width)boxes.push([a.left-b.left-4,a.top-b.top-5,a.right-b.left+4,a.bottom-b.top+5])
 }
 function copies(points,paint){
  const a=Math.min(...points.map(p=>p[0])),b=Math.max(...points.map(p=>p[0]))
  for(let k of [-360,0,360]){
   if((a+k-x)*s>W/2+10||(b+k-x)*s< -W/2-10)continue
   paint(points.map(([l,h])=>[W/2+(l+k-x)*s,H/2+(y-h)*s]))
  }
 }
 const rise=(a,b)=>clamp((t-a)/(b-a),0,1)
 const bridge=pastDrawn&&ancientGrid[closestHex(-169,66)]>=3
 const status=!showIce?'Modern terrain':landscapeError?'Landscape unavailable · Modern terrain':!landscapeFrames?'Loading landscape…':greenLevel(t)>0?'Prehistory · Green Sahara illustration':'Prehistory · Modelled terrain'
 const stamp=status+' / Map notes ↗'
 if($('stamp').textContent!==stamp)$('stamp').textContent=stamp
 if(showPaths&&!peopleActive())for(let [a,b,pts] of crossings){
  if(t<=a)continue
  const f=rise(a,b),j=Math.min(pts.length-2,Math.floor(f*(pts.length-1))),part=f*(pts.length-1)-j
  const route=pts.slice(0,j+1).concat([pts[j].map((v,k)=>v+(pts[j+1][k]-v)*part)])
  copies(route,p=>{
   const [u,v]=p.at(-1),[l,h]=p.at(-2)
   g.save();g.globalAlpha=1-.72*rise(b,b+12000)
   g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y))
   g.lineWidth=5;g.strokeStyle='#161e23';g.stroke()
   g.setLineDash([7,6]);g.lineDashOffset=-f*70;g.lineWidth=2.8;g.strokeStyle='#ffdb20';g.stroke();g.setLineDash([])
   g.translate(u,v);g.rotate(Math.atan2(v-h,u-l));g.fillStyle='#ffdb20';g.strokeStyle='#181b1c';g.lineWidth=1.8
   g.beginPath();g.moveTo(6,0);g.lineTo(-7,-6);g.lineTo(-4,0);g.lineTo(-7,6);g.closePath();g.fill();g.stroke();g.restore()
  })
 }
 function mark(lon,lat,title,kind,info,age){
  let [u,v]=project(lon,lat)
  if(u<0||u>W||v<0||v>H)return
  let crop=kind==='crop',village=kind==='village',farm=crop||village
  if(crop){
   let r=Math.min(64,s*2.7)*(.2+.8*clamp(age/1800,0,1))
   let halo=g.createRadialGradient(u,v,0,u,v,r);halo.addColorStop(0,'#fff29bcc');halo.addColorStop(1,'#ffcb2600')
   g.fillStyle=halo;g.fillRect(u-r,v-r,2*r,2*r)
  }
  if(!fits(u,v,16,16))return
  g.save();g.translate(u,v)
  g.beginPath();g.arc(0,0,farm?10:7,0,Math.PI*2);g.fillStyle=farm?'#fed500':'#0b222e';g.fill();g.strokeStyle=farm?'#121212':'#fffce2';g.lineWidth=2;g.stroke()
  g.fillStyle=g.strokeStyle=farm?'#101820':'#fffce2'
  if(crop){
   g.beginPath();g.moveTo(0,6);g.lineTo(0,-6)
   for(let j=0;j<3;j++){g.moveTo(-4,j*3-5);g.lineTo(0,j*3-2);g.lineTo(4,j*3-5)}g.stroke()
  }else if(village){
   g.beginPath();g.moveTo(-6,0);g.lineTo(0,-6);g.lineTo(6,0);g.fill();g.fillRect(-4,-1,8,6);g.fillStyle='#fed500';g.fillRect(-1,2,2,3)
  }else{g.rotate(Math.PI/4);g.fillRect(-2.5,-2.5,5,5)}
  g.restore();hit.push({pastSite:info,u,v,w:12,h:12})
  if(!labels)return
  let n=title.toUpperCase();mapType(12,900);let w=g.measureText(n).width+14
  for(let [px,py] of [[u,v-23],[u,v+23],[u+w/2+14,v],[u-w/2-14,v]])if(fits(px,py,w+3,21)){
   mapBadge(n,px,py,w,20,farm);hit.push({pastSite:info,u:px,v:py,w:w/2,h:11});break
  }
 }
 if(showIce&&bridge>.15)mark(-172,64,'Beringia','region',bering,0)
 for(let [date,l,h,name,desc,source,kind] of traces.slice().reverse()){
  if(date>t||!(kind==='crop'||kind==='village'?showFood:ancientCities))continue
  mark(l,h,name,kind,[name,desc+'<br><br>Shown from about '+yearText(date)+'.',source],t-date)
 }
 g.restore()
}
function deepLayers(){
 const entries=[['Population density',peopleOn,changePeople],['Possible routes',showPaths,v=>showPaths=v],['Changing landscapes',showIce,v=>showIce=v],['Green Sahara illustration',greenSahara,v=>greenSahara=v],['Evidence sites',ancientCities,v=>ancientCities=v],['Farming & villages',showFood,v=>showFood=v],['Modern rivers',showRivers,v=>showRivers=v],['Place names',labels,v=>labels=v]]
 show('layers','Map layers',entries.map(([n,v])=>'<label><input type="checkbox" '+(v?'checked':'')+'>'+n+'</label>').join('')+'<hr><p>Tap terrain to compare it with today. Turn off changing landscapes to see the modern map. Drag the year to follow changes. The time scale slows near the first cities.</p>')
 menu.querySelectorAll('input').forEach((el,i)=>el.onchange=()=>{entries[i][2](el.checked);setTime(current)})
}
