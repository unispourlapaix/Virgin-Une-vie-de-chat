// A new winter dream: mountain objects and thirteen hidden cats.
const Winter=(()=>{
const items=[
 {
  "id": "winter-object0",
  "name": "Bonnet rouge",
  "clue": "Un accessoire pour profiter de la montagne.",
  "hint": "Cherche parmi les accessoires, sur les bancs et les étagères.",
  "x": 0.105,
  "y": 0.4,
  "rx": 0.045,
  "ry": 0.035
 },
 {
  "id": "winter-object1",
  "name": "Cloche alpine",
  "clue": "Un accessoire pour profiter de la montagne.",
  "hint": "Cherche parmi les accessoires, sur les bancs et les étagères.",
  "x": 0.889,
  "y": 0.192,
  "rx": 0.025,
  "ry": 0.035
 },
 {
  "id": "winter-object2",
  "name": "Masque de ski",
  "clue": "Un accessoire pour profiter de la montagne.",
  "hint": "Cherche parmi les accessoires, sur les bancs et les étagères.",
  "x": 0.211,
  "y": 0.564,
  "rx": 0.06,
  "ry": 0.023
 },
 {
  "id": "winter-object3",
  "name": "Casque de ski",
  "clue": "Un accessoire pour profiter de la montagne.",
  "hint": "Cherche parmi les accessoires, sur les bancs et les étagères.",
  "x": 0.873,
  "y": 0.584,
  "rx": 0.055,
  "ry": 0.03
 },
 {
  "id": "winter-object4",
  "name": "Chaussures de ski",
  "clue": "Un accessoire pour profiter de la montagne.",
  "hint": "Cherche parmi les accessoires, sur les bancs et les étagères.",
  "x": 0.209,
  "y": 0.704,
  "rx": 0.07,
  "ry": 0.04
 },
 {
  "id": "winter-object5",
  "name": "Bâtons de ski",
  "clue": "Un accessoire pour profiter de la montagne.",
  "hint": "Cherche parmi les accessoires, sur les bancs et les étagères.",
  "x": 0.086,
  "y": 0.67,
  "rx": 0.04,
  "ry": 0.1
 },
 {
  "id": "winter-object6",
  "name": "Skis turquoise",
  "clue": "Un accessoire pour profiter de la montagne.",
  "hint": "Cherche parmi les accessoires, sur les bancs et les étagères.",
  "x": 0.856,
  "y": 0.74,
  "rx": 0.08,
  "ry": 0.075
 },
 {
  "id": "winter-object7",
  "name": "Moufles violettes",
  "clue": "Un accessoire pour profiter de la montagne.",
  "hint": "Cherche parmi les accessoires, sur les bancs et les étagères.",
  "x": 0.454,
  "y": 0.619,
  "rx": 0.056,
  "ry": 0.025
 },
 {
  "id": "winter-object8",
  "name": "Thermos rouge",
  "clue": "Un accessoire pour profiter de la montagne.",
  "hint": "Cherche parmi les accessoires, sur les bancs et les étagères.",
  "x": 0.589,
  "y": 0.655,
  "rx": 0.033,
  "ry": 0.045
 },
 {
  "id": "winter-object9",
  "name": "Raquette à neige",
  "clue": "Un accessoire pour profiter de la montagne.",
  "hint": "Cherche parmi les accessoires, sur les bancs et les étagères.",
  "x": 0.371,
  "y": 0.758,
  "rx": 0.065,
  "ry": 0.06
 },
 {
  "id": "winter-object10",
  "name": "Corde d’escalade",
  "clue": "Un accessoire pour profiter de la montagne.",
  "hint": "Cherche parmi les accessoires, sur les bancs et les étagères.",
  "x": 0.627,
  "y": 0.758,
  "rx": 0.105,
  "ry": 0.035
 },
 {
  "id": "winter-object11",
  "name": "Carte de randonnée",
  "clue": "Un accessoire pour profiter de la montagne.",
  "hint": "Cherche parmi les accessoires, sur les bancs et les étagères.",
  "x": 0.384,
  "y": 0.874,
  "rx": 0.1,
  "ry": 0.035
 },
 {
  "id": "winter-object12",
  "name": "Edelweiss souvenir",
  "clue": "Un accessoire pour profiter de la montagne.",
  "hint": "Cherche parmi les accessoires, sur les bancs et les étagères.",
  "x": 0.166,
  "y": 0.889,
  "rx": 0.036,
  "ry": 0.025
 }
],cats=[
 {
  "id": "winter-hidden-cat0",
  "name": "Chat du toit",
  "hint": "Inspecte les images, les tissus et les recoins enneigés.",
  "x": 0.185,
  "y": 0.124,
  "rx": 0.029,
  "ry": 0.022
 },
 {
  "id": "winter-hidden-cat1",
  "name": "Chat de la fenêtre",
  "hint": "Inspecte les images, les tissus et les recoins enneigés.",
  "x": 0.112,
  "y": 0.267,
  "rx": 0.029,
  "ry": 0.022
 },
 {
  "id": "winter-hidden-cat2",
  "name": "Chat du sapin",
  "hint": "Inspecte les images, les tissus et les recoins enneigés.",
  "x": 0.93,
  "y": 0.326,
  "rx": 0.029,
  "ry": 0.022
 },
 {
  "id": "winter-hidden-cat3",
  "name": "Chat de neige",
  "hint": "Inspecte les images, les tissus et les recoins enneigés.",
  "x": 0.298,
  "y": 0.433,
  "rx": 0.029,
  "ry": 0.022
 },
 {
  "id": "winter-hidden-cat4",
  "name": "Chat de l’affiche",
  "hint": "Inspecte les images, les tissus et les recoins enneigés.",
  "x": 0.094,
  "y": 0.507,
  "rx": 0.029,
  "ry": 0.022
 },
 {
  "id": "winter-hidden-cat5",
  "name": "Chat gravé du banc",
  "hint": "Inspecte les images, les tissus et les recoins enneigés.",
  "x": 0.775,
  "y": 0.546,
  "rx": 0.029,
  "ry": 0.022
 },
 {
  "id": "winter-hidden-cat6",
  "name": "Chat de l’écharpe",
  "hint": "Inspecte les images, les tissus et les recoins enneigés.",
  "x": 0.343,
  "y": 0.612,
  "rx": 0.029,
  "ry": 0.022
 },
 {
  "id": "winter-hidden-cat7",
  "name": "Chat du sac à dos",
  "hint": "Inspecte les images, les tissus et les recoins enneigés.",
  "x": 0.544,
  "y": 0.564,
  "rx": 0.029,
  "ry": 0.022
 },
 {
  "id": "winter-hidden-cat8",
  "name": "Figurine chat",
  "hint": "Inspecte les images, les tissus et les recoins enneigés.",
  "x": 0.934,
  "y": 0.531,
  "rx": 0.029,
  "ry": 0.022
 },
 {
  "id": "winter-hidden-cat9",
  "name": "Chat de la tasse",
  "hint": "Inspecte les images, les tissus et les recoins enneigés.",
  "x": 0.542,
  "y": 0.689,
  "rx": 0.029,
  "ry": 0.022
 },
 {
  "id": "winter-hidden-cat10",
  "name": "Chat de la caisse",
  "hint": "Inspecte les images, les tissus et les recoins enneigés.",
  "x": 0.9,
  "y": 0.845,
  "rx": 0.029,
  "ry": 0.022
 },
 {
  "id": "winter-hidden-cat11",
  "name": "Chat de la carte postale",
  "hint": "Inspecte les images, les tissus et les recoins enneigés.",
  "x": 0.129,
  "y": 0.829,
  "rx": 0.029,
  "ry": 0.022
 },
 {
  "id": "winter-hidden-cat12",
  "name": "Chat du plaid",
  "hint": "Inspecte les images, les tissus et les recoins enneigés.",
  "x": 0.627,
  "y": 0.887,
  "rx": 0.029,
  "ry": 0.022
 }
],friends=[{x:.487,y:.407},{x:.8,y:.358},{x:.765,y:.391},{x:.715,y:.404}];
const config={id:'winter',chapter:13,title:"Le rêve de neige",resultTitle:"Un Noël à petites pattes.",image:'assets/winter-manga.png',alt:"Patinoire de Noël devant des immeubles enneigés, Alpes et soleil, Virgin glissant et amis en luge, treize objets de montagne et treize chats cachés.",items,cats,welcome:"Virgin rêve d’une patinoire de Noël. Retrouve 13 objets de montagne et 13 chats cachés. Virgin et les amis sur la luge ne comptent pas.",ending:"Les 13 chats cachés et les objets sont retrouvés. Après ce doux rêve de neige, Virgin se réveille heureux sur le divan, auprès de sa famille.",tap(x,y){if(friends.some(f=>Math.hypot((x-f.x)/.045,(y-f.y)/.035)<1)){Garage.say("Virgin et les trois amis sur la luge sont déjà visibles. Cherche les 13 autres chats cachés dans le décor.");return true}return false}};
function start(){Garage.start(config)}
document.getElementById('winter-start').onclick=start;
return{start,get active(){return Garage.active&&Garage.inspect().chapter===13},inspect:()=>({...Garage.inspect(),friends:friends.map(f=>({...f}))})};
})();
