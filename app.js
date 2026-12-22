'use strict';
const TG='https://t.me/profitcast_official_online';
let lang='ru', active=0, chatIndex=0, draftText='';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const el=(tag,cls,content)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e};
const tr=k=>lexicon[k]?.[LANGS.indexOf(lang)]??k;
const icons={world:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 0 0 18M12 3a15 15 0 0 1 0 18"/>',chev:'<path d="m8 10 4 4 4-4"/>',tg:'<path fill="currentColor" stroke="none" d="M3 11 21 4l-4 16-6-5-3 3v-6l9-5-11 6z"/>',menu:'<path d="M3 8h18M3 16h18"/>',play:'<path d="m8 5 12 7-12 7z" fill="currentColor" stroke="none"/>',calendar:'<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M8 3v4m8-4v4M4 10h16m-12 5 3 3 5-5"/>',pin:'<path d="M19 11c0 5-7 11-7 11S5 16 5 11a7 7 0 1 1 14 0z"/><circle cx="12" cy="11" r="2"/>',left:'<path d="m14 7-5 5 5 5"/>',right:'<path d="m10 7 5 5-5 5"/>',translate:'<path d="M2 5h12M8 2v3M5 8c1 4 4 7 8 8M12 5C11 10 7 14 2 17M13 21l5-12 5 12m-8-4h6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9h.01"/>',house:'<path d="m3 11 9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'};
icons.go='<path d="M5 19 18 6M6 6h12v12"/>';
icons.down='<path d="M12 3v17m-7-7 7 7 7-7"/>';
icons.left='<path d="M20 12H4m7-7-7 7 7 7"/>';
icons.right='<path d="M4 12h16m-7-7 7 7-7 7"/>';
$$('[data-icon]').forEach(x=>{x.setAttribute('aria-hidden','true');x.innerHTML='<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">'+(icons[x.dataset.icon]||'')+'</svg>'});
const topics=[
{image:1,color:'#fff1b6',name:['Музыка','Music','Muzică','Música'],title:['Плейлист на выходные','Weekend playlist','Playlist de weekend','Lista para el fin de semana'],desc:['Обсуди любимые песни и предложи зрителю поделиться своим плейлистом.','Talk about favorite songs and ask the viewer about their playlist.','Discutați despre melodii preferate și playlisturi.','Habla de canciones favoritas y pide al espectador su lista.'],q:'What song cheers you up?',qt:['Какая песня поднимает тебе настроение?','What song cheers you up?','Ce melodie îți ridică moralul?','¿Qué canción te anima?'],a:'I love jazz.',at:['Я люблю джаз.','I love jazz.','Îmi place jazzul.','Me encanta el jazz.']},
{image:0,color:'#e7f5ff',name:['Игры','Games','Jocuri','Juegos'],title:['Любимые игры','Favorite games','Jocuri preferate','Juegos favoritos'],desc:['Обсуди жанры и любимые игры собеседника.','Discuss genres and the viewer’s favorite games.','Discutați despre genuri și jocurile preferate.','Habla de géneros y juegos favoritos.'],q:'Do you like team games?',qt:['Тебе нравятся командные игры?','Do you like team games?','Îți plac jocurile de echipă?','¿Te gustan los juegos en equipo?'],a:'Yes, I play with friends.',at:['Да, играю с друзьями.','Yes, I play with friends.','Da, joc cu prietenii.','Sí, juego con amigos.']},
{image:2,color:'#e2f4f2',name:['Путешествия','Travel','Călătorii','Viajes'],title:['Любимый город','Favorite city','Orașul preferat','Ciudad favorita'],desc:['Спроси зрителя, какой город он хотел бы посетить.','Ask which city the viewer would like to visit.','Întreabă ce oraș ar vrea să viziteze.','Pregunta qué ciudad le gustaría visitar.'],q:'What city would you visit?',qt:['Какой город хочешь посетить?','What city would you visit?','Ce oraș ai vizita?','¿Qué ciudad visitarías?'],a:'I would visit Tokyo.',at:['Хочу побывать в Токио.','I would visit Tokyo.','Aș vizita Tokyo.','Visitaría Tokio.']},
{image:3,color:'#fff2d8',name:['Кино и сериалы','Movies & TV','Filme și seriale','Cine y series'],title:['Кино без спойлеров','Movies without spoilers','Filme fără spoilere','Cine sin spoilers'],desc:['Поделись названием любимого фильма.','Share the title of a favorite movie.','Spune titlul filmului preferat.','Comparte el título de una película favorita.'],q:'What movie do you recommend?',qt:['Какой фильм посоветуешь?','What movie do you recommend?','Ce film recomanzi?','¿Qué película recomiendas?'],a:'I like comedies.',at:['Я люблю комедии.','I like comedies.','Îmi plac comediile.','Me gustan las comedias.']},
{image:4,color:'#eaf1fc',name:['Творчество','Creativity','Creativitate','Creatividad'],title:['Любимые цвета','Favorite colors','Culori preferate','Colores favoritos'],desc:['Обсуди творческие увлечения и любимые цвета.','Talk about creative hobbies and favorite colors.','Discutați despre hobby-uri creative și culori.','Habla de aficiones creativas y colores.'],q:'What are your favorite colors?',qt:['Какие твои любимые цвета?','What are your favorite colors?','Care sunt culorile tale preferate?','¿Cuáles son tus colores favoritos?'],a:'Blue and yellow.',at:['Голубой и жёлтый.','Blue and yellow.','Albastru și galben.','Azul y amarillo.']}
];
function local(a){return a[LANGS.indexOf(lang)]}
function format(e,text){e.replaceChildren();let [first,accent,...tail]=text.split('~');e.append(document.createTextNode(first));if(accent!==undefined){const em=el('em','',accent+(tail.length?'~'+tail.join('~'):''));e.append(em)}}
function reply(who,en,translation,me){const r=el('div','reply'),a=el('span','avatar'+(me?' me':''),who),body=el('div');body.append(el('b','',en));if(translation!==en)body.append(el('p','',translation));r.append(a,body);return r}
function renderTopic(){const x=topics[active];$('#subject').textContent=local(x.title);$('#question').textContent=local(x.desc);$('#replies').replaceChildren(reply('M',x.q,local(x.qt),false),reply(tr('you'),local(x.at),x.a,true));$$('.topic').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));$('#prev').disabled=active===0;$('#next').disabled=active===topics.length-1}
const canMove=()=>!document.body.classList.contains('still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
const easeFlow='cubic-bezier(.36,.06,.18,1)';
// Preserve the space occupied by the previous content as the new one arrives.
function resizeWithContent(box,update){
 if(!canMove()||!box.animate){update();return}
 const before=box.getBoundingClientRect().height;
 box.getAnimations().filter(a=>a.id==='size').forEach(a=>a.cancel());
 update();
 const after=box.getBoundingClientRect().height;
 if(Math.abs(before-after)>.5)
   box.animate([{height:before+'px'},{height:after+'px'}],{id:'size',duration:620,easing:easeFlow});
}
function selectTopic(i,scroll=true){
 const last=active;
 active=Math.max(0,Math.min(topics.length-1,i));
 if(last===active)return;
 resizeWithContent($('.sample'),renderTopic);
 const item=$$('.topic')[active];
 if(scroll&&matchMedia('(max-width:760px)').matches){
   const strip=$('.topics');
   strip.scrollTo({left:item.offsetLeft-(strip.clientWidth-item.offsetWidth)/2,behavior:document.body.classList.contains('still')?'instant':'smooth'});
 }
 if(canMove()){
   const dir=Math.sign(active-last);
   const copy=$('.prompt');
   copy.getAnimations().forEach(a=>a.cancel());
   copy.animate([{opacity:.32,transform:'translate3d('+dir*13+'px,5px,0)'},{opacity:1,transform:'none'}],{duration:720,easing:easeFlow});
   const tint=$('.sample');
   tint.style.setProperty('--tone',topics[active].color);
 }
}
topics.forEach((v,i)=>{const b=el('button','topic');b.type='button';b.style.setProperty('--tile',v.color);b.setAttribute('aria-pressed','false');let img=el('img');img.src='topic'+v.image+'.webp';img.alt='';img.loading='lazy';img.width=350;img.height=350;b.append(img,el('span'));b.addEventListener('click',()=>selectTopic(i));$('.topics').append(b)});
$('#prev').onclick=()=>selectTopic(active-1);$('#next').onclick=()=>selectTopic(active+1);
const timeline=[['d1','p1'],['d2','p2','h3'],['d3','p3','h4'],['d4','p4']];
function renderTimeline(){$('#timeline').replaceChildren(...timeline.map(([h,p,d])=>{const li=el('li'),head=el('h3','',tr(h));if(d)head.append(el('small','',tr(d)));li.append(head,el('p','',tr(p)));return li}))}
function renderFAQ(){const open=$$('.questions details').map((d,i)=>d.open?i:null).filter(i=>i!==null);$('.questions').replaceChildren(...Array.from({length:7},(_,i)=>{const d=el('details');d.open=open.includes(i)||(!open.length&&i===0);d.append(el('summary','',tr('q'+(i+1))),el('p','',tr('a'+(i+1))));return d}))}
const heroMessages=[{name:'Mia',en:'What’s on your playlist?',t:['Что у тебя в плейлисте?','What’s on your playlist?','Ce ai în playlist?','¿Qué tienes en tu lista?']},{name:null,en:'I love jazz.',t:['Я люблю джаз.','I love jazz.','Îmi place jazzul.','Me encanta el jazz.']},{name:'Mia',en:'I play jazz on the piano!',t:['Я играю джаз на пианино!','I play jazz on the piano!','Cânt jazz la pian!','¡Toco jazz en el piano!']}];
function renderChat(){const m=heroMessages[chatIndex],name=m.name||tr('you'),body=el('div','chatcopy'),head=el('div','chatname',name);head.append(el('small','',lang==='en'?'EN':m.name?'EN / '+lang.toUpperCase():lang.toUpperCase()+' / EN'));body.append(head,el('p','',m.name?m.en:local(m.t)));if(lang!=='en')body.append(el('p','trans',m.name?local(m.t):m.en));const row=el('div','chatline');row.append(el('div','avatar',m.name?'M':name[0]),body);$('#chat-card').replaceChildren(row)}
function setLang(l){lang=LANGS.includes(l)?l:'ru';document.documentElement.lang=lang;$('#lang').value=lang;$$('[data-t]').forEach(e=>format(e,tr(e.dataset.t)));$$('[data-ph]').forEach(e=>e.placeholder=tr(e.dataset.ph));$$('.topic').forEach((b,i)=>b.querySelector('span').textContent=local(topics[i].name));renderTopic();renderTimeline();renderFAQ();renderChat();if(draftText)$('#copy-status').textContent='';try{localStorage.setItem('profitcast-lang',lang)}catch{}}
let saved='ru';try{saved=localStorage.getItem('profitcast-lang')||'ru'}catch{}setLang(saved);$('#lang').onchange=e=>setLang(e.target.value);
function nextMessage(){
 const box=$('#chat-card'), old=box.querySelector('.chatline:not(.leaving)');
 chatIndex=(chatIndex+1)%heroMessages.length;
 resizeWithContent(box,renderChat);
 if(!canMove()||!old)return;
 old.classList.add('leaving');
 old.setAttribute('aria-hidden','true');
 box.append(old);
 const out=old.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-8px)'}],{duration:380,easing:'ease-in-out',fill:'forwards'});
 out.onfinish=()=>old.remove();
 box.firstElementChild.animate([{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{delay:200,duration:575,easing:easeFlow,fill:'backwards'});
}
const burger=$('#burger'),menu=$('#menu');
function closeMenu(){
  burger.setAttribute('aria-expanded','false');
  menu.classList.remove('open');
}
burger.onclick=e=>{
  const open=menu.classList.toggle('open');
  burger.setAttribute('aria-expanded',String(open));
  if(open&&e.detail===0)menu.querySelector('a').focus({preventScroll:true});
};
$$('#menu a').forEach(a=>a.onclick=closeMenu);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.classList.contains('open')){
    closeMenu();
    burger.focus({preventScroll:true});
  }
});
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!burger.contains(e.target))closeMenu()});
document.addEventListener('focusin',e=>{if(!menu.contains(e.target)&&e.target!==burger)closeMenu()});
matchMedia('(max-width:930px)').addEventListener('change',closeMenu);
const form=$('#local'),inputs=Array.from(form.querySelectorAll('input')),about=form.querySelector('textarea');inputs.forEach(e=>e.addEventListener('input',()=>e.setCustomValidity('')));
$('#prepare').disabled=false;
form.addEventListener('submit',e=>{e.preventDefault();for(const f of inputs){if(!f.value.trim()){f.setCustomValidity(local(['Заполни поле.','Fill in this field.','Completează câmpul.','Completa este campo.']));f.reportValidity();return}}if(!form.reportValidity())return;
 const [name,age,country,contact]=inputs.map(i=>i.value.trim());if(!Number.isInteger(Number(age))||Number(age)<18||Number(age)>120)return;
 draftText=['ProfitCast — '+local(['Новая заявка','New application','Cerere nouă','Nueva solicitud']),tr('name')+': '+name,tr('age')+': '+age,tr('country')+': '+country,'Telegram / WhatsApp: '+contact,tr('about')+': '+(about.value.trim()||'—')].join('\n');
 $('#draft').value=draftText;$('#open-tg').href=TG+'?text='+encodeURIComponent(draftText);form.reset();
 resizeWithContent($('.form'),()=>{form.hidden=true;$('#thanks').hidden=false});
 $('#open-tg').focus({preventScroll:true});
 $('#open-tg').scrollIntoView({block:'nearest',behavior:canMove()?'smooth':'instant'});
});
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(draftText);$('#copy-status').textContent=tr('copied')}catch{$('#draft').focus();$('#draft').select();$('#copy-status').textContent=tr('copyfail')}};
$('#restart').onclick=()=>{
 draftText='';$('#draft').value='';$('#open-tg').removeAttribute('href');$('#copy-status').textContent='';
 resizeWithContent($('.form'),()=>{$('#thanks').hidden=true;form.hidden=false});
 inputs[0].focus({preventScroll:true});
 inputs[0].scrollIntoView({block:'nearest',behavior:canMove()?'smooth':'instant'});
};
$('#policy').onclick=()=>$('#privacy').showModal();
