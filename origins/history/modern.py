"""Run from dist with a folder containing cliopatria.geojson.zip, ch.csv, mo.csv."""
import zipfile,json,sys,math,csv,re,hashlib
from pathlib import Path
import numpy as np
from rasterio.features import rasterize
from affine import Affine
import shapely as sh
src=Path(sys.argv[1])
times=sorted(set(range(1510,1801,10))|set(range(1805,1914,5))|set(range(1914,1924))|set(range(1925,1939,5))|set(range(1938,2001))|set(range(2005,2025,5))|{1501,1517,1521,1526,1533,1588,1608,1644,1648,1756,1763,1776,1783,1789,1799,1804,1812,1821,1848,1861,1867,1871,1884,1911,1912,1913,1933,2001,2002,2006,2008,2011,2014,2022,2024})
land=np.fromfile('hex.bin','u1')>=3
names=[''];rows=[]
rename={'Eastern Roman Empire':'Byzantine Empire','Later Mayan City-States':'Maya city-states','Mayan City-States':'Maya city-states','Puebloans - Aztec Regional System':'Ancestral Pueblo communities'}
for line in zipfile.ZipFile(src/'cliopatria.geojson.zip').open('cliopatria.geojson'):
 if not line.startswith(b'{ "type": "Feature"'):continue
 p=json.loads(line.split(b'"properties": ')[1].split(b', "geometry"')[0])
 a,b=p['FromYear'],p['ToYear']
 if a>2024 or b<1501 or p['Type']!='POLITY' or p['Name'].startswith('(') or not any(a<=t<=b for t in times):continue
 name=rename.get(p['Name'],p['Name'])
 if name=='Russian-occupied territories':name='Ukraine (Russian occupation)'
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
out=open('history/modern.js','w')
def write(k,v):print('const '+k+'='+json.dumps(v,ensure_ascii=False,separators=(',',':')),file=out)
write('modernStates',[[n,colors[n]] for n in names[1:]])
write('modernChanges',changes)
