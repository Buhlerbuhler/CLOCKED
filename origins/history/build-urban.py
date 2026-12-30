"""Extract annual UN city sizes in thousands. Input WUP2018 F22 and WUP2025 F21."""
import json,xlrd,openpyxl,sys
from pathlib import Path
src=Path(sys.argv[1])
old=xlrd.open_workbook(next(src.glob('WUP2018-F22*.xls'))).sheet_by_index(0)
def rows():
 for i in range(17,old.nrows):
  r=old.row_values(i)
  yield r[4],r[7],r[6],1950,r[8:33]
 f=openpyxl.load_workbook(src/'un.xlsx',read_only=True,data_only=True)
 for r in f['Data'].values:
  if isinstance(r[0],int):yield r[7],r[9],r[10],1975,r[11:63]
aliases={'New York-Newark':'New York','New York City':'New York','Los Angeles-Long Beach-Santa Ana':'Los Angeles','New Delhi':'Delhi','Roma':'Rome','Moskva':'Moscow','Tōkyō':'Tokyo','Al-Qahirah':'Cairo','Ciudad de México':'Mexico City','Krung Thep Maha Nakhon':'Bangkok','Krung Thep':'Bangkok'}
data=[]
for name,x,y,t,pts in rows():
 if x is None or y is None:continue
 short=name.split(' (')[0]
 name=aliases.get(short,short)
 if not name or not (-180<=x<=180 and -90<=y<=90):continue
 v=[max(1,round(p)) if isinstance(p,(int,float)) and p>0 else 0 for p in pts]
 if not any(v):continue
 a=next(i for i,p in enumerate(v) if p)
 b=len(v)-v[::-1].index(next(p for p in reversed(v) if p))
 data.append([name,round(x,4),round(y,4),t+a,t+b-1,v[a:b]])
print(len(data),sum(sum(1 for p in r[5] if p) for r in data))
Path('history/urban.js').write_text('const urbanAnnual='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n')
