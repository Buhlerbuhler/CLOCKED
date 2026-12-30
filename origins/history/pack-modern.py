"""Run after modern.py in dist. Pack sorted hex deltas as unsigned varints."""
import json,base64,sys,csv,re
from pathlib import Path
src=Path(sys.argv[1])
f=Path('history/modern.js')
states,changes=[json.loads(s.split('=',1)[1]) for s in f.read_text().splitlines()]
def pack(row):
 b=bytearray();last=0
 for i in range(0,len(row),2):
  for v in (row[i]-last,row[i+1]):
   while v>=128:b.append((v&127)|128);v>>=7
   b.append(v)
  last=row[i]
 return base64.b64encode(b).decode()
cities=json.loads(Path('history/medieval.js').read_text().split('const medievalCities=')[1])
names={c[0]:c for c in cities if c[4]==1500}
aliases={'Istanbul':'Constantinople','Xian':'Chang’an','Tombouctou':'Timbuktu','Mexico City':'Tenochtitlan','Cuzco':'Cusco','Cordoba':'Córdoba','Kiev':'Kyiv','Vijayanagar':'Vijayanagara','Genova':'Genoa','Esfahan':'Isfahan','Qum':'Qom','Bombay':'Mumbai','Calcutta':'Kolkata','Madras':'Chennai','Peking':'Beijing'}
towns={}
it=csv.reader(open(src/'ch.csv',encoding='cp1252'));head=next(it)
for row in it:
 if not row:continue
 name=aliases.get(row[0],row[0])
 x,y=float(row[4]),float(row[3])
 if not -180<=x<=180 or not -90<=y<=90:continue
 pts=[[int(h[3:]),int(float(v))] for h,v in zip(head[6:],row[6:]) if v.strip() and re.fullmatch('AD_[0-9]+',h) and 1500<=int(h[3:])<=1975 and float(v)>0]
 if not pts:continue
 if name in ['Bogota','Guatemala City','Merida','Arequipa','St. Louis','Cincinnati','Chillicothe','Kherson','Hyderabad']:pts=[p for p in pts if p[0]>1500]
 if not pts:continue
 base=names.get(name)
 if base and abs(base[1]-x)+abs(base[2]-y)<1.5:
  x,y=base[1:3]
  if pts[0][0]>1500:pts.insert(0,base[-1][-1])
 if name=='Vijayanagara':pts=[p for p in pts if p[0]<=1565]
 if not pts:continue
 towns[(name,x,y)]=[name,x,y,max(1501,pts[0][0]),min(1975,pts[-1][0]+75,1565 if name=='Vijayanagara' else 1975),pts]
for name,c in names.items():
 if not any(k[0]==name for k in towns) and c[-1][-1][0]+75>1500:towns[(name,*c[1:3])]=[name,*c[1:3],1501,c[-1][-1][0]+75,[c[-1][-1]]]
print(len(towns),sum(len(c[-1]) for c in towns.values()))
with f.open('w') as out:
 for key,val in [('modernStates',states),('packedYears',[[t,pack(row)] for t,row in changes]),('modernCities',list(towns.values()))]:
  print('const '+key+'='+json.dumps(val,ensure_ascii=False,separators=(',',':')),file=out)
