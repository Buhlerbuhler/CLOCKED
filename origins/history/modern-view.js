// The current-year stop keeps the date of the last available border survey.
const endYear=2026
const modernHighlights=new Set(['London','Paris','Tokyo','New York','Mexico City','Tenochtitlan','Beijing','Shanghai','Delhi','Mumbai','Cairo','Istanbul','Constantinople','Moscow','São Paulo','Rio de Janeiro','Lagos','Sydney','Jakarta','Buenos Aires','Lima','Kinshasa','Toronto','Cape Town','Seoul','Los Angeles','Madrid','Berlin','Rome','Cusco','Agra','Kyoto','Amsterdam','Lisbon','Manila','Winnipeg','Dhaka','Karachi','Tehran','Bangkok'])
function urbanValue(c){return (c[5][current-c[3]]||0)*1000}
function cityRows(){return current<=1500?medievalCities:current<1950?modernCities:urbanAnnual}
function initModern(){
 const inherited=new Map(),base=states.length-1,groups=new Map(),visible=new Set()
 const shared=[
 ['Mongol successor states','#964748',/^(Golden Horde|Northern Yuan|Chagatai Khanate)$/],
 ['Japan','#89316c',/^(Warring States Japan|Ashikaga Shogunate|Tokugawa Shogunate)$/],
 ['British Empire','#ba3652',/^(British (?!Overseas)|United Kingdom$|Kingdom of Great Britain|English Colonial Empire|Trucial States)/],
 ['French territories','#2359ba',/^(French (?!Mandate)|Kingdom of France$|New France|Bourbon Kingdom of France|First French|Second French|France Antarctique)/],
 ['Spanish territories','#d99616',/^(Spanish Empire|Kingdom of Spain|Iberian Union)/],
 ['Portuguese territories','#098361',/^(Portuguese |Kingdom of Portugal|Estado Novo$)/],
 ['Dutch territories','#ce641f',/^(Dutch |Netherlands$)/],
 ['German Empire','#785393',/^(German Empire|German Africa)$/],
 ['Italian territories','#518033',/^(Italy$|Kingdom of Italy$|Italian Africa$)/],
 ['Habsburg lands','#824887',/^(Habsburg Monarchy|House of Habsburg)$/],
 ['Holy Roman Empire','#cf9112',/^Holy Roman Empire/],
 ['Delhi Sultanate','#962b7e',/^Lodi Dynasty$/],
 ['Scandinavian kingdoms','#2c7486',/^(Kalmar Union|Denmark-Norway|Kingdom of Sweden|Kingdom of Denmark|Old Kingdom of Norway)$/],
 ['Iberian kingdoms','#635ab3',/^(Crown of Castile|Crown of Aragon|Kingdom of Navarre)$/]
 ]
 const fixed=[[/^United States of America$/,'#295eb6'],[/^(Russian Empire|Tsardom of Russia|Russian Federation|Grand Principality of Moscow)$/,'#6943a0'],[/^Union of Soviet/,'#bc332b'],[/^Canada$/,'#c43155'],[/^(Qing Dynasty|Republic of China|People's Republic of China)$/,'#be4d22'],[/^Ottoman Empire$/,'#087e7a'],[/^Mughal Empire$/,'#198554'],[/^Ukraine/,'#166bb3'],[/^Republic of India$/,'#ce8314'],[/^Commonwealth of Australia$/,'#b07b12'],[/Brazil/,'#20844e'],[/^Nazi Germany$/,'#614760']]
 for(const [name,h] of modernStates){
  const id=states.length,old=states.indexOf(name,lateBase+1)
  if(old>=0){
   const g=families[old]
   inherited.set(id,g===old?id:g)
   if(overviewGroups.has(g))overviewGroups.get(g).push(id)
  }
  states.push(name);families.push(id)
  ink.push(fixed.find(([r])=>r.test(name))?.[1]||(old>=0?ink[families[old]||old]:'#'+h))
  if(old>=0&&families[old]||/Haudenosaunee|Itza Mayans|Safavid|Mughal|Tokugawa|Songhai|Kongo|Inca|Aztec|Maratha|Zulu|Asante|Oyo Empire|Benin|England|Scotland|Prussia|Polish-Lithuanian|Russia|United States|Austria|Korea|Japanese|Japan|Portugal|Ethiopia|Qing Dynasty|Ayutthaya/.test(name))visible.add(id)
  if(old>=0&&cultureIds.has(old))cultureIds.add(id)
 }
 for(const [title,colour,test] of shared){
  const members=modernStates.flatMap(([name],i)=>test.test(name)?[i+base+1]:[])
  const g=states.length;states.push(title);ink.push(colour);families.push(g);overviewGroups.set(g,members)
  for(const id of members){groups.set(id,g);visible.add(id)}
 }
 const changes=packedYears.map(([year,data])=>{
  const bytes=atob(data),values=[]
  let k=0,v=0,shift=0
  for(let i=0;i<bytes.length;i++){
   const b=bytes.charCodeAt(i);v|=(b&127)<<shift
   if(b&128){shift+=7;continue}
   values.push(values.length%2?(v?v+base:0):(k+=v));v=shift=0
  }
  return [year,new Uint32Array(values)]
 })
 boundaryChanges.push(...changes)
 function simplify(t,counts){
  // Show more independent countries as the modern state system develops.
  const min=t<=1501?Infinity:t<1800?Math.max(360,1000-(t-1501)*4):t<1945?Math.max(12,340-(t-1800)*2.3):0
  modernStates.forEach(([name],i)=>{
   const id=i+base+1,group=groups.get(id)
   if(t<1510&&inherited.has(id)&&name!=='Haudenosaunee'){families[id]=inherited.get(id);return}
   const united=t<1945||t<1976&&/^(British |French |Portuguese |Dutch |United Kingdom$|Netherlands$|Estado Novo$)/.test(name)
   families[id]=group&&united?group:visible.has(id)||counts[id]>=min?id:0
  })
 }
 return {changes,simplify}
}
