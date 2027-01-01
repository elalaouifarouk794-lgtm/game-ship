export const people=[
 {id:'adam',name:'ADAM',role:'THE LEADER',skill:'Balanced · Field leader',color:0x9cae79,cloth:'#81926a',speed:5.8,stamina:1,ability:'Field sense'},
 {id:'leo',name:'LEO',role:'THE DRIVER',skill:'Vehicle handling specialist',color:0xc4784e,cloth:'#b36645',speed:5.6,stamina:1.08,ability:'Quick shift'},
 {id:'maya',name:'MAYA',role:'THE ENGINEER',skill:'Repairs · Technical devices',color:0x568b91,cloth:'#477d82',speed:5.4,stamina:1,ability:'Repair kit'},
 {id:'ryan',name:'RYAN',role:'THE EXPLORER',skill:'Hidden-object navigation',color:0x7187a0,cloth:'#61768d',speed:6.25,stamina:1.18,ability:'Trail sense'},
 {id:'sophia',name:'SOPHIA',role:'THE STRATEGIST',skill:'Tactical routes · Alternatives',color:0x9a758f,cloth:'#896780',speed:5.65,stamina:1,ability:'Tactical insight'}
];
export const missionData=[
['The Lost Signal','Find the emergency relay','Signal Hill',-30,-35],
['Ashes at Dawn','Reach the old transit station','Old Station',18,-48],
['A Voice Below','Speak with the stranded radio operator','Flooded Underpass',65,-8],
['The Missing Scientist','Search the deserted clinic','North Clinic',-75,10],
['The Secret Laboratory','Locate the sealed research wing','Research Annex',-105,78],
['Shelter in the Pines','Check on the forest survivors','Pine Camp',-25,105],
['Desert Crossing','Reach the water tower beyond the flats','Dry Basin',95,100],
['The Hidden Base','Find the entrance under the quarry','Quarry Gate',135,25],
['Broken Frequencies','Restore the mountain repeater','Repeater Ridge',40,-135],
['The Forgotten Village','Search the village archive','Hollow Village',-150,-40],
['A Better Battery','Recover a power cell from the depot','Depot Yard',-18,24],
['The Long Road Home','Bring supplies to the safehouse','East Safehouse',150,-95],
['Beneath the City','Open the maintenance tunnel','Metro Access',15,82],
['The Last Broadcast','Activate the city rooftop antenna','Civic Tower',-5,-155],
['Last Hope','Make the final discovery','Lost City Core',0,0]
].map((m,i)=>({name:m[0],objective:m[1],place:m[2],x:m[3],z:m[4],done:false,reward:25+i*5}));
export const vehicles=[
 {name:'RALLY COUPE',type:'sports car',color:0xb8593d,speed:19,turn:2.6,x:14,z:7},
 {name:'FIELD SUV',type:'SUV',color:0x78836a,speed:15,turn:2.1,x:-15,z:12},
 {name:'WORK PICKUP',type:'pickup truck',color:0xa78854,speed:14,turn:2.0,x:24,z:-15},
 {name:'TRAIL BIKE',type:'motorcycle',color:0x557c70,speed:22,turn:3.1,x:-24,z:-14},
 {name:'DUNE RUNNER',type:'off-road vehicle',color:0x697f8a,speed:18,turn:2.3,x:7,z:24}
];
