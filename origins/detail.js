// Each tier uses the same geographic key. Only the cartographic symbol changes.
const levels=['World','Continental','Regional','Local']
const tier=z=>z<18?0:z<102?1:z<288?2:3
const levelBar=document.getElementById('levels')
const sights={225274:['Giza pyramids','pyramids'],195011:['Parthenon','temple'],180937:['Colosseum','arena'],154987:['Eiffel Tower','tower'],184998:['Empire State Building','spire'],203999:['Tokyo Tower','tokyo']}
let previousLevel=-1
function changeLevel(n){
 let lon=x,lat=y
 if(chosenCell>=0){lon=cellLon(chosenCell);lat=cellLat(chosenCell)}
 else if(selected!=null){lon=stops[selected][1];lat=stops[selected][2]}
 else if(focusIndex>=0){lon=names[focusIndex][1];lat=names[focusIndex][2]}
 closeMenus()
 let target=[min,56,184,450][n]
 fly(lon,lat,Math.min(W,H*2)/target)
}
levels.forEach((name,i)=>{let b=document.createElement('button');b.textContent=name;b.setAttribute('aria-label',name+' detail');b.onclick=()=>changeLevel(i);levelBar.append(b)})
function updateLevel(){
 let n=tier(s)
 if(previousLevel===n)return
 previousLevel=n
 Array.from(levelBar.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
}
function paintCell(k,u,v,t,f,step,lod,alpha){
 if(alpha<=0)return
 let city=cityLayer&&placesByCell.get(k)
 if(lod===1&&!city&&(step<11&&k%3!==0||step<16&&f===0||t<3&&step<17))return
 let size=step*(lod===1?1.04:lod===2?(city?1.2:1.12):1.36)
 let icon=sprite(city?9:t,f,city?city[3]:-1,lod,city&&sights[k]?.[1]||'',t===2&&(k*17%31===0))
 ctx.globalAlpha=alpha
 ctx.drawImage(icon,u-size/2,v-size*.5,size,size)
}
function drawBands(drawings,step){
 let fade=clamp((step-6)/4,0,1),mid=clamp((step-29)/10,0,1),near=clamp((step-86)/20,0,1)
 ctx.save()
 for(let [u,v,k,t,f] of drawings){
  if(mid<1)paintCell(k,u,v,t,f,step,1,fade*(1-mid))
  if(mid>0&&near<1)paintCell(k,u,v,t,f,step,2,mid*(1-near))
  if(near>0)paintCell(k,u,v,t,f,step,3,near)
 }
 ctx.restore()
}
