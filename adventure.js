// Local adventure progress. Only successful levels earn a fruit and unlock the next.
const Adventure=(()=>{
const legacyKey='virgin-adventure-fruits-v1',key='virgin-adventure-fruits-v2';
const originalLevels=[0,1,3,5,7,8,9,10,11,12,13,14,15,16];
const searchLevels=new Set([2,4,6,7,9,10,11,13,15,16]);
const names=['Pomme','Poire','Orange','Fraise','Cerises','Ananas','Banane','Raisin','Pêche','Citron','Kiwi','Pastèque','Myrtille'];
const wisdoms=[{"chapter":3,"verse":5,"text":"Confie ton cœur au Seigneur quand le chemin t’inquiète."},{"chapter":3,"verse":6,"text":"Pense à Dieu dans tes choix ; il peut guider tes pas."},{"chapter":4,"verse":18,"text":"Avance pas à pas : la lumière grandit sur le bon chemin."},{"chapter":4,"verse":23,"text":"Prends soin de ton cœur : de lui jaillit la vie."},{"chapter":12,"verse":25,"text":"Une parole bienveillante peut alléger un cœur inquiet."},{"chapter":15,"verse":1,"text":"La douceur peut apaiser la colère."},{"chapter":24,"verse":16,"text":"Tomber n’est pas la fin : tu peux te relever."},{"chapter":17,"verse":17,"text":"Un véritable ami reste présent dans les moments difficiles."},{"chapter":16,"verse":3,"text":"Confie tes projets au Seigneur et avance avec confiance."},{"chapter":16,"verse":24,"text":"Des paroles douces peuvent réconforter et redonner des forces."},{"chapter":17,"verse":22,"text":"Un cœur joyeux fait du bien."},{"chapter":23,"verse":18,"text":"Il y a un avenir : garde ton espérance vivante."},{"chapter":24,"verse":14,"text":"Cherche la sagesse : elle nourrit l’espérance d’un avenir."}];
for(const [i,fruit] of [["Abricot",21,21,"En cherchant la justice et la bonté, tu trouveras la vie."],["Prune",19,20,"Écoute les bons conseils : avec le temps, ils te rendront plus sage."],["Grenade",28,1,"Une conscience droite donne du courage, comme celui d’un lion."]].entries()){
  const [name,chapter,verse,text]=fruit;
  names.splice(2*i+1,0,name);
  wisdoms.splice(2*i+1,0,{chapter,verse,text});
}
const values={snack:100,roofjump:50,object:50,cat:100,box:25,toy:20,water:75,food:75,diamond:250,heart:50,cloud:25,portal:50,valve:50,reaction:15,hide:10,shelter:100,level:100};
let allUnlocked=false,christmasClicks=0,shinobi=false;
let completed=new Set(),level=1,won=false,runScore=0,scored=new Set(),best=Array(names.length+1).fill(0);
try {
  const currentSave=window.localStorage.getItem(key);
  const legacy=currentSave===null;
  const saved=JSON.parse(currentSave ?? window.localStorage.getItem(legacyKey) ?? '[]');
  const list=Array.isArray(saved)?saved:saved?.completed;
  const toCurrent=n=>legacy?originalLevels[n]:n;
  const valid=n=>Number.isInteger(n)&&n>=1&&n<=names.length;
  allUnlocked=saved?.allUnlocked===true;
  shinobi=saved?.shinobi===true;
  if(Array.isArray(list))completed=new Set(list.filter(Number.isInteger).map(toCurrent).filter(valid));
  if(Array.isArray(saved?.best)){
    for(let i=1;i<saved.best.length;i++){
      const n=toCurrent(i),score=saved.best[i];
      if(valid(n)&&Number.isFinite(score))best[n]=Math.max(0,Math.floor(score));
    }
  }
}catch{}
function save(){try{window.localStorage.setItem(key,JSON.stringify({completed:[...completed].sort((a,b)=>a-b),best,allUnlocked,shinobi}))}catch{}}
function displayScore(){let display=document.getElementById('adventure-score-value');if(display)display.textContent=runScore;let summary=document.getElementById('score-records');if(summary)summary.textContent='Partie : '+runScore+' pts · Records cumulés : '+best.reduce((a,b)=>a+b,0)+' pts'}
function reward(type,id){let amount=values[type]||0;if(!amount)return 0;let token=id&&typeof id==='object'?id:type+':'+String(id);if(scored.has(token))return 0;scored.add(token);runScore+=amount;displayScore();let gain=document.getElementById('score-gain');if(gain){gain.textContent='+'+amount;gain.classList.remove('show');void gain.offsetWidth;gain.classList.add('show')}return amount}
function syncScore(value){if(Number.isFinite(value)){runScore=Math.round(value);displayScore()}}
function finishScore(){best[level]=Math.max(best[level],runScore);save();displayScore();let summary=document.getElementById(searchLevels.has(level)?'garage-score-result':'end-score-result');if(summary)summary.textContent='Score : '+runScore+' pts · Record : '+best[level]+' pts';return runScore}

const shapes=[
'<path fill="#d9605d" d="M4 5h8v2h2v7h-2v2H4v-2H2V7h2z"/><path fill="#fa9b80" d="M4 7h2v5H4z"/>',
'<path fill="#c2cc68" d="M6 3h4v5h2v2h2v4h-2v2H4v-2H2v-4h2V8h2z"/><path fill="#eff1a2" d="M5 10h2v4H5z"/>',
'<path fill="#eaa34d" d="M5 3h6v2h3v3h2v5h-2v3H3v-3H1V7h2V5h2z"/><path fill="#ffd38b" d="M4 6h3v2H4zm7 5h2v2h-2z"/>',
'<path fill="#df6d76" d="M3 5h10v3h2v3h-2v2h-2v2H9v2H7v-2H5v-2H3v-2H1V7h2z"/><path fill="#ffe2a4" d="M4 8h1v2H4zm6 1h1v2h-1zm-3 3h1v2H7z"/>',
'<path fill="#9aba69" d="M7 2h2v3H7zM5 5h2v3H5zm4 0h2v3H9z"/><path fill="#cb6371" d="M2 8h5v2h2v4H7v2H2v-2H0v-4h2zm9 0h4v2h2v4h-2v2h-4v-2H9v-4h2z"/>',
'<path fill="#91ad69" d="M3 0h2v2h2V0h2v2h2V0h2v4h-2v2H5V4H3z"/><path fill="#e4b966" d="M5 5h6v2h2v7h-2v2H5v-2H3V7h2z"/><path fill="#a87943" d="M5 8h2v2H5zm4 0h2v2H9zm-2 3h2v2H7z"/>',
'<path fill="#d6a65b" d="M2 1h3v7h2v3h4V9h2V5h2v8h-2v3H7v-2H4v-3H2z"/><path fill="#f4da85" d="M4 2h2v5h2v3h3v2H7v-2H5V7H4z"/><path fill="#765537" d="M1 0h4v2H1zm12 3h3v2h-3z"/>',
'<path fill="#87ad61" d="M7 0h3v3H7zm3 1h5v3h-5z"/><path fill="#a487c5" d="M3 4h4v4H3zm6 0h4v4H9zM0 8h4v4H0zm6 0h4v4H6zm6 0h4v4h-4zM3 12h4v4H3zm6 0h4v4H9zM6 15h4v3H6z"/><path fill="#d6b7e6" d="M3 4h2v2H3zm6 0h2v2H9zM6 8h2v2H6z"/>',
'<path fill="#91b36d" d="M8 0h3v3H8zm3 1h5v3h-5z"/><path fill="#edaa82" d="M3 5h5V4h4v1h3v3h2v5h-2v3h-4v2H7v-2H3v-3H1V8h2z"/><path fill="#dc7c79" d="M9 5h2v10H9zM3 9h2v4H3z"/><path fill="#f7cc99" d="M4 6h3v2H4z"/>',
'<path fill="#d9b955" d="M2 5h3V3h8v2h3v3h2v3h-2v3h-3v2H5v-2H2v-3H0V8h2z"/><path fill="#f4dc7a" d="M5 6h7v2H5zm-2 3h2v3H3z"/><path fill="#9bb16d" d="M12 0h5v3h-5z"/>',
'<path fill="#a88c5d" d="M4 2h10v2h2v10h-2v2H4v-2H2V4h2z"/><path fill="#a5bd6d" d="M5 4h8v2h2v6h-2v2H5v-2H3V6h2z"/><path fill="#ece2b1" d="M7 7h4v4H7z"/><path fill="#4d5941" d="M6 5h1v2H6zm5 0h1v2h-1zM5 9h2v1H5zm7 0h2v1h-2zM6 12h1v2H6zm5 0h1v2h-1z"/>',
'<path fill="#629f79" d="M1 3h16v4h-2v4h-2v3h-2v2H7v-2H5v-3H3V7H1z"/><path fill="#d0d28d" d="M2 3h14v4h-2v4h-2v3H6v-3H4V7H2z"/><path fill="#db827c" d="M3 3h12v4h-2v3h-2v3H7v-3H5V7H3z"/><path fill="#4e5945" d="M5 4h1v2H5zm6 0h1v2h-1zM8 8h1v2H8z"/>',
'<path fill="#658d75" d="M7 1h4v3H7zM3 3h4v3H3zm8 0h4v3h-4z"/><path fill="#7686b9" d="M4 5h9v2h3v7h-3v3H4v-3H1V7h3z"/><path fill="#b0bce0" d="M4 7h3v3H4z"/><path fill="#465c8c" d="M8 5h3v3H8zm-2 7h6v2H6z"/>'
];
for(const [i,shape] of ["<path fill=\"#ed9763\" d=\"M5 4h7v2h3v7h-3v3H5v-2H2V7h3z\"/><path fill=\"#ffc985\" d=\"M5 7h3v5H5z\"/><path fill=\"#9abb6d\" d=\"M8 3h5V1h-3v1H8z\"/>","<path fill=\"#866bb6\" d=\"M6 3h6v2h2v8h-2v3H5v-2H3V7h3z\"/><path fill=\"#c7a6df\" d=\"M6 6h2v6H6z\"/><path fill=\"#a3bc75\" d=\"M9 2h2V0h4v2h-4v1H9z\"/>","<path fill=\"#dc6a78\" d=\"M5 4h8v2h2v7h-2v3H5v-2H2V7h3z\"/><path fill=\"#c75062\" d=\"M6 4V1h2l1 2 2-2h2v4z\"/><path fill=\"#f2a94f\" d=\"M5 8h2v4H5z\"/>"].entries())shapes.splice(2*i+1,0,shape);
function wisdom(n,collection=false){let v=wisdoms[n-1];if(!v)return '';let content='<p>'+v.text+'</p><a href="https://www.aelf.org/bible/Pr/'+v.chapter+'" target="_blank" rel="noopener noreferrer">Pensée inspirée de Proverbes '+v.chapter+':'+v.verse+'</a>';return collection?'<details class="fruit-wisdom"><summary>Lire la sagesse</summary>'+content+'</details>':'<div class="fruit-wisdom-award">'+content+'</div>'}
function icon(n){return '<svg class="fruit-icon" viewBox="0 0 18 18" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+([1,3,5,7].includes(n)?'<path fill="#9bbb6a" d="M8 0h2v4H8zm2 0h4v2h-4z"/>':'')+shapes[n-1]+'</svg>'}
function shinobiIcon(){return '<svg class="fruit-icon" viewBox="0 0 18 18" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path fill="#d4ab67" d="M2 0h14v2h2v14h-2v2H2v-2H0V2h2z"/><path fill="#242b41" d="M5 2h3v2h3V2h3v4h2v8h-2v2H4v-2H2V6h3z"/><path fill="#b45465" d="M2 6h14v3H2zM0 8h3v3H0z"/><path fill="#d7c6a3" d="M4 10h10v3H4z"/><path fill="#efc06c" d="M5 10h2v2H5zm6 0h2v2h-2z"/></svg>'}
function awardShinobi(){if(level!==12||shinobi)return false;shinobi=true;save();return true}
function canPlay(n){return n>=1&&n<=names.length&&(allUnlocked||completed.has(n)||n===1||completed.has(n-1))}
function refresh(){for(const b of document.querySelectorAll('[data-level]')){let n=Number(b.dataset.level);if(!b.dataset.levelLabel)b.dataset.levelLabel=b.textContent;let locked=!canPlay(n);b.disabled=locked&&n!==11;b.setAttribute('aria-disabled',String(locked));b.title=locked?'Réussis le niveau '+(n-1)+' pour débloquer celui-ci.':completed.has(n)?'Rejouer · Trophée '+names[n-1]+' obtenu':'Jouer ce niveau';b.innerHTML=(completed.has(n)?icon(n):'<span class="level-state" aria-hidden="true">'+(locked?'×':'›')+'</span>')+'<span>'+b.dataset.levelLabel+'</span>'}let collection=document.getElementById('fruit-collection');if(collection)collection.innerHTML=names.map((name,i)=>'<div class="fruit-cell '+(completed.has(i+1)?'earned':'locked')+'" title="Niveau '+(i+1)+' · '+name+'"><span>'+icon(i+1)+'</span><small>'+name+'</small><small>'+ (completed.has(i+1)?best[i+1]+' pts':'À gagner')+'</small>'+(completed.has(i+1)?wisdom(i+1,true):'')+'</div>').join('')+'<div class="fruit-cell '+(shinobi?'earned':'locked')+'" title="Terminer les toits face à Oscar ninja"><span>'+shinobiIcon()+'</span><small>Shinobi</small><small>'+(shinobi?'Obtenu !':'À gagner · Niveau 12')+'</small></div>';let count=document.getElementById('fruit-count');if(count)count.textContent=completed.size+' / '+names.length+' fruits'+(shinobi?' · Shinobi obtenu':'');displayScore()}
function christmasSecret(){if(allUnlocked)return false;christmasClicks++;if(christmasClicks<8)return true;allUnlocked=true;save();refresh();let button=document.querySelectorAll('[data-level]');for(const b of button)if(Number(b.dataset.level)===11){b.title='Tous les niveaux disponibles sont débloqués !';b.setAttribute('aria-label','Le marché de Noël · Tous les niveaux disponibles sont débloqués !')}return true}
function begin(n){if(!canPlay(n))return false;level=n;won=false;runScore=0;scored=new Set();displayScore();for(const id of ['end-fruit','garage-fruit'])document.getElementById(id)?.classList.add('hidden');return true}
function win(n){if(level!==n||!canPlay(n))return false;won=true;completed.add(n);reward('level',n);finishScore();refresh();let result=document.getElementById(searchLevels.has(n)?'garage-fruit':'end-fruit');if(result){result.innerHTML=icon(n)+'<span>Trophée '+names[n-1]+' obtenu !</span>'+(n===12&&shinobi?shinobiIcon()+'<span>Trophée Shinobi obtenu !</span>':'')+wisdom(n);result.classList.remove('hidden')}return true}
function launch(n){if(!canPlay(n))return false;if(typeof PigeonDream!=='undefined'&&PigeonDream.active)PigeonDream.exit();if(typeof Rooftops!=='undefined'&&Rooftops.active)Rooftops.exit();if(typeof Garage!=='undefined'&&Garage.active)Garage.exit();if(typeof Sky!=='undefined'&&Sky.active)Sky.exit();if(typeof Dream!=='undefined'&&Dream.active)Dream.exit();document.getElementById('end').classList.add('hidden');
  const chapters=[
    ()=>document.getElementById('start').click(),
    ()=>NightSearch.start(2),()=>Dream.start(),
    ()=>NightSearch.start(4),()=>Sky.start(),
    ()=>NightSearch.start(6),()=>Garage.start(),
    ()=>Night.start(),()=>Alley.start(),()=>Sewers.start(),()=>Christmas.start(),
    ()=>Rooftops.start(),()=>Bastille.start(),()=>PigeonDream.start(),()=>Adoption.start(),()=>Winter.start()
  ];
  chapters[n-1]();
  return true}
function advance(){if(!won||level>=names.length)return false;return launch(level+1)}
return{wisdomFor:n=>wisdoms[n-1]?{...wisdoms[n-1]}:null,awardShinobi,christmasSecret,values,reward,syncScore,finishScore,canPlay,begin,win,launch,advance,refresh,get levelCount(){return names.length},inspect:()=>({levelCount:names.length,shinobi,allUnlocked,christmasClicks,level,won,score:runScore,best:[...best],totalBest:best.reduce((a,b)=>a+b,0),completed:[...completed].sort((a,b)=>a-b)})};
})();

