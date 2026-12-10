'use strict';
/* Shared presentation helpers; no demo data or API state. */
const paths={
home:'M3 10 12 3 21 10V21H15V14H9V21H3Z',forum:'M3 4H21V20H3ZM3 9H21M9 9V20',chat:'M20 11.5A8.5 8.5 0 0 1 11.5 20 9 9 0 0 1 8 19.3L3 21l1.7-5A8.5 8.5 0 1 1 20 11.5ZM8 10H16M8 14H13',school:'M2 9 12 4 22 9 12 14ZM6 11V17Q12 21 18 17V11M22 9V16',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21V19a8 7 0 0 1 16 0V21',people:'M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21V19a7 7 0 0 1 14 0V21M17 5a4 4 0 0 1 0 7M22 21V19a6 6 0 0 0-4-6',search:'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM16 16l5 5',bell:'M18 8a6 6 0 0 0-12 0c0 7-3 8-3 9h18c0-1-3-2-3-9M10 21h4',arrow:'m9 18 6-6-6-6',back:'m15 18-6-6 6-6',plus:'M12 5V19M5 12H19',book:'M12 5Q8 1 3 3V19q5-2 9 2 4-4 9-2V3q-5-2-9 2ZM12 5V21',bookmark:'M6 4H18V21L12 17 6 21Z',tools:'M14.7 6.3a5 5 0 0 0-6.3 6.3L3 18l3 3 5.4-5.4a5 5 0 0 0 6.3-6.3L14 12l-3-3Z',drop:'M12 3C10 6 5 11 5 15a7 7 0 0 0 14 0c0-4-5-9-7-12ZM9 16c0 2 1 3 3 3',brush:'M14 4 4 14l6 6L20 10ZM3 21l3-6m7-10 6 6',layers:'m12 3 10 6-10 6L2 9ZM2 13l10 6 10-6M2 17l10 6 10-6',box:'M3 7l9-4 9 4v11l-9 4-9-4ZM3 7l9 5 9-5M12 12v10',briefcase:'M3 7H21V21H3ZM8 7V4H16V7M3 13H21M10 13V15H14V13',shield:'m12 3 8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6ZM9 12l2 2 4-4',megaphone:'M3 9V15H7L17 20V4L7 9ZM7 15l2 6h3l-2-5M20 9l2-2M20 15l2 2',help:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3M12 17h.01',check:'m5 12 4 4L19 6',image:'M3 4H21V20H3ZM3 16l5-5 4 4 3-3 6 6M8 8h.01',spark:'M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z',calendar:'M3 5H21V21H3ZM7 3V7M17 3V7M3 10H21',flag:'M5 21V4c6-4 8 4 14 0v11c-6 4-8-4-14 0',lock:'M5 10H19V21H5ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',pin:'m16 3 5 5-4 2-3 5-5-5 5-3ZM10 14l-7 7',heart:'M20 8c0-5-6-6-8-1-2-5-8-4-8 1 0 5 8 11 8 11s8-6 8-11Z',more:'M5 12h.01M12 12h.01M19 12h.01',settings:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM10 3l-.5 3-2 1.2-3-.8-2 3.4 2.2 2.2v2l-2.2 2.2 2 3.4 3-.8 2 1.2.5 3h4.5l.5-3 2-1.2 3 .8 2-3.4-2.2-2.2v-2l2.2-2.2-2-3.4-3 .8-2-1.2-.5-3Z',pencil:'M15 5l4 4M4 20l5-1L21 7l-4-4L5 15Z',send:'m22 2-7 20-4-9-9-4ZM22 2 11 13',paperclip:'m21 11-9 9a5 5 0 0 1-7-7L15 3a3 3 0 0 1 4 4L9 17a1.5 1.5 0 0 1-2-2l9-9',clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7V12l3 2',play:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM10 8l6 4-6 4Z',close:'m6 6 12 12M6 18 18 6',filter:'M4 7H20M7 12H17M10 17H14',logout:'M10 3H4V21H10M10 12H22m-5-5 5 5-5 5',link:'M10 14l4-4M10 16l-2 2a3.5 3.5 0 0 1-4.95-4.95l3.5-3.5a3.5 3.5 0 0 1 4.95 0M14 8l2-2a3.5 3.5 0 0 1 4.95 4.95l-3.5 3.5a3.5 3.5 0 0 1-4.95 0',info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 10V16M12 7h.01'
};
paths.monitor='M3 4H21V16H3ZM12 16V20M8 20H16';
paths.phone='M8 3H16A2 2 0 0 1 18 5V19A2 2 0 0 1 16 21H8A2 2 0 0 1 6 19V5A2 2 0 0 1 8 3ZM11 17H13';
paths.sun='M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42';
paths.moon='M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z';
paths.refresh='M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16M3 21v-5h5';
paths.zoom='M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM15 15l6 6M7 10h6m-3-3v6';
paths.minus='M5 12h14';
paths.reply='M9 10 4 15l5 5M4 15h10a6 6 0 0 0 0-12';
// A centered, balanced paper-plane outline in the same 24px icon grid.
paths.send='M3.4 11.6 20.5 4l-7.6 17.1-2.6-7.2-6.9-2.3ZM10.3 13.9 20.5 4';
const ico=(name,cls='')=>'<svg class="'+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(paths[name]||paths.info)+'"/></svg>';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const a=(route,body,cls='',attrs='')=>'<a href="#'+route+'" class="'+cls+'" '+attrs+'>'+body+'</a>';
const ib=(name,label,route='',act='demo',extra='')=>route?a(route,ico(name)+extra,'icon-btn','aria-label="'+label+'"'):'<button type="button" class="icon-btn" data-action="'+act+'" aria-label="'+label+'">'+ico(name)+extra+'</button>';
const btn=(label,route='',name='',style='primary',act='demo')=>route?a(route,(name?ico(name):'')+label,'btn btn-'+style):'<button type="button" class="btn btn-'+style+'" data-action="'+act+'">'+(name?ico(name):'')+label+'</button>';
const tile=(name,tone='sand')=>'<span class="tile-icon tone-'+tone+'">'+ico(name)+'</span>';
const pill=(label,tone='',name='')=>'<span class="tag '+tone+'">'+(name?ico(name):'')+label+'</span>';
const title=(name,desc='',eyebrow='')=>'<div class="intro">'+(eyebrow?'<span class="eyebrow">'+eyebrow+'</span>':'')+'<h1>'+name+'</h1>'+(desc?'<p>'+desc+'</p>':'')+'</div>';
const heading=(name,route='',more='Все')=>'<div class="section-head"><h2>'+name+'</h2>'+(route?a(route,more+ico('arrow'),'text-link'):'')+'</div>';
const panel=(html,cls='')=>'<div class="panel '+cls+'">'+html+'</div>';
/* Shared disclosure cards and dialog-backed select controls. Plain-text labels and descriptions are escaped. */
function dropdownHeading(label,number){
 const numbered=Number.isInteger(number);
 return (numbered?'<span class="dropdown-number" aria-hidden="true">'+number+'</span>':'')+'<span class="dropdown-label">'+esc(label)+'</span><span class="dropdown-arrow" aria-hidden="true"></span>';
}
function disclosure(label,body,{caption='',number,kind=''}={}){
 return '<details class="disclosure'+(kind?' '+esc(kind):'')+'"><summary class="dropdown-trigger'+(Number.isInteger(number)?' dropdown-numbered':'')+'">'+dropdownHeading(label,number)+'</summary><div class="disclosure-body">'+(caption?'<span class="disclosure-caption">'+esc(caption)+'</span>':'')+'<p>'+esc(body)+'</p></div></details>';
}
const disclosureList=html=>'<div class="disclosure-list">'+html+'</div>';
const dropdownPicker=(id,action,label)=>'<button id="'+esc(id)+'" class="picker-control dropdown-trigger" type="button" data-action="'+esc(action)+'" aria-haspopup="dialog" aria-controls="sheet">'+dropdownHeading(label)+'</button>';
/* Compact in-thread reply reference. Never changes the route or opens a nested thread. */
function replyReference(name,targetId){
 if(!name)return '<span class="reply-reference">'+ico('reply')+'<span>В ответ на комментарий</span></span>';
 return '<button class="reply-reference" type="button" data-action="reply-reference" data-target-id="'+esc(targetId)+'" aria-label="Перейти к комментарию: '+esc(name)+'">'+ico('reply')+'<span>В ответ: '+esc(name)+'</span></button>';
}
function jumpToReply(root,targetId){
 const target=Array.from(root.querySelectorAll('.reply[data-reply-anchor]')).find(el=>el.dataset.replyAnchor===String(targetId));
 if(!target)return false;
 target.focus({preventScroll:true});
 target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 return true;
}
const progress=p=>'<div class="progress-label"><span>Пройдено</span><strong>'+p+'%</strong></div><div class="progress" role="progressbar" aria-valuenow="'+p+'" aria-valuemin="0" aria-valuemax="100" aria-label="Прогресс обучения"><span style="width:'+Math.max(0,Math.min(100,p))+'%"></span></div>';
const note=msg=>'<div class="notice">'+ico('info')+'<span>'+msg+'</span></div>';
const empty=(name,desc,route='',label='Назад',icoName='chat')=>panel('<div class="empty">'+tile(icoName)+'<h3>'+name+'</h3><p>'+desc+'</p>'+(route?btn(label,route,'','secondary'):'')+'</div>');
const row=(route,name,desc,icon,tone='sand',end=ico('arrow'))=>a(route,tile(icon,tone)+'<span class="copy"><strong>'+name+'</strong>'+(desc?'<span class="desc">'+desc+'</span>':'')+'</span><span class="end">'+end+'</span>','list-row');
const ar=(act,name,desc,icon,tone='gray')=>'<button class="list-row" type="button" data-action="'+act+'">'+tile(icon,tone)+'<span class="copy"><strong>'+name+'</strong>'+(desc?'<span class="desc">'+desc+'</span>':'')+'</span><span class="end">'+ico('arrow')+'</span></button>';
const brand=()=>a('home','<img class="brand-logo" src="assets/logo.webp" alt=""><span><strong>Союз Мастеров</strong><small>Профессиональное сообщество</small></span>','brand');
const photoAssets=[{src:'assets/before.webp',alt:'Ванна, пример из галереи сайта',label:'До'},{src:'assets/after.webp',alt:'Ванна после реставрации, пример из галереи сайта',label:'После'}];
