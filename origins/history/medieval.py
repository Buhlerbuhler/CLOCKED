"""Run from dist with a folder containing cliopatria.geojson.zip, ch.csv, mo.csv."""
import zipfile,json,sys,math,csv,re,hashlib
from pathlib import Path
import numpy as np
from rasterio.features import rasterize
from affine import Affine
import shapely as sh
src=Path(sys.argv[1])
times=sorted(set(range(510,1501,10))|{501,527,533,554,565,618,622,632,633,636,642,651,661,711,732,751,762,843,907,962,1066,1096,1099,1187,1204,1206,1215,1227,1236,1258,1261,1279,1291,1326,1368,1389,1405,1429,1438,1452,1453,1463,1492})
land=np.fromfile('hex.bin','u1')>=3
names=[''];rows=[]
rename={'Eastern Roman Empire':'Byzantine Empire','Later Mayan City-States':'Maya city-states','Mayan City-States':'Maya city-states','Puebloans - Aztec Regional System':'Ancestral Pueblo communities'}
for line in zipfile.ZipFile(src/'cliopatria.geojson.zip').open('cliopatria.geojson'):
 if not line.startswith(b'{ "type": "Feature"'):continue
 p=json.loads(line.split(b'"properties": ')[1].split(b', "geometry"')[0])
 a,b=p['FromYear'],p['ToYear']
 if a>1500 or b<501 or p['Type']!='POLITY' or p['Name'].startswith('(') or not any(a<=t<=b for t in times):continue
 name=rename.get(p['Name'],p['Name'])
 geo=json.loads(line.strip().rstrip(b','))['geometry']
 if not geo:continue
 shape=sh.geometry.shape(geo)
 if shape.is_empty:continue
 x,y,X,Y=shape.bounds
 l=max(0,math.floor((180+x)*6));r=min(2160,math.ceil((180+X)*6)+1)
 d=math.sqrt(3)/6
 u=max(0,math.floor((90-Y)/d));v=min(625,math.ceil((90-y)/d)+1)
 if r<=l or v<=u:continue
 tr=Affine.translation(-180+(l-.5)/6,90-(u-.5)*d)*Affine.scale(1/6,-d)
 j,i=np.nonzero(rasterize([(geo,1)],out_shape=(v-u,r-l),transform=tr,dtype='uint8'))
 j+=u;i+=l;ids=(j*1080+i//2)[i%2==j%2];ids=ids[land[ids]]
 if not len(ids):continue
 if name not in names:names.append(name)
 rows.append((p['Area'],a,b,names.index(name),ids))
rows.sort(key=lambda r:-r[0])
prev=np.zeros(len(land),np.uint16);changes=[];adj={};total=set()
for t in times:
 grid=np.zeros_like(prev)
 for area,a,b,n,ids in rows:
  if a<=t<=b:grid[ids]=n
 diff=np.where(grid!=prev)[0]
 changes.append([t,np.column_stack((diff,grid[diff])).ravel().tolist()])
 prev=grid
 for k in [1,1080]:
  mask=(grid[k:]!=grid[:-k])&(grid[k:]>0)&(grid[:-k]>0)
  for m in np.unique(grid[k:][mask].astype(int)*10000+grid[:-k][mask]):
   a,b=divmod(int(m),10000)
   adj.setdefault(a,set()).add(b);adj.setdefault(b,set()).add(a)
 total.update(np.unique(grid))
print('maps',len(names)-1,len(total)-1,len(times),sum(len(x[1])//2 for x in changes),flush=True)
colors={'Byzantine Empire':'753798','Mongol Empire':'bb3830','Mali Empire':'ebae24','Songhai Empire':'2769be','Ghana Empire':'be5737','Ottoman Empire':'087e7a','Maya city-states':'bf7030','Aztec Triple Alliance':'c73a58','Inca Empire':'7446c8','Tang Dynasty':'ca4731','Holy Roman Empire':'cf9112','Kingdom of France':'2359ba','Rashidun Caliphate':'00935d','Umayyad Caliphate':'158874','Abbasid Caliphate':'48753f','Ming Dynasty':'b63836'}
palette='bf4338 2356b5 07857a e29c26 924bab b03f79 427227 4560a0 a46526 438fad 7c402a 6843a1'.split()
for n in sorted(range(1,len(names)),key=lambda i:-len(adj.get(i,[]))):
 if names[n] in colors:continue
 used={colors.get(names[i]) for i in adj.get(n,[])}
 options=[p for p in palette if p not in used] or palette
 colors[names[n]]=options[int(hashlib.md5(names[n].encode()).hexdigest(),16)%len(options)]
out=open('history/medieval.js','w')
def write(k,v):print('const '+k+'='+json.dumps(v,ensure_ascii=False,separators=(',',':')),file=out)
write('laterStates',[[n,colors[n]] for n in names[1:]])
write('laterChanges',changes)
aliases={'Istanbul':'Constantinople','Xian':'Chang’an','Tombouctou':'Timbuktu','Mexico City':'Tenochtitlan','Cuzco':'Cusco','Tiahuanaco':'Tiwanaku','Zimbabwe':'Great Zimbabwe','Cordoba':'Córdoba','Kiev':'Kyiv','Axum':'Aksum','Chanchan':'Chan Chan','Kilwa':'Kilwa Kisiwani','Monte Alban':'Monte Albán','Vijayanagar':'Vijayanagara','Tollan':'Tula','Kanauji':'Kanauj','Genova':'Genoa','Dienne':'Djenné','Esfahan':'Isfahan','Qum':'Qom','Nara City':'Nara','Mayapan':'Mayapán','Brugge':'Bruges'}
omit=['St. Louis','Cincinnati','Chillicothe','Guatemala City','Arequipa','Merida','Bogota','Mali','Gelibolu','Hyderabad','Kherson','Augsberg','Kush']
places={'Cahokia':(-90.06,38.66),'Kilwa Kisiwani':(39.52,-8.957),'Djenné':(-4.55,13.9),'Great Zimbabwe':(30.93,-20.27)}
towns={}
for file in ['ch','mo']:
 it=csv.reader(open(src/(file+'.csv'),encoding='cp1252'));head=next(it)
 for row in it:
  if not row or row[0] in omit:continue
  name=aliases.get(row[0],row[0])
  for h,v in zip(head[6:],row[6:]):
   if not v or not re.fullmatch('AD_[0-9]+',h) or not 500<=int(h[3:])<=1500 or float(v)<=0:continue
   lon,lat=places.get(name,(float(row[4]),float(row[3])))
   if not -180<=lon<=180 or not -90<=lat<=90:continue
   towns.setdefault(name,[name,lon,lat,{}])[3][int(h[3:])]=int(float(v))
city=[]
for n,x,y,pts in towns.values():
 if max(pts)<=500:continue
 start=1326 if n=='Tenochtitlan' else min(pts)
 end=min(1500,max(pts)+75)
 if n in ['Cahokia','Teotihuacan','Great Zimbabwe','Ctesiphon']:end=max(pts)
 city.append([n,x,y,start,end,sorted(pts.items())])
write('medievalCities',sorted(city,key=lambda v:-max(p for t,p in v[-1])))
print('cities',len(city),sum(len(r[-1]) for r in city))
