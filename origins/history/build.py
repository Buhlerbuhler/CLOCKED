# ORIGINS Mediterranean data, adapted from A. Ourednik and contributors,
# Historical Basemaps, GPL-3.0. Run with Python, shapely 2, numpy in dist/history.
import numpy as np,shapely as sh,json, pathlib,urllib.request,sys
root='https://raw.githubusercontent.com/aourednik/historical-basemaps/master/geojson/world_'
def fetch(d):
 key=str(d).replace('-','bc')
 if len(sys.argv)>1:return json.load(open(sys.argv[1]+'/'+key))
 return json.load(urllib.request.urlopen(root+key+'.geojson'))
h=np.fromfile('../hex.bin',dtype='u1')
k=np.arange(len(h));x=(k%1080+k.__floordiv__(1080)%2*.5)/3-180;y=90-k.__floordiv__(1080)*np.sqrt(3)/6
k=k[(h>2)&(x>-12)&(x<55)&(y>21)&(y<58)]
x=x[k];y=y[k]
def box(a,b,c,d):return (x>=a)&(x<c)&(y>=b)&(y<d)
def poly(*p):return sh.contains_xy(sh.Polygon(np.array(p).reshape(-1,2)),x,y)
def disk(a,b,r):return ((x-a)*.8)**2+(y-b)**2<r*r
def layers(d):
 out=np.zeros(len(k),int)
 for f in fetch(d)['features']:
  n=f['properties'].get('NAME') or ''
  if not f['geometry']:continue
  code=next((i for i,names in enumerate([[],['Rome','Roman'],['Carth'],['Greek','Macedon','Kingdom of Kassander'],['Ptolemaic','Egypt'],['Achaemenid','Parthian','Persia','Sasanian'],['Seleucid'],['Empire of Alexander'],['Western Roman'],['Eastern Roman'],['Vandals'],['Visigoths'],['Ostrogoths'],['Franks'],['Burgundians'],['Numidia'],['Etrurians'],['Dacia'],['Pergamon'],['Nabatean']]) if any(n.startswith(a) for a in names)),0)
  if not code or d==500 and code==8 or d==400 and code in (11,12):continue
  g=sh.geometry.shape(f['geometry'])
  if g.bounds[0]>55 or g.bounds[3]<21:continue
  g=g.buffer(.075)
  out[sh.contains_xy(g,x,y)]=code
 return out
a,b,c,m,d,e,f,g,i,j,l,o,p=[layers(v) for v in [-700,-500,-400,-323,-300,-200,-100,-1,100,200,300,400,500]]
out=[];prev=np.zeros(len(k),int)
def save(t):
 global prev
 diff=np.where(prev!=z)[0]
 if len(diff):out.append([t,np.column_stack([k[diff],z[diff]]).flatten().tolist()])
 prev=z.copy()
def add(src,mask):
 z[mask]=src[mask]
