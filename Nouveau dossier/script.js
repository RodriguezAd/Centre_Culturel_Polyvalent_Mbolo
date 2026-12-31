/* Centre Mbolo — contenus modifiables dans /data/*.json */
'use strict';
const DATA={site:'data/site.json',announcements:'data/announcements.json',news:'data/news.json',events:'data/events.json',gallery:'data/gallery.json',partners:'data/partners.json'};
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const STATIC_EN={
  'Centre Culturel Polyvalent Mbolo — Sangmélima':'Mbolo Cultural Centre — Sangmélima',
  'Centre Culturel Polyvalent Mbolo de Sangmélima — Culture, patrimoine, jeunesse, sport, langues, musique, loisirs et événements au cœur du Sud Cameroun.':'Mbolo Cultural Centre in Sangmélima — Culture, heritage, youth, sports, languages, music, leisure and events in the heart of South Cameroon.',
  'Mbolo, Sangmélima, Centre culturel, culture camerounaise, culture Bulu, Fang, Fong, Baka, Sud Cameroun, sport, musique, danse, langues':'Mbolo, Sangmélima, cultural centre, Cameroonian culture, Bulu culture, Fang, Fong, Baka, South Cameroon, sports, music, dance, languages',
  'Centre Culturel Polyvalent Mbolo':'Mbolo Cultural Centre',
  'Culture, patrimoine, jeunesse, sport et rencontres au cœur de Sangmélima.':'Culture, heritage, youth, sports and community in the heart of Sangmélima.',
  'Annonces du Centre':'Centre announcements','À LA UNE':'IN THE SPOTLIGHT',
  'Bienvenue au Centre Culturel Polyvalent Mbolo — découvrez nos activités et prochains rendez-vous.':'Welcome to Mbolo Cultural Centre — discover our activities and upcoming events.',
  'Annonce précédente':'Previous announcement','Annonce suivante':'Next announcement',
  'Sangmélima — Région du Sud, Cameroun':'Sangmélima — South Region, Cameroon',
  'À côté de la Paroisse Saint Rosaire d’Akon':'Beside Saint Rosaire d’Akon Parish',
  'Nous écrire':'Email us','Centre Culturel Polyvalent MBOLO':'Mbolo Cultural Centre',
  'Accueil':'Home','Le Centre':'The Centre','Activités':'Activities','Espaces':'Spaces',
  'Événements':'Events','Actualités':'News','Galerie':'Gallery','Partenaires':'Partners',
  'Contact':'Contact','Nous contacter':'Contact us','Ouvrir le menu':'Open menu',
  'Culture • Jeunesse • Patrimoine • Éducation':'Culture • Youth • Heritage • Education',
  'Un espace où':'A place where','la culture':'culture','prend vie.':'comes to life.',
  'Bienvenue au':'Welcome to','de Sangmélima, un espace de rencontre, de transmission, de création, de loisirs et de découverte au cœur du Sud Cameroun.':'in Sangmélima, a place for connection, learning, creativity, leisure and discovery in the heart of South Cameroon.',
  'Découvrir nos activités':'Explore our activities','Découvrir le Centre':'Discover the Centre',
  'Culture':'Culture','& patrimoine':'& heritage','Jeunesse':'Youth','& éducation':'& education',
  'Sport':'Sports','& loisirs':'& leisure','Événements':'Events','& rencontres':'& community',
  'BIENVENUE À MBOLO':'WELCOME TO MBOLO','Un lieu pour':'A place to',
  'apprendre, créer et partager.':'learn, create and share.',
  "Le Centre Culturel Polyvalent Mbolo":"Mbolo Cultural Centre",
  "se veut un espace ouvert à toutes les générations, où":"is a welcoming space for all generations, where",
  "la culture, l'éducation, le sport, les loisirs et la créativité":"culture, education, sports, leisure and creativity",
  "se rencontrent.":"come together.",
  "À travers ses activités et ses différents espaces, le Centre contribue à la valorisation des":"Through its activities and facilities, the Centre helps promote",
  "cultures locales, à l'épanouissement de la jeunesse et au développement de la vie culturelle":"local cultures, youth development and cultural life",
  "à Sangmélima.":"in Sangmélima.",
  'En savoir plus':'Learn more','LE CENTRE MBOLO':'THE MBOLO CENTRE',
  'Un espace culturel':'A cultural space','au service de la communauté':'serving the community',
  'Le Centre Culturel Polyvalent Mbolo rassemble dans un même environnement des activités culturelles, éducatives, sportives, artistiques et de loisirs.':'Mbolo Cultural Centre brings cultural, educational, sporting, artistic and leisure activities together in one place.',
  'Centre Culturel Polyvalent Mbolo de Sangmélima':'Mbolo Cultural Centre in Sangmélima',
  'Sangmélima • Sud Cameroun':'Sangmélima • South Cameroon',
  'Faire vivre la culture, transmettre les savoirs et créer des opportunités.':'Bringing culture to life, sharing knowledge and creating opportunities.',
  "Mbolo est pensé comme un espace de rencontre et d'expression. Il accueille des activités destinées":"Mbolo is a place for connection and self-expression. Its activities welcome",
  "aux enfants, aux jeunes, aux familles, aux artistes, aux sportifs, aux associations et aux différents acteurs de la communauté.":"children, young people, families, artists, athletes, associations and other community members.",
  'Le Centre participe notamment à la promotion des':'The Centre also helps promote',
  'cultures Bulu, Fang, Fong, Baka':'Bulu, Fang, Fong and Baka cultures',
  "et d'autres composantes":'and other elements',
  "et d'autres composantes du":'and other elements of',
  "et d'autres":'and other',
  'patrimoine culturel camerounais':'Cameroonian cultural heritage',
  'Transmission culturelle':'Cultural heritage','Langues, traditions, musique, danse et patrimoine.':'Languages, traditions, music, dance and heritage.',
  'Épanouissement de la jeunesse':'Youth development','Éducation, sport, créativité et loisirs.':'Education, sports, creativity and leisure.',
  'Un espace ouvert':'An open space','Rencontres, événements, cérémonies et initiatives.':'Gatherings, events, ceremonies and initiatives.',
  'Valoriser les cultures, les traditions et le patrimoine.':'Celebrating cultures, traditions and heritage.',
  "Offrir aux jeunes un espace d'apprentissage et d'expression.":"Providing young people with a place to learn and express themselves.",
  'Créativité':'Creativity','Encourager les talents, les artistes et les initiatives.':'Encouraging talent, artists and initiatives.',
  'Partage':'Sharing','Créer des liens entre générations et communautés.':'Building connections across generations and communities.',
  'NOS ACTIVITÉS':'OUR ACTIVITIES','Découvrez un Centre':'Discover a Centre',
  'aux multiples possibilités':'with many possibilities',
  'De la':'From','culture':'culture','au':'to','sport':'sports',', de':', from',
  "l'apprentissage":'learning','aux':'to','loisirs':'leisure',
  ", Mbolo propose un ensemble d'activités destinées à tous les publics.":', Mbolo offers a range of activities for everyone.',
  'Culture et patrimoine':'Culture and heritage','PATRIMOINE':'HERITAGE',
  'Culture & Patrimoine':'Culture & Heritage','Promotion et valorisation des':'Promoting and celebrating',
  'patrimoines camerounais':'Cameroonian heritage','Cours de langues':'Language classes','ÉDUCATION':'EDUCATION',
  'Langues':'Languages','Cours de français, anglais, italien, allemand et langues maternelles.':'French, English, Italian, German and local language classes.',
  'Cours de danse':'Dance classes','ART':'ART','Danse & Expression':'Dance & Expression',
  "Danses traditionnelles, modernes et activités d'expression corporelle.":"Traditional and modern dance, and movement activities.",
  'Cours de musique':'Music lessons','MUSIQUE':'MUSIC','Musique':'Music',
  'Apprentissage musical, musiques traditionnelles et modernes.':'Music lessons, traditional and contemporary music.',
  'Sport au Centre Mbolo':'Sports at Mbolo Centre','SPORT':'SPORTS','Sport & Fitness':'Sports & Fitness',
  'Machines, équipements sportifs, coaching professionnel, football et basketball.':'Fitness machines, sports equipment, professional coaching, football and basketball.',
  'Art social':'Community arts','CRÉATION':'CREATIVITY','Activités artistiques, expression, créativité et initiatives collectives.':'Arts activities, self-expression, creativity and community initiatives.',
  'Loisirs et manège':'Leisure and carousel','LOISIRS':'LEISURE','Loisirs & Famille':'Leisure & Family',
  'Manège, espaces de détente et activités adaptées aux familles.':'Carousel, relaxation areas and family-friendly activities.',
  'Bibliothèque':'Library','SAVOIR':'KNOWLEDGE',
  "Un espace consacré à la lecture, à la recherche et à l'apprentissage.":"A space dedicated to reading, research and learning.",
  'NOS ESPACES':'OUR SPACES','Des espaces pour':'Spaces to','vivre vos projets':'bring your projects to life',
  'Mbolo dispose de plusieurs espaces pouvant accueillir des activités, rencontres, cérémonies et événements.':'Mbolo has several spaces for activities, gatherings, ceremonies and events.',
  'Salle polyvalente':'Multi-purpose hall','ESPACE ÉVÉNEMENTIEL':'EVENT SPACE',
  'Cérémonies, conférences, réunions, meetings et événements.':'Ceremonies, conferences, meetings and events.',
  'Espace vert':'Green space','PLEIN AIR':'OUTDOORS',
  'Cérémonies, pique-niques, rencontres et moments de détente.':'Ceremonies, picnics, gatherings and relaxing moments.',
  'Stade de football':'Football field','Terrains sportifs':'Sports fields',
  'Football, basketball et activités sportives.':'Football, basketball and other sports.',
  'GASTRONOMIE':'FOOD & DINING','Restaurant & Boukarou':'Restaurant & Boukarou',
  'Restauration, détente et moments conviviaux.':'Dining, relaxation and good company.',
  'Lecture & recherche':'Reading & research','Wi-Fi gratuit':'Free Wi-Fi',
  'Connexion Internet':'Internet access','Salle de sport':'Gym',
  'Équipements & coaching':'Equipment & coaching','Restaurant':'Restaurant','Art culinaire':'Culinary arts',
  'AGENDA':'WHAT’S ON','Les prochains':'Upcoming','rendez-vous':'events',
  'Retrouvez prochainement ici les événements, ateliers, formations, spectacles, compétitions et activités organisés au Centre.':'Check back for events, workshops, training sessions, shows, competitions and activities at the Centre.',
  'ACTUALITÉS':'NEWS','La vie du':'Life at','Centre Mbolo':'Mbolo Centre',
  'Découvrez les dernières nouvelles, activités et initiatives du Centre.':'Discover the Centre’s latest news, activities and initiatives.',
  'EN IMAGES':'IN PICTURES','La galerie':'Mbolo','Mbolo':'Mbolo','Loisirs':'Leisure',
  'Retrouvez les moments forts et les espaces du Centre.':'Explore highlights and spaces at the Centre.',
  'ENSEMBLE':'TOGETHER','Nos':'Our','partenaires':'partners',
  'Les organisations et acteurs qui accompagnent les initiatives du Centre.':'The organizations and people supporting the Centre’s initiatives.',
  'UNE IDÉE ? UN PROJET ?':'AN IDEA? A PROJECT?','Faites vivre vos projets à Mbolo.':'Bring your projects to life at Mbolo.',
  'Vous souhaitez organiser une cérémonie, une conférence, une activité culturelle, un événement sportif ou une rencontre ?':'Would you like to hold a ceremony, conference, cultural activity, sporting event or gathering?',
  'CONTACT':'CONTACT','Parlons de votre':'Let’s talk about your','projet':'project',
  'Une question, une réservation, une proposition de partenariat ou simplement envie de découvrir Mbolo ?':'Have a question, want to make a booking or propose a partnership, or simply want to discover Mbolo?',
  'Adresse':'Address','À côté de la Paroisse Saint Rosaire d’Akon, Sangmélima, Région du Sud, Cameroun':'Beside Saint Rosaire d’Akon Parish, Sangmélima, South Region, Cameroon',
  'Téléphone':'Phone','Email':'Email','Horaires':'Opening hours',
  'Lundi–vendredi : 08h00–16h00':'Monday–Friday: 8:00 am–4:00 pm',
  'Samedi : 07h00–12h00':'Saturday: 7:00 am–12:00 pm','Dimanche : fermé':'Sunday: closed',
  'Nom complet':'Full name','Votre nom':'Your name','Votre email (facultatif)':'Your email (optional)',
  'Sujet':'Subject','Objet de votre demande':'Subject of your inquiry','Message':'Message',
  'Votre message...':'Your message...','Envoyer le message':'Send message',
  'Un espace de culture, de transmission, de créativité, de sport et de rencontre au cœur de Sangmélima.':'A place for culture, learning, creativity, sports and community in the heart of Sangmélima.',
  'Navigation':'Navigation','Découvrir':'Discover','Région du Sud':'South Region','Cameroun':'Cameroon',
  'Nous rendre visite →':'Visit us →','© 2026 Centre Culturel Polyvalent Mbolo. Tous droits réservés.':'© 2026 Mbolo Cultural Centre. All rights reserved.',
  'Culture • Jeunesse • Patrimoine • Partage':'Culture • Youth • Heritage • Sharing',
  'Fermer':'Close','Retour en haut':'Back to top',
  'Aucun média dans cette catégorie.':'No media in this category.','Autres':'Other'
};
const originalText=new WeakMap(),originalAttributes=new WeakMap();
function translateStaticPage(){
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const node=walker.currentNode;
    if(!originalText.has(node))originalText.set(node,node.nodeValue);
    const original=originalText.get(node);
    const trimmed=original.trim();
    const normalized=trimmed.replace(/\s+/g,' ');
    if(lang==='en'&&node.parentElement?.closest('#galerie .section-heading h2 span')&&normalized==='Mbolo'){
      const start=original.length-original.trimStart().length;
      node.nodeValue=original.slice(0,start)+'Gallery'+original.slice(original.trimEnd().length);
    }else if(lang==='en'&&STATIC_EN[normalized]){
      const start=original.length-original.trimStart().length;
      node.nodeValue=original.slice(0,start)+STATIC_EN[normalized]+original.slice(original.trimEnd().length);
    }else node.nodeValue=original;
  }
  document.querySelectorAll('[alt],[aria-label],[placeholder],[content]').forEach(el=>{
    let originals=originalAttributes.get(el);
    if(!originals){originals={};originalAttributes.set(el,originals)}
    ['alt','aria-label','placeholder','content'].forEach(name=>{
      if(!el.hasAttribute(name))return;
      if(!(name in originals))originals[name]=el.getAttribute(name);
      const original=originals[name];
      el.setAttribute(name,lang==='en'?(STATIC_EN[original]||original):original);
    });
  });
  document.title=lang==='en'?(STATIC_EN[originalTitle]||originalTitle):originalTitle;
  const burger=$('#burger');
  if(burger){const open=burger.getAttribute('aria-expanded')==='true';burger.setAttribute('aria-label',lang==='en'?(open?'Close menu':'Open menu'):(open?'Fermer le menu':'Ouvrir le menu'))}
  const toggle=$('#language-toggle');
  if(toggle)toggle.setAttribute('aria-label',lang==='en'?'Switch to French':'Passer en anglais');
  updateThemeButton();
  refreshProgressiveLists();
}
const originalTitle=document.title;
let site={},announcements=[],newsItems=[],eventItems=[],galleryItems=[],partnerItems=[],currentAnnouncement=0,lang='fr',announcementTimer;
const THEME_STORAGE_KEY='mbolo-theme';
const PROGRESSIVE_LABELS={
  activities:{fr:['Voir plus d’activités','Voir moins d’activités'],en:['Show more activities','Show fewer activities']},
  spaces:{fr:['Voir tous les espaces','Réduire les espaces'],en:['Show all spaces','Show fewer spaces']},
  gallery:{fr:['Voir toute la galerie','Réduire la galerie'],en:['Show the full gallery','Show less']},
  events:{fr:['Voir tous les événements','Réduire les événements'],en:['Show all events','Show fewer events']},
  news:{fr:['Voir toutes les actualités','Réduire les actualités'],en:['Show all news','Show fewer news']},
  partners:{fr:['Voir tous les partenaires','Réduire les partenaires'],en:['Show all partners','Show fewer partners']}
};
const progressiveLists=[];
function updateThemeButton(){
  const button=$('#theme-toggle');
  if(!button)return;
  const isDark=document.documentElement.dataset.theme==='dark';
  const label=lang==='en'?(isDark?'Switch to day mode':'Switch to night mode'):(isDark?'Passer en mode jour':'Passer en mode nuit');
  button.innerHTML=`<span aria-hidden="true">${isDark?'☀':'☾'}</span>`;
  button.setAttribute('aria-label',label);
  button.title=label;
}
function applyTheme(theme,persist=true){
  const selected=theme==='dark'?'dark':'light';
  document.documentElement.dataset.theme=selected;
  updateThemeButton();
  if(persist){
    try{localStorage.setItem(THEME_STORAGE_KEY,selected)}
    catch(error){console.warn('Le choix du thème ne peut pas être mémorisé :',error)}
  }
}
function readPreferredTheme(){
  try{return localStorage.getItem(THEME_STORAGE_KEY)==='dark'?'dark':'light'}
  catch(error){console.warn('Le thème mémorisé ne peut pas être lu :',error);return 'light'}
}
function setupStickyAnnouncement(){
  const strip=$('#announcement-strip');
  if(!strip)return;
  const updateHeight=()=>document.documentElement.style.setProperty('--announcement-height',`${Math.ceil(strip.getBoundingClientRect().height)}px`);
  updateHeight();
  if('ResizeObserver' in window)new ResizeObserver(updateHeight).observe(strip);
  window.addEventListener('resize',updateHeight,{passive:true});
}
function updateProgressiveButton(list){
  const labels=PROGRESSIVE_LABELS[list.key][lang];
  list.button.textContent=labels[list.expanded?1:0];
  list.button.setAttribute('aria-expanded',String(list.expanded));
}
function refreshProgressiveList(list){
  list.items=Array.from(list.grid.children);
  const hasMore=list.items.length>list.visibleCount;
  list.button.hidden=!hasMore;
  if(!hasMore)list.expanded=false;
  list.items.forEach((item,index)=>{
    const collapsed=index>=list.visibleCount&&!list.expanded;
    item.toggleAttribute('inert',collapsed);
    if(collapsed)item.setAttribute('aria-hidden','true');
    else item.removeAttribute('aria-hidden');
  });
  if(!hasMore||list.expanded)list.grid.style.maxHeight='none';
  else{
    const gridTop=list.grid.getBoundingClientRect().top;
    const lastVisible=list.items[list.visibleCount-1];
    list.grid.style.maxHeight=`${Math.ceil(lastVisible.getBoundingClientRect().bottom-gridTop)}px`;
  }
  updateProgressiveButton(list);
}
function refreshProgressiveLists(){progressiveLists.forEach(refreshProgressiveList)}
function toggleProgressiveList(list){
  list.expanded=!list.expanded;
  list.items.forEach((item,index)=>{
    const collapsed=index>=list.visibleCount&&!list.expanded;
    item.toggleAttribute('inert',collapsed);
    if(collapsed)item.setAttribute('aria-hidden','true');
    else item.removeAttribute('aria-hidden');
  });
  updateProgressiveButton(list);
  if(list.expanded){
    list.grid.style.maxHeight=`${list.grid.getBoundingClientRect().height}px`;
    requestAnimationFrame(()=>{list.grid.style.maxHeight=`${list.grid.scrollHeight}px`});
    list.grid.addEventListener('transitionend',event=>{
      if(event.propertyName==='max-height'&&list.expanded)list.grid.style.maxHeight='none';
    },{once:true});
  }else{
    list.grid.style.maxHeight=`${list.grid.getBoundingClientRect().height}px`;
    requestAnimationFrame(()=>refreshProgressiveList(list));
  }
}
function setupProgressiveLists(){
  const configs=[
    ['.activities-grid','activities',4],
    ['.spaces-grid','spaces',2],
    ['#gallery-grid','gallery',6],
    ['#events-list','events',3],
    ['#news-grid','news',3],
    ['#partners-grid','partners',3]
  ];
  configs.forEach(([selector,key,visibleCount])=>{
    const grid=$(selector);
    if(!grid)return;
    grid.classList.add('show-more-grid');
    const button=document.createElement('button');
    button.className='show-more-button';
    button.type='button';
    button.setAttribute('aria-controls',grid.id||(grid.id=`progressive-${key}`));
    grid.after(button);
    const list={grid,button,key,visibleCount,items:[],expanded:false};
    progressiveLists.push(list);
    button.addEventListener('click',()=>toggleProgressiveList(list));
    refreshProgressiveList(list);
  });
}
async function load(key){try{const r=await fetch(DATA[key],{cache:'no-cache'});if(!r.ok)throw Error(`${r.status} ${r.statusText}`);return await r.json()}catch(err){console.error('Chargement de '+key+' impossible :',err);return key==='site'?{}:[]}}
function waLink(message){return 'https://wa.me/'+(site.whatsapp||'237697405740')+'?text='+encodeURIComponent(message)}
function localized(item,key){return lang==='en'?(item[key+'_en']||item[key]||''):(item[key]||'')}
function renderAnnouncements(){const el=$('#announcement-content');if(!el)return;const list=announcements.filter(a=>a.active!==false);if(!list.length){el.textContent=lang==='en'?'Welcome to Mbolo Cultural Centre':'Bienvenue au Centre Culturel Polyvalent Mbolo';return}currentAnnouncement=(currentAnnouncement+list.length)%list.length;const a=list[currentAnnouncement];const title=localized(a,'title');el.innerHTML=`<a href="${esc(a.url||'#evenements')}">${esc(title)}</a>`;const controls=$('.announcement-controls');if(controls)controls.hidden=list.length<2}
function changeAnnouncement(delta){const n=announcements.filter(a=>a.active!==false).length;if(!n)return;currentAnnouncement=(currentAnnouncement+delta+n)%n;renderAnnouncements()}
function openModal(html){const modal=$('#content-modal');if(!modal)return;$('#modal-body').innerHTML=html;modal.hidden=false;document.body.style.overflow='hidden';$('#modal-close')?.focus()}
function closeModal(){const m=$('#content-modal');if(m){m.hidden=true;document.body.style.overflow='';}}
function renderNews(){const el=$('#news-grid');if(!el)return;el.innerHTML=newsItems.length?newsItems.filter(n=>n.published!==false).map((n,i)=>`<article class="news-card dynamic-card"><div class="news-image"><img loading="lazy" decoding="async" src="${esc(n.image||'images/actualite-culture.webp')}" alt="${esc(localized(n,'title'))}"><span>${esc(n.category||'ACTUALITÉS')}</span></div><div class="news-content dynamic-card-body"><small class="card-meta">${esc(n.date||'')}</small><h3>${esc(localized(n,'title'))}</h3><p>${esc(localized(n,'excerpt'))}</p><button class="text-action" type="button" data-news="${i}">${lang==='en'?'Read article →':'Lire l’article →'}</button></div></article>`).join(''):`<div class="empty-state">${lang==='en'?'News and stories will be published here soon.':'Les prochaines actualités seront publiées ici.'}</div>`;el.querySelectorAll('[data-news]').forEach(b=>b.addEventListener('click',()=>{const n=newsItems.filter(x=>x.published!==false)[Number(b.dataset.news)];if(!n)return;openModal(`${n.image?`<img decoding="async" src="${esc(n.image)}" alt="${esc(localized(n,'title'))}">`:''}<p class="card-meta">${esc(n.date||'')} · ${esc(n.category||'')}</p><h2 id="modal-title">${esc(localized(n,'title'))}</h2><div class="modal-content">${esc(localized(n,'content')||localized(n,'excerpt')).replace(/\n/g,'<br>')}</div>`)}))}
function renderEvents(){const el=$('#events-list');if(!el)return;const list=eventItems.filter(e=>e.published!==false).sort((a,b)=>(a.date||'').localeCompare(b.date||''));el.innerHTML=list.length?list.map((e,i)=>`<article class="dynamic-card"><img loading="lazy" decoding="async" src="${esc(e.image||'images/actualite-evenement.webp')}" alt="${esc(localized(e,'title'))}"><div class="dynamic-card-body"><div class="card-meta">${esc(e.date||(lang==='en'?'Date to be confirmed':'Date à préciser'))} ${e.time?' · '+esc(e.time):''}${e.location?' · '+esc(e.location):''}</div><h3>${esc(localized(e,'title'))}</h3><p>${esc(localized(e,'description'))}</p><div class="card-actions"><button class="btn btn-primary" type="button" data-event="${i}">${lang==='en'?'Event details':'Détails de l’événement'}</button></div></div></article>`).join(''):`<div class="empty-state">${lang==='en'?'No upcoming event has been announced yet.':'Aucun événement à venir n’est publié pour le moment. Revenez bientôt !'}</div>`;el.querySelectorAll('[data-event]').forEach(b=>b.addEventListener('click',()=>{const e=list[Number(b.dataset.event)];if(!e)return;const title=localized(e,'title');const msg=(lang==='en'?'Hello, I would like information or to register for: ':'Bonjour, je souhaite des informations ou m’inscrire à : ')+title;openModal(`${e.image?`<img decoding="async" src="${esc(e.image)}" alt="${esc(title)}">`:''}<p class="card-meta">${esc(e.date||'')} ${e.time?'· '+esc(e.time):''}</p><h2 id="modal-title">${esc(title)}</h2><div class="modal-content">${esc(localized(e,'description')).replace(/\n/g,'<br>')}</div><p><strong>${lang==='en'?'Location':'Lieu'} :</strong> ${esc(e.location||(lang==='en'?'Mbolo Centre':'Centre Mbolo'))}</p><a class="btn btn-primary" href="${waLink(msg)}" target="_blank" rel="noopener">${lang==='en'?'Register / contact via WhatsApp':'S’inscrire / contacter via WhatsApp'}</a>`)}))}
function renderGallery(){const filters=$('#gallery-filters'),grid=$('#gallery-grid');if(!filters||!grid)return;const cats=[lang==='en'?'All':'Tout',...new Set(galleryItems.map(x=>x.category||'Autres'))];filters.innerHTML=cats.map((c,i)=>`<button type="button" class="${i===0?'active':''}" data-filter="${esc(c)}">${esc(c)}</button>`).join('');function show(cat){const all=cat===(lang==='en'?'All':'Tout');const rows=all?galleryItems:galleryItems.filter(x=>(x.category||'Autres')===cat);grid.innerHTML=rows.length?rows.map(x=>`<figure class="gallery-card">${x.type==='video'&&x.url?`<a href="${esc(x.url)}" target="_blank" rel="noopener"><div class="video-placeholder"><i class="fas fa-circle-play"></i></div></a>`:`<a href="${esc(x.image)}" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="${esc(x.image)}" alt="${esc(localized(x,'title'))}"></a>`}<figcaption>${esc(localized(x,'title'))} · ${esc(x.category||'')}</figcaption></figure>`).join(''):`<div class="empty-state">${lang==='en'?'No media in this category.':'Aucun média dans cette catégorie.'}</div>`}filters.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{filters.querySelectorAll('button').forEach(x=>x.classList.remove('active'));b.classList.add('active');show(b.dataset.filter)}));show(cats[0])}
function renderPartners(){const el=$('#partners-grid');if(!el)return;el.innerHTML=partnerItems.length?partnerItems.filter(p=>p.published!==false).map(p=>`<article class="partner-card">${p.logo?`<img loading="lazy" decoding="async" src="${esc(p.logo)}" alt="${lang==='en'?'Logo':'Logo'} ${esc(p.name)}">`:`<div class="partner-mark">${esc((p.name||'P').slice(0,1))}</div>`}<h3>${esc(p.name)}</h3><p>${esc(localized(p,'description')||(lang==='en'?'Partner of Mbolo Cultural Centre.':'Partenaire du Centre Culturel Polyvalent Mbolo.'))}</p>${p.url?`<a href="${esc(p.url)}" target="_blank" rel="noopener">${lang==='en'?'Learn more':'En savoir plus'}</a>`:''}</article>`).join(''):`<div class="empty-state">${lang==='en'?'Our partners will be featured here soon.':'Les partenaires du Centre seront présentés ici prochainement.'}</div>`}
function setupContact(){const form=$('#contact-form');if(!form)return;form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const v=new FormData(form);const msg=lang==='en'?`Message from the Mbolo Centre website\nName: ${v.get('name')}\nEmail: ${v.get('email')||'Not provided'}\nSubject: ${v.get('subject')}\nMessage: ${v.get('message')}`:`Message depuis le site du Centre Mbolo\nNom : ${v.get('name')}\nEmail : ${v.get('email')||'Non renseigné'}\nSujet : ${v.get('subject')}\nMessage : ${v.get('message')}`;const url=waLink(msg);const w=window.open(url,'_blank','noopener,noreferrer');if(!w)window.location.href=url;});}
function setupSocials(){const socials=site.socials||{};document.querySelectorAll('[data-social]').forEach(a=>{const url=socials[a.dataset.social];if(url){a.href=url;a.hidden=false}else a.hidden=true})}
function setupUI(){const burger=$('#burger'),menu=$('#mobile-menu');if(burger&&menu){burger.addEventListener('click',()=>{const open=menu.classList.toggle('active');burger.setAttribute('aria-expanded',String(open));burger.setAttribute('aria-label',lang==='en'?(open?'Close menu':'Open menu'):(open?'Fermer le menu':'Ouvrir le menu'))});menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('active');burger.setAttribute('aria-expanded','false')}))}const top=$('#back-to-top');window.addEventListener('scroll',()=>top?.classList.toggle('show',window.scrollY>500),{passive:true});top?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));$('#announcement-prev')?.addEventListener('click',()=>changeAnnouncement(-1));$('#announcement-next')?.addEventListener('click',()=>changeAnnouncement(1));$('#gallery-filters')?.addEventListener('click',()=>requestAnimationFrame(refreshProgressiveLists));$('#modal-close')?.addEventListener('click',closeModal);$('#content-modal')?.addEventListener('click',e=>{if(e.target.id==='content-modal')closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});$('#theme-toggle')?.addEventListener('click',()=>applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));$('#language-toggle')?.addEventListener('click',()=>{lang=lang==='fr'?'en':'fr';document.documentElement.lang=lang;$('#language-toggle').textContent=lang==='fr'?'EN':'FR';renderAnnouncements();renderNews();renderEvents();renderGallery();renderPartners();translateStaticPage()})}
document.addEventListener('DOMContentLoaded',async()=>{applyTheme(readPreferredTheme(),false);setupStickyAnnouncement();setupProgressiveLists();const [s,a,n,e,g,p]=await Promise.all([load('site'),load('announcements'),load('news'),load('events'),load('gallery'),load('partners')]);site=s;announcements=a;newsItems=n;eventItems=e;galleryItems=g;partnerItems=p;renderAnnouncements();renderNews();renderEvents();renderGallery();renderPartners();setupContact();setupUI();setupSocials();translateStaticPage();if(window.AOS)AOS.init({duration:700,easing:'ease-out-cubic',once:true,offset:70});announcementTimer=setInterval(()=>{if(document.hidden)return;const count=announcements.filter(x=>x.active!==false).length;if(count>1)changeAnnouncement(1)},6500)});
