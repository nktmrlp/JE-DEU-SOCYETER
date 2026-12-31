
const games = [
  ["Catan","Stratégie","🏝️", "3-4",75,"Gestion de ressources","Construis des routes, des villes et développe ton territoire."],
  ["Dixit","Ambiance","🎨","3-6",30,"Imagination","Fais deviner tes cartes grâce à des indices créatifs."],
  ["Uno","Cartes","🃏","2-10",20,"Défausse","Débarrasse-toi de toutes tes cartes avant les autres."],
  ["Monopoly","Famille","🏠","2-8",90,"Immobilier","Achète des propriétés et développe ton empire."],
  ["7 Wonders","Stratégie","🏛️","2-7",30,"Draft","Construis une civilisation à travers trois âges."],
  ["Skyjo","Cartes","🌈","2-8",30,"Collection","Termine avec le moins de points possible."],
  ["Dobble","Ambiance","👀","2-8",15,"Observation","Trouve le symbole identique avant les autres."],
  ["Azul","Stratégie","💎","2-4",45,"Placement","Décore ton palais avec de magnifiques mosaïques."],
  ["Cluedo","Enquête","🔎","2-6",45,"Déduction","Résous un mystérieux crime."],
  ["Les Aventuriers du Rail","Stratégie","🚂","2-5",60,"Réseau","Construis des lignes de chemin de fer."],
  ["Codenames","Ambiance","🕵️","4-8",20,"Association","Fais deviner les bons mots à ton équipe."],
  ["Pandemic","Coopératif","🌍","2-4",45,"Coopération","Travaillez ensemble pour sauver le monde."],
  ["Time's Up","Ambiance","🎭","4-12",40,"Communication","Fais deviner des personnalités en équipe."],
  ["Carcassonne","Stratégie","🏰","2-5",40,"Placement","Construis un paysage médiéval."],
  ["Mysterium","Enquête","👻","2-7",45,"Interprétation","Résous une enquête grâce à des visions."],
  ["Exploding Kittens","Cartes","🐱","2-5",15,"Prise de risque","Évite les cartes explosives."],
  ["Jungle Speed","Ambiance","🌴","2-10",20,"Réflexes","Attrape le totem au bon moment."],
  ["Loup-Garou","Ambiance","🐺","8-18",30,"Déduction sociale","Découvre les loups-garous parmi les villageois."],
  ["Blanc-Manger Coco","Ambiance","😂","3-10",30,"Humour","Complète des phrases avec des cartes décalées."],
  ["Patchwork","Stratégie","🧵","2",30,"Placement","Crée la meilleure couverture avec des pièces."],
  ["Kingdomino","Famille","👑","2-4",20,"Dominos","Construis ton royaume avec des dominos."],
  ["Sushi Go!","Cartes","🍣","2-5",15,"Draft","Compose le meilleur menu de sushis."],
  ["The Mind","Coopératif","🧠","2-4",20,"Synchronisation","Jouez vos cartes dans l'ordre sans parler."],
  ["MicroMacro","Enquête","🗺️","1-4",30,"Observation","Résous des enquêtes sur une immense carte."],
  ["Splendor","Stratégie","💰","2-4",30,"Développement","Deviens un marchand de pierres précieuses."],
  ["Jaipur","Cartes","🐪","2",30,"Commerce","Deviens le meilleur marchand du marché."],
  ["Takenoko","Famille","🐼","2-4",45,"Gestion","Prends soin d'un panda et de ton jardin."],
  ["Unlock!","Enquête","🔐","2-6",60,"Escape game","Résous des énigmes pour t'échapper."],
  ["Dune Imperium","Stratégie","🏜️","1-4",120,"Deck building","Développe ton influence sur Arrakis."],
  ["Pictionary","Ambiance","✏️","3-16",40,"Dessin","Fais deviner des mots en dessinant."],
  ["Qwirkle","Famille","🟦","2-4",45,"Combinaison","Aligne formes et couleurs."],
  ["Cascadia","Stratégie","🌲","1-4",45,"Placement","Crée un écosystème naturel."],
  ["6 qui prend !","Cartes","🐮","2-10",30,"Cartes","Évite de récupérer des têtes de bœuf."],
  ["The Crew","Coopératif","🚀","2-5",20,"Plis","Accomplissez ensemble des missions spatiales."],
  ["Bataille","Cartes","⚔️","2",15,"Comparaison","La carte la plus forte remporte le tour."],
  ["Scrabble","Famille","🔤","2-4",60,"Mots","Forme des mots pour marquer des points."],
  ["Risk","Stratégie","🌎","2-6",120,"Conquête","Développe ton territoire et contrôle le monde."],
  ["Perudo","Ambiance","🎲","2-6",30,"Bluff","Devine combien de dés sont cachés."],
  ["Concept","Ambiance","💡","4-12",40,"Association","Fais deviner des concepts avec des symboles."],
  ["Ghost Blitz","Ambiance","👻","2-8",20,"Réflexes","Trouve rapidement le bon objet."],
  ["Res Arcana","Stratégie","🧙","2-4",45,"Combinaison","Utilise tes artefacts pour gagner."],
  ["Little Secret","Ambiance","🤫","3-9",20,"Mots secrets","Trouve les joueurs qui n'ont pas le même mot."],
  ["Welcome To","Famille","🏘️","1-100",25,"Roll and write","Construis le meilleur quartier."],
  ["Colt Express","Famille","🤠","2-6",40,"Programmation","Organise un braquage dans un train."],
  ["Taco Chat Bouc Cheese Pizza","Ambiance","🌮","2-8",10,"Réflexes","Associe les mots aux cartes au bon moment."],
  ["Hanabi","Coopératif","🎆","2-5",25,"Communication","Créez un feu d'artifice sans voir vos cartes."],
  ["King of Tokyo","Famille","🦖","2-6",30,"Dés","Deviens le monstre dominant Tokyo."],
  ["Patchwork Doodle","Famille","🎨","1-6",20,"Dessin","Remplis ton espace avec des formes."],
  ["Railroad Ink","Famille","🛤️","1-6",30,"Réseau","Dessine des routes et des chemins de fer."],
  ["Decrypto","Ambiance","🔐","3-8",30,"Déduction","Transmets des codes secrets à ton équipe."]
].map((g,i)=>({
  id:i+1,
  name:g[0],
  category:g[1],
  icon:g[2],
  players:g[3],
  duration:g[4],
  mechanic:g[5],
  description:g[6]
}));

