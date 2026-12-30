// Ordered to match history/build.py, beginning at ID 22. A tilde marks cultural geography.
const globeRegions=[
['Zhou states','bd5434',112,34],['Qin','9e3223',111,33],['Han','c04420',110,32],
['Three Kingdoms','bc512b',110,31],['Western Jin','b63727',110,33],['Northern & southern states','b7552e',111,33],
['Magadha','862d88',85,25],['Maurya','9d3386',79,23],['Bactria & neighbours','955122',68,36],
['Kushan','ba692a',68,35],['Satavahana','b78a19',77,18],['Gupta','97257a',80,24],
['Xiongnu','366587',106,46],['Kush','b74717',33,17],['Aksum','6343ac',39,15],
['Saba','9b5433',45,15],['Himyar','945322',45,15],['Korean kingdoms','2564ac',127,39],
['~Yayoi','8b3776',133,34],['Yamato','89316c',134,34],['Funan','08776d',105,11],
['~Olmec','ae372e',-94,18],['~Zapotec','ac5c1b',-96.7,17],['~Maya','096f73',-90,17],
['Teotihuacan','8c3275',-99,20],['~Chavín','944296',-77,-9],['~Paracas','b65329',-76,-14],
['~Nasca','b9441e',-75,-15],['~Moche','903994',-79,-8],['~Adena','754397',-83,39],
['~Hopewell','8140a2',-85,40],['~Scythian cultures','74621b',53,48],['Sri Lanka','2e6184',80,8],['Champa','ae4621',108,15]]
const globalCities=[
['Pataliputra',85.14,25.61,-450,1,-320,3,-180,2,330,3],
['Taxila',72.84,33.74,-500,1,-300,2,450,1],
['Ujjain',75.78,23.18,-500,1,-250,2],['Anuradhapura',80.4,8.35,-350,1,-200,2],
['Chang’an',108.87,34.29,-202,3,25,2],['Xianyang',108.71,34.33,-350,2,-221,3,-206,0],
['Luoyang',112.47,34.68,-750,2,-250,1,25,3,311,1],['Panyu',113.26,23.13,-210,1,-110,2],
['Jiankang',118.8,32.06,230,2,317,3],['Balkh',66.9,36.76,-500,2],
['Samarkand',66.99,39.67,-500,1,-300,2],['Persepolis',52.89,29.94,-510,2,-330,0],
['Susa',48.26,32.19,-750,2,-500,3,-330,2],['Merv',62.18,37.66,-500,1,-250,2],
['Napata',31.83,18.54,-750,2,-300,1],['Meroë',33.72,16.94,-600,1,-300,2,350,0],
['Aksum',38.72,14.13,1,1,250,2],['Adulis',39.66,15.26,50,1],['Marib',45.33,15.43,-700,2],
['Djenné-Djenno',-4.55,13.89,-250,1,400,2],
['La Venta',-94.04,18.1,-750,2,-400,0],['Monte Albán',-96.77,17.04,-500,1,-200,2,250,3],
['Teotihuacan',-98.84,19.69,-100,1,100,3,350,4],['Tikal',-89.62,17.22,-500,1,250,2,400,3],
['El Mirador',-89.92,17.75,-500,1,-200,3,150,0],['Copán',-89.14,14.84,426,2],
['Chavín de Huántar',-77.18,-9.59,-750,2,-450,0],['Cahuachi',-75.12,-14.82,1,2,450,0],
['Moche valley',-78.99,-8.14,100,1,300,2],['Tiwanaku',-68.67,-16.55,-300,1,400,2],
['Óc Eo',105.15,10.25,150,1,300,2],['Gyeongju',129.22,35.84,200,1,400,2],
['Pyeongyang',125.75,39.02,427,2]]
const placesOfHistory=[
['Head-Smashed-In',-113.65,49.7,-750,500,'On the northern Plains, generations of Indigenous hunters worked together to guide bison over this cliff. The site is part of Blackfoot history.','https://whc.unesco.org/en/list/158/'],
['Ohio earthworks',-83.01,39.38,1,400,'Indigenous communities built geometric earthworks and exchanged materials over long distances. Hopewell is an archaeological term for related traditions.','https://whc.unesco.org/en/list/1689/'],
['Nok region',8,9.5,-500,200,'Artists in this part of present-day Nigeria made detailed terracotta figures. Nok is the name archaeologists use for this artistic tradition.','https://www.metmuseum.org/essays/nok-terracottas-500-b-c-200-a-d'],
['Tsodilo',21.75,-18.75,-750,500,'Rock paintings and archaeological layers record a long history of people living in and visiting these hills in southern Africa.','https://whc.unesco.org/en/list/1021/'],
['Budj Bim',141.92,-38.06,-750,500,'Gunditjmara people developed channels and traps to harvest kooyang, or short-finned eels, in this volcanic landscape.','https://whc.unesco.org/en/list/1577/'],
['Kuk wetlands',144.33,-5.78,-750,500,'Highland communities in New Guinea developed ways to grow crops on wet ground, including digging channels for drainage.','https://whc.unesco.org/en/list/887/'],
['Sigatoka',177.49,-18.16,-750,500,'Buried pottery and settlement traces in these dunes record generations of island life in Fiji.','https://whc.unesco.org/document/168061'],
['Ban Chiang',103.36,17.41,-750,200,'Burials, decorated pottery and metal objects provide evidence of farming communities in mainland Southeast Asia.','https://whc.unesco.org/en/list/575/'],
['Mozu tombs',135.49,34.56,400,500,'Huge burial mounds in Japan include monuments shaped like keyholes when seen from above.','https://whc.unesco.org/en/list/1593/']]
placesOfHistory.push(
['Upano valley',-78.12,-2.36,-500,500,'Communities in the Ecuadorian Amazon built raised platforms, roads and farming areas across this valley.','https://pubmed.ncbi.nlm.nih.gov/38207020/'],
['Plain of Jars',103.15,19.43,-400,500,'Groups in the highlands of present-day Laos carved large stone jars associated with burial practices.','https://whc.unesco.org/en/list/1587/'],
['Nukuleka',-175.12,-21.14,-750,-500,'Decorated Lapita pottery links early communities in Tonga with long-distance Pacific voyaging.','https://whc.unesco.org/en/tentativelists/5168/'])
const regionViews=[
 ['World',0,0,360,180],['Mediterranean',16,40,59,32],['Africa',19,2,76,82],['Nile & Red Sea',35,20,31,30],['West Asia',48,32,56,33],['South Asia',79,23,40,35],['East Asia',114,34,62,42],['Southeast Asia',109,9,46,35],['Central Asia',74,42,74,35],['North America',-100,43,84,42],['Mesoamerica',-94,17,20,12],['South America',-66,-17,56,70],['Andes',-75,-11,24,26],['Oceania',156,-23,67,50]]
