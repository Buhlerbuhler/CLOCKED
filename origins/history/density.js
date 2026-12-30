let peopleOn=new URLSearchParams(location.search).has('population'),popData,popLoading=false,popFailed=false
const peopleButton=$('peopleButton'),peopleBox=$('peopleBox'),popCanvas=document.createElement('canvas')
popCanvas.width=2160;popCanvas.height=1250
const popCtx=popCanvas.getContext('2d'),popImage=popCtx.createImageData(2160,1250),pixelsPop=new Uint32Array(popImage.data.buffer)
const densityStops=[[0,25,45,69],[64,58,78,125],[88,131,84,157],[112,218,87,96],[136,255,164,64],[160,255,239,144],[185,255,255,230]]
const perKm=Array.from({length:256},(_,v)=>v?10**((v-112)/24):0)
let blendKey=-1
const blendTable=new Uint8Array(65536)
function popBlend(f){
 if(f===blendKey)return
 blendKey=f
 // Density is logarithmic, so each nonzero pair depends only on b-a.
 const delta=new Int16Array(511)
 for(let i=-254;i<=254;i++)delta[i+255]=Math.round(24*Math.log10((1-f)+f*10**(i/24)))
 const left=24*Math.log10(1-f),right=24*Math.log10(f)
 for(let a=1;a<256;a++){
  blendTable[a]=f?clamp(Math.round(a+right),1,255):0
  blendTable[a*256]=f===1?0:clamp(Math.round(a+left),1,255)
  for(let b=1;b<256;b++)blendTable[a*256+b]=a+delta[b-a+255]
 }
}
const peoplePalette=Array.from({length:256},(_,i)=>{
 const j=Math.max(1,densityStops.findIndex(v=>v[0]>=Math.min(185,i))),a=densityStops[j-1],b=densityStops[j],f=clamp((i-a[0])/(b[0]-a[0]),0,1)
 return a.slice(1).map((v,k)=>Math.round(v+(b[k+1]-v)*f))
})
const packedPop=peoplePalette.map(([r,g,b],i)=>i?(255<<24)|(b<<16)|(g<<8)|r:0)
let lastHeat='',lastReading=''
function popTime(){
 const t=current===1?0:current
 let hi=popYears.findIndex(v=>v>t)
 if(hi<0)hi=popYears.length-1
 hi=Math.max(1,hi)
 return [hi,clamp((t-popYears[hi-1])/(popYears[hi]-popYears[hi-1]),0,1)]
}
function peopleEstimate(row){
 const [hi,f]=popTime()
 return row[hi]==null||row[hi+1]==null?null:row[hi]*(1-f)+row[hi+1]*f
}
function peopleActive(){return peopleOn&&current>=-10000}
function changePeople(value){
 peopleOn=value;keySignature='';detail.hidden=true;closeMenus()
 if(value&&current< -10000)goTime(-10000)
 request()
}
peopleButton.onclick=()=>changePeople(!peopleOn)
function peopleUI(){
 peopleButton.hidden=false
 const active=peopleActive()
 $('key').classList.toggle('densityView',active)
 peopleButton.setAttribute('aria-pressed',peopleOn)
 const title=peopleOn?'Population ×':current< -10000?'Population from 10,000 BCE →':'Population +'
 if(peopleButton.textContent!==title)peopleButton.textContent=title
 peopleBox.hidden=!active
 if(!active)return
 if(!popData&&!popLoading&&!popFailed){
  popLoading=true
  fetch('history/people.bin?v=2').then(async r=>{
   if(!r.ok)throw Error()
   const bytes=new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
   if(bytes.length!==(popYears.length+1)*terrainCount)throw Error()
   popData=Array.from({length:popYears.length+1},(_,i)=>bytes.subarray(i*terrainCount,(i+1)*terrainCount))
  }).catch(()=>popFailed=true).finally(()=>{popLoading=false;request()})
 }
 const note=current>2017?'Projected density · Sources ↗':'HYDE · Population sources ↗'
 if($('popNotes').textContent!==note)$('popNotes').textContent=note
 const count=peopleEstimate(popStats[0])/1e6
 const reading=popFailed?'Map unavailable':!popData?'Loading…':'≈ '+(count>=1000?(count/1000).toFixed(2)+' billion':count.toFixed(count<100?1:0)+' million')
 if(lastReading!==reading){$('worldCount').textContent=reading;lastReading=reading}
}
function densityAt(k){
 const [hi,f]=popTime()
 popBlend(f);return blendTable[popData[hi][k]*256+popData[hi+1][k]]
}
function drawPeople(){
 if(!peopleActive()||!popData||!hexData)return
 const g=ctx,[hi,f]=popTime(),a=popData[hi],b=popData[hi+1],land=pastDrawn?ancientGrid:hexData
 popBlend(f)
 g.save();g.fillStyle='rgba(4,16,35,.55)';g.fillRect(0,0,W,H);g.globalAlpha=.88
 const size=s/3,ox=W/2-(180+x)*s,oy=H/2+(y-90)*s
 if(size<3.5||movingMap&&size<18){
  const key=hi+'/'+f+'/'+(pastDrawn?terrainKey:'modern')
  if(key!==lastHeat){
   lastHeat=key
   for(let j=0,k=0;j<625;j++)for(let i=0;i<1080;i++,k++){
    let c=land[k]<4?0:packedPop[blendTable[a[k]*256+b[k]]]
    let q=j*4320+2*i+j%2,r=i===1079&&j%2?q-2159:q+1
    pixelsPop[q]=pixelsPop[q+2160]=pixelsPop[r]=pixelsPop[r+2160]=c
   }
   popCtx.putImageData(popImage,0,0)
  }
  for(let off of [-1,0,1])g.drawImage(popCanvas,ox+off*s*360,oy,s*360,s*180)
 }else{
  const step=size*root3/2
  for(let j=Math.max(0,Math.floor(-oy/step)-1);j<=Math.min(624,Math.ceil((H-oy)/step)+1);j++){
   const origin=ox+j%2*size/2
   for(let i=Math.floor(-origin/size)-1;i<=(W-origin)/size+1;i++){
    const k=indexAt(i,j),z=blendTable[a[k]*256+b[k]]
    if(!z||land[k]<4)continue
    polygon(g,origin+i*size,oy+j*step,size+.6)
    g.fillStyle='rgb('+peoplePalette[z]+')';g.fill()
   }
  }
 }
 g.restore()
}
function popInfo(lon,lat){
 if(!popData||Math.abs(lat)>90)return
 const k=closestHex(lon,lat),id=popData[0][k],row=popStats[id],value=densityAt(k)
 if((pastDrawn?ancientGrid:hexData)[k]<4){detail.hidden=true;return}
 const people=id?peopleEstimate(row):null
 const band=!value?'No population modelled here':value<64?'Under 0.01':value<88?'0.01 to 0.1':value<112?'0.1 to 1':value<136?'1 to 10':value<160?'10 to 100':'100 or more'
 const regional=people?'<p>Across present-day <b>'+row[0]+'</b><br>About '+Number(people.toPrecision(2)).toLocaleString('en-US')+' people</p>':''
 const warning=current>2017?'<p>2017 settlement patterns scaled by population change. Local growth may differ.</p>':id&&['India','Mexico'].includes(row[0])&&current<0?'<p>Early estimates for this region vary widely. See the comparison in the notes.</p>':''
 explain('Population estimate','<p>This hex<br><b>'+band+(value?' people per km²':'')+'</b></p>'+regional+warning+'<p>HYDE models broad patterns. A blank hex can also mean missing data.</p><a href="history/sources.html#people" target="_blank" rel="noopener">Population sources ↗</a>')
}
$('popNotes').onclick=()=>explain('Population','<p>Light colours mean more people per square kilometre. Each step on the scale represents ten times the density.</p><p>Tap land to compare a hex with the total for the area of a present-day country.</p><p>HYDE 3.2.1 estimates become more uncertain further back in time. Other researchers give much lower early figures for Mexico. After 2017, we scale the last grid using UN population change. City markers use a separate annual series from 1950.</p><a href="history/sources.html#people" target="_blank" rel="noopener">Compare sources ↗</a>')