const categories = [
  {name:"Stratégie",icon:"🧠",description:"Réfléchis et planifie"},
  {name:"Ambiance",icon:"🎉",description:"Rires et convivialité"},
  {name:"Famille",icon:"👨‍👩‍👧‍👦",description:"Pour tous les âges"},
  {name:"Cartes",icon:"🃏",description:"Jeux de cartes"},
  {name:"Coopératif",icon:"🤝",description:"Jouez ensemble"},
  {name:"Enquête",icon:"🔎",description:"Résous les mystères"}
];

let activeFilter = "Tous";
let searchTerm = "";
let favorites = JSON.parse(localStorage.getItem("boardly-favorites") || "[]");

const grid = document.getElementById("gamesGrid");
const favoriteGrid = document.getElementById("favoritesGrid");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("gameModal");

function saveFavorites(){
  localStorage.setItem("boardly-favorites",JSON.stringify(favorites));
}

function renderCategories(){
  document.getElementById("categoryList").innerHTML =
    categories.map(c=>`
      <button class="category-card" data-category="${c.name}">
        <span class="emoji">${c.icon}</span>
        <strong>${c.name}</strong>
        <small>${c.description}</small>
      </button>
    `).join("");

  document.querySelectorAll(".category-card").forEach(button=>{
    button.addEventListener("click",()=>{
      setFilter(button.dataset.category);
      document.getElementById("catalogue").scrollIntoView({behavior:"smooth"});
    });
  });
}

function getFilteredGames(){
  let list = games.filter(game=>{
    const matchesCategory =
      activeFilter==="Tous" || game.category===activeFilter;

    const text = [
      game.name,game.category,game.description,game.mechanic
    ].join(" ").toLowerCase();

    return matchesCategory && text.includes(searchTerm.toLowerCase());
  });

  const sort = document.getElementById("sortSelect").value;

  if(sort==="name") list.sort((a,b)=>a.name.localeCompare(b.name,"fr"));
  if(sort==="duration") list.sort((a,b)=>a.duration-b.duration);
  if(sort==="players") list.sort((a,b)=>playerCount(a.players)-playerCount(b.players));

  return list;
}

function playerCount(value){
  const first = parseInt(value);
  return Number.isNaN(first)?0:first;
}

