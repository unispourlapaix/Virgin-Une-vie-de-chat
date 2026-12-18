// Night scenes use coordinates measured on the 1024 × 1536 illustrations.
const NightSearch=(()=>{
  function region(id,name,hint,x,y,rx,ry){
    return {id,name,hint,clue:hint,x:x/1024,y:y/1536,rx:rx/1024,ry:ry/1536};
  }
  function cats(...spots) {
    return spots.map(([x,y,hint],i)=>region('night-cat-'+i,'Chat',hint,x,y,32,28));
  }
  const profiles={
    2:{
      chapter:2,
      title:'Le bistrot de nuit',
      image:'assets/bistro-night.png',
      ending:'Au calme, Virgin ferme les yeux. Dans son rêve, il entend déjà les voitures.',
      alt:'Un bistrot français au clair de lune.',
      items:[
        region('bell','Sonnette de service','Sur le comptoir.',300,565,45,38),
        region('napkin','Serviette pliée','Au premier plan, sur la table.',911,1304,106,65),
        region('pan','Casserole en cuivre','En haut à gauche.',295,329,46,57),
        region('bread-basket','Corbeille à pain','Sur la table à droite.',816,646,64,41),
        region('coffee-pot','Cafetière bleue','Sur le comptoir.',172,524,67,81),
        region('pepper','Moulin à poivre','Au premier plan, sur la table.',608,1163,43,89),
        region('opener','Tire-bouchon','Sur le comptoir.',349,675,51,24),
        region('mustard','Pot de moutarde','Sur la table à droite.',964,674,40,43),
        region('baguette','Baguette','Sur le comptoir.',137,669,120,31),
        region('cup','Tasse à café','Sur le comptoir.',427,597,30,22),
        region('salt','Salière','Sur la table à droite.',869,698,25,30),
        region('tart','Part de tarte','Au premier plan, sur la table.',660,1333,71,48)
      ],
      cats:cats([161,188,'En haut à gauche.'],[883,482,'Derrière la banquette.'],[769,905,'Sous la table à droite.'],[145,1407,'En bas à gauche.'])
    },
    4:{
      chapter:4,
      title:'Le camion de déménagement',
      image:'assets/moving-truck-night.png',
      ending:'Entre les cartons, Virgin se blottit dans une couverture. Il s’endort et rêve de nuages.',
      alt:'La remorque ouverte d’un camion de déménagement dans une rue de nuit.',
      items:[
        region('clock','Réveil rond','Sur la table à gauche.',252,717,29,30),
        region('slipper','Pantoufle rouge','Sur le tapis.',392,1182,67,32),
        region('painting','Tableau encadré','Contre la paroi droite.',849,455,65,112),
        region('teapot','Théière bleue et blanche','Sur la table à gauche.',349,708,43,35),
        region('broom','Balai de paille','Contre la paroi droite.',868,978,48,87),
        region('bear','Ours en peluche','Sur le fauteuil.',403,627,46,41),
        region('iron','Fer à repasser','Sur la malle au premier plan.',728,1046,58,39),
        region('phone','Téléphone à cadran','Sur la table à gauche.',149,704,64,44),
        region('cushion','Coussin rayé','À droite, près de la malle.',704,938,79,63),
        region('sewing','Machine à coudre','Sur le meuble à droite.',710,634,72,48),
        region('lamp','Lampe à abat-jour vert','À gauche, au-dessus du téléphone.',164,503,79,65),
        region('key','Clé en laiton','Sur la malle au premier plan.',798,1092,39,13)
      ],
      cats:cats([437,343,'Au fond, derrière les cartons.'],[649,465,'Dans le panier.'],[344,902,'Sous la couverture.'],[232,1077,'Dans le carton au premier plan.'])
    },
    6:{
      chapter:6,
      title:'Le jardin du gardien',
      image:'assets/garden-night.png',
      ending:'Le chien retourne à sa niche. Virgin aperçoit la porte entrouverte d’un vieux garage.',
      alt:'Un jardin privé de ville, de nuit, avec un chien de garde devant sa niche.',
      items:[
        region('can','Arrosoir vert','Près de l’allée.',377,854,60,55),
        region('gloves','Gants de jardinage','Sur la table en fer forgé.',169,1302,107,44),
        region('birdhouse','Nichoir peint','Sur le mur à droite.',957,462,53,55),
        region('ball','Ballon rouge','Devant la niche.',738,956,34,32),
        region('trowel','Pelle de jardin','Dans le massif à droite.',785,1222,48,28),
        region('boot','Botte bleue','Près du banc.',263,914,48,55),
        region('lantern','Lanterne murale','Sur le mur à droite.',894,310,47,63),
        region('bowl','Gamelle du chien','Devant la niche.',577,863,43,21),
        region('shears','Sécateur rouge','Sur la table en fer forgé.',326,1339,87,37),
        region('pot','Grand pot en terre cuite','Près du banc.',271,774,62,54),
        region('hose','Tuyau d’arrosage','Sur le mur à droite.',909,829,56,95),
        region('rake','Râteau','Contre le mur à droite.',937,1077,62,69)
      ],
      cats:cats([179,108,'Dans les branches.'],[827,355,'Au-dessus du mur.'],[352,724,'Derrière le grand pot.'],[114,886,'Sous le banc.'])
    }
  };
  return {start:chapter=>Garage.start(profiles[chapter])};
})();
