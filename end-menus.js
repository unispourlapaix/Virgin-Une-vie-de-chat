// One result-menu policy for all adventure levels, including hidden-object chapters.
const EndMenus=(()=>{
const titles=["La rue","Le bistrot de nuit","L’autoroute folle","Le camion de déménagement","Le ciel des chats","Le jardin du gardien","Le garage caché","Retour dans la nuit","Les chats de la ruelle","Les égouts","Le marché de Noël","Les toits de Grenoble","La Bastille et les bulles","Le rêve des pigeons","Une maison pour Virgin","Le rêve de neige"];
let last='';const el=id=>document.getElementById(id);
function home(){el('menu-home').click()}
el('end-home').onclick=home;el('garage-win-exit').onclick=home;el('garage-continue').onclick=()=>Adventure.advance();
function sync(){let main=!el('end').classList.contains('hidden'),search=typeof Garage!=='undefined'&&Garage.active&&!el('garage-complete').classList.contains('hidden');if(!main&&!search){last='';return}let state=Adventure.inspect(),n=state.level,won=state.won,key=(main?'main':'search')+':'+n+':'+won;if(key===last)return;last=key;let next=el(main?'next-level':'garage-continue'),retry=el(main?'retry':'garage-replay'),tag=el(main?'endtag':'garage-win-tag');retry.textContent='Rejouer · Niveau '+n;next.classList.toggle('hidden',!won||n>=titles.length);if(won&&n<titles.length)next.textContent='Niveau suivant · '+(n+1)+' · '+titles[n];tag.textContent='NIVEAU '+n+' · '+(won?(n===titles.length?'AVENTURE TERMINÉE':'TERMINÉ'):n===10?'TEMPS ÉCOULÉ':'GAME OVER');el(main?'end-home':'garage-win-exit').textContent='Accueil'}
return{sync};
})();