sic=box(12,36.5,15.65,38.32)
syr=sic&(x>14.65)&(y<37.6)
isles=box(8,38.7,10,43.1)
spain=poly(-11,35.85,-5.5,35.85,4,36,4,42.6,-2,43.4,-11,44)
it=poly(9.4,44.2,13,44.1,19,42,19,38.9,16,37.88,15.66,38,14.7,39,10,41)
z=a.copy();z[disk(10.32,36.85,.5)]=2;z[disk(12.5,41.9,.25)]=1;save(-750)
z[disk(15.28,37.07,.4)]=3;save(-734)
z[disk(12.5,41.9,.38)]=1;save(-650)
z[disk(5.37,43.3,.36)]=3;save(-600)
z=b.copy();z[sic&(x<13.4)]=2;z[disk(12.5,41.9,.38)]=1;save(-500)
z=c.copy();z[sic&(x<13.4)]=2;save(-400)
z[(m==7)&(x<29)&(y>34)]=7;save(-336)
z=m.copy();z[sic&(x<13.4)]=2;save(-323)
z=d.copy();z[(e==3)&box(19,35,26,42)]=3;z[sic]=3;z[sic&(x<14.2)]=2;save(-300)
z[it&(y>40.7)]=1;save(-290)
z[it]=1;z[sic&(x<14.5)]=2;z[disk(17.23,40.47,.32)]=1;save(-272)
z[sic&~syr]=1;save(-241)
z[isles]=1;save(-238)
z[spain&(y<40)&(x>-6.6)]=2;save(-228)
z[spain&(y<41)&(x>-6.6)&(x<1.1)]=2;save(-220)
z[sic]=1;save(-212)
z[spain&(z==2)]=0;z[spain&(e==1)]=1;save(-206)
z=e.copy();z[(z==1)&box(7,44.3,14,47)]=0;z[sic|isles|it]=1;z[disk(10.32,36.85,.47)]=2;save(-201)
z[(f==1)&box(7,43,14,47)]=1;save(-191)
z[(f==1)&box(18,39.2,26,43)]=1;save(-148)
z[z==2]=0;z[(f==1)&((y<35.9)|box(7,35,12,37.4)|box(18,35,26,43))]=1;save(-146)
add(f,box(26,35,33,41));save(-129)
z=f.copy();z[(z==17)&(y<43)]=0;z[sic|isles]=1;save(-121)
add(g,box(28,31.9,42,43));save(-63)
add(g,box(-6,42.7,8,52)&~spain);save(-50)
add(g,box(-11,22,20,35.88));save(-46)
add(g,box(20,21,35,32.1));save(-30)
add(g,spain);save(-19)
add(g,box(7,43,21,49));save(-15)
z=g.copy();z[box(-10,26,2.5,35.8)&(z==1)]=0;z[box(7,49,13,54)&(x>7+(52-y)*.35)]=0;save(-1)
brit=box(-6,50,2,56)
add(i,box(10,40,32,49));save(9)
add(i,box(-10,24,10,36));save(42)
z[brit&(i==1)&(y<52.2)&(x>-3)]=1;save(47)
z[brit&(i==1)&(y<53.5)]=1;save(71)
z=i.copy();save(84)
z[(j==1)&(z!=1)]=1;z[z==19]=1;save(106)
z[poly(39,40,44,41,46,39,43,37,39,37)]=1;save(114)
z[poly(38,37,43,38,45.4,35,48,30.7,47,30.6,43,33.4,39,35.4)]=1;save(116)
z=j.copy();save(118)
add(l,box(7,47,13,51));save(260)
z=l.copy();save(275)
z=o.copy();z[(z==8)|(z==9)]=1;save(330)
z=o.copy();save(395)
z[brit]=0;save(410)
z[(p==11)&(y>43)&(x<2)]=11;save(418)
z[(p==10)&(y<37.5)&~sic]=10;save(439)
z[(p==14)]=14;save(457)
z[(p==10)&~sic]=10;save(468)
z[(p==11)]=11;save(475)
z[(z==8)&(x>7)&(y<48)]=20;z[sic]=20;z[(z==8)&(x<7)&(y<46)]=0;z[z==8]=21;save(476)
z[z==21]=0;z[p==13]=13;save(486)
z=p.copy();z[sic]=12;save(493)
# World supplement: hand-selected snapshots with map-specific regional filters.
# Cultural areas are rendered separately from political borders by the client.
from functools import lru_cache
@lru_cache(None)
def features(d):return fetch(d)['features']
@lru_cache(None)
def mask(d,label):
 cells=[]
 for feat in features(d):
  if feat['properties'].get('NAME') not in label.split('|') or not feat['geometry']:continue
  geom=sh.geometry.shape(feat['geometry']).buffer(.035)
  a,b,c,dmax=geom.bounds
  use=np.where(box(a,b,c,dmax))[0]
  cells.extend(k[use[sh.contains_xy(geom,x[use],y[use])]])
 assert cells,(d,label)
 return np.asarray(cells)
