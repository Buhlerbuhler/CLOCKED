const views=[['World',0,0,360],['Africa',18,2,149],['Asia',92,37,165],['Europe',16,52,74],['North America',-104,45,156],['South America',-60,-20,136],['Oceania',151,-25,95],['Antarctica',0,-74,140]]
// Name, longitude, latitude, viewing width in degrees, chapter, guiding question
const stops=[
['Bering Strait',-168,65.8,50,2,'Look for the closest points between Asia and North America. How would lower sea levels change the crossing?'],
['Fertile Crescent',39,35,32,2,'Follow the wetter land from the Mediterranean coast toward the Tigris and Euphrates. Where would you look for plants to gather?'],
['Mesopotamia',44,33,23,3,'Compare the land between the two rivers with the mountains to the east. Where could a canal carry water to fields?'],
['Egypt',31,27,26,4,'Trace the Nile north to its delta. Where could farmers reach both water and higher ground?'],
['Nubia',32,19,22,4,'Follow the Nile south from Egypt. Where does it double back, and how might that affect travel?'],
['Indus Valley',69,28,34,5,'Follow the Indus from the mountains to the sea. Where would a trading settlement have access to both land and water routes?'],
['Ancient China',112,34,40,6,'Compare the Yellow River and the Yangtze. How might mountains shape travel between the two valleys?'],
['Greece',23,38,17,7,'Look at the islands and mountain ridges. When might a boat trip be easier than walking?'],
['Rome',12.5,41.9,25,8,'How could the position of the Italian peninsula help ships reach other parts of the Mediterranean?'],
['Ghana and Mali',-6,15,39,9,'Look between the Niger River and the Sahara. What would a caravan need to cross this region?'],
['Maya lowlands',-89.6,17.5,21,10,'How might access to the coast change the goods people could exchange?'],
['Valley of Mexico',-99,19.4,21,10,'Look for the basin surrounded by mountains. How might elevation affect where people grow food?'],
['Inca heartland',-72,-13.5,31,10,'Trace the Andes. How would you build roads between valleys separated by steep ridges?'],
['Cahokia',-90.06,38.65,21,0,'Find the meeting of the Missouri and Mississippi rivers. How might the rivers connect distant communities?'],
['Northern Europe',9,56,46,11,'Which waterways connect Scandinavia with the North Atlantic?'],
['Central Asia',76,42,64,11,'Which gaps in the mountains could connect trading communities?'],
['Florence',11.25,43.77,16,12,'Where might goods travel from this inland city to the Mediterranean?'],
['Rhine Valley',7.7,50,20,13,'How could books and ideas travel from one river town to another?'],
['Atlantic world',-38,23,146,14,'Which coastlines face one another across the Atlantic? How far apart are they?'],
['Britain',-2,54,23,15,'How might harbours and rivers help move heavy goods between industrial towns?'],
['Red River Valley',-97,49.5,18,0,'Trace the Red River north to Lake Winnipeg. How could a wide, flat valley help travellers and create flood risks?'],
['Australia',134,-26,69,0,'Compare the interior with the eastern coast. How might access to water shape travel?'],
['Pacific islands',-170,-10,95,0,'Zoom out across the Pacific. What knowledge would help navigators travel between island groups?']]
const names=[
['North America',-110,60],['South America',-57,-10],['Europe',34,55],['Africa',18,6],['Asia',91,49],['Australia',134,-19],['Antarctica',16,-79],
['Pacific Ocean',-146,-5],['Atlantic Ocean',-36,15],['Indian Ocean',79,-24],['Arctic Ocean',50,82],['Southern Ocean',-42,-62],['Pacific Ocean',157,13],
['Mediterranean Sea',20,35],['Red Sea',38,20],['Black Sea',34,43],['Caspian Sea',51,42],['Arabian Sea',63,14],['South China Sea',114,13],['Caribbean Sea',-74,15],['Gulf of Mexico',-91,25],['Hudson Bay',-85,59],['Bay of Bengal',88,14],['Persian Gulf',51,26.5],['Aegean Sea',25,38],['North Sea',3,56],['Lake Winnipeg',-97.7,52.5],['Lake Victoria',33,-1],
['Sahara',8,23],['Gobi',105,43],['Arabian Peninsula',45,23],['Greenland',-43,73],['Amazon Basin',-62,-4],['Congo Basin',22,-2],['Tibetan Plateau',88,33],['Great Plains',-101,41],['Siberia',102,63],['Kalahari',22,-23],['Deccan Plateau',77,17],['Patagonia',-69,-47],['Anatolia',34,39],['Sinai',33.7,29],['Levant',36,33],
['Himalayas',86,28,8],['Andes',-72,-21,77],['Rocky Mountains',-113,48,48],['Alps',10,46,0],['Zagros Mountains',48,33,41],['Atlas Mountains',-5,32,-22],['Appalachians',-81,37,-45],['Ural Mountains',59,60,78],['Caucasus',44,42.5,18],['Hindu Kush',70,36,-12],['Great Dividing Range',149,-29,75],
['Nile',31.7,26,-68],['Tigris',43.7,35,54],['Euphrates',40.5,35,34],['Indus',68.5,26,66],['Yellow River',114,35.5,-14],['Yangtze',113,30,1],['Ganges',84,25,11],['Niger',-3,16,8],['Amazon',-60,-3,6],['Mississippi',-91,34,76],['Missouri',-95,39,-6],['Congo',19,1,4],['Danube',20,45,12],['Rhine',7,50,-68],['Red River',-97.2,49.5,-84],['Mekong',105,15,70],['Jordan',35.55,32,87],['Volga',45,53,26],['Paraná',-59,-29,65],['Zambezi',28,-17,12]]
const kind=i=>i<7?'Continent':i<28?'Water':i<43?'Region':i<54?'Mountains':'River'