function createCard(game){
  const isFavorite = favorites.includes(game.id);

  return `
    <article class="game-card">
      <div class="card-top">
        <div class="game-icon">${game.icon}</div>
        <button class="favorite-btn ${isFavorite?"selected":""}"
          data-favorite="${game.id}"
          aria-label="Ajouter ${game.name} aux favoris">
          ${isFavorite?"♥":"♡"}
        </button>
      </div>
      <h3>${game.name}</h3>
      <p>${game.description}</p>
      <span class="game-category">${game.category}</span>
      <div class="card-bottom">
        <span>⏱️ ${game.duration} min</span>
        <button class="details-btn" data-details="${game.id}">DÉTAILS ↗</button>
      </div>
    </article>
  `;
}

function renderGames(){
  const list = getFilteredGames();

  grid.innerHTML = list.map(createCard).join("");

  document.getElementById("resultCount").textContent =
    `${list.length} jeu${list.length>1?"x":""} trouvé${list.length>1?"s":""}`;

  document.getElementById("emptyState").hidden = list.length!==0;

  document.getElementById("totalGames").textContent = games.length;

  renderFavorites();
}

function renderFavorites(){
  const list = games.filter(game=>favorites.includes(game.id));

  favoriteGrid.innerHTML = list.map(createCard).join("");

  document.getElementById("noFavorites").hidden = list.length!==0;
}

function setFilter(filter){
  activeFilter=filter;

  document.querySelectorAll(".filter").forEach(button=>{
    button.classList.toggle("active",button.dataset.filter===filter);
  });

  renderGames();
}

function toggleFavorite(id){
  if(favorites.includes(id)){
    favorites=favorites.filter(x=>x!==id);
  } else {
    favorites.push(id);
  }

  saveFavorites();
  renderGames();
}

function showDetails(id){
  const game=games.find(g=>g.id===id);
  if(!game)return;

  document.getElementById("modalContent").innerHTML=`
    <div class="game-icon">${game.icon}</div>
    <span class="game-category">${game.category}</span>
    <h2>${game.name}</h2>
    <p>${game.description}</p>
    <div class="modal-info">
      <div><small>Joueurs</small><strong>${game.players}</strong></div>
      <div><small>Durée</small><strong>${game.duration} minutes</strong></div>
      <div><small>Mécanique</small><strong>${game.mechanic}</strong></div>
      <div><small>Catégorie</small><strong>${game.category}</strong></div>
    </div>
    <button class="details-btn modal-fav" data-favorite="${game.id}">
      ${favorites.includes(game.id)?"♥ Retirer des favoris":"♡ Ajouter aux favoris"}
    </button>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
}

function closeModal(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.style.overflow="";
}

document.addEventListener("click",event=>{
  const favoriteButton=event.target.closest("[data-favorite]");
  const detailsButton=event.target.closest("[data-details]");

  if(favoriteButton){
    const id=Number(favoriteButton.dataset.favorite);
    toggleFavorite(id);

    if(modal.classList.contains("open")) showDetails(id);
  }

  if(detailsButton){
    showDetails(Number(detailsButton.dataset.details));
  }
});

searchInput.addEventListener("input",()=>{
  searchTerm=searchInput.value.trim();
  renderGames();
});

document.querySelectorAll(".filter").forEach(button=>{
  button.addEventListener("click",()=>{
    setFilter(button.dataset.filter);
  });
});

document.getElementById("sortSelect").addEventListener("change",renderGames);

document.getElementById("resetBtn").addEventListener("click",()=>{
  searchInput.value="";
  searchTerm="";
  setFilter("Tous");
});

document.getElementById("closeModal").addEventListener("click",closeModal);
document.getElementById("modalBackdrop").addEventListener("click",closeModal);

document.addEventListener("keydown",event=>{
  if(event.key==="Escape") closeModal();

  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){
    event.preventDefault();
    searchInput.focus();
  }
});

document.getElementById("themeBtn").addEventListener("click",()=>{
  document.body.classList.toggle("light");
  const light=document.body.classList.contains("light");

  document.getElementById("themeBtn").textContent=light?"🌙":"☀️";
  localStorage.setItem("boardly-theme",light?"light":"dark");
});

if(localStorage.getItem("boardly-theme")==="light"){
  document.body.classList.add("light");
  document.getElementById("themeBtn").textContent="🌙";
}

renderCategories();
renderGames();
