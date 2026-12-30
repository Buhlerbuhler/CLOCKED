# ORIGINS. Run from dist with the extracted database directory as argument.
# Changes to Historical Basemaps (GPLv3) and Cliopatria (CC BY 4.0).
import sys,sqlite3,json,numpy as np
from pathlib import Path
root=Path(sys.argv[1])
db=sqlite3.connect(root/'origins.sqlite')
assert Path('hex.bin').read_bytes()==(root/'hex.bin').read_bytes()
def rows(sql):return db.execute(sql).fetchall()
# Crop source intervals to the classroom timeline. Later entries win overlaps.
rules=[
(34,-209,91,'Xiongnu'),(35,-750,349,'Kingdom of Kush'),(36,1,500,'Kingdom of Axum'),
(37,-750,-1,'Sabaeans'),(38,-1,500,'Himyarite Kingdom'),(42,200,500,'Funan'),
(39,-37,500,'Baekje|Goguryeo|Silla|Kaya confederacy'),(30,-185,50,'Greco-Bactrian Kingdom|Indo-Greeks'),
(32,-1,224,'Satavahana Dynasty'),(31,50,299,'Kushan Empire'),(29,-322,-186,'Maurya Empire'),(33,320,500,'Gupta Empire'),
(23,-221,-207,'Qin Dynasty'),(24,-206,219,'Han Dynasty|Xin Dynasty'),(25,220,279,'Cao Wei|Eastern Wu|Shu Han'),(26,280,316,'Western Jin'),
(16,-750,-270,'Etruscans'),(15,-300,-46,'Kingdom of Numidia'),(18,-300,-130,'Kingdom of Pergamon'),(19,-300,105,'Nabataeans'),
(6,-300,-64,'Seleucid Empire'),(4,-300,-31,'Ptolemaic Kingdom'),(5,-550,-331,'Achaemenid Empire'),(5,-239,223,'Parthian Empire'),(5,224,500,'Sasanian Empire'),
(2,-750,-147,'Carthage'),(7,-336,-323,'Macedonian Empire'),
(11,418,500,'Visigothic Kingdom'),(10,439,500,'Vandal Kingdom'),(12,493,500,'Ostrogothic Kingdom'),
(1,-750,394,'Roman Kingdom|Roman Republic|Roman Empire'),(8,395,475,'Western Roman Empire'),(9,395,500,'Eastern Roman Empire')]
base=dict(json.loads(Path('history/borders.js').read_text().split('boundaryChanges=')[1]))
dates=set(base);frames=[]
for code,a,b,names in rules:
 for i,n,l,h,area in rows("select feature_id,name,first_year,last_year,area_km2 from boundaries where kind='POLITY' and land_hexes>0"):
  if n not in names.split('|'):continue
  l=max(l,a);h=min(h,b)
  if l>h:continue
  ids=np.array([k for k, in rows(f'select hex_id from boundary_hexes where feature_id={i}')])
  frames.append((code,l,h,ids,area));dates.update([l,h+1 or 1])
k=np.arange(675000)
x=(k%1080+(k//1080)%2*.5)/3-180;y=90-(k//1080)*np.sqrt(3)/6
def region(w,s,e,n):return np.flatnonzero((x>=w)&(x<e)&(y>=s)&(y<n))
islands=np.concatenate([region(12,36.5,15.65,38.32),region(8,38.7,10,43.1)])
rome=region(12.25,41.65,12.8,42.1)
africa=region(8,34,11.5,37.5)
egypt=region(22,22,34.5,32.5)
old=np.zeros(675000,'B');prev=old.copy();out=[];stats=[]
for t in sorted(dates-{501,0}):
 if t in base:
  d=base[t];old[d[::2]]=d[1::2]
 active=[f for f in frames if f[1]<=t<=f[2]]
 lookup=np.arange(256,dtype='B')
 for code,*_ in active:lookup[code]=0
 z=lookup[old]
 for code,l,h,ids,area in active:
  z[ids]=code
  if code in (1,8,9) and l==t:stats.append([t,code,round(area)])
 if t< -200:z[islands]=old[islands]
 if -201<=t< -144:z[africa]=old[africa]
 if -30<=t< -27:z[egypt]=old[egypt]
 z[rome]=old[rome]
 # Keep the destruction and refounding of Carthage distinct.
 if t>=-146:z[z==2]=0
 diff=np.flatnonzero(z!=prev)
 if len(diff):out.append([t,np.column_stack([diff,z[diff]]).flatten().tolist()])
 prev=z
assert out[0][0]==-750 and out[-1][0]==500
# Use one series where possible, with supplementary estimates outside it.
cities={}
for name in rows("select distinct atlas_city from population_review where status in ('candidate','sources disagree')"):
 pts=db.execute("select year,people,figshare_id from population_review where atlas_city=? and status in ('candidate','sources disagree') order by year",name).fetchall()
 models=[y for y,p,f in pts if f==2059497]
 cities[name[0]]=[[y,p] for y,p,f in pts if f==2059497 or not models or y<min(models) or y>max(models)]
# Keep empire estimates distinct from city population.
emp=rows("select first_year,low,high from seshat where polity_id='ItRomPr' and metric='Polity Population' and date_status='dated' order by first_year")
output={'boundaryChanges':out,'popSeries':cities,'romanArea':stats,'empirePeople':emp}
Path('history/growth.js').write_text('// See sources.html and integrate.py\n'+'\n'.join('const '+k+'='+json.dumps(v,separators=(',',':'),ensure_ascii=False) for k,v in output.items()))
print(len(out),len(frames),len(cities),cities['Rome'],emp)
