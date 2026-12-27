'use strict'
const requested=new URLSearchParams(location.search).get('lang')
let lang='cs'
try{lang=localStorage.getItem('fruitAtlasLang')||lang}catch{}
if(['cs','en'].includes(requested))lang=requested
const EN=lang==='en'
document.documentElement.lang=EN?'en':'cs'
for(const el of document.querySelectorAll('[data-lang]')){
 el.setAttribute('aria-pressed',el.dataset.lang===lang)
 el.onclick=()=>{
  const next=el.dataset.lang
  if(next===lang)return
  try{localStorage.setItem('fruitAtlasLang',next)}catch{}
  const dest=new URL(location.href)
  dest.searchParams.set('lang',next)
  location.replace(dest.href)
 }
}
if(EN){
 const terms={"Ovoce": "Fruits", "Mutace": "Mutations", "Rasy": "Races", "Předměty": "Items", "Questy": "Quests", "Dosah": "Range", "Rarita": "Rarity", "Cena": "Price", "Počasí": "Weather", "Útok": "Move", "Rasa": "Race", "Strom": "Tree", "Parametr": "Parameter", "Nepřátelé – parametry útoků": "Enemy attack stats", "Nepřítel": "Enemy", "Typ": "Type", "Poloměr": "Radius", "Šířka": "Width", "Úhel °": "Angle °", "Příprava s": "Windup (s)", "CD s": "CD (s)", "Zbraně": "Weapons", "Zbraň": "Weapon", "Materiály": "Materials", "Katany – získání": "Obtaining katanas", "Způsob": "Method", "Popis": "Description", "Katany – forge": "Forging katanas", "Úroveň": "Level", "Délka s": "Duration (s)", "V1 bonusy": "V1 bonuses", "V2 bonusy": "V2 bonuses", "Forma": "Form", "Předmět": "Item", "Kroky": "Steps", "Váha": "Weight", "Obchod – základní ceny": "Shop – base prices", "Nákup": "Buy", "Výkup – base": "Base sell price", "Obchod – specifické ceny": "Shop – specific prices", "Historie aktualizací": "Update history", "Verze": "Version", "Název": "Name", "Datum": "Date", "Patro": "Floor", "Shardy": "Shards", "Celkem": "Total", "Obchod Trial Tower": "Trial Tower shop", "Efekt": "Effect", "Arény": "Arenas", "Aréna": "Arena", "Vstupní level": "Required level", "Tituly": "Titles", "Titul": "Title", "Hlavní příběh": "Main story", "Kapitola": "Chapter", "Cíl": "Goal", "Odměny za hraní": "Playtime rewards", "Minuty": "Minutes", "Odměna": "Reward", "Minimum peněz": "Minimum cash", "Denní odměny": "Daily rewards", "Den": "Day", "Odměny": "Rewards", "Rarity a pohyb": "Rarities and movement", "Násobič ovoce": "Fruit multiplier", "Příjem/s": "Income/s", "Růst (s)": "Growth (s)", "Premium cena": "Premium price", "Stromy": "Trees", "Kapacita": "Capacity", "Základní hodnota 1 ku": "Base odds, 1 in", "Posádky": "Crews", "Pravidlo": "Rule", "Hodnota": "Value", "Útoky ovoce": "Fruit moves", "Plocha dle popisu": "Area from description", "Vzdálenost dle popisu": "Distance from description", "Bojové bonusy": "Combat bonuses", "Meče": "Swords", "Bojové styly": "Fighting styles", "Nejasné": "Unknown", "Jeden cíl uveden": "Single target stated", "Možné AoE": "Possible AoE", "Neuvedeno": "Not listed", "vente": "Shop", "quete": "Quest", "exclusif": "Exclusive", "forge": "Crafting", "Cuivre radar": "Copper radar", " Peníze": "Money", "Počet členů": "Members", "Délka názvu": "Name length", "3 až 20 znaků": "3 to 20 characters", "Platnost pozvánky": "Invite duration", "Pěsti": "Fists", "Pěsti PvP": "Fists PvP", "Meče PvP": "Swords PvP", "Bojové styly PvP": "Fighting styles PvP", "Meče PvE": "Swords PvE", "Bod Fruit podle popisu statů": "Fruit stat per point (tooltip)", "Stamina za bod": "Stamina per point", "Commun": "Common", "Peu commun": "Uncommon", "Rare": "Rare", "Épique": "Epic", "Légendaire": "Legendary", "Mythique": "Mythical", "Divin": "Divine", "Suprême": "Supreme", "Démoniaque": "Demonic", "Exclusif": "Exclusive"}, attacks={"Bond gluant": "Sticky Leap", "Coup de faux": "Scythe Strike", "Citrouille ardente": "Blazing Pumpkin", "Coup de gourdin": "Club Strike", "Charge furieuse": "Furious Charge", "Pince broyeuse": "Crushing Claw", "Bulle de maree": "Tidal Bubble", "Gifle de branche": "Branch Slap", "Racines epineuses": "Thorny Roots", "Morsure": "Bite", "Bond spectral": "Spectral Leap", "Taille runique": "Runic Slash", "Cri glacial": "Icy Cry", "Bond spongieux": "Spongy Leap", "Nuage de spores": "Spore Cloud", "Coup de defense": "Tusk Strike", "Ruee": "Rush", "Morsure venimeuse": "Venomous Bite", "Jet de toile": "Web Shot", "Bond": "Leap", "Coup de griffe": "Claw Strike", "Ecrasement": "Crush", "Flamme follette": "Will-o’-the-Wisp", "Eclat spectral": "Spectral Burst", "Coup de massue": "Mace Strike", "Seisme": "Earthquake", "Poing de glace": "Ice Fist", "Boule de neige": "Snowball", "Rugissement glace": "Frozen Roar", "Pic de glace": "Ice Spike", "Coup de dague": "Dagger Strike", "Dague lancee": "Dagger Throw", "Carreau": "Crossbow Bolt", "Coup de crosse": "Rifle Butt", "Hache lourde": "Heavy Axe", "Bond sauvage": "Wild Leap", "Coup de hallebarde": "Halberd Strike", "Charge au bouclier": "Shield Charge", "Estoc royal": "Royal Thrust", "Cri de ralliement": "Rallying Cry", "Fleche": "Arrow", "Caillou": "Pebble", "Couperet": "Cleaver", "Bond furieux": "Furious Leap", "Lame rouillee": "Rusty Blade", "Taille sombre": "Dark Slash", "Assaut": "Assault", "Onde maudite": "Cursed Wave", "Griffure": "Scratch", "Noix de coco": "Coconut", "Bond acrobatique": "Acrobatic Leap", "Coup de poing": "Punch", "Frappe au sol": "Ground Smash", "Tambour de poitrine": "Chest Beat", "Charge du dos argente": "Silverback Charge", "Orbe de poison": "Poison Orb", "Spores de la jungle": "Jungle Spores", "Coup de baton": "Staff Strike", "Pinces": "Pincers", "Dard empoisonne": "Poison Sting", "Cimeterre": "Scimitar", "Ruee des sables": "Sand Rush", "Griffes maudites": "Cursed Claws", "Bandelettes": "Bandages", "Malediction du pharaon": "Pharaoh’s Curse", "Engloutir": "Swallow", "Plongee des sables": "Sand Dive", "Crachat de sable": "Sand Spit", "Coup de griffes": "Claw Swipe", "Bond des neiges": "Snow Leap", "Morsure brulante": "Burning Bite", "Crachat de feu": "Fire Spit", "Poing de basalte": "Basalt Fist", "Eruption": "Eruption", "Bombe de lave": "Lava Bomb", "Coup de machoires": "Jaw Strike", "Souffle ardent": "Fiery Breath", "Battement d'ailes": "Wing Beat", "Iai": "Iai", "Taille volante": "Flying Slash", "Shuriken": "Shuriken", "Kunai": "Kunai", "Coup de maillet": "Mallet Strike", "Planche lancee": "Plank Throw", "Glaive": "Short Sword", "Pique": "Pike", "Plume tranchante": "Razor Feather", "Coup de baionnette": "Bayonet Strike", "Tir de fusil": "Rifle Shot", "Patte d'acier": "Steel Paw", "Laser": "Laser", "Jugement sacre": "Divine Judgment", "Charge du chevalier": "Knight’s Charge", "Lame de lumiere": "Blade of Light", "Shigan": "Shigan", "Rankyaku": "Rankyaku", "Coup sec": "Sharp Blow", "Poing de la justice": "Fist of Justice", "Femur": "Femur", "Ossements": "Bones", "Ame errante": "Wandering Soul", "Pluie d'ames": "Soul Rain", "Fourche": "Pitchfork", "Bond ardent": "Fiery Leap", "Marteau de forge": "Forge Hammer", "Enclume en fusion": "Molten Anvil", "Griffes de givre": "Frost Claws", "Rayon glacial": "Ice Beam", "Defenses": "Tusks", "Ruee du mammouth": "Mammoth Rush", "Pietinement": "Stomp", "Morsure abyssale": "Abyssal Bite", "Lanterne hypnotique": "Hypnotic Lantern", "Harpon": "Harpoon", "Harpon lance": "Harpoon Throw", "Pression des abysses": "Abyssal Pressure", "Baton-foudre": "Lightning Staff", "Jugement d'eclair": "Lightning Judgment", "Burn Bazooka": "Burn Bazooka", "Ruee celeste": "Sky Rush", "Orage": "Thunderstorm", "Pirouette": "Spin", "Grand jete": "Grand Leap", "Seringue geante": "Giant Syringe", "Explosion hormonale": "Hormone Blast", "Baiser envoye": "Flying Kiss", "Pluie de coeurs": "Heart Rain", "Lance de coeur": "Heart Spear", "Charge royale": "Royal Charge", "Sucre d'orge": "Candy Cane", "Saut gourmand": "Hungry Leap", "Pluie de bonbons": "Candy Rain", "Bouchee": "Bite", "Glacage collant": "Sticky Frosting", "Lance de givre": "Frost Spear", "Galop glacial": "Frozen Gallop", "Bond toxique": "Toxic Leap", "Nuage mortel": "Deadly Cloud", "Crosse": "Stock Strike", "Canon cryogenique": "Cryo Cannon", "Laser prismatique": "Prismatic Laser", "Pluie de lumiere": "Light Rain", "Bulle prison": "Bubble Prison", "Vitesse de la lumiere": "Speed of Light", "Eclat sacre": "Holy Burst", "Masse-meteore": "Meteor Mace", "Pluie de meteores": "Meteor Rain", "Poing gravitationnel": "Gravity Fist", "Hache double": "Double Axe", "Encornade": "Gore", "Boulet": "Cannonball", "Barrage d'artillerie": "Artillery Barrage", "Paume d'or": "Golden Palm", "Onde du Bouddha": "Buddha Wave", "Crocs d'acier": "Steel Fangs", "Bond du dogue": "Mastiff Leap", "Poing d'amour": "Fist of Love", "Rafale de poings": "Flurry of Fists", "Mini Galaxy Impact": "Mini Galaxy Impact", "Ecrasement de fonte": "Iron Smash", "Detonation": "Detonation", "Coup de corne": "Horn Strike", "Charge blindee": "Armored Charge", "Sabre spectral": "Spectral Saber", "Abordage fantome": "Ghost Boarding", "Ruee spectrale": "Spectral Rush", "Poing runique": "Runic Fist", "Rayon des Anciens": "Beam of the Ancients", "Eveil du Poneglyphe": "Poneglyph Awakening", "Morsure du roi des mers": "Sea King Bite", "Jet de maree": "Tidal Jet", "Double sabre": "Dual Sabers", "Abordage": "Boarding", "Taille": "Slash", "Lance sacree": "Holy Spear", "Lances du ciel": "Sky Spears", "Jugement celeste": "Divine Judgment", "Griffes runiques": "Runic Claws", "Rugissement": "Roar", "Griffes du vide": "Void Claws", "Regard des Doyens": "Gaze of the Elders", "Lame d'ombre": "Shadow Blade", "Lances abyssales": "Abyssal Spears", "Domi Reversi": "Domi Reversi", "Regard souverain": "Sovereign Gaze", "Foudre noire": "Black Lightning", "Coup de bide": "Belly Slam", "Ecrasement royal": "Royal Smash", "Vague gluante": "Slime Wave", "Bebes slimes": "Baby Slimes", "Morsure royale": "Royal Bite", "Filet de soie": "Silk Net", "Ruee venimeuse": "Venomous Rush", "Couvee": "Brood", "Taille du roi": "King’s Slash", "Hiver eternel": "Eternal Winter", "Charge glaciale": "Frozen Charge", "Reveil des morts": "Raise the Dead", "Faux spectrale": "Spectral Scythe", "Orbe de neant": "Void Orb", "Malediction": "Curse", "Armee des ombres": "Shadow Army", "Poing volcanique": "Volcanic Fist", "Ames de feu": "Fire Souls", "Marteau sacre": "Holy Hammer", "Rayon solaire": "Sunbeam", "Onde du soleil": "Solar Wave", "Bond du colosse": "Colossus Leap", "Ecrasement glaciaire": "Glacial Smash", "Lance de glace": "Ice Spear", "Blizzard": "Blizzard", "Appel des cimes": "Call of the Peaks", "Grand couperet": "Great Cleaver", "Bond de guerre": "War Leap", "Cor de guerre": "War Horn", "Crocs du chef": "Chief’s Fangs", "Bond du predateur": "Predator Leap", "Hurlement": "Howl", "Griffes titanesques": "Titanic Claws", "Massue royale": "Royal Club", "Tremblement": "Tremor", "Appel du clan": "Clan Call", "Lame de cendres": "Ash Blade", "Assaut infernal": "Infernal Assault", "Pluie de feu": "Fire Rain", "Legion": "Legion", "Baton royal": "Royal Staff", "Bond du roi": "King’s Leap", "Baton extensible": "Extending Staff", "Cri du roi": "King’s Cry", "Appel de la troupe": "Troop Call", "Pinces royales": "Royal Pincers", "Dard mortel": "Deadly Sting", "Tempete de sable": "Sandstorm", "Nid": "Nest", "Marteau d'acier": "Steel Hammer", "Saut du marteau": "Hammer Leap", "Renforts": "Reinforcements", "Iai du shogun": "Shogun’s Iai", "Lame maudite": "Cursed Blade", "Charge du samourai": "Samurai Charge", "Ronins": "Ronin", "Coup de patte geant": "Giant Paw Strike", "Avalanche": "Avalanche", "Meute": "Pack", "Massue de fer": "Iron Club", "Glissade lisse": "Smooth Slide", "Equipage d'Alvido": "Alvido’s Crew", "Griffes de chat": "Cat Claws", "Pas du chat": "Cat Step", "Ombre de Kuroh": "Kuroh’s Shadow", "Chats noirs": "Black Cats", "Lance de guerre": "War Spear", "Canons d'epaule": "Shoulder Cannons", "Gaz MH5": "MH5 Gas", "Armada": "Armada", "Main-hache": "Axe Hand", "Execution": "Execution", "Charge du colonel": "Colonel’s Charge", "Barreaux de fer": "Iron Bars", "Black Cage": "Black Cage", "Lock Cage": "Lock Cage", "Escouade de Hinah": "Hinah’s Squad", "Morsure du rat": "Rat Bite", "Tir de pistolet": "Pistol Shot", "Fuite du rat": "Rat Escape", "Chiens de guerre": "War Dogs", "Jitte en granit marin": "Seastone Jitte", "White Blow": "White Blow", "White Out": "White Out", "White Launcher": "White Launcher", "Renforts de la Marine": "Navy Reinforcements"}, types={"rayon": "Beam", "tourbillon": "Whirlwind", "foudre": "Lightning", "zone": "Area", "nova": "Nova", "melee": "Melee", "saut": "Leap", "pluie": "Rain", "invocation": "Summon", "projectile": "Projectile", "charge": "Charge"}, materials={"plume": "Feather|Slime", "couronneSlime": "Crown|Star|Pearl|Venom|Pincer|Rune|Ice", "etoile": "Core|Black", "perle": "Steel|Fang|Tusk|Stinger|Worm", "venin": "Tooth|Scarab|Crocodile", "pince": "Fang|Dragon", "rune": "Scale|Obsidian|Gaido", "noyauGlace": "Scale|Akaynu", "acierNoir": "Magma"}
 const term=x=>Object.hasOwn(terms,x)?terms[x]:x
 const recipe=x=>x.replace(/[A-Za-z]+(?= ×)/g,v=>materials[v]||v)
 for(let [i,c] of D.catalog.entries()){
  c.title=term(c.title);c.headers=c.headers.map(term)
  c.rows=c.rows.map(row=>{
   if(i===0){row[1]=attacks[row[1]];row[2]=types[row[2]]}
   if(i===1||i===3)row[row.length-1]=recipe(row.at(-1))
   return row.map(x=>typeof x==='string'?term(x):x)
  })
 }
 for(const o of D.swords)if(o.forge)o.forge=recipe(o.forge)
 for(const o of D.fruits)for(const m of o.moves){m.area=term(m.area);m.distance=term(m.distance)}
 document.querySelector('#menu').setAttribute('aria-label','Menu')
 document.querySelector('header .find').setAttribute('aria-label','Search')
 document.querySelector('#query').placeholder='Fruit, move, boss, equipment…'
 document.querySelector('#query').setAttribute('aria-label','Search the wiki')
 document.querySelector('#close').setAttribute('aria-label','Close')
 document.querySelector('footer').innerHTML='Fruit Atlas · Unofficial wiki for Grow a Fruit to Fight! <a href="#about">Sources and methods</a>'
}
'use strict'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)],esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),txt=x=>String(x??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),slug=x=>txt(x).replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')
const fmt=(x,n=3)=>x==null?'—':Number(x).toLocaleString((EN?"en-US":'cs-CZ'),{maximumFractionDigits:n}),pct=x=>x==null?'—':fmt(x*100,5)+' %',mult=x=>x==null?'—':fmt(x)+'×',duration=x=>x==null?'—':x===0?(EN?"No timer":'Bez časovače'):[[3600,'h'],[60,'min'],[1,'s']].map(([n,k],i)=>{let a=Math.floor(x/n)%(i?60:1e10);return a?a+' '+k:''}).filter(Boolean).join(' '),sum=a=>a.reduce((s,v)=>s+v,0)
const sections={fruits:(EN?"Fruits":'Ovoce'),gear:(EN?"Equipment":'Vybavení'),swords:(EN?"Swords":'Meče'),shells:(EN?"Shells":'Shelly'),mutations:(EN?"Mutations":'Mutace'),boss:(EN?"Bosses":'Bossové'),styles:(EN?"Fighting styles":'Bojové styly'),races:(EN?"Races":'Rasy'),items:(EN?"Items":'Předměty'),quests:(EN?"Quests":'Questy'),tables:(EN?"Guides":'Průvodce'),rank:'Tier list',compare:(EN?"Compare":'Porovnání'),build:'Build planner',calc:(EN?"Calculators":'Kalkulačky'),saved:(EN?"My collection":'Moje sbírka'),about:(EN?"About":'O wiki')}
const slots={Hats:(EN?"Head":'Hlava'),Backs:(EN?"Back":'Záda'),Faces:(EN?"Face":'Obličej'),Glasses:(EN?"Glasses":'Brýle'),Necks:(EN?"Neck":'Krk'),Shirts:(EN?"Armor":'Brnění'),Tails:(EN?"Tail":'Ocas')},stats={fruit:(EN?"Fruits":'Ovoce'),epee:(EN?"Swords":'Meče'),combat:(EN?"Melee":'Boj zblízka'),vie:'HP',resistance:(EN?"Resistance":'Odolnost'),vitesse:(EN?"Speed":'Rychlost'),xp:'XP',regen:(EN?"Regeneration":'Regenerace')},dash={rush:(EN?"Rush":'Výpad'),blink:'Teleport',glisse:(EN?"Slide":'Skluz'),bond:(EN?"Jump":'Skok')},rar=r=>D.rarities.find(a=>a.fr===r)?.name||r||(EN?"Not listed":'Neuvedeno')
const colors=['#68edc6','#bb9671','#ad65ff','#ff823c','#ff5533','#498fff','#ff78b6','#f4ac52','#c986ff','#c6d6ee','#ebaf42','#ff7233','#56cfff','#ffda44','#98ed28','#fb8eff','#ff72ab','#b8aed8','#388cff','#a33eff','#f34837','#ff639e','#7797ff','#fbc129','#40d4ff','#cc6bff','#5babff','#94b0cf','#eaa636','#b8bcff','#ff425d','#a251ff','#fff083','#a35aff','#ffbd3c','#ffc232','#ffb33a','#ff7e33','#88dc54','#cd8852','#fc9db7','#fb3552','#aaaaff','#ffb22f','#65ddff','#b44aff','#28c5ff','#e83852','#ff653a']
const all=[],by={},cats=Object.keys(sections).slice(0,10),featured=[20,33,37,12,34,11,2,13,16,5,45,38,19,44,35,3,36,25,46,41]
for(let k of cats) D[k].forEach((o,i)=>{
 o.kind=k;o.id=k+'/'+slug(o.name);o.tint=k=='fruits'?colors[i]:colors[(i*7+Math.floor(i/7))%49];if(by[o.id])o.id+='-'+i
 if(k=='fruits'){o.type=dash[o.dash?.type]||'Awakened';o.order=featured.includes(i)?featured.indexOf(i):i+50}
 else o.type=slots[o.slot]|| (o.rarity?rar(o.rarity):k=='boss'?'Lv. '+o.niveau:sections[k])
 o.keywords=txt([o.name,sections[k],o.type,o.source,o.npc,o.desc,o.titre,o.moves?.map(m=>m.name).join(' '),Object.keys(o.bonus||{}).map(a=>stats[a]).join(' ')].join(' '))
 all.push(o);by[o.id]=o
})
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem('atlas-'+k))??f}catch{return f}},write=(k,v)=>{try{localStorage.setItem('atlas-'+k,JSON.stringify(v))}catch{notify((EN?"Storage is unavailable in this browser.":'Ukládání v tomto prohlížeči není dostupné.'))}}
let saved=new Set(read('saved',[]).filter(x=>by[x])),layout=read('layout','grid'),current='fruits',filters={},query='',selected=null
const page=$('#page'),option=(v,s,sel)=>'<option value="'+esc(v)+'" '+(String(v)===String(sel)?'selected':'')+'>'+esc(s)+'</option>',options=(a,s)=>a.map((p,i)=>Array.isArray(p)?option(p[0],p[1],s):option(i,p,s)).join('')
const panel=(title,body)=>'<section class="panel">'+(title?'<h3>'+title+'</h3>':'')+body+'</section>',note=t=>'<p class="note">'+t+'</p>',link=(url,t)=>'<a class="link" href="#'+url+'">'+esc(t)+'</a>',button=(action,title,cl='')=>'<button class="'+cl+'" data-act="'+action+'">'+title+'</button>',stat=a=>'<div class="statgrid">'+a.map(([name,value])=>'<div class="stat"><small>'+esc(name)+'</small><b>'+esc(value??'—')+'</b></div>').join('')+'</div>',pill=t=>'<span class="pill">'+esc(t)+'</span>'
function table(h,r){return '<div class="scroll"><table><thead><tr>'+h.map(s=>'<th>'+esc(s)+'</th>').join('')+'</tr></thead><tbody>'+r.map(row=>'<tr>'+row.map(v=>'<td class="'+(String(v).length>65?'long':'')+'">'+(v?.html??esc(v??'—'))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
function art(o){
 let path=images[o.id]||images[o.icone?.split('//')[1]]
 const xs=[0,186,362,540,718,903,1079,1254],ys=[0,185,360,536,710,885,1060,1254],i=o.index%7,j=Math.floor(o.index/7),w=xs[i+1]-xs[i],h=ys[j+1]-ys[j]
 let base=o.kind==='fruits'?'<span class="sprite" style="background-size:'+125400/w+'% '+125400/h+'%;--x:'+xs[i]*100/(1254-w)+'%;--y:'+ys[j]*100/(1254-h)+'%"></span>' :'<span class="art" style="--c:'+o.tint+'">'+I(o.slot||o.kind)+'</span>'
 return path?'<img src="'+esc(path)+'" alt="" class="custom">'+base:base
}
document.addEventListener('error',e=>{if(e.target.classList?.contains('custom'))e.target.remove()},true)
function visual(o){return '<div class="illustration" style="--c:'+o.tint+'">'+art(o)+'</div>'}
function mark(o,full=false){const ok=saved.has(o.id),text=ok?(EN?"Remove from collection":'Odebrat ze sbírky'):(EN?"Add to collection":'Přidat do sbírky');return '<button class="'+(full?'':'mark bare ')+(ok?' saved':'')+'" aria-pressed="'+ok+'" aria-label="'+text+' · '+esc(o.name)+'" title="'+text+'" data-save="'+o.id+'">'+I('saved')+(full?text:'')+'</button>'}
function mini(o,s=''){return '<a class="mini" href="#'+o.id+'">'+art(o)+esc(o.name)+(s?'<small>'+esc(s)+'</small>':'')+'</a>'}
const bonusText=o=>Object.entries(o.bonus||{}).map(([k,v])=>'+'+pct(v)+' '+stats[k]).join(' · ')
function card(o){
 let tag='',info='',chip=''
 switch(o.kind){
 case 'fruits':tag=o.type;info=o.moves.length+(EN?" attacks":' útoky');chip=o.mult?I('swords')+mult(o.mult):'';break
 case 'gear':chip=rar(o.rarity);tag=slots[o.slot];info=bonusText(o);break
 case 'boss':chip=o.type;tag='Respawn';info=duration(o.reapparition);break
 case 'swords':chip=o.rarity||'';tag=o.moves.length+(EN?" attacks":' útoky');info='M1 · 7 × 7 × 7';break
 case 'styles':tag='M1';info=o.box;break
 case 'races':chip=pct(o.chance/100);tag=o.rarity;info='V1 / V2';break
 case 'shells':chip=duration(o.time);tag=o.type;info='Luck '+fmt(o.luck);break
 case 'mutations':chip=mult(o.damage);tag=(EN?"Income ":'Příjem ')+mult(o.income);info=pct(o.prob);break
 case 'quests':tag=o.npc;chip='Lv. '+o.level;break
 default:tag=o.type
 }
 return '<article style="--c:'+o.tint+'" class="card"><a href="#'+o.id+'">'+visual(o)+'<div class="caption"><strong>'+esc(o.name)+'</strong><div class="meta"><span class="tag"><i class="dot"></i>'+esc(tag)+'</span>'+(info?' · '+esc(info):'')+'</div></div>'+(chip?'<span class="chip">'+chip+'</span>':'')+'</a>'+mark(o)+'</article>'
}
const title=(t,n)=>'<div class="flex"><h2>'+esc(t)+'</h2>'+(n!=null?'<span class="count">'+n+'</span>':'')+'</div>'
function nav(){
 $('nav').innerHTML=Object.entries(sections).map(([k,v],i)=>(i==0?(EN?"<h4>Database</h4>":'<h4>Databáze</h4>'):i==11?(EN?"<h4>Tools</h4>":'<h4>Nástroje</h4>'):i==15?(EN?"<h4>Personal</h4>":'<h4>Osobní</h4>'):'')+'<a href="#'+k+'" class="'+(current===k?'active':'')+'">'+I(k)+v+(k==='saved'?'<small>'+saved.size+'</small>':'')+'</a>').join('')
}
function heading(t,body=''){return '<div class="heading">'+title(t)+body+'</div>'}
function catalog(){
 const k=current,arr=k==='saved'?[...saved].map(id=>by[id]):D[k],cfg=filters[k]??={by:'',sort:'',local:''}
 const active=k=='fruits',types=[...new Set(arr.map(o=>k==='saved'?sections[o.kind]:o.type))],byType=types.length>1&&types.length<20
 const choices=[['',(EN?"Default":'Výchozí')],['az',(EN?"Name A–Z":'Název A–Z')],...({fruits:[['mult','Damage ×'],['aoe',(EN?"AoE count":'Počet AoE')],['chance',(EN?"Drop parameter":'Hodnota dropu')],['cd',(EN?"Shortest CD":'Nejkratší CD')]],gear:[...Object.entries(stats),['drop',(EN?"Drop chance":'Šance na drop')]],boss:[['niveau',(EN?"Highest level":'Nejvyšší level')],['xpMult','XP bonus']],swords:[['cd',(EN?"Shortest CD":'Nejkratší CD')]],shells:[['luck',(EN?"Highest luck":'Nejvyšší luck')],['time',(EN?"Opening time":'Čas otevření')]],mutations:[['damage','Damage ×'],['income',(EN?"Income":'Příjem')]],races:[['chance',(EN?"Chance":'Šance')]],quests:[['level','Level']]}[k]||[])]
 const ctl='<div class="tools">'+(byType?(EN?"<select id=\"type\" aria-label=\"Category filter\">":'<select id="type" aria-label="Filtr kategorie">')+options([['',active?(EN?"Dash type":'Typ dashe'):k=='gear'?(EN?"All slots":'Všechny sloty'):(EN?"All types":'Všechny typy')],...types.map(t=>[t,t])],cfg.by)+'</select>':'')+(EN?"<select id=\"sort\" aria-label=\"Sort by\">":'<select id="sort" aria-label="Řazení">')+options(choices,cfg.sort)+'</select><div class="switch">'+['grid','list'].map(l=>'<button class="bare '+(layout==l?'active':'')+'" data-act="'+l+'" aria-label="'+(l=='grid'?(EN?"Grid":'Mřížka'):(EN?"List":'Seznam'))+'">'+I(l)+'</button>').join('')+'</div></div>'
 page.innerHTML='<div class="heading">'+title(sections[k],arr.length)+ctl+'</div>'+(!active?(EN?"<input id=\"local\" class=\"filter\" placeholder=\"Filter this category…\" value=\"":'<input id="local" class="filter" placeholder="Filtrovat v kategorii…" value="')+esc(cfg.local)+(EN?"\" aria-label=\"Filter category\">":'" aria-label="Filtrovat kategorii">'):'')+'<div id="cards" class="grid '+layout+'"></div>'+note(({fruits:(EN?"Crossed swords indicate a listed damage multiplier. Movement refers to the dash type. Missing values do not mean zero.":'Ikona mečů označuje explicitní násobič poškození. Typ pohybu vychází z dashe. Chybějící násobič není nula.'),gear:(EN?"Equipment bonuses add up. Each resistance bonus applies to the remaining damage.":'Bonusy z vybavení se sčítají. Odolnost se počítá postupně ze zbývajícího poškození.'),boss:(EN?"Levels and rewards come from BossConfig. Other game modes may use different values.":'Levely a odměny odpovídají údajům z BossConfig. Režimy hry mohou mít jiné hodnoty.'),saved:(EN?"Your collection is saved in this browser only.":'Sbírka se ukládá jen v tomto prohlížeči.'),shells:(EN?"Time indicates how long the shell takes to open. Luck comes from the game configuration.":'Čas ukazuje délku otevření. Luck je hodnota v konfiguraci.')})[k]||'')
 function redraw(){
  let a=arr.filter(o=>(!byType||!cfg.by||(k==='saved'?sections[o.kind]:o.type)==cfg.by)&&o.keywords.includes(txt(cfg.local)))
  let s=cfg.sort
  const score=o=>s==='cd'?-Math.min(...o.moves.map(m=>m.cd)):s==='level'?-parseFloat(o.level):s==='time'?-o.time:Number(o.bonus?.[s]??o[s]??-1)
  if(s==='az')a.sort((a,b)=>a.name.localeCompare(b.name));else if(s)a.sort((a,b)=>score(b)-score(a));else if(active)a.sort((a,b)=>a.order-b.order)
  $('.count').textContent=a.length;$('#cards').innerHTML=a.map(card).join('')||'<div class="empty">'+(k==='saved'&&!arr.length?(EN?"Bookmark a card to add your first item.":'Kliknutím na záložku na kartě přidáš první položku.'):(EN?"Nothing matches this filter.":'Filtru neodpovídá žádná položka.'))+'</div>'
 }
 if($('#type'))$('#type').onchange=e=>{cfg.by=e.target.value;redraw()}
 if($('#local'))$('#local').oninput=e=>{cfg.local=e.target.value;redraw()}
 $('#sort').onchange=e=>{cfg.sort=e.target.value;redraw()};redraw()
}
function move(m,i){
 let badges=[m.maitrise&&'Mastery '+m.maitrise,m.mult&&mult(m.mult),m.coups&&(EN?"Hits · ":'Zásahy · ')+m.coups,m.portee&&(EN?"Range ":'Dosah ')+m.portee,m.distance&&m.distance!=(EN?"Not listed":'Neuvedeno')&&m.distance,m.gel&&'Freeze '+fmt(m.gel)+' s',m.etourdi&&'Stun '+fmt(m.etourdi)+' s',m.area===(EN?"Possible AoE":'Možné AoE')&&m.area,m.multFin&&(EN?"Finisher ":'Závěr ')+mult(m.multFin)]
 return '<div class="move"><div class="between"><strong>'+esc(m.name)+'</strong><span class="time">'+fmt(m.cd)+' s</span></div><div class="meta">'+badges.filter(Boolean).map(pill).join('')+'</div>'+(m.desc?'<p>'+esc(m.desc)+'</p>':'')+(m.variants||[]).filter(v=>v.mult).map(v=>note((EN?"Additional phase · ":'Další fáze · ')+mult(v.mult)+(v.portee?(EN?" · range ":' · dosah ')+v.portee:''))).join('')+'</div>'
}
function related(a){return '<div class="group">'+a.map(o=>mini(o,o.drop?pct(o.drop):'')).join('')+'</div>'}
const bossOf=g=>D.boss.find(b=>txt(g.source).includes(txt(b.name)))
function detail(o){
 const k=o.kind
 let desc='',data=[],body='',buttons=''
 if(k=='fruits'){
 data=[['Damage',mult(o.mult)],[(EN?"Drop parameter":'Hodnota dropu'),o.chance?fmt(o.chance):(EN?"Not listed":'Neuvedena')],[(EN?"Rarity":'Rarita'),o.awakened?'Supreme':(EN?"Unverified":'Neověřena')],[(EN?"Movement":'Pohyb'),o.type],[(EN?"Dash distance":'Vzdálenost dashe'),o.dash?mult(o.dash.dist??1)+(EN?" base":' základ'):'—'],[(EN?"Jumps":'Počet skoků'),o.dash?(o.dash.sauts||1):'—'],[(EN?"Price":'Cena'),o.price?fmt(o.price):(EN?"Based on rarity":'Dle rarity')]]
 desc=o.awakened?(EN?"Awakened form of Flame.":'Probuzená varianta Flame.'):o.passive||''
 buttons=button('use',(EN?"Use in build":'Použít v buildu'),'primary')+button('vs',(EN?"Compare":'Porovnat'))
 body=note((EN?"CHANCE_FRUIT is a roll parameter. The exact odds depend on other rules. Distances come from move descriptions. Actual hitboxes are unknown.":'CHANCE_FRUIT je parametr losování. Přesná šance závisí na dalších pravidlech. Uvedené vzdálenosti jsou z popisů útoků, skutečný hitbox neznáme.'))+panel((EN?"Moves and cooldowns":'Schopnosti a cooldowny'),o.moves.map(move).join(''))+panel((EN?"Mutations for ":'Mutace pro ')+esc(o.name),table([(EN?"Mutations":'Mutace'),(EN?"Chance¹":'Šance¹'),(EN?"Income":'Příjem'),(EN?"Mutation damage":'Damage mutace'),(EN?"Combined²":'Spolu²')],D.mutations.map(m=>[{html:link(m.id,m.name)},pct(m.prob),mult(m.income),mult(m.damage),o.mult?mult(o.mult*m.damage):'—']))+note((EN?"¹ Outside events, rolled from rarest to most common. ² Fruit and mutation multipliers multiplied together, excluding other bonuses.":'¹ Bez eventu, v pořadí od nejvzácnější mutace. ² Model součinu násobičů ovoce a mutace, bez dalších bonusů.')))+panel((EN?"Recommended damage build":'Doporučený build na damage'),note((EN?"Highest fruit bonus in each slot. Oni V2 has the highest base damage bonus among the listed races.":'Nejvyšší bonus na ovoce v každém slotu. Pro přímé poškození má z uvedených ras nejvyšší základní bonus Oni V2.'))+related(best('fruit'))+button('bestfruit',(EN?"Apply this build":'Sestavit tento build'),'primary'))+panel((EN?"Tier rankings":'Pořadí v tier listech'),'<div class="tabs">'+Object.entries(modes).slice(0,6).map(([id,m])=>'<a class="tab" href="#rank/'+id+'">'+m.title+' · '+grade(o,id)+'</a>').join('')+note((EN?"Estimated from move descriptions and cooldowns. See each ranking for details.":'Orientační hodnocení podle popisů a cooldownů. Podrobnosti najdeš v jednotlivých žebříčcích.')))
 }else if(k=='gear'){
 data=[['Slot',o.type],[(EN?"Rarity":'Rarita'),o.rarity],['Drop',pct(o.drop)],...Object.entries(o.bonus).map(([k,v])=>[stats[k],'+'+pct(v)])];desc=o.lore;buttons=button('equip',(EN?"Equip in build":'Nasadit do buildu'),'primary')
 const b=bossOf(o);body=panel((EN?"How to obtain":'Získání'),esc(o.source)+(b?'<p>'+link(b.id,(EN?"Boss details · ":'Detail bosse · ')+b.name)+'</p>':'')+(o.drop?dropBox(o.drop):''))+panel((EN?"Other gear in this slot":'Další vybavení ve slotu'),related(D.gear.filter(a=>a.slot===o.slot&&a!==o)))
 }else if(k=='boss'){
 desc=o.titre;data=[['Level',o.niveau],['HP',mult(o.vieMult)],[(EN?"Damage":'Poškození'),mult(o.degatsMult)],['Respawn',duration(o.reapparition)],['XP',mult(o.xpMult)],[(EN?"Money":'Peníze'),mult(o.argentMult)]]
 let loot=D.gear.filter(g=>bossOf(g)==o).concat(D.swords.filter(s=>txt(s.source).includes(txt(o.name))))
 body=panel((EN?"Battle phases":'Fáze boje'),[o.phase2,o.phase3].map((x,i)=>x>0?'<p>'+esc(o.phases[i]||(EN?"Phase ":'Fáze ')+(i+2))+' · '+pct(x)+' HP</p>':'').join('')+(o.armurePhase3?note((EN?"Phase 3 armor · ":'Brnění ve 3. fázi · ')+pct(o.armurePhase3)):'')+(o.volDeVie?note('Lifesteal · '+pct(o.volDeVie)):''))+panel((EN?"Known rewards":'Známé odměny'),loot.length?related(loot)+loot.filter(x=>x.kind=='swords').map(x=>note(esc(x.source))).join(''):note((EN?"No specific rewards are linked to this boss in the catalog.":'U tohoto bosse nejsou v katalogu přiřazené konkrétní odměny.')))
 }else if(k==='swords'||k==='styles'){
 let s=k==='swords';desc=o.desc||o.source||'';data=s?[[(EN?"Rarity":'Rarita'),o.rarity],[(EN?"M1 hitbox":'Hitbox M1'),'7 × 7 × 7'],[(EN?"Forward offset":'Posun vpřed'),(EN?"3 studs":'3 study')],['Mastery','1–200'],[(EN?"Base":'Základ'),'5']]:[[(EN?"M1 hitbox":'Hitbox M1'),o.box],[(EN?"Attack interval":'Kadence'),fmt(o.cadence)+' s'],[(EN?"Max level":'Max. level'),100],[(EN?"M1 combo":'Kombo M1'),o.m1.join(' / ')]]
 body=(o.forge?panel((EN?"Crafting":'Výroba'),esc(o.forge)):'')+panel((EN?"Moves":'Schopnosti'),o.moves.map(move).join('')+note((EN?"M1 dimensions apply to basic attacks. Range alone does not determine the area hit. Different phases can hit different targets.":'Rozměry M1 platí pro základní útok. Dosah schopnosti neurčuje plochu zásahu. Jednotlivé fáze nemusí zasáhnout stejný cíl.')))+(s?link('calc/sword',(EN?"Calculate sword damage":'Spočítat damage meče')):note((EN?"Base 5 · bonus per level 0.012 · XP to next level = 18 + 6 × level.":'Základ 5 · bonus za úroveň 0,012 · XP do další úrovně = 18 + 6 × level.')))
 }else if(k=='shells'){
 data=[[(EN?"Rarity":'Rarita'),rar(o.rarity)],['Luck',fmt(o.luck)],[(EN?"Opening time":'Doba otevření'),duration(o.time)]]
 body=note((o.conditional?(EN?"This shell is only available under certain conditions. ":'Dostupnost tohoto shellu je podmíněná. '):'')+(EN?"The data does not specify the odds of each fruit from this shell.":'Konkrétní šance na jednotlivé plody z tohoto shellu není v podkladech uvedená.'))+panel((EN?"Same rarity":'Podobná rarita'),related(D.shells.filter(s=>s!==o&&s.rarity===o.rarity))||(EN?"No other shell has this rarity.":'V této raritě není další shell.'))+link('calc/luck',(EN?"Calculate Fruit Luck":'Vypočítat Fruit Luck'))
 }else if(k=='mutations'){
 let w=D.catalog[9].rows.find(r=>r[1]==o.name);data=[[(EN?"Income":'Příjem'),mult(o.income)],[(EN?"Damage":'Poškození'),mult(o.damage)],[(EN?"Base":'Základ'),(EN?"1 in ":'1 ku ')+fmt(o.chance)],[(EN?"Effective chance":'Výsledná šance'),pct(o.prob)],[(EN?"Weather":'Počasí'),w?.[0]]]
 body=panel((EN?"Chance outside events":'Šance bez eventu'),note((EN?"The game rolls mutations from rarest to most common. This accounts for all rarer rolls failing.":'Hra zkouší mutace postupně od nejvzácnější. Započítáváme i šanci, že žádná vzácnější mutace nepadne.'))+dropBox(o.prob));buttons=button('mutation',(EN?"Use in build":'Použít v buildu'),'primary')
 }else if(k=='races'){
 data=[[(EN?"Rarity":'Rarita'),o.rarity],[(EN?"Chance":'Šance'),pct(o.chance/100)]];body=panel('V1',esc(o.v1))+panel('V2',esc(o.v2));buttons=button('race',(EN?"Use in build":'Použít v buildu'),'primary')
 }else if(k=='quests'){data=[['Level',o.level],['NPC',o.npc]];body=panel((EN?"Steps":'Postup'),'<ol>'+o.desc.split('; ').map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>')}
 else{desc=o.desc;data=[[(EN?"Rarity":'Rarita'),rar(o.rarity)]];let qs=D.quests.filter(q=>txt(q.desc).includes(txt(o.name)));if(qs.length)body=panel((EN?"Related quests":'Související questy'),related(qs))}
 page.innerHTML='<div class="intro">'+visual(o)+'<div><h1>'+esc(o.name)+'</h1><p class="muted">'+esc(desc)+'</p></div><div class="actions">'+buttons+mark(o,true)+'</div></div>'+stat(data)+body
 if($('#dropN'))bindDrop()
}
let samples=read('samples',{})
const modes={
dps:{title:(EN?"Measured DPS":'Měřené DPS'),desc:(EN?"Best recorded single-target move for each fruit. Use the same equipment and target for every measurement. Enter results manually.":'Nejlepší naměřený útok každého ovoce na jeden cíl. Přidej vlastní měření se stejnou výbavou a stejným cílem. Hra ani web měření neposílají automaticky.'),score:o=>Math.max(0,...o.moves.map((m,i)=>{let r=samples[o.id+'_'+i];return r?r.damage/r.time:0}))||null},
mult:{title:'Damage ×',desc:(EN?"Only the fruit multiplier is ranked. Individual move damage and player stats are excluded.":'Pouze vlastní násobič plodu. Nezahrnuje sílu jednotlivých útoků ani statistiky hráče.'),score:o=>o.mult},
pvp:{title:'PvP',desc:(EN?"Estimated crowd control. Each move mentioning movement control, knockback or blindness earns one point. Add the sum of 1/CD for all four moves.":'Orientační kontrola soupeře. Za každý útok se zmínkou o omezení pohybu, odhození nebo oslepení se počítá 1 bod. Přičítá se součet 1/CD za všechny čtyři útoky.'),score:o=>o.cc+sum(o.moves.map(m=>1/m.cd))},
pve:{title:'PvE',desc:(EN?"Estimated move availability. Sum of 1/CD across all moves multiplied by the listed fruit multiplier. Excludes animation time and individual hit damage.":'Orientační dostupnost útoků v boji. Součet 1/CD všech útoků krát známý násobič. Nezohledňuje délku animace a poškození jednotlivých zásahů.'),score:o=>o.mult?o.mult*sum(o.moves.map(m=>1/m.cd)):null},
farm:{title:(EN?"AoE and farming":'AoE a farmení'),desc:(EN?"Sum of 60/CD for moves whose descriptions suggest area damage. This estimates casts per minute without animation time. Zero means insufficient evidence.":'Součet 60/CD u schopností s náznakem plošného zásahu v popisu. Vyjadřuje teoretickou dostupnost těchto schopností za minutu, bez animací. Nula znamená nedostatek indicií.'),score:o=>sum(o.moves.map(m=>m.area==(EN?"Possible AoE":'Možné AoE')?60/m.cd:0))},
boss:{title:(EN?"Bosses":'Bossové'),desc:(EN?"Long fight score. Fruit multiplier times 60 divided by the shortest cooldown. Assumes equal base damage per cast.":'Pomocné skóre pro dlouhý boj. Násobič ovoce krát 60/CD nejrychlejší schopnosti. Předpokládá stejnou základní sílu jednoho použití.'),score:o=>o.mult?o.mult*60/Math.min(...o.moves.map(m=>m.cd)):null},
gear:{title:(EN?"Equipment":'Vybavení'),desc:(EN?"Highest bonus to the selected stat across all slots.":'Nejvyšší bonus na zvolenou statistiku bez ohledu na slot.'),kind:'gear',score:o=>o.bonus[rankStat]||null},
styles:{title:(EN?"Fighting styles":'Bojové styly'),desc:(EN?"Sum of basic M1 combo multipliers divided by hit count and attack interval. Excludes end lag and effects.":'Součet koeficientů základního komba M1 dělený počtem úderů a kadencí. Bez závěrečné pauzy a efektů.'),kind:'styles',score:o=>sum(o.m1.map(Number))/o.m1.length/o.cadence},
swords:{title:(EN?"Swords":'Meče'),desc:(EN?"Base tier value for each rarity. Use the calculator to account for Damage and mastery.":'Základní hodnota tieru podle rarity. Konkrétní Damage a mastery upravují výsledek v kalkulačce.'),kind:'swords',score:o=>tiers[o.rarity]?.[0]}
}
const tiers={Common:[1,1,7.1],Uncommon:[1.6,4,6],Rare:[2.5,7,9],Epic:[4,8,20],Legendary:[6,19,42],Mythic:[9,31,55],Divine:[13,44,95],Supreme:[18,110,125],Exclusive:[24,140,160],Demonic:[33,170,180]}
let sampleFruit=20,sampleMove=0
function sampleEditor(){
 const o=D.fruits[sampleFruit],m=o.moves[sampleMove],k=o.id+'_'+sampleMove,r=samples[k]
 $('#sample').innerHTML=panel((EN?"Your measurements":'Vlastní měření'),fields(select('sf',(EN?"Fruits":'Ovoce'),names('fruits'),sampleFruit),select('smove',(EN?"Move":'Útok'),o.moves.map(m=>m.name),sampleMove),input('sd',(EN?"Total damage to target":'Celkem damage na cíl'),r?.damage||0,0),input('st',(EN?"Full cycle in seconds":'Celý cyklus v sekundách'),r?.time||m.cd,.01))+'<div class="flex">'+button('record',(EN?"Save measurement":'Uložit měření'),'primary')+(r?button('forget',(EN?"Delete measurement":'Smazat měření')):'')+'</div>'+note((EN?"Enter the total damage from all hits in one cycle. The default time is the cooldown. This browser stores one measurement per move.":'Zadej součet všech zásahů od použití do dalšího použití. Předvyplněný čas je cooldown. Každý útok má jedno uložené měření v tomto prohlížeči.'))+Object.entries(samples).map(([key,row])=>{let [id,i]=key.split('_');return '<p>'+link(id,by[id].name)+' · '+esc(by[id].moves[i].name)+' · '+fmt(row.damage/row.time)+' DPS</p>'}).join(''))
 $('#sf').onchange=()=>{sampleFruit=+val('sf');sampleMove=0;sampleEditor()}
 $('#smove').onchange=()=>{sampleMove=+val('smove');sampleEditor()}
}
let rankStat='fruit'
function grade(o,id){
 const m=modes[id],v=m.score(o);if(v==null)return '—'
 let arr=D[m.kind||'fruits'].map(m.score).filter(x=>x!=null)
 return 'SABCD'[Math.min(4,Math.floor(5*arr.filter(x=>x>v).length/arr.length))]
}
const tabs=(base,obj,sel)=>'<div class="tabs">'+Object.entries(obj).map(([k,t])=>'<a class="tab '+(k==sel?'active':'')+'" href="#'+base+'/'+k+'">'+esc(t.title||t)+'</a>').join('')+'</div>'
function rank(id){
 if(!Object.hasOwn(modes,id))id='mult'
 let m=modes[id],a=[...D[m.kind||'fruits']].sort((a,b)=>m.score(b)-m.score(a))
 page.innerHTML=heading('Tier list')+tabs('rank',modes,id)+(id==='dps'?'<div id="sample"></div>':'')+(id==='gear'?select('rankStat',(EN?"Stat":'Statistika'),Object.entries(stats),rankStat):'')+note(m.desc+(EN?" Tiers S through D split the rankings into fifths. Ties stay together. A dash means missing data. Estimated rankings do not measure actual DPS.":' Skupiny S až D jsou pětiny pořadí podle skóre. Shody zůstávají spolu. Pomlčka značí chybějící údaje. U odhadů nejde o měřená DPS.'))+['S','A','B','C','D','—'].map((g,i)=>{
 let list=a.filter(o=>grade(o,id)==g)
 return list.length?'<div class="rank"><div class="grade" style="--g:'+['#ff7e83','#ffb76a','#ffe484','#70e7ba','#79b8f5','#a5b1c6'][i]+'">'+g+'</div><div class="group">'+list.map(o=>mini(o,g=='—'?'':id=='gear'?pct(m.score(o)):id=='mult'?mult(m.score(o)):fmt(m.score(o),2))).join('')+'</div></div>':''
 }).join('')
 if(id==='dps')sampleEditor();if($('#rankStat'))$('#rankStat').onchange=e=>{rankStat=e.target.value;rank(id)}
}
const select=(key,label,a,s)=>'<label>'+esc(label)+'<select id="'+key+'">'+options(a,s)+'</select></label>',input=(id,label,v,min=0,max=1e15,step='any')=>'<label>'+esc(label)+'<input type="number" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"></label>',fields=(...s)=>'<div class="fields">'+s.join('')+'</div>',num=id=>{const el=$('#'+id);return Math.max(+el.min,Math.min(+el.max,+el.value||0))},val=id=>$('#'+id).value,names=k=>D[k].map(o=>o.name),pick=(k,id)=>D[k][+val(id)]
function dropBox(p=null){return fields(input('dropP',(EN?"Chance per attempt (%)":'Šance na pokus (%)'),p===null?4:+(100*p).toPrecision(10),0,100),input('dropN',(EN?"Attempts":'Počet pokusů'),25,1,1e18,1))+'<div id="dropOut"></div>'+note((EN?"Independent rolls with fixed odds and no guaranteed drops. For daily rewards, count eligible wins only.":'Nezávislé pokusy s konstantní šancí bez garance dropu. U denních odměn počítej jen způsobilá vítězství.'))}
function bindDrop(){
 function update(){let p=num('dropP')/100,n=Math.floor(num('dropN')),need=q=>p>=1?1:p>0?fmt(Math.ceil(Math.log1p(-q)/Math.log1p(-p))):'∞'
 $('#dropOut').innerHTML=stat([[(EN?"At least one success":'Alespoň 1 úspěch'),pct(-Math.expm1(n*Math.log1p(-p)))],[(EN?"Attempts for 50%":'Pokusů pro 50 %'),need(.5)],[(EN?"Attempts for 95%":'Pokusů pro 95 %'),need(.95)]])}
 $('#dropP').oninput=$('#dropN').oninput=update;update()
}
let build=read('build',{f:20,m:0,r:-1,v:0,rar:-1,mastery:1,base:100,points:0,h:0,k:0,gear:{},target:'fruit',hp:1000,def:0})
const best=key=>Object.keys(slots).map(s=>D.gear.filter(g=>g.slot===s&&g.bonus[key]).sort((a,b)=>b.bonus[key]-a.bonus[key])[0]).filter(Boolean)
function optimize(key){build.gear=Object.fromEntries(best(key).map(g=>[g.slot,g.id]));build.target=key;write('build',build)}
function resistance(d){return d<=500?.5*Math.sqrt(d/500):.5+.25*(d-500)/2500}
function totals(a){
 let out=Object.fromEntries(Object.keys(stats).map(k=>[k,0]))
 for(let o of a)for(let [k,v] of Object.entries(o.bonus))out[k]=k=='resistance'?1-(1-out[k])*(1-v):out[k]+v
 return out
}
function planner(){
 const b=build
 page.innerHTML=heading('Build planner',button('reset',(EN?"Reset build":'Výchozí build')))+'<div class="two">'+panel((EN?"Fruit and character":'Ovoce a postava'),fields(select('f',(EN?"Fruits":'Ovoce'),names('fruits'),b.f),select('m',(EN?"Mutations":'Mutace'),[(EN?"No mutation":'Bez mutace'),...names('mutations')],b.m),select('rar',(EN?"Rarity":'Rarita'),[[-1,(EN?"Exclude":'Nezapočítat')],...names('rarities').map((s,i)=>[i,s])],b.rar),input('mastery','Fruit mastery',b.mastery,1,200,1),select('r',(EN?"Race":'Rasa'),[[-1,(EN?"No race":'Bez rasy')],...names('races').map((s,i)=>[i,s])],b.r),select('v',(EN?"Race version":'Verze rasy'),['V1','V2'],b.v),select('h','Haki',[(EN?"Off":'Vypnuto'),...D.catalog[4].rows.map(r=>r[0])],b.h),select('k','Kaioh-Ken',[(EN?"Off":'Vypnuto'),...D.catalog[6].rows.map(r=>r[0])],b.k),input('base',(EN?"Base attack damage":'Základní damage útoku'),b.base),input('points',(EN?"Fruit stat points":'Body do ovoce'),b.points,0,3000,1),select('coeff',(EN?"Scaling per point":'Koeficient bodů'),[[0.015,(EN?"STAT_FRUIT · 1.5%":'STAT_FRUIT · 1,5 %')],[0.04,(EN?"PUISSANCE_STAT · 4%":'PUISSANCE_STAT · 4 %')]],b.coeff??0.015),input('hp',(EN?"Base HP":'Základní HP'),b.hp,1),input('def',(EN?"Defense points":'Body do obrany'),b.def,0,3000,1)))+panel((EN?"Equipment":'Vybavení'),fields(select('target',(EN?"Optimize for":'Optimalizovat pro'),Object.entries(stats),b.target),button('opt',(EN?"Find best items":'Najít nejlepší předměty'),'primary'))+fields(...Object.keys(slots).map(k=>select(k,slots[k],[['',(EN?"Unequipped":'Nevybaveno')],...D.gear.filter(o=>o.slot===k).map(o=>[o.id,o.name])],b.gear[k])))+note((EN?"Optimization replaces all seven slots. It picks the highest bonus for the chosen stat in each slot and leaves slots without a bonus empty.":'Optimalizace nahradí všech sedm slotů. Volí nejvyšší bonus pro danou statistiku v každém slotu. Slot bez bonusu nechá prázdný.')))+'</div><div id="planout"></div>'
 function calc(){
  for(let id of ['f','m','rar','mastery','r','v','h','k','base','points','coeff','hp','def','target'])b[id]=id==='target'?val(id):$('#'+id).type==='number'?num(id):+val(id)
  for(let s in slots)b.gear[s]=val(s)
  write('build',b)
  let a=Object.values(b.gear).map(id=>by[id]).filter(Boolean),g=totals(a),f=D.fruits[b.f],r=D.races[b.r]?.stats[b.v]||{},mu=D.mutations[b.m-1],ma=1+2*Math.sqrt((b.mastery-1)/199),rr=D.catalog[20].rows[b.rar]?.[1]||1
  let factors=[f.mult??1,mu?.damage??1,ma,1+g.fruit,rr,1+(b.coeff??.04)*b.points,r.degats??1,1+(parseFloat(D.catalog[4].rows[b.h-1]?.[2])||0)/100,parseFloat(D.catalog[6].rows[b.k-1]?.[1])||1],x=factors.reduce((a,v)=>a*v,1)
  let dr=1-(1-resistance(b.def))*(1-g.resistance)*(1-(r.resistance??0)),hp=b.hp*(1+g.vie)*(r.vie||1)
  $('#planout').innerHTML=panel((EN?"Damage model · ":'Model poškození · ')+esc(f.name),stat([[(EN?"Estimated damage per hit":'Odhad za zásah'),fmt(b.base*x,1)],[(EN?"Total multiplier":'Celkový násobič'),mult(x)],[(EN?"Damage reduction":'Redukce damage'),pct(dr)],[(EN?"Effective HP":'Efektivní HP'),fmt(hp/(1-dr),1)]])+note((EN?"Fruit × mutation × mastery × equipment × rarity × stat × race × Haki × Kaioh-Ken":'Ovoce × mutace × mastery × výbava × rarita × stat × rasa × Haki × Kaioh-Ken'))+'<p class="mint">'+factors.map(n=>fmt(n)).join(' × ')+'</p>'+note((f.mult==null?(EN?"No multiplier is listed for this fruit. The model uses 1×. ":'U tohoto ovoce chybí násobič, model používá 1×. '):'')+(EN?"Combining bonuses across systems is an estimate. The default 4% per point follows the fruit stat description. You can also try the STAT_FRUIT constant of 1.5%. Defense and resistance apply sequentially. Effective HP excludes healing, conditional effects and Kaioh-Ken health drain.":'Součin bonusů z různých systémů je odhad. Výchozí 4 % za bod odpovídají popisu statu ovoce. Pro srovnání lze zvolit také konstantu STAT_FRUIT 1,5 %. Obrana a odolnosti se uplatňují postupně. Efektivní HP nezahrnuje léčení, podmíněné efekty a ztráty HP při Kaioh-Ken.'))+related([f,...a]))+panel((EN?"Equipment bonuses only":'Bonusy samotné výbavy'),stat(Object.entries(g).map(([k,v])=>[stats[k],pct(v)])))
 }
 page.oninput=calc;calc()
}
const calculations={drop:'Drop chance',area:(EN?"AoE and DPS":'AoE a DPS'),sword:(EN?"Swords":'Meče'),farm:(EN?"Income":'Příjem'),def:(EN?"Defense and HP":'Obrana a HP'),luck:(EN?"Luck and mastery":'Luck a mastery')}
function calculators(id){
 if(!Object.hasOwn(calculations,id))id='drop'
 let html='',run=()=>'',desc=''
 if(id=='drop')html=dropBox()
 if(id=='area'){
  html=fields(input('one',(EN?"Single-target damage":'Damage na jeden cíl'),5000),input('sec',(EN?"Cycle time (s)":'Délka cyklu (s)'),5,.01),input('area',(EN?"AoE damage per target":'AoE na jeden cíl'),2000),input('asec',(EN?"AoE cycle time (s)":'Délka AoE cyklu (s)'),5,.01),input('targets',(EN?"Targets hit":'Zasažené cíle'),3,1,1000,1),input('cap',(EN?"AoE target cap":'Limit cílů AoE'),10,1,1000,1))
  run=()=>{let a=num('one')/num('sec'),b=num('area')/num('asec'),n=Math.floor(Math.min(num('cap'),num('targets'))),u=b?Math.floor(a/b)+1:Infinity;return stat([[(EN?"Single-target DPS":'Jeden cíl · DPS'),fmt(a)],[(EN?"Total AoE DPS":'Celkem AoE · DPS'),fmt(b*n)],[(EN?"AoE wins at":'AoE vyhraje od'),u<=num('cap')?u+(EN?" targets":' cílů'):(EN?"Unreachable":'Nedosažitelné')],[(EN?"Targets struck":'Zásahů na cíle'),n]])}
  desc=(EN?"Enter total damage per cast including repeated hits and the time between casts. Include animations. Assumes every hit lands and no damage is wasted on overkill.":'Zadej celkový damage za jedno použití včetně opakovaných zásahů a čas mezi dvěma použitími. Započítej animace. Model předpokládá plné zásahy bez přebytečného poškození.')
 }
 if(id=='sword'){
  html=fields(select('tier',(EN?"Rarity":'Rarita'),Object.keys(tiers),4),input('pow',(EN?"Damage stat":'Hodnota Damage'),30),input('sm','Mastery',100,1,200,1),input('scale',(EN?"Input coefficient":'Vstupní koeficient'),1,1),input('skill',(EN?"Move multiplier":'Násobič schopnosti'),1))
  run=()=>{let i=+val('tier'),[base,min,max]=Object.values(tiers)[i],t=Math.min(i===8?1.75:1,Math.max(0,(num('pow')-min)/(max-min))),tier=base*(.85+.30*t),m=1+Math.sqrt((num('sm')-1)/199),a=5*(1+.05*(tier-1)+(num('scale')-1)*tier)*m;return stat([[(EN?"Damage range":'Rozmezí Damage'),min+' – '+max],['Tier',fmt(tier)],['Mastery',mult(m)],[(EN?"Basic hit":'Základní úder'),fmt(a)],[(EN?"Move hit":'Úder schopnosti'),fmt(a*num('skill'))]])}
  desc=(EN?"EpeeConfig uses a base of 5. Enter the input coefficient manually because its source is unknown. Move damage assumes one hit against zero defense.":'EpeeConfig používá základ 5. Původ vstupního koeficientu nelze potvrdit, proto ho zadáváš ručně. Výsledek schopnosti je model jednoho zásahu bez obrany.')
 }
 if(id=='farm'){
  html=fields(select('rar',(EN?"Rarity":'Rarita'),names('rarities'),4),select('mu',(EN?"Mutations":'Mutace'),[(EN?"No mutation":'Bez mutace'),...names('mutations')],0),select('tree',(EN?"Tree":'Strom'),names('trees'),0),input('hours',(EN?"Hours online":'Hodiny online'),1,0,8760))
  run=()=>{let v=pick('rarities','rar').income*(D.mutations[+val('mu')-1]?.income||1)*pick('trees','tree').capacity;return stat([[(EN?"Per second":'Za sekundu'),fmt(v)],[(EN?"Per hour":'Za hodinu'),fmt(v*3600)],[(EN?"Period total":'Za zvolené období'),fmt(v*3600*num('hours'))],[(EN?"Growth time":'Růst'),duration(pick('rarities','rar').time)]])}
  desc=(EN?"Assumes a full tree with the same rarity and mutation in every slot, no downtime and no additional bonuses.":'Odhad pro plně obsazený strom se stejnou raritou a mutací ve všech slotech, bez výpadků a dalších bonusů.')
 }
 if(id=='def'){
  html=fields(input('hp','HP',1000,1),input('def',(EN?"Defense":'Obrana'),500,0,3000,1),input('res',(EN?"Equipment resistance (%)":'Odolnost výbavy (%)'),20,0,99.99))
  run=()=>{let d=resistance(num('def')),v=(1-d)*(1-num('res')/100);return stat([[(EN?"Defense":'Obrana'),pct(d)],[(EN?"Total reduction":'Redukce celkem'),pct(1-v)],[(EN?"Effective HP":'Efektivní HP'),fmt(num('hp')/v)]])}
  desc=(EN?"Defense scales with the square root up to 500 points, then linearly to 75%. Equipment resistance applies to the remaining damage.":'Do 500 bodů roste obrana podle odmocniny, pak lineárně až na 75 %. Model počítá odolnost vybavení ze zbývajícího poškození.')
 }
 if(id=='luck'){
  html=fields(input('luck',(EN?"Luck level":'Level Luck'),100,0,5000,1),input('mastery','Mastery',100,1,200,1))
  run=()=>{let l=Math.floor(num('luck')),m=Math.sqrt((num('mastery')-1)/199);return stat([['Luck',fmt(1+l+5*Math.floor(l/5))],[(EN?"Next upgrade":'Další upgrade'),l===5000?'Maximum':fmt(Math.floor(25*(l+1)**1.75))],['Fruit mastery',mult(1+2*m)],['Sword mastery',mult(1+m)]])}
 }
 page.innerHTML=heading((EN?"Calculators":'Kalkulačky'))+tabs('calc',calculations,id)+panel(calculations[id],html+'<div id="out"></div>'+note(desc))
 if(id==='drop')bindDrop();else{page.oninput=()=>$('#out').innerHTML=run();page.oninput()}
}
let pair=[20,37]
function compare(){
 page.innerHTML=heading((EN?"Compare fruits":'Porovnání ovoce'))+fields(...pair.map((v,i)=>select('pick'+i,(EN?"Fruits ":'Ovoce ')+(i+1),names('fruits'),v)))+'<div id="duel"></div>'
 function draw(){
  pair=[+val('pick0'),+val('pick1')]
  let a=pair.map(i=>D.fruits[i])
  $('#duel').innerHTML=table([(EN?"Parameter":'Parametr'),...a.map(f=>f.name)],[[(EN?"Details":'Detail'),...a.map(o=>({html:mini(o)}))],['Damage ×',...a.map(f=>mult(f.mult))],[(EN?"Movement":'Pohyb'),...a.map(f=>f.type)],[(EN?"Drop parameter":'Hodnota dropu'),...a.map(f=>fmt(f.chance))],[(EN?"Possible AoE":'Možné AoE'),...a.map(f=>f.aoe+' / 4')],...Object.entries(modes).slice(0,5).map(([k,m])=>[m.title+' · tier',...a.map(f=>grade(f,k))]),...[0,1,2,3].map(i=>[(EN?"Move ":'Útok ')+(i+1),...a.map(f=>f.moves[i].name+' · '+fmt(f.moves[i].cd)+' s')])])+note((EN?"AoE effects and tiers are estimated from descriptions. A dash indicates missing data.":'Plošné efekty a tier list vycházejí z odhadu podle popisu. Pomlčka znamená chybějící údaje.'))+'<div class="two">'+a.map(o=>panel(o.name,o.moves.map(move).join(''))).join('')+'</div>'
 }
 page.onchange=draw;draw()
}
function guides(id){
 let i=Number.isInteger(+id)&&D.catalog[+id]?+id:13,t=D.catalog[i]
 page.innerHTML=heading((EN?"Guides":'Průvodce'))+fields(select('guide',(EN?"Table":'Tabulka'),D.catalog.map(t=>t.title),i),(EN?"<label>Search this table<input id=\"filter\" placeholder=\"Name, level, effect…\"></label>":'<label>Hledat v tabulce<input id="filter" placeholder="Název, level, efekt…"></label>'))+'<section class="panel"><h3>'+esc(t.title)+'</h3><div id="rows"></div></section>'+note(({0:(EN?"These dimensions apply to enemy attacks.":'Rozměry patří útokům nepřátel.'),9:(EN?"Chance values are weather parameters. The final mutation odds may differ.":'Hodnoty chance jsou parametry konfigurace počasí. Nevyjadřují konečnou šanci získat mutaci.'),13:(EN?"Every fifth floor has a boss. Totals assume a run from floor one without bonuses.":'Každé páté patro má bosse. Součet počítá průchod od prvního patra bez bonusů.'),20:(EN?"Each fruit can modify the base dash distance. Prices come from the supplied data.":'Základní délku dashe ovlivňuje konkrétní ovoce. Ceny jsou z dodaného configu.'),23:(EN?"Range and possible AoE are based on move descriptions. Numbers may refer to different phases.":'Dosah i možné AoE vycházejí z textů schopností. Čísla mohou popisovat různé fáze.')})[i]||'')
 $('#guide').onchange=e=>location.hash='tables/'+e.target.value
 function draw(){let r=t.rows.filter(row=>txt(row.join(' ')).includes(txt(val('filter'))));$('#rows').innerHTML=r.length?table(t.headers,r):note((EN?"No matches.":'Žádná shoda.'))}
 $('#filter').oninput=draw;draw()
}
function about(){page.innerHTML=heading((EN?"About":'O wiki'))+panel('Fruit Atlas', (EN?"<p>Unofficial Grow a Fruit to Fight! wiki based on supplied game configurations and Fruit Atlas 0.2. The data is a December 2026 snapshot with no live connection to the game.</p><p>Move names and descriptions follow the English game text. The fruit artwork and landscape were created for this wiki. Other categories use symbols by type.</p>":'<p>Neoficiální wiki hry Grow a Fruit to Fight! Vychází z poskytnutých herních konfigurací a z předchozího vydání Fruit Atlas 0.2. Jde o snímek dat z prosince 2026. Web nemá živé spojení se hrou.</p><p>Názvy a popisy schopností zachovávají angličtinu ze hry. Ikony ovoce a krajina jsou původní ilustrace vytvořené pro tento web. U ostatních kategorií používáme symboly podle typu.</p>'))+panel((EN?"How to read the stats":'Jak číst statistiky'),(EN?"<p>FruitConfig lists 48 base fruits and Awakened Flame. Only explicit multipliers are shown. Price and drop parameters alone cannot establish rarity. Movement is the dash type from DashConfig.</p><p>HuntConfig and MutationsConfig cover luck, opening time, trees, bonuses and mutation roll order. Equipment percentages come from CosmetiquesConfig. Unreported drop chances are left blank.</p><p>EpeeConfig and StylesConfig give basic attack dimensions. Movement and effect radius may differ from actual hitboxes. Tier lists are estimates. Combined calculations help compare builds and may differ from server results.</p>":'<p>FruitConfig uvádí 48 základních plodů a Awakened Flame. Násobič je uveden pouze tam, kde je přímo zapsaný. Raritu běžného plodu nelze bezpečně odvodit z ceny ani hodnoty dropu. U pohybu jde o typ dashe podle DashConfig.</p><p>HuntConfig a MutationsConfig popisují štěstí, čas otevření, stromy, bonusy i pořadí losování mutací. Procenta u vybavení vycházejí z CosmetiquesConfig. U předmětů bez zdokumentované šance ji nedopočítáváme.</p><p>EpeeConfig a StylesConfig uvádějí rozměry běžných útoků. Popis pohybu nebo poloměr efektu schopnosti nemusí odpovídat zásahové oblasti. Tier list je orientační. Kombinované výpočty slouží k porovnání buildů a nepředpovídají přesný výsledek na serveru.</p>'))+panel((EN?"Controls":'Ovládání'),(EN?"<p>Press Ctrl + K or / to search. Bookmark an item to add it to your collection. Your collection and build stay in this browser on this site.</p>":'<p>Ctrl + K nebo / otevře vyhledávání. Záložka uloží položku do sbírky. Sbírka a build zůstávají jen v tomto prohlížeči na dané adrese.</p>'))}
function render(){
 let path=location.hash.slice(1)||'fruits',[k,id]=path.split('/')
 if(!Object.hasOwn(sections,k))k='fruits'
 selected=Object.hasOwn(by,path)?by[path]:null;current=k
 document.body.classList.remove('open');page.oninput=page.onchange=null
 document.title=(selected?.name||sections[k])+' · Fruit Atlas'
 nav()
 let find='<button class="search find">'+I('search')+(EN?"Search the wiki…<kbd>Ctrl K</kbd></button>":'Hledat ve wiki…<kbd>Ctrl K</kbd></button>')
 $('#top').innerHTML=k==='fruits'&&!selected?'<section class="hero"><div class="eyebrow">'+I('tables')+(EN?"Community wiki</div><h1>Grow a Fruit <em>to Fight!</em></h1>":'Komunitní wiki</div><h1>Grow a Fruit <em>to Fight!</em></h1>')+find+'</section>':'<div class="bar"><span>'+link('fruits','Fruit Atlas')+' &nbsp; / &nbsp; '+(selected?link(k,sections[k])+' &nbsp; / &nbsp; '+esc(selected.name):sections[k])+'</span>'+find+'</div>'
 if(selected)detail(selected)
 else if(cats.includes(k)||k==='saved')catalog()
 else if(k==='tables')guides(id)
 else if(k==='calc')calculators(id)
 else if(k==='rank')rank(id)
 else if(k==='build')planner()
 else if(k==='compare')compare()
 else about()
 window.scrollTo(0,0)
}
const finder=$('#finder')
function search(){
 let q=txt(val('query')).trim()
 let a=all.filter(o=>o.keywords.includes(q)).sort((a,b)=>Number(txt(b.name).startsWith(q))-Number(txt(a.name).startsWith(q)))
 let rows=D.catalog.map((t,i)=>({name:t.title,id:'tables/'+i,kind:'tables'})).filter(t=>q&&txt(t.name).includes(q))
 let results=[...rows,...a].slice(0,100)
 $('#results').innerHTML=results.map(o=>'<a class="result" href="#'+o.id+'">'+art(o)+'<span>'+esc(o.name)+(q&&o.moves?.some(m=>txt(m.name).includes(q))?'<br><small>'+esc(o.moves.find(m=>txt(m.name).includes(q)).name)+'</small>':'')+'</span><small>'+sections[o.kind]+'</small></a>').join('')||note((EN?"No matches. Try a different keyword.":'Žádná shoda. Zkus jiné slovo.'))
}
function openSearch(){finder.showModal();$('#query').value='';search();$('#query').focus()}
$('#query').oninput=search
document.onkeydown=e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'||e.key==='/'&&!/INPUT|SELECT/.test(e.target.tagName)){e.preventDefault();openSearch()}
 if(e.key==='Escape')document.body.classList.remove('open')
 if(e.target===$('#query')&&e.key==='Enter')$('.result')?.click()
}
function notify(t){let n=document.createElement('div');n.className='toast';n.textContent=t;document.body.append(n);setTimeout(()=>n.remove(),2400)}
document.addEventListener('click',e=>{
 let target=e.target,b=target.closest('button'),a=target.closest('a')
 if(a){finder.close();document.body.classList.remove('open')}
 if(target===$('#veil')||b?.id==='menu')document.body.classList.toggle('open')
 if(target===finder||b?.id==='close')finder.close()
 if(!b)return
 if(b.matches('.find'))return openSearch()
 let id=b.dataset.save,act=b.dataset.act
 if(id){
  if(saved.has(id))saved.delete(id);else saved.add(id)
  write('saved',[...saved]);nav()
  if(current==='saved')catalog();else b.outerHTML=mark(by[id],!!selected)
  return
 }
 if(!act)return
 if(['list','grid'].includes(act)){layout=act;write('layout',act);catalog();return}
 if(act==='record'||act==='forget'){
 let k=D.fruits[sampleFruit].id+'_'+sampleMove
 if(act==='forget')delete samples[k]
 else if(num('sd')>0&&+val('st')>=.01)samples[k]={damage:num('sd'),time:num('st')}
 else return notify((EN?"Enter positive damage and time values.":'Vyplň kladné poškození i čas.'))
 write('samples',samples);rank('dps');return
 }
 if(act==='vs'){pair=[selected.index,selected.index===37?20:37];location.hash='compare';return}
 if(act==='reset'){build={coeff:.04,f:20,m:0,r:-1,v:0,rar:-1,mastery:1,base:100,points:0,h:0,k:0,gear:{},target:'fruit',hp:1000,def:0};planner();return}
 if(act==='opt'){optimize(val('target'));planner();notify((EN?"Equipment updated · ":'Vybavení upraveno · ')+stats[build.target]);return}
 if(act==='equip')build.gear[selected.slot]=selected.id
 if(act==='mutation')build.m=D.mutations.indexOf(selected)+1
 if(act==='race')build.r=D.races.indexOf(selected)
 if(act==='use'||act==='bestfruit')build.f=selected.index
 if(act==='bestfruit'){optimize('fruit');build.r=D.races.findIndex(r=>r.name==='Oni');build.v=1}
 write('build',build);location.hash='build'
})
$$('.brand').forEach(el=>el.innerHTML=art(D.fruits[0])+'<span>Fruit <b>Atlas</b></span>')
$('#menu').innerHTML=I('menu');$('header .find').innerHTML=I('search');$('#close').innerHTML=I('close')
window.addEventListener('hashchange',render);render()
