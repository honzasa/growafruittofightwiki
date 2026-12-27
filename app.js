'use strict'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)],esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),txt=x=>String(x??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),slug=x=>txt(x).replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')
const fmt=(x,n=3)=>x==null?'—':Number(x).toLocaleString('cs-CZ',{maximumFractionDigits:n}),pct=x=>x==null?'—':fmt(x*100,5)+' %',mult=x=>x==null?'—':fmt(x)+'×',duration=x=>x==null?'—':x===0?'Bez časovače':[[3600,'h'],[60,'min'],[1,'s']].map(([n,k],i)=>{let a=Math.floor(x/n)%(i?60:1e10);return a?a+' '+k:''}).filter(Boolean).join(' '),sum=a=>a.reduce((s,v)=>s+v,0)
const sections={fruits:'Ovoce',gear:'Vybavení',swords:'Meče',shells:'Shelly',mutations:'Mutace',boss:'Bossové',styles:'Bojové styly',races:'Rasy',items:'Předměty',quests:'Questy',tables:'Průvodce',rank:'Tier list',compare:'Porovnání',build:'Build planner',calc:'Kalkulačky',saved:'Moje sbírka',about:'O wiki'}
const slots={Hats:'Hlava',Backs:'Záda',Faces:'Obličej',Glasses:'Brýle',Necks:'Krk',Shirts:'Brnění',Tails:'Ocas'},stats={fruit:'Ovoce',epee:'Meče',combat:'Boj zblízka',vie:'HP',resistance:'Odolnost',vitesse:'Rychlost',xp:'XP',regen:'Regenerace'},dash={rush:'Výpad',blink:'Teleport',glisse:'Skluz',bond:'Skok'},rar=r=>D.rarities.find(a=>a.fr===r)?.name||r||'Neuvedeno'
const colors=['#68edc6','#bb9671','#ad65ff','#ff823c','#ff5533','#498fff','#ff78b6','#f4ac52','#c986ff','#c6d6ee','#ebaf42','#ff7233','#56cfff','#ffda44','#98ed28','#fb8eff','#ff72ab','#b8aed8','#388cff','#a33eff','#f34837','#ff639e','#7797ff','#fbc129','#40d4ff','#cc6bff','#5babff','#94b0cf','#eaa636','#b8bcff','#ff425d','#a251ff','#fff083','#a35aff','#ffbd3c','#ffc232','#ffb33a','#ff7e33','#88dc54','#cd8852','#fc9db7','#fb3552','#aaaaff','#ffb22f','#65ddff','#b44aff','#28c5ff','#e83852','#ff653a']
const all=[],by={},cats=Object.keys(sections).slice(0,10),featured=[20,33,37,12,34,11,2,13,16,5,45,38,19,44,35,3,36,25,46,41]
for(let k of cats) D[k].forEach((o,i)=>{
 o.kind=k;o.id=k+'/'+slug(o.name);o.tint=k=='fruits'?colors[i]:colors[(i*7+Math.floor(i/7))%49];if(by[o.id])o.id+='-'+i
 if(k=='fruits'){o.type=dash[o.dash?.type]||'Awakened';o.order=featured.includes(i)?featured.indexOf(i):i+50}
 else o.type=slots[o.slot]|| (o.rarity?rar(o.rarity):k=='boss'?'Lv. '+o.niveau:sections[k])
 o.keywords=txt([o.name,sections[k],o.type,o.source,o.npc,o.desc,o.titre,o.moves?.map(m=>m.name).join(' '),Object.keys(o.bonus||{}).map(a=>stats[a]).join(' ')].join(' '))
 all.push(o);by[o.id]=o
})
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem('atlas-'+k))??f}catch{return f}},write=(k,v)=>{try{localStorage.setItem('atlas-'+k,JSON.stringify(v))}catch{notify('Ukládání v tomto prohlížeči není dostupné.')}}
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
function mark(o,full=false){const ok=saved.has(o.id),text=ok?'Odebrat ze sbírky':'Přidat do sbírky';return '<button class="'+(full?'':'mark bare ')+(ok?' saved':'')+'" aria-pressed="'+ok+'" aria-label="'+text+' · '+esc(o.name)+'" title="'+text+'" data-save="'+o.id+'">'+I('saved')+(full?text:'')+'</button>'}
function mini(o,s=''){return '<a class="mini" href="#'+o.id+'">'+art(o)+esc(o.name)+(s?'<small>'+esc(s)+'</small>':'')+'</a>'}
const bonusText=o=>Object.entries(o.bonus||{}).map(([k,v])=>'+'+pct(v)+' '+stats[k]).join(' · ')
function card(o){
 let tag='',info='',chip=''
 switch(o.kind){
 case 'fruits':tag=o.type;info=o.moves.length+' útoky';chip=o.mult?I('swords')+mult(o.mult):'';break
 case 'gear':chip=rar(o.rarity);tag=slots[o.slot];info=bonusText(o);break
 case 'boss':chip=o.type;tag='Respawn';info=duration(o.reapparition);break
 case 'swords':chip=o.rarity||'';tag=o.moves.length+' útoky';info='M1 · 7 × 7 × 7';break
 case 'styles':tag='M1';info=o.box;break
 case 'races':chip=pct(o.chance/100);tag=o.rarity;info='V1 / V2';break
 case 'shells':chip=duration(o.time);tag=o.type;info='Luck '+fmt(o.luck);break
 case 'mutations':chip=mult(o.damage);tag='Příjem '+mult(o.income);info=pct(o.prob);break
 case 'quests':tag=o.npc;chip='Lv. '+o.level;break
 default:tag=o.type
 }
 return '<article style="--c:'+o.tint+'" class="card"><a href="#'+o.id+'">'+visual(o)+'<div class="caption"><strong>'+esc(o.name)+'</strong><div class="meta"><span class="tag"><i class="dot"></i>'+esc(tag)+'</span>'+(info?' · '+esc(info):'')+'</div></div>'+(chip?'<span class="chip">'+chip+'</span>':'')+'</a>'+mark(o)+'</article>'
}
const title=(t,n)=>'<div class="flex"><h2>'+esc(t)+'</h2>'+(n!=null?'<span class="count">'+n+'</span>':'')+'</div>'
function nav(){
 $('nav').innerHTML=Object.entries(sections).map(([k,v],i)=>(i==0?'<h4>Databáze</h4>':i==11?'<h4>Nástroje</h4>':i==15?'<h4>Osobní</h4>':'')+'<a href="#'+k+'" class="'+(current===k?'active':'')+'">'+I(k)+v+(k==='saved'?'<small>'+saved.size+'</small>':'')+'</a>').join('')
}
function heading(t,body=''){return '<div class="heading">'+title(t)+body+'</div>'}
function catalog(){
 const k=current,arr=k==='saved'?[...saved].map(id=>by[id]):D[k],cfg=filters[k]??={by:'',sort:'',local:''}
 const active=k=='fruits',types=[...new Set(arr.map(o=>k==='saved'?sections[o.kind]:o.type))],byType=types.length>1&&types.length<20
 const choices=[['','Výchozí'],['az','Název A–Z'],...({fruits:[['mult','Damage ×'],['aoe','Počet AoE'],['chance','Hodnota dropu'],['cd','Nejkratší CD']],gear:[...Object.entries(stats),['drop','Šance na drop']],boss:[['niveau','Nejvyšší level'],['xpMult','XP bonus']],swords:[['cd','Nejkratší CD']],shells:[['luck','Nejvyšší luck'],['time','Čas otevření']],mutations:[['damage','Damage ×'],['income','Příjem']],races:[['chance','Šance']],quests:[['level','Level']]}[k]||[])]
 const ctl='<div class="tools">'+(byType?'<select id="type" aria-label="Filtr kategorie">'+options([['',active?'Typ dashe':k=='gear'?'Všechny sloty':'Všechny typy'],...types.map(t=>[t,t])],cfg.by)+'</select>':'')+'<select id="sort" aria-label="Řazení">'+options(choices,cfg.sort)+'</select><div class="switch">'+['grid','list'].map(l=>'<button class="bare '+(layout==l?'active':'')+'" data-act="'+l+'" aria-label="'+(l=='grid'?'Mřížka':'Seznam')+'">'+I(l)+'</button>').join('')+'</div></div>'
 page.innerHTML='<div class="heading">'+title(sections[k],arr.length)+ctl+'</div>'+(!active?'<input id="local" class="filter" placeholder="Filtrovat v kategorii…" value="'+esc(cfg.local)+'" aria-label="Filtrovat kategorii">':'')+'<div id="cards" class="grid '+layout+'"></div>'+note(({fruits:'Ikona mečů označuje explicitní násobič poškození. Typ pohybu vychází z dashe. Chybějící násobič není nula.',gear:'Bonusy z vybavení se sčítají. Odolnost se počítá postupně ze zbývajícího poškození.',boss:'Levely a odměny odpovídají údajům z BossConfig. Režimy hry mohou mít jiné hodnoty.',saved:'Sbírka se ukládá jen v tomto prohlížeči.',shells:'Čas ukazuje délku otevření. Luck je hodnota v konfiguraci.'})[k]||'')
 function redraw(){
  let a=arr.filter(o=>(!byType||!cfg.by||(k==='saved'?sections[o.kind]:o.type)==cfg.by)&&o.keywords.includes(txt(cfg.local)))
  let s=cfg.sort
  const score=o=>s==='cd'?-Math.min(...o.moves.map(m=>m.cd)):s==='level'?-parseFloat(o.level):s==='time'?-o.time:Number(o.bonus?.[s]??o[s]??-1)
  if(s==='az')a.sort((a,b)=>a.name.localeCompare(b.name));else if(s)a.sort((a,b)=>score(b)-score(a));else if(active)a.sort((a,b)=>a.order-b.order)
  $('.count').textContent=a.length;$('#cards').innerHTML=a.map(card).join('')||'<div class="empty">'+(k==='saved'&&!arr.length?'Kliknutím na záložku na kartě přidáš první položku.':'Filtru neodpovídá žádná položka.')+'</div>'
 }
 if($('#type'))$('#type').onchange=e=>{cfg.by=e.target.value;redraw()}
 if($('#local'))$('#local').oninput=e=>{cfg.local=e.target.value;redraw()}
 $('#sort').onchange=e=>{cfg.sort=e.target.value;redraw()};redraw()
}
function move(m,i){
 let badges=[m.maitrise&&'Mastery '+m.maitrise,m.mult&&mult(m.mult),m.coups&&'Zásahy · '+m.coups,m.portee&&'Dosah '+m.portee,m.distance&&m.distance!='Neuvedeno'&&m.distance,m.gel&&'Freeze '+fmt(m.gel)+' s',m.etourdi&&'Stun '+fmt(m.etourdi)+' s',m.area==='Možné AoE'&&m.area,m.multFin&&'Závěr '+mult(m.multFin)]
 return '<div class="move"><div class="between"><strong>'+esc(m.name)+'</strong><span class="time">'+fmt(m.cd)+' s</span></div><div class="meta">'+badges.filter(Boolean).map(pill).join('')+'</div>'+(m.desc?'<p>'+esc(m.desc)+'</p>':'')+(m.variants||[]).filter(v=>v.mult).map(v=>note('Další fáze · '+mult(v.mult)+(v.portee?' · dosah '+v.portee:''))).join('')+'</div>'
}
function related(a){return '<div class="group">'+a.map(o=>mini(o,o.drop?pct(o.drop):'')).join('')+'</div>'}
const bossOf=g=>D.boss.find(b=>txt(g.source).includes(txt(b.name)))
function detail(o){
 const k=o.kind
 let desc='',data=[],body='',buttons=''
 if(k=='fruits'){
 data=[['Damage',mult(o.mult)],['Hodnota dropu',o.chance?fmt(o.chance):'Neuvedena'],['Rarita',o.awakened?'Supreme':'Neověřena'],['Pohyb',o.type],['Vzdálenost dashe',o.dash?mult(o.dash.dist??1)+' základ':'—'],['Počet skoků',o.dash?(o.dash.sauts||1):'—'],['Cena',o.price?fmt(o.price):'Dle rarity']]
 desc=o.awakened?'Probuzená varianta Flame.':o.passive||''
 buttons=button('use','Použít v buildu','primary')+button('vs','Porovnat')
 body=note('CHANCE_FRUIT je parametr losování. Přesná šance závisí na dalších pravidlech. Uvedené vzdálenosti jsou z popisů útoků, skutečný hitbox neznáme.')+panel('Schopnosti a cooldowny',o.moves.map(move).join(''))+panel('Mutace pro '+esc(o.name),table(['Mutace','Šance¹','Příjem','Damage mutace','Spolu²'],D.mutations.map(m=>[{html:link(m.id,m.name)},pct(m.prob),mult(m.income),mult(m.damage),o.mult?mult(o.mult*m.damage):'—']))+note('¹ Bez eventu, v pořadí od nejvzácnější mutace. ² Model součinu násobičů ovoce a mutace, bez dalších bonusů.'))+panel('Doporučený build na damage',note('Nejvyšší bonus na ovoce v každém slotu. Pro přímé poškození má z uvedených ras nejvyšší základní bonus Oni V2.')+related(best('fruit'))+button('bestfruit','Sestavit tento build','primary'))+panel('Pořadí v tier listech','<div class="tabs">'+Object.entries(modes).slice(0,6).map(([id,m])=>'<a class="tab" href="#rank/'+id+'">'+m.title+' · '+grade(o,id)+'</a>').join('')+note('Orientační hodnocení podle popisů a cooldownů. Podrobnosti najdeš v jednotlivých žebříčcích.'))
 }else if(k=='gear'){
 data=[['Slot',o.type],['Rarita',o.rarity],['Drop',pct(o.drop)],...Object.entries(o.bonus).map(([k,v])=>[stats[k],'+'+pct(v)])];desc=o.lore;buttons=button('equip','Nasadit do buildu','primary')
 const b=bossOf(o);body=panel('Získání',esc(o.source)+(b?'<p>'+link(b.id,'Detail bosse · '+b.name)+'</p>':'')+(o.drop?dropBox(o.drop):''))+panel('Další vybavení ve slotu',related(D.gear.filter(a=>a.slot===o.slot&&a!==o)))
 }else if(k=='boss'){
 desc=o.titre;data=[['Level',o.niveau],['HP',mult(o.vieMult)],['Poškození',mult(o.degatsMult)],['Respawn',duration(o.reapparition)],['XP',mult(o.xpMult)],['Peníze',mult(o.argentMult)]]
 let loot=D.gear.filter(g=>bossOf(g)==o).concat(D.swords.filter(s=>txt(s.source).includes(txt(o.name))))
 body=panel('Fáze boje',[o.phase2,o.phase3].map((x,i)=>x>0?'<p>'+esc(o.phases[i]||'Fáze '+(i+2))+' · '+pct(x)+' HP</p>':'').join('')+(o.armurePhase3?note('Brnění ve 3. fázi · '+pct(o.armurePhase3)):'')+(o.volDeVie?note('Lifesteal · '+pct(o.volDeVie)):''))+panel('Známé odměny',loot.length?related(loot)+loot.filter(x=>x.kind=='swords').map(x=>note(esc(x.source))).join(''):note('U tohoto bosse nejsou v katalogu přiřazené konkrétní odměny.'))
 }else if(k==='swords'||k==='styles'){
 let s=k==='swords';desc=o.desc||o.source||'';data=s?[['Rarita',o.rarity],['Hitbox M1','7 × 7 × 7'],['Posun vpřed','3 study'],['Mastery','1–200'],['Základ','5']]:[['Hitbox M1',o.box],['Kadence',fmt(o.cadence)+' s'],['Max. level',100],['Kombo M1',o.m1.join(' / ')]]
 body=(o.forge?panel('Výroba',esc(o.forge)):'')+panel('Schopnosti',o.moves.map(move).join('')+note('Rozměry M1 platí pro základní útok. Dosah schopnosti neurčuje plochu zásahu. Jednotlivé fáze nemusí zasáhnout stejný cíl.'))+(s?link('calc/sword','Spočítat damage meče'):note('Základ 5 · bonus za úroveň 0,012 · XP do další úrovně = 18 + 6 × level.'))
 }else if(k=='shells'){
 data=[['Rarita',rar(o.rarity)],['Luck',fmt(o.luck)],['Doba otevření',duration(o.time)]]
 body=note((o.conditional?'Dostupnost tohoto shellu je podmíněná. ':'')+'Konkrétní šance na jednotlivé plody z tohoto shellu není v podkladech uvedená.')+panel('Podobná rarita',related(D.shells.filter(s=>s!==o&&s.rarity===o.rarity))||'V této raritě není další shell.')+link('calc/luck','Vypočítat Fruit Luck')
 }else if(k=='mutations'){
 let w=D.catalog[9].rows.find(r=>r[1]==o.name);data=[['Příjem',mult(o.income)],['Poškození',mult(o.damage)],['Základ','1 ku '+fmt(o.chance)],['Výsledná šance',pct(o.prob)],['Počasí',w?.[0]]]
 body=panel('Šance bez eventu',note('Hra zkouší mutace postupně od nejvzácnější. Započítáváme i šanci, že žádná vzácnější mutace nepadne.')+dropBox(o.prob));buttons=button('mutation','Použít v buildu','primary')
 }else if(k=='races'){
 data=[['Rarita',o.rarity],['Šance',pct(o.chance/100)]];body=panel('V1',esc(o.v1))+panel('V2',esc(o.v2));buttons=button('race','Použít v buildu','primary')
 }else if(k=='quests'){data=[['Level',o.level],['NPC',o.npc]];body=panel('Postup','<ol>'+o.desc.split('; ').map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>')}
 else{desc=o.desc;data=[['Rarita',rar(o.rarity)]];let qs=D.quests.filter(q=>txt(q.desc).includes(txt(o.name)));if(qs.length)body=panel('Související questy',related(qs))}
 page.innerHTML='<div class="intro">'+visual(o)+'<div><h1>'+esc(o.name)+'</h1><p class="muted">'+esc(desc)+'</p></div><div class="actions">'+buttons+mark(o,true)+'</div></div>'+stat(data)+body
 if($('#dropN'))bindDrop()
}
let samples=read('samples',{})
const modes={
dps:{title:'Měřené DPS',desc:'Nejlepší naměřený útok každého ovoce na jeden cíl. Přidej vlastní měření se stejnou výbavou a stejným cílem. Hra ani web měření neposílají automaticky.',score:o=>Math.max(0,...o.moves.map((m,i)=>{let r=samples[o.id+'_'+i];return r?r.damage/r.time:0}))||null},
mult:{title:'Damage ×',desc:'Pouze vlastní násobič plodu. Nezahrnuje sílu jednotlivých útoků ani statistiky hráče.',score:o=>o.mult},
pvp:{title:'PvP',desc:'Orientační kontrola soupeře. Za každý útok se zmínkou o omezení pohybu, odhození nebo oslepení se počítá 1 bod. Přičítá se součet 1/CD za všechny čtyři útoky.',score:o=>o.cc+sum(o.moves.map(m=>1/m.cd))},
pve:{title:'PvE',desc:'Orientační dostupnost útoků v boji. Součet 1/CD všech útoků krát známý násobič. Nezohledňuje délku animace a poškození jednotlivých zásahů.',score:o=>o.mult?o.mult*sum(o.moves.map(m=>1/m.cd)):null},
farm:{title:'AoE a farmení',desc:'Součet 60/CD u schopností s náznakem plošného zásahu v popisu. Vyjadřuje teoretickou dostupnost těchto schopností za minutu, bez animací. Nula znamená nedostatek indicií.',score:o=>sum(o.moves.map(m=>m.area=='Možné AoE'?60/m.cd:0))},
boss:{title:'Bossové',desc:'Pomocné skóre pro dlouhý boj. Násobič ovoce krát 60/CD nejrychlejší schopnosti. Předpokládá stejnou základní sílu jednoho použití.',score:o=>o.mult?o.mult*60/Math.min(...o.moves.map(m=>m.cd)):null},
gear:{title:'Vybavení',desc:'Nejvyšší bonus na zvolenou statistiku bez ohledu na slot.',kind:'gear',score:o=>o.bonus[rankStat]||null},
styles:{title:'Bojové styly',desc:'Součet koeficientů základního komba M1 dělený počtem úderů a kadencí. Bez závěrečné pauzy a efektů.',kind:'styles',score:o=>sum(o.m1.map(Number))/o.m1.length/o.cadence},
swords:{title:'Meče',desc:'Základní hodnota tieru podle rarity. Konkrétní Damage a mastery upravují výsledek v kalkulačce.',kind:'swords',score:o=>tiers[o.rarity]?.[0]}
}
const tiers={Common:[1,1,7.1],Uncommon:[1.6,4,6],Rare:[2.5,7,9],Epic:[4,8,20],Legendary:[6,19,42],Mythic:[9,31,55],Divine:[13,44,95],Supreme:[18,110,125],Exclusive:[24,140,160],Demonic:[33,170,180]}
let sampleFruit=20,sampleMove=0
function sampleEditor(){
 const o=D.fruits[sampleFruit],m=o.moves[sampleMove],k=o.id+'_'+sampleMove,r=samples[k]
 $('#sample').innerHTML=panel('Vlastní měření',fields(select('sf','Ovoce',names('fruits'),sampleFruit),select('smove','Útok',o.moves.map(m=>m.name),sampleMove),input('sd','Celkem damage na cíl',r?.damage||0,0),input('st','Celý cyklus v sekundách',r?.time||m.cd,.01))+'<div class="flex">'+button('record','Uložit měření','primary')+(r?button('forget','Smazat měření'):'')+'</div>'+note('Zadej součet všech zásahů od použití do dalšího použití. Předvyplněný čas je cooldown. Každý útok má jedno uložené měření v tomto prohlížeči.')+Object.entries(samples).map(([key,row])=>{let [id,i]=key.split('_');return '<p>'+link(id,by[id].name)+' · '+esc(by[id].moves[i].name)+' · '+fmt(row.damage/row.time)+' DPS</p>'}).join(''))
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
 page.innerHTML=heading('Tier list')+tabs('rank',modes,id)+(id==='dps'?'<div id="sample"></div>':'')+(id==='gear'?select('rankStat','Statistika',Object.entries(stats),rankStat):'')+note(m.desc+' Skupiny S až D jsou pětiny pořadí podle skóre. Shody zůstávají spolu. Pomlčka značí chybějící údaje. U odhadů nejde o měřená DPS.')+['S','A','B','C','D','—'].map((g,i)=>{
 let list=a.filter(o=>grade(o,id)==g)
 return list.length?'<div class="rank"><div class="grade" style="--g:'+['#ff7e83','#ffb76a','#ffe484','#70e7ba','#79b8f5','#a5b1c6'][i]+'">'+g+'</div><div class="group">'+list.map(o=>mini(o,g=='—'?'':id=='gear'?pct(m.score(o)):id=='mult'?mult(m.score(o)):fmt(m.score(o),2))).join('')+'</div></div>':''
 }).join('')
 if(id==='dps')sampleEditor();if($('#rankStat'))$('#rankStat').onchange=e=>{rankStat=e.target.value;rank(id)}
}
const select=(key,label,a,s)=>'<label>'+esc(label)+'<select id="'+key+'">'+options(a,s)+'</select></label>',input=(id,label,v,min=0,max=1e15,step='any')=>'<label>'+esc(label)+'<input type="number" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"></label>',fields=(...s)=>'<div class="fields">'+s.join('')+'</div>',num=id=>{const el=$('#'+id);return Math.max(+el.min,Math.min(+el.max,+el.value||0))},val=id=>$('#'+id).value,names=k=>D[k].map(o=>o.name),pick=(k,id)=>D[k][+val(id)]
function dropBox(p=null){return fields(input('dropP','Šance na pokus (%)',p===null?4:+(100*p).toPrecision(10),0,100),input('dropN','Počet pokusů',25,1,1e18,1))+'<div id="dropOut"></div>'+note('Nezávislé pokusy s konstantní šancí bez garance dropu. U denních odměn počítej jen způsobilá vítězství.')}
function bindDrop(){
 function update(){let p=num('dropP')/100,n=Math.floor(num('dropN')),need=q=>p>=1?1:p>0?fmt(Math.ceil(Math.log1p(-q)/Math.log1p(-p))):'∞'
 $('#dropOut').innerHTML=stat([['Alespoň 1 úspěch',pct(-Math.expm1(n*Math.log1p(-p)))],['Pokusů pro 50 %',need(.5)],['Pokusů pro 95 %',need(.95)]])}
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
 page.innerHTML=heading('Build planner',button('reset','Výchozí build'))+'<div class="two">'+panel('Ovoce a postava',fields(select('f','Ovoce',names('fruits'),b.f),select('m','Mutace',['Bez mutace',...names('mutations')],b.m),select('rar','Rarita',[[-1,'Nezapočítat'],...names('rarities').map((s,i)=>[i,s])],b.rar),input('mastery','Fruit mastery',b.mastery,1,200,1),select('r','Rasa',[[-1,'Bez rasy'],...names('races').map((s,i)=>[i,s])],b.r),select('v','Verze rasy',['V1','V2'],b.v),select('h','Haki',['Vypnuto',...D.catalog[4].rows.map(r=>r[0])],b.h),select('k','Kaioh-Ken',['Vypnuto',...D.catalog[6].rows.map(r=>r[0])],b.k),input('base','Základní damage útoku',b.base),input('points','Body do ovoce',b.points,0,3000,1),select('coeff','Koeficient bodů',[[0.015,'STAT_FRUIT · 1,5 %'],[0.04,'PUISSANCE_STAT · 4 %']],b.coeff??0.015),input('hp','Základní HP',b.hp,1),input('def','Body do obrany',b.def,0,3000,1)))+panel('Vybavení',fields(select('target','Optimalizovat pro',Object.entries(stats),b.target),button('opt','Najít nejlepší předměty','primary'))+fields(...Object.keys(slots).map(k=>select(k,slots[k],[['','Nevybaveno'],...D.gear.filter(o=>o.slot===k).map(o=>[o.id,o.name])],b.gear[k])))+note('Optimalizace nahradí všech sedm slotů. Volí nejvyšší bonus pro danou statistiku v každém slotu. Slot bez bonusu nechá prázdný.'))+'</div><div id="planout"></div>'
 function calc(){
  for(let id of ['f','m','rar','mastery','r','v','h','k','base','points','coeff','hp','def','target'])b[id]=id==='target'?val(id):$('#'+id).type==='number'?num(id):+val(id)
  for(let s in slots)b.gear[s]=val(s)
  write('build',b)
  let a=Object.values(b.gear).map(id=>by[id]).filter(Boolean),g=totals(a),f=D.fruits[b.f],r=D.races[b.r]?.stats[b.v]||{},mu=D.mutations[b.m-1],ma=1+2*Math.sqrt((b.mastery-1)/199),rr=D.catalog[20].rows[b.rar]?.[1]||1
  let factors=[f.mult??1,mu?.damage??1,ma,1+g.fruit,rr,1+(b.coeff??.04)*b.points,r.degats??1,1+(parseFloat(D.catalog[4].rows[b.h-1]?.[2])||0)/100,parseFloat(D.catalog[6].rows[b.k-1]?.[1])||1],x=factors.reduce((a,v)=>a*v,1)
  let dr=1-(1-resistance(b.def))*(1-g.resistance)*(1-(r.resistance??0)),hp=b.hp*(1+g.vie)*(r.vie||1)
  $('#planout').innerHTML=panel('Model poškození · '+esc(f.name),stat([['Odhad za zásah',fmt(b.base*x,1)],['Celkový násobič',mult(x)],['Redukce damage',pct(dr)],['Efektivní HP',fmt(hp/(1-dr),1)]])+note('Ovoce × mutace × mastery × výbava × rarita × stat × rasa × Haki × Kaioh-Ken')+'<p class="mint">'+factors.map(n=>fmt(n)).join(' × ')+'</p>'+note((f.mult==null?'U tohoto ovoce chybí násobič, model používá 1×. ':'')+'Součin bonusů z různých systémů je odhad. Výchozí 4 % za bod odpovídají popisu statu ovoce. Pro srovnání lze zvolit také konstantu STAT_FRUIT 1,5 %. Obrana a odolnosti se uplatňují postupně. Efektivní HP nezahrnuje léčení, podmíněné efekty a ztráty HP při Kaioh-Ken.')+related([f,...a]))+panel('Bonusy samotné výbavy',stat(Object.entries(g).map(([k,v])=>[stats[k],pct(v)])))
 }
 page.oninput=calc;calc()
}
const calculations={drop:'Drop chance',area:'AoE a DPS',sword:'Meče',farm:'Příjem',def:'Obrana a HP',luck:'Luck a mastery'}
function calculators(id){
 if(!Object.hasOwn(calculations,id))id='drop'
 let html='',run=()=>'',desc=''
 if(id=='drop')html=dropBox()
 if(id=='area'){
  html=fields(input('one','Damage na jeden cíl',5000),input('sec','Délka cyklu (s)',5,.01),input('area','AoE na jeden cíl',2000),input('asec','Délka AoE cyklu (s)',5,.01),input('targets','Zasažené cíle',3,1,1000,1),input('cap','Limit cílů AoE',10,1,1000,1))
  run=()=>{let a=num('one')/num('sec'),b=num('area')/num('asec'),n=Math.floor(Math.min(num('cap'),num('targets'))),u=b?Math.floor(a/b)+1:Infinity;return stat([['Jeden cíl · DPS',fmt(a)],['Celkem AoE · DPS',fmt(b*n)],['AoE vyhraje od',u<=num('cap')?u+' cílů':'Nedosažitelné'],['Zásahů na cíle',n]])}
  desc='Zadej celkový damage za jedno použití včetně opakovaných zásahů a čas mezi dvěma použitími. Započítej animace. Model předpokládá plné zásahy bez přebytečného poškození.'
 }
 if(id=='sword'){
  html=fields(select('tier','Rarita',Object.keys(tiers),4),input('pow','Hodnota Damage',30),input('sm','Mastery',100,1,200,1),input('scale','Vstupní koeficient',1,1),input('skill','Násobič schopnosti',1))
  run=()=>{let i=+val('tier'),[base,min,max]=Object.values(tiers)[i],t=Math.min(i===8?1.75:1,Math.max(0,(num('pow')-min)/(max-min))),tier=base*(.85+.30*t),m=1+Math.sqrt((num('sm')-1)/199),a=5*(1+.05*(tier-1)+(num('scale')-1)*tier)*m;return stat([['Rozmezí Damage',min+' – '+max],['Tier',fmt(tier)],['Mastery',mult(m)],['Základní úder',fmt(a)],['Úder schopnosti',fmt(a*num('skill'))]])}
  desc='EpeeConfig používá základ 5. Původ vstupního koeficientu nelze potvrdit, proto ho zadáváš ručně. Výsledek schopnosti je model jednoho zásahu bez obrany.'
 }
 if(id=='farm'){
  html=fields(select('rar','Rarita',names('rarities'),4),select('mu','Mutace',['Bez mutace',...names('mutations')],0),select('tree','Strom',names('trees'),0),input('hours','Hodiny online',1,0,8760))
  run=()=>{let v=pick('rarities','rar').income*(D.mutations[+val('mu')-1]?.income||1)*pick('trees','tree').capacity;return stat([['Za sekundu',fmt(v)],['Za hodinu',fmt(v*3600)],['Za zvolené období',fmt(v*3600*num('hours'))],['Růst',duration(pick('rarities','rar').time)]])}
  desc='Odhad pro plně obsazený strom se stejnou raritou a mutací ve všech slotech, bez výpadků a dalších bonusů.'
 }
 if(id=='def'){
  html=fields(input('hp','HP',1000,1),input('def','Obrana',500,0,3000,1),input('res','Odolnost výbavy (%)',20,0,99.99))
  run=()=>{let d=resistance(num('def')),v=(1-d)*(1-num('res')/100);return stat([['Obrana',pct(d)],['Redukce celkem',pct(1-v)],['Efektivní HP',fmt(num('hp')/v)]])}
  desc='Do 500 bodů roste obrana podle odmocniny, pak lineárně až na 75 %. Model počítá odolnost vybavení ze zbývajícího poškození.'
 }
 if(id=='luck'){
  html=fields(input('luck','Level Luck',100,0,5000,1),input('mastery','Mastery',100,1,200,1))
  run=()=>{let l=Math.floor(num('luck')),m=Math.sqrt((num('mastery')-1)/199);return stat([['Luck',fmt(1+l+5*Math.floor(l/5))],['Další upgrade',l===5000?'Maximum':fmt(Math.floor(25*(l+1)**1.75))],['Fruit mastery',mult(1+2*m)],['Sword mastery',mult(1+m)]])}
 }
 page.innerHTML=heading('Kalkulačky')+tabs('calc',calculations,id)+panel(calculations[id],html+'<div id="out"></div>'+note(desc))
 if(id==='drop')bindDrop();else{page.oninput=()=>$('#out').innerHTML=run();page.oninput()}
}
let pair=[20,37]
function compare(){
 page.innerHTML=heading('Porovnání ovoce')+fields(...pair.map((v,i)=>select('pick'+i,'Ovoce '+(i+1),names('fruits'),v)))+'<div id="duel"></div>'
 function draw(){
  pair=[+val('pick0'),+val('pick1')]
  let a=pair.map(i=>D.fruits[i])
  $('#duel').innerHTML=table(['Parametr',...a.map(f=>f.name)],[['Detail',...a.map(o=>({html:mini(o)}))],['Damage ×',...a.map(f=>mult(f.mult))],['Pohyb',...a.map(f=>f.type)],['Hodnota dropu',...a.map(f=>fmt(f.chance))],['Možné AoE',...a.map(f=>f.aoe+' / 4')],...Object.entries(modes).slice(0,5).map(([k,m])=>[m.title+' · tier',...a.map(f=>grade(f,k))]),...[0,1,2,3].map(i=>['Útok '+(i+1),...a.map(f=>f.moves[i].name+' · '+fmt(f.moves[i].cd)+' s')])])+note('Plošné efekty a tier list vycházejí z odhadu podle popisu. Pomlčka znamená chybějící údaje.')+'<div class="two">'+a.map(o=>panel(o.name,o.moves.map(move).join(''))).join('')+'</div>'
 }
 page.onchange=draw;draw()
}
function guides(id){
 let i=Number.isInteger(+id)&&D.catalog[+id]?+id:13,t=D.catalog[i]
 page.innerHTML=heading('Průvodce')+fields(select('guide','Tabulka',D.catalog.map(t=>t.title),i),'<label>Hledat v tabulce<input id="filter" placeholder="Název, level, efekt…"></label>')+'<section class="panel"><h3>'+esc(t.title)+'</h3><div id="rows"></div></section>'+note(({0:'Rozměry patří útokům nepřátel.',9:'Hodnoty chance jsou parametry konfigurace počasí. Nevyjadřují konečnou šanci získat mutaci.',13:'Každé páté patro má bosse. Součet počítá průchod od prvního patra bez bonusů.',20:'Základní délku dashe ovlivňuje konkrétní ovoce. Ceny jsou z dodaného configu.',23:'Dosah i možné AoE vycházejí z textů schopností. Čísla mohou popisovat různé fáze.'})[i]||'')
 $('#guide').onchange=e=>location.hash='tables/'+e.target.value
 function draw(){let r=t.rows.filter(row=>txt(row.join(' ')).includes(txt(val('filter'))));$('#rows').innerHTML=r.length?table(t.headers,r):note('Žádná shoda.')}
 $('#filter').oninput=draw;draw()
}
function about(){page.innerHTML=heading('O wiki')+panel('Fruit Atlas', '<p>Neoficiální wiki hry Grow a Fruit to Fight! Vychází z poskytnutých herních konfigurací a z předchozího vydání Fruit Atlas 0.2. Jde o snímek dat z prosince 2026. Web nemá živé spojení se hrou.</p><p>Názvy a popisy schopností zachovávají angličtinu ze hry. Ikony ovoce a krajina jsou původní ilustrace vytvořené pro tento web. U ostatních kategorií používáme symboly podle typu.</p>')+panel('Jak číst statistiky','<p>FruitConfig uvádí 48 základních plodů a Awakened Flame. Násobič je uveden pouze tam, kde je přímo zapsaný. Raritu běžného plodu nelze bezpečně odvodit z ceny ani hodnoty dropu. U pohybu jde o typ dashe podle DashConfig.</p><p>HuntConfig a MutationsConfig popisují štěstí, čas otevření, stromy, bonusy i pořadí losování mutací. Procenta u vybavení vycházejí z CosmetiquesConfig. U předmětů bez zdokumentované šance ji nedopočítáváme.</p><p>EpeeConfig a StylesConfig uvádějí rozměry běžných útoků. Popis pohybu nebo poloměr efektu schopnosti nemusí odpovídat zásahové oblasti. Tier list je orientační. Kombinované výpočty slouží k porovnání buildů a nepředpovídají přesný výsledek na serveru.</p>')+panel('Ovládání','<p>Ctrl + K nebo / otevře vyhledávání. Záložka uloží položku do sbírky. Sbírka a build zůstávají jen v tomto prohlížeči na dané adrese.</p>')}
function render(){
 let path=location.hash.slice(1)||'fruits',[k,id]=path.split('/')
 if(!Object.hasOwn(sections,k))k='fruits'
 selected=Object.hasOwn(by,path)?by[path]:null;current=k
 document.body.classList.remove('open');page.oninput=page.onchange=null
 document.title=(selected?.name||sections[k])+' · Fruit Atlas'
 nav()
 let find='<button class="search find">'+I('search')+'Hledat ve wiki…<kbd>Ctrl K</kbd></button>'
 $('#top').innerHTML=k==='fruits'&&!selected?'<section class="hero"><div class="eyebrow">'+I('tables')+'Komunitní wiki</div><h1>Grow a Fruit <em>to Fight!</em></h1>'+find+'</section>':'<div class="bar"><span>'+link('fruits','Fruit Atlas')+' &nbsp; / &nbsp; '+(selected?link(k,sections[k])+' &nbsp; / &nbsp; '+esc(selected.name):sections[k])+'</span>'+find+'</div>'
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
 $('#results').innerHTML=results.map(o=>'<a class="result" href="#'+o.id+'">'+art(o)+'<span>'+esc(o.name)+(q&&o.moves?.some(m=>txt(m.name).includes(q))?'<br><small>'+esc(o.moves.find(m=>txt(m.name).includes(q)).name)+'</small>':'')+'</span><small>'+sections[o.kind]+'</small></a>').join('')||note('Žádná shoda. Zkus jiné slovo.')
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
 else return notify('Vyplň kladné poškození i čas.')
 write('samples',samples);rank('dps');return
 }
 if(act==='vs'){pair=[selected.index,selected.index===37?20:37];location.hash='compare';return}
 if(act==='reset'){build={coeff:.04,f:20,m:0,r:-1,v:0,rar:-1,mastery:1,base:100,points:0,h:0,k:0,gear:{},target:'fruit',hp:1000,def:0};planner();return}
 if(act==='opt'){optimize(val('target'));planner();notify('Vybavení upraveno · '+stats[build.target]);return}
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
