// Each snapshot uses the atlas's native staggered hex indices. Years are BP converted using 1950.
const landscapeYears=[-100050, -98050, -96050, -94050, -92050, -90050, -88050, -86050, -84050, -82050, -80050, -78050, -76050, -74050, -72050, -70050, -68050, -66050, -64050, -62050, -60050, -58050, -56050, -54050, -52050, -50050, -48050, -46050, -44050, -42050, -40050, -38050, -36050, -34050, -32050, -30050, -28050, -26050, -24050, -22050, -20050, -19050, -18050, -17050, -16050, -15050, -14050, -13050, -12050, -11050, -10050, -9050, -8050, -7050, -6050, -5050, -4050, -3050, -2050]
let landscapeFrames,landscapeLoading=false,landscapeError=false,greenSahara=true
const terrainCount=675000, ancientGrid=new Uint8Array(terrainCount), transitionOrder=new Uint8Array(terrainCount)
let terrainKey='',sceneMap,scenePixels,sceneColors,sceneChanged=false
function loadLandscape(){
 if(landscapeFrames||landscapeLoading||landscapeError)return
 landscapeLoading=true
 fetch('history/climate.bin').then(async r=>{
  if(!r.ok)throw Error('Missing climate data')
  const bytes=new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
  if(bytes.length!==landscapeYears.length*terrainCount)throw Error('Incomplete climate data')
  for(let k=0;k<terrainCount;k++){
   let block=(k%1080>>2)+270*(Math.floor(k/1080)>>2)
   transitionOrder[k]=Math.floor((Math.imul(block^0x369,1597334677)>>>24)*.64+(Math.imul(k,2246822519)>>>24)*.36)
  }
  landscapeFrames=landscapeYears.map((y,i)=>bytes.subarray(i*terrainCount,(i+1)*terrainCount))
 }).catch(()=>landscapeError=true).finally(()=>{landscapeLoading=false;request()})
}
function greenLevel(t){
 const ramp=(a,b)=>clamp((t-a)/(b-a),0,1)
 return greenSahara?ramp(-12600,-11500)*(1-.7*ramp(-11100,-10700)*(1-ramp(-9900,-9200)))*(1-ramp(-5400,-2950)):0
}
function ancientTerrain(){
 if(!era||!showIce||current>=-2000||!hexData)return false
 loadLandscape()
 if(!landscapeFrames)return false
 let n=landscapeYears.findIndex(a=>a>current)
 if(n<0)n=landscapeYears.length
 const t=landscapeYears[n-1], f=Math.round(24*(current-t)/((landscapeYears[n]??-2000)-t))
 const green=Math.round(greenLevel(current)*32),finish=clamp((current+3000)/1000,0,1)
 const key=[n,f,green,Math.round(finish*32)].join('/')
 if(terrainKey===key)return true
 terrainKey=key
 const a=landscapeFrames[n-1],b=landscapeFrames[n]||hexData
 for(let k=0;k<terrainCount;k++){
  const z=transitionOrder[k]
  ancientGrid[k]=z<finish*256?hexData[k]:z<f*256/24?b[k]:a[k]
 }
 // A regional teaching illustration, separate from the gridded biome model.
 if(green)for(let j=215;j<280;j++)for(let i=486;i<648;i++){
  const k=j*1080+i, type=ancientGrid[k]
  if(type!==6&&type!==13)continue
  const lat=cellLat(k),lon=cellLon(k),north=16+(green/32)*(9+1.6*Math.cos(lon*.32)+Math.sin(lon*.91)-Math.max(0,lon-15)*.23)
  const distance=north-lat-(transitionOrder[k]/255-.45)*3
  if(distance>0&&lat>14+Math.sin(lon*.5)+transitionOrder[k]/153&&lon<33&&green>transitionOrder[k]/20)ancientGrid[k]=distance<1.5?13:distance<5?9:11
 }
 sceneChanged=true
 districtCache.fill(0)
 return true
}
function landscapeOverview(){
 if(!sceneMap){
  sceneMap=document.createElement('canvas');sceneMap.width=2160;sceneMap.height=1250
  scenePixels=sceneMap.getContext('2d').createImageData(2160,1250)
  sceneColors=colors.map((row,t)=>row.map(col=>{
   const [r,g,b]=col.match(/\d+/g).map(Number)
   return (255<<24)|(b<<16)|(g<<8)|r
  }))
 }
 if(sceneChanged){
  const px=new Uint32Array(scenePixels.data.buffer)
  for(let j=0,k=0;j<625;j++){
   const p=j*4320+(j%2)
   for(let i=0;i<2160;i+=2,k++){
    const c=sceneColors[ancientGrid[k]][variation(k)],q=p+i
    px[q]=px[q+2160]=c
    const r=i===2158&&j%2?q-2159:q+1
    px[r]=px[r+2160]=c
   }
  }
  sceneMap.getContext('2d').putImageData(scenePixels,0,0);sceneChanged=false
 }
 return sceneMap
}
let pastDrawn=false
function terrainDraw(ox,oy,width){
 const historic=ancientTerrain()
 if(!historic){
  if(pastDrawn)districtCache.fill(0)
  pastDrawn=false
  return hexDraw(ox,oy,width)
 }
 const normal=hexData,overviewMap=mini
 pastDrawn=true
 try{
  if(s/3<3.5)mini=landscapeOverview()
  hexData=ancientGrid
  hexDraw(ox,oy,width)
 }finally{hexData=normal;mini=overviewMap}
}
function readTerrain(lon,lat){
 if(!hexData||Math.abs(lat)>90||Math.abs(wrap(lon-x)*s)>W/2)return
 const k=closestHex(lon,lat),past=ancientTerrain(),type=past?ancientGrid[k]:hexData[k]
 const change=type>=3&&hexData[k]<3?'This area is under water today.':type===3&&hexData[k]!==3?'Ice covered this area in the reconstruction.':''
 explain(terrainNames[type],'<p>'+coord(lon,lat)+'</p><p>'+(past?'Estimated landscape · '+yearText(current):'Modern terrain')+'</p><p>'+change+'</p>'+(past?'<p>Today · '+terrainNames[hexData[k]]+'</p>':'')+'<a href="history/sources.html" target="_blank" rel="noopener">How the map was made ↗</a>')
}