k=np.where(h>=3)[0];x=(k%1080+(k//1080)%2*.5)/3-180;y=90-(k//1080)*np.sqrt(3)/6
# id, start, exclusive end, then (effective year, source snapshot, feature names)
rules=[]
def area(i,start,end,label,*frames):
 rules.append((i,start,end,[(start,label[0],label[1]),*frames]))
area(22,-750,-221,(-700,'Zhoa|Wu'),(-500,-500,'Zhou states'),(-323,-323,'Zhou states|Qin'))
area(23,-221,-206,(-200,'Han Empire'))
area(24,-206,220,(-200,'Han Empire'),(-100,-100,'Han Empire'),(-1,-1,'Han'),(100,100,'Han'))
area(25,220,280,(200,'Han'))
area(26,280,317,(300,'Jin'))
area(27,317,501,(400,'Jin|Sixteen Kingdoms|Northern Liang'),(450,500,'Toba Wei|Jin Empire'))
area(28,-500,-322,(-500,'Magadha'),(-400,-400,'Magadha'),(-345,-323,'Magadha'))
area(29,-322,-185,(-300,'Mauryan Empire'),(-260,-200,'Mauryan Empire'))
area(30,-185,50,(-200,'Bactria'))
area(31,50,300,(100,'Kushan Empire'))
area(32,-1,225,(-1,'Satavahanihara'))
area(33,320,501,(300,'Gupta Empire'),(400,400,'Gupta Empire'),(500,500,'Gupta Empire'))
area(34,-209,91,(-200,'Xiongnu'),(-1,-1,'Xiongnu'))
area(35,-750,350,(-700,'Kush'),(-500,-500,'Meroe'),(-323,-323,'Meroe'),(-1,-1,'Meroe'))
area(36,1,501,(100,'Axum'),(450,500,'Axum'))
area(37,-750,-1,(-700,'Saba'))
area(38,-1,501,(-1,'Himyarite Kingdom'))
area(39,-37,501,(-1,'Koguryo'),(200,200,'Koguryo'),(400,400,'Koguryo|Silla|Paekche|Gaya'),(500,500,'Koguryo|Silla|Paekche'))
area(40,-400,250,(-400,'Yayoi'),(100,100,'Yayoi'))
area(41,300,501,(500,'Yamato'))
area(42,200,501,(500,'Funan'))
area(43,-750,-400,(-700,'Olmec'))
area(44,-500,501,(-400,'Zapotec'),(-323,-323,'Monte Albán'))
area(45,-600,501,(-323,'Maya chiefdoms and states'),(500,500,'Maya states'))
area(46,1,501,(100,'Teotihuacan'))
area(47,-750,-450,(-700,'Chavin'))
area(48,-500,-100,(-400,'Paracas'))
area(49,-100,501,(-100,'Nazca'))
area(50,100,501,(100,'Moche'))
area(51,-500,-100,(-500,'Adena Culture'))
area(52,-100,401,(-100,'Hopewell Culture'))
area(53,-500,-209,(-400,'Scythians'))
area(54,-750,-1,(-500,'Simhala'))
area(54,-1,501,(100,'Simhala'))
area(55,300,501,(500,'Champa'))
# Extend the original Mediterranean cut line eastward.
area(5,-500,-323,(-500,'Achaemenid Empire'))
area(7,-323,-300,(-323,'Empire of Alexander'))
area(6,-300,-100,(-300,'Seleucid Kingdom'),(-200,-200,'Seleucid Kingdom'))
area(5,-100,501,(-1,'Parthian Empire'),(100,100,'Parthian Empire'),(400,400,'Persia'),(500,500,'Sasanian Empire'))
base=dict(out);out=[];prev=np.zeros(len(h),int);med=prev.copy()
for t in sorted(set(base)|{v for i,start,end,frames in rules for v in [start,end]+[a for a,b,c in frames] if v<501}):
 if t in base:med[base[t][::2]]=base[t][1::2]
 z=med.copy()
 for i,start,end,frames in rules:
  if not start<=t<end:continue
  _,d,n=max(v for v in frames if v[0]<=t)
  ids=mask(d,n)
  if i==5 and -100<=t<-1:ids=ids[(ids%1080)>=663]
  elif i in (5,6,7):ids=ids[(ids%1080)>=705]
  if i==35 and t< -650:z[ids]=i
  else:z[ids[med[ids]==0]]=i
 diff=np.nonzero(prev!=z)[0]
 if diff.size:out.append([t,np.column_stack([diff,z[diff]]).flatten().tolist()])
 prev=z
print(len(out), 'snapshots')
open('borders.js','w').write('/* GPL-3.0 · See history/build.py and LICENSE.txt */\nconst boundaryChanges='+json.dumps(out,separators=(',',':')))
