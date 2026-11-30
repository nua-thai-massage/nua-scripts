/* Корзина iamnua.com.
   Это рабочая, сжатая версия — ровно та, что стояла в Footer code
   до выноса. Читаемый исходник лежит в приватном nua-site,
   файл shop-cart-script.html; сжимается скриптом minify-cart.py.
   Править здесь руками не нужно: правка пойдёт в исходник. */

document.addEventListener('DOMContentLoaded',()=>{if(window.__nuaShopInit)return;window.__nuaShopInit=true;const F=0.15;const an=4;const aW=1000;const aF='nua_cart_v1';const ck=' ฿';const z=true;const O='https://hook.eu1.make.com/gu8q1heohu68pvhdsg38uretbwx75b7w';const aX='66937680980';const bK='is-active';const bY='click';const bk='.cart-counter_btn';const PHYS='physical';const aV='data-duration';const cl='function';const NONE='none';const bq='.cart_item-title';const bZ='div';const bo='.cart_price-old';const bn='.cart_price-new';const bl='.cart-counter_value';const aT='.cart-btn-wrapper';const aU='.cart_date-field';const bj='.cart_item-cat';const bm='is-disabled';const bp='.cart_item-tag';const Z={morning:'10:00–13:00',day:'13:00–17:00',evening:'17:00–21:00'};





const bL=(document.documentElement.lang||'en').toLowerCase().slice(0,2);const cm={en:{min:' min',gift:'Gift card',promo:'Special offer',datePh:'Select date',digital:'Digital',physical:'Physical',byEmail:'We send a PDF certificate by email.',atSalon:'Printed card, collect at either branch.',recipient:'Who is it for?',recipientPh:'Recipient name',nameNeeded:'Needed to issue the certificate.',termsBefore:'By paying you agree to the ',termsLink:'Booking, Payment & Cancellation Terms',termsAfter:'.',brNote:'Booking at: ',brRawai:'Rawai',brBangtao:'Bang Tao',brAsk:'Your cart holds treatments from the other spa. Clear it and start a new order for {b}?'},ru:{min:' мин',gift:'Подарочная карта',promo:'Акция',datePh:'Выберите дату',digital:'Электронный',physical:'Пластиковый',byEmail:'Пришлём сертификат PDF на почту.',atSalon:'Печатная карта, забрать в любом салоне.',recipient:'Кому сертификат',recipientPh:'Имя получателя',nameNeeded:'Нужно, чтобы оформить сертификат.',termsBefore:'Оплачивая, вы соглашаетесь с ',termsLink:'условиями бронирования, оплаты и отмены',termsAfter:'.',brNote:'Запись в салон: ',brRawai:'Раваи',brBangtao:'Банг Тао',brAsk:'В корзине услуги другого салона. Очистить её и начать заказ для филиала «{b}»?'},zh:{min:' 分钟',gift:'礼品卡',promo:'特惠',datePh:'选择日期',digital:'电子卡',physical:'实体卡',byEmail:'我们会将 PDF 礼品卡发送到邮箱。',atSalon:'实体卡，可在任一门店领取。',recipient:'送给谁',recipientPh:'收礼人姓名',nameNeeded:'开具礼品卡需要填写姓名。',termsBefore:'付款即表示您同意',termsLink:'预订、付款和取消条款',termsAfter:'。',brNote:'预约门店：',brRawai:'拉威',brBangtao:'邦涛',brAsk:'购物车中有另一家门店的项目。清空并为「{b}」开始新订单吗？'}};const L=cm[bL]||cm.en;
const ao=(bL==='en'?'':'/' +bL)+ '/terms';function a8(){try{const cq=JSON.parse(localStorage.getItem(aF)||'null');return(cq&&cq.items&&typeof cq.items==='object')?cq.items:{};}catch(e){return{};}}function ba(){try{const cq=JSON.parse(localStorage.getItem(aF)||'null');const w=cq&&cq.when;return(w&&typeof w==='object')?{date:w.date||'',time:w.time||''}:{date:'',time:''};}catch(e){return{date:'',time:''};}}

function a9(){try{const cq=JSON.parse(localStorage.getItem(aF)||'null');const g=cq&&cq.gift;return(g&&typeof g==='object')
?{type:g.type===PHYS?PHYS:'digital',name:g.name||''}:{type:'digital',name:''};}catch(e){return{type:'digital',name:''};}}function aS(items){try{localStorage.setItem(aF,JSON.stringify({items:items,when:when,gift:a0}));}catch(e){}}let co=a8();let when=ba();let a0=a9();


if(!Object.keys(co).length){when={date:'',time:''};a0={type:'digital',name:''};}


function bT(cu){return!!cu&&cu.kind==='gift';}

function aL(cu){return!!cu&&cu.kind==='deposit';}
function bw(cu){return!!cu&&cu.fixed===true;}function bz(cu){return bT(cu)?(cu.qty||1):(cu.guests||1);}function bA(cu){return bT(cu)?(cu.amount||0)*(cu.qty||1)
:(cu.base||0)*(cu.guests||1);}function u(){return Object.keys(co).some(k=>!bT(co[k])&&!aL(co[k]));}function T(){return Object.keys(co).some(k=>bT(co[k]));}









const j='custom-amount-gift-card';const am={'gift:custom-amount':j,'gift:golden-resonance':'golden-resonance-therapy-gift-card-special-edition'};
function X(href){const cz=String(href||'').split(/[?#]/)[0].replace(/\/+$/,'');const b9=cz.split('/');return b9.length>1?b9[b9.length-1]:'';}









const al='nua_branch';function A(slug){return/-bangtao$/.test(String(slug||''))?'bangtao':'rawai';}function ay(key,cu){if(key.indexOf('package:')===0)return A(key.slice(8));if(bT(cu)||aL(cu)||key.indexOf('promo:')===0)return null;return A(X(cu&&cu.href));}
function ar(){const keys=Object.keys(co);for(let i=0;i<keys.length;i++){const b=ay(keys[i],co[keys[i]]);if(b)return b;}return null;}function N(){try{return localStorage.getItem(al)||'';}catch(e){return'';}}function aq(b){return b==='bangtao'?L.brBangtao:L.brRawai;}


function bE(key,cu){const b=ay(key,cu);const cF=ar();if(b&&cF&&b!==cF){if(!window.confirm(L.brAsk.replace('{b}',aq(b))))return false;Object.keys(co).forEach(k=>{delete co[k];});}co[key]=cu;return true;}function aM(key,cu){if(key.indexOf('package:')===0){return{kind:'package',slug:key.slice(8),qty:1};}if(bT(cu)){const slug=am[key]||X(cu.href);const cJ={kind:'gift',slug:slug,qty:cu.qty||1};if(slug===j)cJ.amount=cu.amount||0;return cJ;}if(key.indexOf('deposit:')===0){return{kind:'deposit',slug:key.slice(8),qty:cu.guests||1};}if(key.indexOf('promo:')===0){return{kind:'promo',slug:cu.slug||'',qty:1};}return{kind:'service',slug:X(cu.href),duration:parseInt(cu.duration,10)||0,guests:cu.guests||1};}function az(){return Object.keys(co).map(k=>aM(k,co[k]));}


function U(){const b5=az();return b5.length>0&&b5.every(l=>
!!l.slug&&(l.kind!=='service'||l.duration>0));}function q(){return{locale:bL,branch:ar()||N()||'rawai',when:{date:when.date||'',time:when.time||''},gift:{type:a0.type||'digital',name:a0.name||''},items:az()};}


function S(){const cr=document.createElement('form');cr.method='POST';cr.action=O;cr.style.display=NONE;const b2=document.createElement('input');b2.type='hidden';b2.name='payload';b2.value=JSON.stringify(q());cr.appendChild(b2);document.body.appendChild(cr);cr.submit();}
function aw(){return!T()||!!String(a0.name||'').trim();}
function ak(){return Object.keys(co).reduce((n,k)=>
n+(bT(co[k])||aL(co[k])?0:(co[k].guests||0)),0);}
function aE(){return Object.keys(co).reduce((n,k)=>n+bz(co[k]),0);}


const ci=document.querySelectorAll('.shop_card, .service_info');function bH(unit){return unit.querySelector('.txt-headpost, h1')||document.querySelector('h1');}function bi(unit){const t=bH(unit);return t?t.textContent.trim():'';}
function bJ(unit){return bi(unit).toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');}function b1(unit){return Array.from(unit.querySelectorAll('.select-item_wrapper')).filter(b=>
window.getComputedStyle(b).display!==NONE&&parseFloat(b.getAttribute('data-price'))
);}function ap(unit){return b1(unit).find(b=>b.classList.contains(bK))||null;}function ac(unit){const cw=b1(unit);return cw.find(b=>b.getAttribute(aV)==='60')||cw[0]||null;}function K(unit,cp){unit.querySelectorAll('.select-item_wrapper[data-price]').forEach(b=>b.classList.remove(bK));if(cp)cp.classList.add(bK);}





function aR(unit){const cH=unit.querySelector('.shop_card-image')||
document.querySelector('.service_gallery-main img, .service_gallery img');return cH?(cH.currentSrc||cH.getAttribute('src')||''):'';}function Y(unit){const t=unit.querySelector('.shop-card_tag, .service_tag');return t?t.textContent.trim():'';}function bh(unit){const box=unit.closest('.w-dyn-item')||unit.parentElement;const a=box?box.querySelector('a.card-link-overlay'):null;if(a)return a.getAttribute('href')||'';return location.pathname.indexOf('/services/')===0?location.pathname:'';}function a3(unit,cp){return{name:bi(unit),duration:cp.getAttribute(aV),base:parseFloat(cp.getAttribute('data-price')),guests:1,image:aR(unit),category:Y(unit),href:bh(unit)};}function aC(unit){const cu=co[bJ(unit)];const cp=ap(unit);const base=cp?parseFloat(cp.getAttribute('data-price')):0;const guests=cu?cu.guests:1;const bD=unit.querySelector('.price');const b8=unit.querySelector('.old-price');if(base){if(bD)bD.textContent=b3(base*(1-F)*guests)+ck;if(b8)b8.textContent=b3(base*guests)+ck;}
const bQ=unit.querySelector('.service_price-full');if(base&&bQ)bQ.textContent=b3(base*guests)+ck;
const bR=unit.querySelectorAll('[data-guests]');if(bR.length){const bV=ak()-(cu?cu.guests:0);bR.forEach(c=>{const n=parseInt(c.getAttribute('data-guests'),10)||1;c.classList.toggle(bK,n===guests);c.classList.toggle(bm,bV+n>an);});}const cD=unit.querySelector(aT);if(!cD)return;const cg=ak();cD.classList.toggle(bK,!!cu);cD.classList.toggle(bm,!cu&&cg>=an);const cj=cD.querySelector(bl);if(cj)cj.textContent=guests;const cn=cD.querySelectorAll(bk);if(cn[1])cn[1].classList.toggle(bm,cg>=an);}
function W(){const cg=aE();document.querySelectorAll('.cart-stat').forEach(el=>{el.classList.toggle('has-items',cg>0);const v=el.querySelector('.cart-stat_value');if(v)v.textContent=cg;});}


function G(){return Array.from(document.querySelectorAll(aU));}function R(){return Array.from(document.querySelectorAll('[data-time]'));}function aD(){G().forEach(cI=>{


if(cI.value!==(when.date||'')){cI.value=when.date||'';cI.dispatchEvent(new Event('input'));}});R().forEach(c=>
c.classList.toggle(bK,c.getAttribute('data-time')===when.time));E();}






const aj=[];function x(){document.querySelectorAll('.cart_time-select').forEach(box=>{if(box.dataset.nuaWired)return;box.dataset.nuaWired='1';const value=box.querySelector('.cart_time-value');aj.push({box:box,value:value,placeholder:value?value.textContent.trim():''});const bI=box.querySelector('.cart_time-trigger');if(bI){bI.style.cursor='pointer';bI.addEventListener(bY,e=>{e.preventDefault();e.stopPropagation();box.classList.toggle('is-open');});}});if(!document.body.dataset.nuaTimeWired){document.body.dataset.nuaTimeWired='1';document.addEventListener(bY,e=>{aj.forEach(t=>{if(!t.box.contains(e.target))t.box.classList.remove('is-open');});});document.addEventListener('keydown',e=>{if(e.key==='Escape')o();});}}function o(){aj.forEach(t=>t.box.classList.remove('is-open'));}function E(){if(!aj.length)return;const cp=R().find(c=>c.getAttribute('data-time')===when.time);const b4=cp?cp.textContent.trim():null;aj.forEach(t=>{if(t.value)t.value.textContent=b4||t.placeholder;

const ct=t.box.querySelector('.cart_time-icon');if(ct)ct.style.display=b4?NONE:'';});}function y(){G().forEach(cI=>{if(cI.dataset.nuaWired)return;cI.dataset.nuaWired='1';
if(cI.type!=='date'){try{cI.type='date';}catch(e){}}cI.setAttribute('min',bg());cI.addEventListener('change',()=>{when.date=cI.value;bc();});


cI.addEventListener(bY,()=>{try{cI.showPicker();}catch(e){}});

const box=cI.closest('.cart_date-form');if(box){box.setAttribute('data-ph',L.datePh);const cx=()=>box.classList.toggle('has-date',!!cI.value);cI.addEventListener('change',cx);cI.addEventListener('input',cx);cx();}const cr=cI.closest('form');if(cr)cr.addEventListener('submit',e=>e.preventDefault());});R().forEach(cp=>{if(cp.dataset.nuaWired)return;cp.dataset.nuaWired='1';cp.style.cursor='pointer';cp.addEventListener(bY,e=>{e.preventDefault();e.stopPropagation();when.time=cp.getAttribute('data-time')||'';o();bc();});});}function aP(){ci.forEach(aC);W();ae();V();aD();aN.forEach(f=>f());}const aN=[];let a2=Object.keys(co).length>0;

function bc(){aS(co);aD();ai();}function cA(){const cG=Object.keys(co).length>0;



if(a2&&!cG){when.date='';when.time='';a0.type='digital';a0.name='';}a2=cG;aS(co);aP();}


window.nuaAddLine=function(key,cu,open){if(!key||!cu)return;if(!bE(key,cu))return;cA();if(open&&typeof window.openCartDrawer===cl)window.openCartDrawer();};


ci.forEach(unit=>{const key=bJ(unit);const cu=co[key];
const bW=cu&&b1(unit).find(b=>b.getAttribute(aV)===String(cu.duration));K(unit,bW||ac(unit));unit.querySelectorAll('.select-item_wrapper').forEach(cp=>{cp.addEventListener(bY,e=>{e.preventDefault();const base=parseFloat(cp.getAttribute('data-price'));if(!base)return;K(unit,cp);if(co[key]){co[key].duration=cp.getAttribute(aV);co[key].base=base;cA();}else{aC(unit);}});});
unit.querySelectorAll('[data-guests]').forEach(cp=>{cp.style.cursor='pointer';cp.addEventListener(bY,e=>{e.preventDefault();e.stopPropagation();const n=parseInt(cp.getAttribute('data-guests'),10)||1;const bV=ak()-(co[key]?co[key].guests:0);if(bV+n>an)return;if(!co[key]){const c=ap(unit);if(!c)return;if(!bE(key,a3(unit,c)))return;}co[key].guests=n;cA();});});
[unit.querySelector('.service_btn-online'),unit.querySelector('.service_btn-salon')].forEach(cE=>{if(!cE)return;cE.addEventListener(bY,e=>{if(typeof window.openCartDrawer!==cl)return;e.preventDefault();if(!co[key]&&ak()<an){const c=ap(unit);if(c&&bE(key,a3(unit,c)))cA();}window.openCartDrawer();});});
const bC=unit.querySelector('.card-shop_main-btn');if(bC)bC.addEventListener(bY,e=>{
if(typeof window.openCartDrawer!==cl)return;e.preventDefault();if(!co[key]&&ak()<an){const cp=ap(unit);if(cp&&bE(key,a3(unit,cp)))cA();}window.openCartDrawer();});const cD=unit.querySelector(aT);if(!cD)return;const cn=cD.querySelectorAll(bk);cD.addEventListener(bY,e=>{if(e.target.closest(bk))return;if(co[key]||ak()>=an)return;const cp=ap(unit);if(!cp)return;if(!bE(key,a3(unit,cp)))return;cA();});if(cn[0])cn[0].addEventListener(bY,e=>{e.stopPropagation();if(!co[key])return;if(co[key].guests<=1)delete co[key];else co[key].guests-=1;cA();});if(cn[1])cn[1].addEventListener(bY,e=>{e.stopPropagation();if(!co[key]||ak()>=an)return;co[key].guests+=1;cA();});});




const aI=Array.prototype.filter.call(
document.querySelectorAll('.gift-card, .gift-detail'),card=>!card.querySelector('.gc-input, .gc-buy')
);const ad={};

const P='.gift-card_qty-btn, .cart_qty-btn';const Q='.gift-card_qty-val, .cart_qty-val';function a1(card){const t=card.querySelector('.txt-headpost, h1, h2, h3, h4');return t?t.textContent.trim():L.gift;}function aZ(card){const a=card.querySelector('a.card-link-overlay')||card.querySelector('a[href^="/gift-cards-categories"]');if(a)return a.getAttribute('href')||'';
return location.pathname.indexOf('/gift-cards-categories/')===0?location.pathname:'';}function bv(card){const slug=(aZ(card).split('/').filter(Boolean).pop()||'')||
a1(card).toLowerCase().replace(/[^a-z0-9]+/g,'-');return'gift:' +slug;}function aJ(card){const im=card.querySelector('img');return im?(im.currentSrc||im.getAttribute('src')||''):'';}

function r(card){return card.querySelector('.gift-card_amount');}function I(card){return parseFloat((card.getAttribute('data-gift-price')||'').replace(/[^\d.]/g,''))||0;}function av(card){const cI=r(card);if(!cI)return I(card);const v=Math.round(parseFloat((cI.value||'').replace(/[^\d.]/g,''))||0);return v>=aW?v:aW;}function ae(){aI.forEach(card=>{const key=bv(card);const cu=co[key];const qty=cu?(cu.qty||1):(ad[key]||1);bG(card,Q,String(qty));const b6=card.querySelectorAll(P)[0];if(b6)b6.classList.toggle(bm,!cu&&qty<=1);
const bM=card.querySelector('.gift-card_add');if(bM){bM.classList.toggle(bK,!!cu);bG(bM,bl,String(qty));}const cI=r(card);if(cI&&cu&&document.activeElement!==cI)cI.value=String(cu.amount);});}aI.forEach(card=>{const key=bv(card);const cI=r(card);if(cI){if(cI.type!=='number'){try{cI.type='number';}catch(e){}}cI.setAttribute('min',String(aW));cI.setAttribute('step','100');if(!cI.value)cI.value=String(I(card)||aW);cI.addEventListener('change',()=>{cI.value=String(av(card));if(co[key]){co[key].amount=av(card);cA();}});
const cr=cI.closest('form');if(cr)cr.addEventListener('submit',e=>e.preventDefault());}const cb=card.querySelectorAll(P);if(cb[0])cb[0].addEventListener(bY,e=>{e.preventDefault();e.stopPropagation();if(co[key]){if((co[key].qty||1)<=1)delete co[key];else co[key].qty-=1;cA();}else{ad[key]=Math.max(1,(ad[key]||1)-1);ae();}});if(cb[1])cb[1].addEventListener(bY,e=>{e.preventDefault();e.stopPropagation();if(co[key]){co[key].qty=(co[key].qty||1)+1;cA();}else{ad[key]=(ad[key]||1)+1;ae();}});

function br(openAfter){const ax=!!card.querySelector(Q);const qty=co[key]
?(ax?(co[key].qty||1):(co[key].qty||1)+1)
:(ad[key]||1);co[key]={kind:'gift',name:a1(card),amount:av(card),qty:qty,image:aJ(card),href:aZ(card)};cA();if(openAfter&&typeof window.openCartDrawer===cl)window.openCartDrawer();}const bM=card.querySelector('.gift-card_add');if(bM){
bM.addEventListener(bY,e=>{if(e.target.closest(bk))return;e.preventDefault();e.stopPropagation();if(co[key])return;br(false);});const b0=bM.querySelectorAll(bk);if(b0[0])b0[0].addEventListener(bY,e=>{e.preventDefault();e.stopPropagation();const l=co[key];if(!l)return;if((l.qty||1)<=1)delete co[key];else l.qty-=1;cA();});if(b0[1])b0[1].addEventListener(bY,e=>{e.preventDefault();e.stopPropagation();const l=co[key];if(!l)return;l.qty=(l.qty||1)+1;cA();});}const bu=card.querySelector('.gift-card_btn')||
card.querySelector('.gift-card_actions a:not(.gift-card_add), .gift-card_actions .w-button:not(.gift-card_add)');if(bu&&bu!==bM)bu.addEventListener(bY,e=>{e.preventDefault();e.stopPropagation();
if(co[key]){if(typeof window.openCartDrawer===cl)window.openCartDrawer();return;}br(true);});});






function aO(cL,sel){const el=cL.querySelector(sel);return el?el.textContent.trim():'';}function a7(v){return parseFloat(String(v||'').replace(/[^\d.]/g,''))||0;}function a6(name){return'promo:' +name.toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');}document.querySelectorAll('.promo_row').forEach(cL=>{const cE=cL.querySelector('.offer_row, .promo_row-add');if(!cE)return;const name=aO(cL,'.promo_row-name');const duration=aO(cL,'.promo_row-time').replace(/[^\d]/g,'');const ca=a7(aO(cL,'.promo_row-new'));if(!name||!ca)return;const key=a6(name);const cv=cL.querySelector('a[href]');const cK=cL.querySelector('img:not(.w-dyn-bind-empty)');function aQ(){const bS=!!co[key];cE.classList.toggle(bK,bS);ag(cE,!bS&&ak()>=an);}cE.addEventListener(bY,e=>{e.preventDefault();e.stopPropagation();if(co[key]){if(typeof window.openCartDrawer===cl)window.openCartDrawer();return;}if(ak()>=an)return;co[key]={name:name,duration:duration,base:ca,guests:1,fixed:true,slug:cL.getAttribute('data-promo-slug')||'',image:cK?cK.getAttribute('src'):'',href:(cv&&cv.getAttribute('href')!=='#')?cv.getAttribute('href'):''};cA();if(typeof window.openCartDrawer===cl)window.openCartDrawer();});aN.push(aQ);aQ();});


const aY=document.querySelector('.cart_component');let bx=null,listEl=null,emptyEl=null,filledEl=null,footerEl=null,payBtn=null,bu=null,termsLine=null,dateInput=null,timeChips=[],whenBlock=null,giftBlock=null,bodyEl=null,branchRow=null;

function b3(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');}function b7(n){return b3(n)+ck;}function bG(root,sel,text){const el=(root||document).querySelector(sel);if(el)el.textContent=text;}function ag(el,off){if(!el)return;el.style.opacity=off?'0.35':'';el.style.pointerEvents=off?NONE:'';}
function as(){let af=0,giftTotal=0,fixedTotal=0;Object.keys(co).forEach(k=>{const l=co[k];if(bT(l))giftTotal+=bA(l);else if(bw(l))fixedTotal+=bA(l);else af+=bA(l);});const J=Math.round(af*(1-F));return{base:af+giftTotal+fixedTotal,online:J+giftTotal+fixedTotal,saved:af-J};}function bg(){const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);}






function at(cu){const h=(cu&&cu.href)||'';const s=h.split('?')[0].split('#')[0].replace(/\/+$/,'').split('/').pop();if(!s)return'';return s.split('-').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');}function D(cu,key){const n=cu.name||'';if(!/[\u0400-\u04FF\u3000-\u9FFF]/.test(n))return n;if(cu.kind==='package'){const cB=String(key||'').split(':')[1]||'';return cB?n+ ' / ' +cB.charAt(0).toUpperCase()+cB.slice(1)+ ' Package':n;}const en=at(cu);return en?n+ ' / ' +en:n;}


function aA(iso){const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];const p=String(iso||'').split('-');if(p.length!==3)return iso||'';const m=parseInt(p[1],10);return parseInt(p[2],10)+ ' ' +(M[m-1]||p[1])+ ' ' +p[0];}function ab(){const t=as();const bf=[],gifts=[],deposits=[];Object.keys(co).forEach(k=>{const l=co[k];if(bT(l)){
gifts.push(D(l,k)+ ' \u0e3f' +
Math.round(l.amount||0).toLocaleString('en-US')+
((l.qty||1)>1?' \u00d7 ' +l.qty:''));}else if(aL(l)){
deposits.push(D(l,k)+(l.note?' (' +l.note+ ')':'')+
((l.guests||1)>1?' \u00d7 ' +l.guests:''));}else if(l.kind==='package'){bf.push(D(l,k)+(l.note?' (' +l.note+ ')':''));}else{bf.push(D(l,k)+ ' (' +l.duration+ ' min) \u00d7 ' +l.guests);}});

const aK=gifts.length>0&&bf.length===0&&deposits.length===0;
const bB=bf.length===0;const b9=[];if(bf.length)b9.push('Treatments: ' +bf.join(', '));
if(deposits.length)b9.push(deposits.join(', '));if(gifts.length){b9.push((gifts.length>1?'Gift cards: ':'Gift card: ')+gifts.join(', '));b9.push('Type: ' +(a0.type===PHYS?'Physical':'Digital'));if(a0.name)b9.push('Recipient: ' +a0.name);}if(bB){
b9.push('Order date: ' +aA(bg()));}else{if(when.date)b9.push('Date: ' +aA(when.date));if(when.time)b9.push('Preferred time: ' +(Z[when.time]||when.time));}b9.push('Total: \u0e3f' +Math.round(t.base).toLocaleString('en-US'));b9.push('Payment: Pay at salon');if(aK){return"Hi! I'd like to buy " +(gifts.length>1?'gift cards':'a gift card')+
'. ' +b9.join(', ')+ '. Thank you!';}if(bB){return"Hi! I'd like to top up my NUA balance. " +b9.join(', ')+ '. Thank you!';}return"Hi! I'd like to book at Nua Thai Massage. " +b9.join(', ')+
'. Please confirm the exact appointment time. Thank you!';}






function C(){if(!footerEl||giftBlock)return;giftBlock=document.createElement(bZ);giftBlock.className='nua-gift';const ce=document.createElement(bZ);ce.className='nua-gift_title';ce.textContent=L.gift;const ch=document.createElement(bZ);ch.className='nua-gift_types';[['digital',L.digital],[PHYS,L.physical]].forEach(pair=>{const b=document.createElement('button');b.type='button';b.className='nua-gift_type';b.setAttribute('data-type',pair[0]);b.textContent=pair[1];b.addEventListener(bY,()=>{a0.type=pair[0];aS(co);V();});ch.appendChild(b);});const cs=document.createElement(bZ);cs.className='nua-gift_hint';const b4=document.createElement('label');b4.className='nua-gift_label';b4.setAttribute('for','nua-gift-name');b4.textContent=L.recipient;const name=document.createElement('input');name.className='nua-gift_name';name.id='nua-gift-name';name.type='text';name.autocomplete='name';name.placeholder=L.recipientPh;name.value=a0.name;name.setAttribute('aria-required','true');name.addEventListener('input',()=>{a0.name=name.value.replace(/\s+/g,' ').replace(/^\s/,'');aS(co);
aB();ai();});const cy=document.createElement(bZ);cy.className='nua-gift_need';cy.textContent=L.nameNeeded;giftBlock.appendChild(ce);giftBlock.appendChild(ch);giftBlock.appendChild(cs);giftBlock.appendChild(b4);giftBlock.appendChild(name);giftBlock.appendChild(cy);
footerEl.insertBefore(giftBlock,footerEl.firstChild);}

function B(){if(!footerEl||termsLine)return;termsLine=document.createElement(bZ);termsLine.className='nua-terms';const cv=document.createElement('a');cv.href=ao;cv.target='_blank';cv.rel='noopener';cv.textContent=L.termsLink;termsLine.appendChild(document.createTextNode(L.termsBefore));termsLine.appendChild(cv);termsLine.appendChild(document.createTextNode(L.termsAfter));footerEl.appendChild(termsLine);}function aB(){if(!giftBlock)return;const cC=T();giftBlock.style.display=cC?'':NONE;if(!cC)return;Array.prototype.forEach.call(giftBlock.querySelectorAll('.nua-gift_type'),b=>{const on=b.getAttribute('data-type')===a0.type;b.classList.toggle(bK,on);b.setAttribute('aria-pressed',on?'true':'false');});const cs=giftBlock.querySelector('.nua-gift_hint');if(cs)cs.textContent=a0.type===PHYS?L.atSalon:L.byEmail;const name=giftBlock.querySelector('.nua-gift_name');
if(name&&name!==document.activeElement)name.value=a0.name;
const cy=giftBlock.querySelector('.nua-gift_need');if(cy)cy.style.display=aw()?NONE:'';}function V(){if(!aY||!listEl||!bx)return;const keys=Object.keys(co);const cG=keys.length>0;


const bd=bodyEl;const by=bd&&bd.scrollTop;if(emptyEl)emptyEl.style.display=cG?NONE:'';if(filledEl)filledEl.style.display=cG?'':NONE;if(footerEl)footerEl.style.display=cG?'':NONE;



const ah=cG?ar():null;if(ah&&listEl.parentNode){if(!branchRow){branchRow=document.createElement(bZ);branchRow.className='nua-branch';listEl.parentNode.insertBefore(branchRow,listEl);}branchRow.textContent=L.brNote+aq(ah);branchRow.style.display='';}else if(branchRow){branchRow.style.display=NONE;}listEl.innerHTML='';keys.forEach(key=>{const cu=co[key];const cL=bx.cloneNode(true);const cH=cL.querySelector('.cart_item-img');if(cH){if(cu.image){cH.setAttribute('src',cu.image);cH.removeAttribute('srcset');cH.removeAttribute('sizes');}else{cH.style.display=NONE;}}bG(cL,bq,cu.name);bG(cL,'.cart_qty-val',String(bz(cu)));if(bT(cu)){
const cd=cL.querySelector(bp);if(cd)cd.style.display=NONE;const b8=cL.querySelector(bo);if(b8)b8.style.display=NONE;bG(cL,bj,L.gift);bG(cL,bn,b7(bA(cu)));}else if(cu.kind==='package'||aL(cu)){

const bX=cL.querySelector(bp);if(bX)bX.style.display=NONE;bG(cL,bj,cu.note||cu.category||'');

const bP=cL.querySelector(bj);if(bP){bP.style.textTransform=NONE;bP.style.letterSpacing='0';bP.style.fontSize='13px';bP.style.lineHeight='1.45';bP.style.opacity='0.7';}const bU=cL.querySelector(bo);if(bU)bU.style.display=NONE;bG(cL,bn,b7(bA(cu)));}else if(bw(cu)){
bG(cL,bp,cu.duration+L.min);bG(cL,bj,cu.category||L.promo);const a5=cL.querySelector(bo);if(a5)a5.style.display=NONE;bG(cL,bn,b7(bA(cu)));}else{bG(cL,bp,cu.duration+L.min);bG(cL,bj,cu.category||'');const bt=bA(cu);bG(cL,bn,b7(bt*(1-F)));bG(cL,bo,b7(bt));}
if(cu.href){[cH,cL.querySelector(bq)].forEach(el=>{if(!el)return;el.style.cursor='pointer';el.addEventListener(bY,()=>{location.href=cu.href;});});}const bF=cL.querySelectorAll('.cart_qty-btn');if(bF[0])bF[0].addEventListener(bY,()=>{const l=co[key];if(!l)return;if(bz(l)<=1)delete co[key];else if(bT(l))l.qty-=1;else l.guests-=1;cA();});if(bF[1])bF[1].addEventListener(bY,()=>{const l=co[key];if(!l)return;if(bT(l)){l.qty+=1;}else{if(ak()>=an)return;l.guests+=1;}cA();});const rm=cL.querySelector('.cart_item-remove');if(rm){rm.style.cursor='pointer';rm.addEventListener(bY,()=>{delete co[key];cA();});}listEl.appendChild(cL);});const t=as();

const bb=aY.querySelector('.cart_save-note');if(bb)bb.style.display=t.saved>0?'':NONE;



['.cart_sum-discount','.cart_sum-base'].forEach(sel=>{const el=aY.querySelector(sel);const cL=el?el.closest('.cart_summary-row'):null;if(cL)cL.style.display=t.saved>0?'':NONE;});bG(aY,'.cart_sum-base',b7(t.base));bG(aY,'.cart_sum-discount','−' +b7(t.saved));bG(aY,'.cart_sum-total',b7(t.online));bG(aY,'.cart_pay-sum',b7(t.online));


if(bu){let bs=bu.querySelector('.cart_pay-sum');if(!bs){bs=document.createElement(bZ);bs.className='cart_pay-sum';bu.appendChild(bs);}bs.textContent=b7(t.base);}aD();aB();ai();if(bd)bd.scrollTop=by;}

function ai(){const cG=Object.keys(co).length>0;
const a4=u();const cc=cG&&(!a4||(!!when.date&&!!when.time))&&aw();if(whenBlock)whenBlock.style.display=a4?'':NONE;const bO=z&&U();if(payBtn)payBtn.style.display=bO?'':NONE;if(termsLine)termsLine.style.display=bO?'':NONE;ag(payBtn,!cc);ag(bu,!cc);if(bu){bu.setAttribute('href',cc
?'https://wa.me/' +aX+ '?text=' +encodeURIComponent(ab())
:'#');bu.setAttribute('target','_blank');bu.setAttribute('rel','noopener');}}


function aH(){if(!aY)return;const vv=window.visualViewport;const h=vv?vv.height:window.innerHeight;aY.style.setProperty('height',Math.round(h)+ 'px','important');}
function H(root){if(!root)return;Array.prototype.forEach.call(root.querySelectorAll('form'),function(cr){var cf=cr.querySelector('input[name="cf-turnstile-response"]');if(cf){var box=cf;while(box.parentNode&&box.parentNode!==cr)box=box.parentNode;if(box.parentNode===cr&&!box.querySelector('input:not([type="hidden"]), select, textarea')){cr.removeChild(box);}}cr.addEventListener('submit',function(e){e.preventDefault();});var cD=cr.closest('.w-form');if(cD)cD.classList.remove('w-form-loading','w-form-done','w-form-fail');});}if(aY){H(aY);aH();window.addEventListener('resize',aH);window.addEventListener('orientationchange',aH);if(window.visualViewport){window.visualViewport.addEventListener('resize',aH);window.visualViewport.addEventListener('scroll',aH);}listEl=aY.querySelector('.cart_list');emptyEl=aY.querySelector('.cart_empty');filledEl=aY.querySelector('.cart_filled');footerEl=aY.querySelector('.cart_footer');C();B();payBtn=aY.querySelector('.card-shop_main-btn.cart, .cart_btn-pay');bu=aY.querySelector('.cart_btn-book');dateInput=aY.querySelector(aU);whenBlock=aY.querySelector('.cart_when');timeChips=Array.from(aY.querySelectorAll('.cart_time-row .select-item_wrapper'));
bodyEl=aY.querySelector('.cart_body');if(bodyEl){if(giftBlock)bodyEl.appendChild(giftBlock);if(whenBlock)bodyEl.appendChild(whenBlock);}
if(listEl){bx=listEl.querySelector('.cart_item');if(bx)bx.remove();}

y();x();if(payBtn)payBtn.addEventListener(bY,e=>{e.preventDefault();if(!z||!U())return;if(u()&&(!when.date||!when.time))return;if(!aw())return;S();});}
window.addEventListener('storage',e=>{if(e.key===aF){co=a8();when=ba();a0=a9();aP();}});


if(/\/payment-successful\/?$/.test(location.pathname)&&Object.keys(co).length){co={};cA();}y();aP();


const au=document.querySelectorAll('.shop_filter-btn[data-filter]');const aG=document.querySelectorAll('.shop-list .w-dyn-item');function aa(cE){const be=(cE.getAttribute('data-filter')||'').trim().toUpperCase();au.forEach(b=>b.classList.remove(bK));cE.classList.add(bK);aG.forEach(item=>{const cd=item.querySelector('.shop-card_tag');const cM=cd?cd.textContent.trim().toUpperCase():'';if(be==='ALL'||cM.includes(be)){item.classList.remove('is-hidden');item.style.opacity='0';item.style.transform='translateY(10px)';setTimeout(()=>{item.style.opacity='1';item.style.transform='translateY(0)';},30);}else{item.classList.add('is-hidden');}});}au.forEach(cE=>{cE.style.cursor='pointer';cE.addEventListener(bY,()=>aa(cE));});const bN=Array.from(au).find(b=>(b.getAttribute('data-filter')||'').toLowerCase()==='all')||au[0];if(bN)bN.classList.add(bK);});