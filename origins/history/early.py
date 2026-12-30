"""Run in dist with the expanded ORIGINS directory as the argument."""
import sqlite3,json,sys
from pathlib import Path
root=Path(sys.argv[1])
db=sqlite3.connect(root/'origins.sqlite')
assert (root/'hex.bin').read_bytes()==Path('hex.bin').read_bytes()
def q(sql):return db.execute(sql).fetchall()
# Consolidate adjacent dynasties for the classroom legend.
groups=[
('Sumer','bd562b',45,31.4,'Sumerian City-States'),
('Elam','86589b',48,32,'Elam'),
('Egypt','f3ac14',31,28,'Egypt|Hyksos'),
('~Indus Valley','08887d',70,29,'Indus Valley Civilization'),
('Akkad','a5274b',44,34,'Akkadian Empire'),
('Gutians','904c74',46,34,'Gutian Dynasty'),
('~Xia tradition','aa5240',113,34,'Xia Dynasty'),
('Assyria','5359b5',43,36,'Assyria|Neo-Assyrian Empire'),
('Babylonia','cc3449',44,33,'Babylonia|First Sealand Dynasty'),
('Hittites','8a4e24',35,39,'Hittites|Neo-Hittite states|Tabal Kingdom'),
('~Minoan Crete','00999b',25,35,'Minoan civilization'),
('Shang','b5222d',114,35,'Shang Dynasty'),
('Mitanni','c45986',40,36,'Mitanni'),
('~Mycenaean Greece','14728b',22,38,'Mycenaean Greece'),
('Phoenicia','79278c',35.5,34,'Phoenicia|(Phoenician Empire)'),
('Philistia','996a2b',34.6,31.5,'Philistia'),
('~Greek communities','008a89',23,38,'Greek Dark Ages|Greek City-States'),
('Israel','5568a2',35,32,'Kingdom of Israel'),
('Kush','b74717',33,18,'Kingdom of Kush'),
('Zhou states','bd5434',112,34,'Zhou Dynasty'),
('Judah','385b86',35,31,'Kingdom of Judah'),
('Phrygia','935771',31,39,'Phrygia'),
('Urartu','4d518a',43,39,'Kingdom of Urartu'),
('Saba','9b5433',45,15,'Sabaeans')]
frames=[];dates={-3700}
for i,n,a,b in q("select feature_id,name,first_year,last_year from boundaries where first_year<-750 and kind='POLITY'"):
 code=next(56+j for j,g in enumerate(groups) if n in g[4].split('|') or g[0]=='Egypt' and 'Egypt' in n)
 ids=[k for k, in db.execute('select hex_id from boundary_hexes where feature_id=?',(i,))]
 frames.append((code,a,b,ids));dates.add(a)
 if b+1< -750:dates.add(b+1)
excluded={'Pyongyang','Caracol','Teotihuacan','Tikal','Akkad','Bo','Anyang','Navarino','Dilmun'}
major='Eridu Uruk Ur Harappa Mohenjodaro Memphis Susa Babylon Thebes Knossos Hattusa Nineveh Assur Erlitou Yin Luoyang Mari Troy Mycenae Jerusalem Tyre Nippur'.split()
cities=[]
for name,x,y in q('select name,lon,lat from urban_estimates where year<-750 group by name order by min(year),name'):
 if name.strip() in excluded:continue
 data=dict(db.execute('select year,people from urban_estimates where name=? and year<-750 order by year,figshare_id',(name,)))
 start=min(data);stop=min(-750,max(data)+100)
 dates.update([start,stop])
 label={'Mohenjodaro':'Mohenjo-daro','Yin':'Yin (Anyang)'}.get(name,name)
 cities.append([label,x,y,start,1,stop,0,list(data.items()),name in major])
changes=[];prev={}
for t in sorted(dates):
 if t>=-750:break
 cur={}
 for code,a,b,ids in sorted(frames,key=lambda f:f[1]):
  if a<=t<=b:cur.update(dict.fromkeys(ids,code))
 changes.append([t,[v for k in sorted(cur.keys()|prev.keys()) if cur.get(k)!=prev.get(k) for v in [k,cur.get(k,0)]]])
 prev=cur
obj={'earlyGroups':[g[:4] for g in groups],'earlyCities':cities,'earlyChanges':changes,'earlyClear':[v for k in sorted(prev) for v in [k,0]]}
Path('history/early.js').write_text('// Cliopatria and Reba et al. See sources.html and early.py\n'+'\n'.join('const '+k+'='+json.dumps(v,separators=(',',':')) for k,v in obj.items()))
print(len(frames),len(changes),len(cities),len(prev))
