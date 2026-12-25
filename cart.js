/* Корзина iamnua.com.
   Это рабочая, сжатая версия — ровно та, что стояла в Footer code
   до выноса. Читаемый исходник лежит в приватном nua-site,
   файл shop-cart-script.html; сжимается скриптом minify-cart.py.
   Править здесь руками не нужно: правка пойдёт в исходник. */

document.addEventListener('DOMContentLoaded',()=>{if(window.__nuaShopInit)return;window.__nuaShopInit=true;const DISCOUNT_RATE=0.15;


const j=['bangtao'];function bV(branch){return j.indexOf(branch)===-1?DISCOUNT_RATE:0;}




function o(){if(bV(F(location.pathname)))return;const b5=document.querySelector('.shop_banner-sale');if(b5)b5.style.display=NONE;const cR=document.querySelector('.side-info-row img[src*="discount"]');const db=cR?cR.closest('.side-info-row'):null;if(db)db.style.display=NONE;}const ax=4;const a8=1000;const aQ='nua_cart_v1';const cI=' ฿';const D=true;const V='https://hook.eu1.make.com/gu8q1heohu68pvhdsg38uretbwx75b7w';

const aR={rawai:'66937680980',bangtao:'66640588881'};
const a9={rawai:'Nua Thai Massage \u2014 Rawai',bangtao:'Nua Thai Massage \u2014 Bang Tao'};const b1='is-active';const cj='click';const bz='.cart-counter_btn';const PHYS='physical';const a7='data-duration';const cJ='function';const NONE='none';const bF='.cart_item-title';const ck='div';const bD='.cart_price-old';const bB='.cart_price-new';const bA='.cart-counter_value';const a5='.cart-btn-wrapper';const a6='.cart_date-field';const by='.cart_item-cat';const bC='is-disabled';const bE='.cart_item-tag';const ag={morning:'10:00–13:00',day:'13:00–17:00',evening:'17:00–21:00'};





const b2=(document.documentElement.lang||'en').toLowerCase().slice(0,2);const cK={en:{min:' min',gift:'Gift card',promo:'Special offer',datePh:'Select date',digital:'Digital',physical:'Physical',byEmail:'We send a PDF certificate by email.',atSalon:'Printed card, collect at either branch.',recipient:'Who is it for?',recipientPh:'Recipient name',nameNeeded:'Needed to issue the certificate.',termsBefore:'By paying you agree to the ',termsLink:'Booking, Payment & Cancellation Terms',termsAfter:'.',brRawai:'Rawai',brBangtao:'Bang Tao',brAddr:' Nua Thai Massage Bang Tao, Si Sunthon ',brTail:'Bang Tao, Si Sunthon',rwTail:'Rawai, Fisherman Way',credit:'Credit',payOnline:'Pay online',payNote:'Pay now, booking confirmed instantly',brAsk:'Your cart holds treatments from the other spa. Clear it and start a new order for {b}?'},ru:{min:' мин',gift:'Подарочная карта',promo:'Акция',datePh:'Выберите дату',digital:'Электронный',physical:'Пластиковый',byEmail:'Пришлём сертификат PDF на почту.',atSalon:'Печатная карта, забрать в любом салоне.',recipient:'Кому сертификат',recipientPh:'Имя получателя',nameNeeded:'Нужно, чтобы оформить сертификат.',termsBefore:'Оплачивая, вы соглашаетесь с ',termsLink:'условиями бронирования, оплаты и отмены',termsAfter:'.',brRawai:'Раваи',brBangtao:'Банг Тао',brAddr:' салон IAMNUA Bang Tao, Si Sunthon ',brTail:'Bang Tao, Si Sunthon',rwTail:'Rawai, Fisherman Way',credit:'Баланс',payOnline:'Оплата онлайн',payNote:'Оплатите сейчас — бронь подтвердим сразу',brAsk:'В корзине услуги другого салона. Очистить её и начать заказ для филиала «{b}»?'},zh:{min:' 分钟',gift:'礼品卡',promo:'特惠',datePh:'选择日期',digital:'电子卡',physical:'实体卡',byEmail:'我们会将 PDF 礼品卡发送到邮箱。',atSalon:'实体卡，可在任一门店领取。',recipient:'送给谁',recipientPh:'收礼人姓名',nameNeeded:'开具礼品卡需要填写姓名。',termsBefore:'付款即表示您同意',termsLink:'预订、付款和取消条款',termsAfter:'。',brRawai:'拉威',brBangtao:'邦涛',brAddr:' IAMNUA Bang Tao 沙龙，Si Sunthon ',brTail:'Bang Tao, Si Sunthon',rwTail:'Rawai, Fisherman Way',credit:'可用额度',payOnline:'在线支付',payNote:'立即付款，预约即刻确认',brAsk:'购物车中有另一家门店的项目。清空并为「{b}」开始新订单吗？'}};const L=cK[b2]||cK.en;
const ay=(b2==='en'?'':'/' +b2)+ '/terms';function bl(){try{const cO=JSON.parse(localStorage.getItem(aQ)||'null');return(cO&&cO.items&&typeof cO.items==='object')?cO.items:{};}catch(e){return{};}}function bn(){try{const cO=JSON.parse(localStorage.getItem(aQ)||'null');const w=cO&&cO.when;return(w&&typeof w==='object')?{date:w.date||'',time:w.time||''}:{date:'',time:''};}catch(e){return{date:'',time:''};}}

function bm(){try{const cO=JSON.parse(localStorage.getItem(aQ)||'null');const g=cO&&cO.gift;return(g&&typeof g==='object')
?{type:g.type===PHYS?PHYS:'digital',name:g.name||''}:{type:'digital',name:''};}catch(e){return{type:'digital',name:''};}}function a4(items){try{localStorage.setItem(aQ,JSON.stringify({items:items,when:when,gift:bd}));}catch(e){}}let cM=bl();let when=bn();let bd=bm();


if(!Object.keys(cM).length){when={date:'',time:''};bd={type:'digital',name:''};}


function cc(cS){return!!cS&&cS.kind==='gift';}

function aX(cS){return!!cS&&cS.kind==='deposit';}
function bL(cS){return!!cS&&cS.fixed===true;}function bO(cS){return cc(cS)?(cS.qty||1):(cS.guests||1);}function bP(cS){return cc(cS)?(cS.amount||0)*(cS.qty||1)
:(cS.base||0)*(cS.guests||1);}
function P(cS){const v=parseFloat(cS&&cS.bonus);return isFinite(v)&&v>0&&v<=100?v:0;}function Q(cS){const cY=P(cS);if(!cY)return 0;return Math.round(bP(cS)*(1+cY / 100));}function A(){return Object.keys(cM).some(k=>!cc(cM[k])&&!aX(cM[k]));}function aa(){return Object.keys(cM).some(k=>cc(cM[k]));}









const u='custom-amount-gift-card';const E='christmas-edition-gift-card';
const r=[u,E];const aw={'gift:custom-amount':u,'gift:christmas-edition':E,'gift:christmas-edition-gift-card':E,'gift:golden-resonance':'golden-resonance-therapy-gift-card-special-edition'};
function ae(href){const cX=String(href||'').split(/[?#]/)[0].replace(/\/+$/,'');const cx=cX.split('/');return cx.length>1?cx[cx.length-1]:'';}



















const av='nua_branch';function F(p){return/-bangtao(\/|$)/.test(String(p||''))?'bangtao':'rawai';}function aI(key,cS){if(cS&&cS.branch)return cS.branch;if(cc(cS)||aX(cS))return null;const href=cS&&cS.href;if(key.indexOf('package:')===0){return F(key.slice(8))==='bangtao'?'bangtao':F(href);}
if(key.indexOf('promo:')===0)return null;return F(ae(href));}
function aC(){const keys=Object.keys(cM);for(let i=0;i<keys.length;i++){const b=aI(keys[i],cM[keys[i]]);if(b)return b;}return null;}function U(){try{return localStorage.getItem(av)||'';}catch(e){return'';}}





function q(){if(U()!=='bangtao')return;const ct=document.querySelectorAll('[data-branch-link="catalog"]');for(let i=0;i<ct.length;i++){const href=ct[i].getAttribute('href')||'';if(/\/catalog\/?$/.test(href)){ct[i].setAttribute('href',href.replace(/\/$/,'')+ '-bangtao');}}}function aA(b){return b==='bangtao'?L.brBangtao:L.brRawai;}


function am(){return aC()||U()||'rawai';}function b0(){return aR[am()]||aR.rawai;}


function bT(key,cS){const b=aI(key,cS);const c5=aC();if(b&&c5&&b!==c5){if(!window.confirm(L.brAsk.replace('{b}',aA(b))))return false;Object.keys(cM).forEach(k=>{delete cM[k];});}cM[key]=cS;return true;}function aY(key,cS){if(key.indexOf('package:')===0){return{kind:'package',slug:key.slice(8),qty:1};}if(cc(cS)){const slug=aw[key]||ae(cS.href);const c9={kind:'gift',slug:slug,qty:cS.qty||1};if(r.indexOf(slug)>-1)c9.amount=cS.amount||0;return c9;}if(key.indexOf('deposit:')===0){return{kind:'deposit',slug:key.slice(8),qty:cS.guests||1};}if(key.indexOf('promo:')===0){return{kind:'promo',slug:cS.slug||'',qty:1};}return{kind:'service',slug:ae(cS.href),duration:parseInt(cS.duration,10)||0,guests:cS.guests||1};}function aK(){return Object.keys(cM).map(k=>aY(k,cM[k]));}


function ab(){const cs=aK();return cs.length>0&&cs.every(l=>
!!l.slug&&(l.kind!=='service'||l.duration>0));}function y(){return{locale:b2,branch:am(),when:{date:when.date||'',time:when.time||''},gift:{type:bd.type||'digital',name:bd.name||''},items:aK()};}


function Z(){const cP=document.createElement('form');cP.method='POST';cP.action=V;cP.style.display=NONE;const cn=document.createElement('input');cn.type='hidden';cn.name='payload';cn.value=JSON.stringify(y());cP.appendChild(cn);document.body.appendChild(cP);cP.submit();}
function aG(){return!aa()||!!String(bd.name||'').trim();}
function au(){return Object.keys(cM).reduce((n,k)=>
n+(cc(cM[k])||aX(cM[k])?0:(cM[k].guests||0)),0);}
function aP(){return Object.keys(cM).reduce((n,k)=>n+bO(cM[k]),0);}


const cG=document.querySelectorAll('.shop_card, .service_info');function bX(unit){return unit.querySelector('.txt-headpost, h1')||document.querySelector('h1');}function bx(unit){const t=bX(unit);return t?t.textContent.trim():'';}





function bZ(unit){const slug=bx(unit).toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');return slug+(F(bw(unit))==='bangtao'?'-bangtao':'');}function cm(unit){return Array.from(unit.querySelectorAll('.select-item_wrapper')).filter(b=>
window.getComputedStyle(b).display!==NONE&&parseFloat(b.getAttribute('data-price'))
);}function az(unit){return cm(unit).find(b=>b.classList.contains(b1))||null;}function aj(unit){const cU=cm(unit);return cU.find(b=>b.getAttribute(a7)==='60')||cU[0]||null;}function T(unit,cN){unit.querySelectorAll('.select-item_wrapper[data-price]').forEach(b=>b.classList.remove(b1));if(cN)cN.classList.add(b1);}





function a3(unit){const c7=unit.querySelector('.shop_card-image')||
document.querySelector('.service_gallery-main img, .service_gallery img');return c7?(c7.currentSrc||c7.getAttribute('src')||''):'';}function af(unit){const t=unit.querySelector('.shop-card_tag, .service_tag');return t?t.textContent.trim():'';}function bw(unit){const box=unit.closest('.w-dyn-item')||unit.parentElement;const a=box?box.querySelector('a.card-link-overlay'):null;if(a)return a.getAttribute('href')||'';


return/\/services\//.test(location.pathname)?location.pathname:'';}function bg(unit,cN){return{name:bx(unit),duration:cN.getAttribute(a7),base:parseFloat(cN.getAttribute('data-price')),guests:1,image:a3(unit),category:af(unit),href:bw(unit)};}function aM(unit){const cS=cM[bZ(unit)];const cN=az(unit);const base=cN?parseFloat(cN.getAttribute('data-price')):0;const guests=cS?cS.guests:1;const bS=unit.querySelector('.price');const cw=unit.querySelector('.old-price');const cY=bV(F(bw(unit)));if(base){if(bS)bS.textContent=co(base*(1-cY)*guests)+cI;if(cw){
cw.style.display=cY?'':NONE;cw.textContent=co(base*guests)+cI;}}
const b8=unit.querySelector('.service_price-full');if(base&&b8)b8.textContent=co(base*guests)+cI;




const bH=unit.querySelector('.service_pay-badge:not(.pat_at_salon)');if(bH&&!cY){const cp=bH.firstElementChild||bH;if(!bH.hasAttribute('data-nua-txt')){bH.setAttribute('data-nua-txt',cp.textContent);}cp.textContent=L.payOnline;}const cd=unit.querySelector('.service_pay-note');if(cd&&!cY){const cp=cd.firstElementChild||cd;if(!cd.hasAttribute('data-nua-txt')){cd.setAttribute('data-nua-txt',cp.textContent);}cp.textContent=L.payNote;}
const b9=unit.querySelectorAll('[data-guests]');if(b9.length){const cg=au()-(cS?cS.guests:0);b9.forEach(c=>{const n=parseInt(c.getAttribute('data-guests'),10)||1;c.classList.toggle(b1,n===guests);c.classList.toggle(bC,cg+n>ax);});}const c3=unit.querySelector(a5);if(!c3)return;const cE=au();c3.classList.toggle(b1,!!cS);c3.classList.toggle(bC,!cS&&cE>=ax);const cH=c3.querySelector(bA);if(cH)cH.textContent=guests;const cL=c3.querySelectorAll(bz);if(cL[1])cL[1].classList.toggle(bC,cE>=ax);}
function ad(){const cE=aP();document.querySelectorAll('.cart-stat').forEach(el=>{el.classList.toggle('has-items',cE>0);const v=el.querySelector('.cart-stat_value');if(v)v.textContent=cE;});}


function K(){return Array.from(document.querySelectorAll(a6));}function Y(){return Array.from(document.querySelectorAll('[data-time]'));}function aO(){K().forEach(c8=>{


if(c8.value!==(when.date||'')){c8.value=when.date||'';c8.dispatchEvent(new Event('input'));}});Y().forEach(c=>
c.classList.toggle(b1,c.getAttribute('data-time')===when.time));J();}






const at=[];function C(){document.querySelectorAll('.cart_time-select').forEach(box=>{if(box.dataset.nuaWired)return;box.dataset.nuaWired='1';const value=box.querySelector('.cart_time-value');at.push({box:box,value:value,placeholder:value?value.textContent.trim():''});const bY=box.querySelector('.cart_time-trigger');if(bY){bY.style.cursor='pointer';bY.addEventListener(cj,e=>{e.preventDefault();e.stopPropagation();box.classList.toggle('is-open');});}});if(!document.body.dataset.nuaTimeWired){document.body.dataset.nuaTimeWired='1';document.addEventListener(cj,e=>{at.forEach(t=>{if(!t.box.contains(e.target))t.box.classList.remove('is-open');});});document.addEventListener('keydown',e=>{if(e.key==='Escape')x();});}}function x(){at.forEach(t=>t.box.classList.remove('is-open'));}function J(){if(!at.length)return;const cN=Y().find(c=>c.getAttribute('data-time')===when.time);const cq=cN?cN.textContent.trim():null;at.forEach(t=>{if(t.value)t.value.textContent=cq||t.placeholder;

const cR=t.box.querySelector('.cart_time-icon');if(cR)cR.style.display=cq?NONE:'';});}function B(){K().forEach(c8=>{if(c8.dataset.nuaWired)return;c8.dataset.nuaWired='1';
if(c8.type!=='date'){try{c8.type='date';}catch(e){}}c8.setAttribute('min',aJ());c8.addEventListener('change',()=>{when.date=c8.value;bp();});


c8.addEventListener(cj,()=>{try{c8.showPicker();}catch(e){}});

const box=c8.closest('.cart_date-form');if(box){box.setAttribute('data-ph',L.datePh);const cV=()=>box.classList.toggle('has-date',!!c8.value);c8.addEventListener('change',cV);c8.addEventListener('input',cV);cV();}const cP=c8.closest('form');if(cP)cP.addEventListener('submit',e=>e.preventDefault());});Y().forEach(cN=>{if(cN.dataset.nuaWired)return;cN.dataset.nuaWired='1';cN.style.cursor='pointer';cN.addEventListener(cj,e=>{e.preventDefault();e.stopPropagation();when.time=cN.getAttribute('data-time')||'';x();bp();});});}function a1(){cG.forEach(aM);ad();ao();ac();aO();as();aZ.forEach(f=>f());}const aZ=[];let bf=Object.keys(cM).length>0;

function bp(){a4(cM);aO();ar();}function cZ(){const c6=Object.keys(cM).length>0;



if(bf&&!c6){when.date='';when.time='';bd.type='digital';bd.name='';}bf=c6;a4(cM);a1();}


window.nuaAddLine=function(key,cS,open){if(!key||!cS)return;if(!bT(key,cS))return;cZ();if(open&&typeof window.openCartDrawer===cJ)window.openCartDrawer();};


cG.forEach(unit=>{const key=bZ(unit);const cS=cM[key];
const ch=cS&&cm(unit).find(b=>b.getAttribute(a7)===String(cS.duration));T(unit,ch||aj(unit));unit.querySelectorAll('.select-item_wrapper').forEach(cN=>{cN.addEventListener(cj,e=>{e.preventDefault();const base=parseFloat(cN.getAttribute('data-price'));if(!base)return;T(unit,cN);if(cM[key]){cM[key].duration=cN.getAttribute(a7);cM[key].base=base;cZ();}else{aM(unit);}});});
unit.querySelectorAll('[data-guests]').forEach(cN=>{cN.style.cursor='pointer';cN.addEventListener(cj,e=>{e.preventDefault();e.stopPropagation();const n=parseInt(cN.getAttribute('data-guests'),10)||1;const cg=au()-(cM[key]?cM[key].guests:0);if(cg+n>ax)return;if(!cM[key]){const c=az(unit);if(!c)return;if(!bT(key,bg(unit,c)))return;}cM[key].guests=n;cZ();});});
[unit.querySelector('.service_btn-online'),unit.querySelector('.service_btn-salon')].forEach(c4=>{if(!c4)return;c4.addEventListener(cj,e=>{if(typeof window.openCartDrawer!==cJ)return;e.preventDefault();if(!cM[key]&&au()<ax){const c=az(unit);if(c&&bT(key,bg(unit,c)))cZ();}window.openCartDrawer();});});
const bQ=unit.querySelector('.card-shop_main-btn');if(bQ)bQ.addEventListener(cj,e=>{
if(typeof window.openCartDrawer!==cJ)return;e.preventDefault();if(!cM[key]&&au()<ax){const cN=az(unit);if(cN&&bT(key,bg(unit,cN)))cZ();}window.openCartDrawer();});const c3=unit.querySelector(a5);if(!c3)return;const cL=c3.querySelectorAll(bz);c3.addEventListener(cj,e=>{if(e.target.closest(bz))return;if(cM[key]||au()>=ax)return;const cN=az(unit);if(!cN)return;if(!bT(key,bg(unit,cN)))return;cZ();});if(cL[0])cL[0].addEventListener(cj,e=>{e.stopPropagation();if(!cM[key])return;if(cM[key].guests<=1)delete cM[key];else cM[key].guests-=1;cZ();});if(cL[1])cL[1].addEventListener(cj,e=>{e.stopPropagation();if(!cM[key]||au()>=ax)return;cM[key].guests+=1;cZ();});});




const aU=Array.prototype.filter.call(
document.querySelectorAll('.gift-card, .gift-detail'),card=>!card.querySelector('.gc-input, .gc-buy')
);const ak={};

const W='.gift-card_qty-btn, .cart_qty-btn';const X='.gift-card_qty-val, .cart_qty-val';function be(card){const t=card.querySelector('.txt-headpost, h1, h2, h3, h4');return t?t.textContent.trim():L.gift;}function bc(card){
const a=card.querySelector('a.card-link-overlay')||card.querySelector('a[href*="/gift-cards-categories"]');if(a)return a.getAttribute('href')||'';
return/\/gift-cards-categories\//.test(location.pathname)?location.pathname:'';}function bK(card){const slug=(bc(card).split('/').filter(Boolean).pop()||'')||
be(card).toLowerCase().replace(/[^a-z0-9]+/g,'-');return'gift:' +slug;}function aV(card){const im=card.querySelector('img');return im?(im.currentSrc||im.getAttribute('src')||''):'';}

function z(card){return card.querySelector('.gift-card_amount');}function O(card){return parseFloat((card.getAttribute('data-gift-price')||'').replace(/[^\d.]/g,''))||0;}function aF(card){const c8=z(card);if(!c8)return O(card);const v=Math.round(parseFloat((c8.value||'').replace(/[^\d.]/g,''))||0);return v>=a8?v:a8;}function ao(){aU.forEach(card=>{const key=bK(card);const cS=cM[key];const qty=cS?(cS.qty||1):(ak[key]||1);bW(card,X,String(qty));const cu=card.querySelectorAll(W)[0];if(cu)cu.classList.toggle(bC,!cS&&qty<=1);
const b3=card.querySelector('.gift-card_add');if(b3){b3.classList.toggle(b1,!!cS);bW(b3,bA,String(qty));}const c8=z(card);if(c8&&cS&&document.activeElement!==c8)c8.value=String(cS.amount);});}aU.forEach(card=>{const key=bK(card);const c8=z(card);if(c8){if(c8.type!=='number'){try{c8.type='number';}catch(e){}}c8.setAttribute('min',String(a8));c8.setAttribute('step','100');if(!c8.value)c8.value=String(O(card)||a8);c8.addEventListener('change',()=>{c8.value=String(aF(card));if(cM[key]){cM[key].amount=aF(card);cZ();}});
const cP=c8.closest('form');if(cP)cP.addEventListener('submit',e=>e.preventDefault());}const cz=card.querySelectorAll(W);if(cz[0])cz[0].addEventListener(cj,e=>{e.preventDefault();e.stopPropagation();if(cM[key]){if((cM[key].qty||1)<=1)delete cM[key];else cM[key].qty-=1;cZ();}else{ak[key]=Math.max(1,(ak[key]||1)-1);ao();}});if(cz[1])cz[1].addEventListener(cj,e=>{e.preventDefault();e.stopPropagation();if(cM[key]){cM[key].qty=(cM[key].qty||1)+1;cZ();}else{ak[key]=(ak[key]||1)+1;ao();}});

function bG(openAfter){const aH=!!card.querySelector(X);const qty=cM[key]
?(aH?(cM[key].qty||1):(cM[key].qty||1)+1)
:(ak[key]||1);

if(!bT(key,{kind:'gift',name:be(card),amount:aF(card),qty:qty,bonus:parseFloat(card.getAttribute('data-gift-bonus'))||0,image:aV(card),href:bc(card)}))return;cZ();if(openAfter&&typeof window.openCartDrawer===cJ)window.openCartDrawer();}const b3=card.querySelector('.gift-card_add');if(b3){
b3.addEventListener(cj,e=>{if(e.target.closest(bz))return;e.preventDefault();e.stopPropagation();if(cM[key])return;bG(false);});const cl=b3.querySelectorAll(bz);if(cl[0])cl[0].addEventListener(cj,e=>{e.preventDefault();e.stopPropagation();const l=cM[key];if(!l)return;if((l.qty||1)<=1)delete cM[key];else l.qty-=1;cZ();});if(cl[1])cl[1].addEventListener(cj,e=>{e.preventDefault();e.stopPropagation();const l=cM[key];if(!l)return;l.qty=(l.qty||1)+1;cZ();});}const bJ=card.querySelector('.gift-card_btn')||
card.querySelector('.gift-card_actions a:not(.gift-card_add), .gift-card_actions .w-button:not(.gift-card_add)');if(bJ&&bJ!==b3)bJ.addEventListener(cj,e=>{e.preventDefault();e.stopPropagation();
if(cM[key]){if(typeof window.openCartDrawer===cJ)window.openCartDrawer();return;}bG(true);});});






function a0(db,sel){const el=db.querySelector(sel);return el?el.textContent.trim():'';}function bk(v){return parseFloat(String(v||'').replace(/[^\d.]/g,''))||0;}





function an(db){const ca=db.closest('[data-promo-branch]');const v=ca?(ca.getAttribute('data-promo-branch')||'').trim().toLowerCase():'';if(v==='any')return'';if(v==='rawai'||v==='bangtao')return v;return F(location.pathname);}


function bj(name,branch){const slug=name.toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');return'promo:' +slug+(branch==='bangtao'?'-bangtao':'');}document.querySelectorAll('.promo_row').forEach(db=>{const c4=db.querySelector('.offer_row, .promo_row-add');if(!c4)return;const name=a0(db,'.promo_row-name');const duration=a0(db,'.promo_row-time').replace(/[^\d]/g,'');const cy=bk(a0(db,'.promo_row-new'));if(!name||!cy)return;const br=an(db);const key=bj(name,br);const cT=db.querySelector('a[href]');const da=db.querySelector('img:not(.w-dyn-bind-empty)');function a2(){const cb=!!cM[key];c4.classList.toggle(b1,cb);aq(c4,!cb&&au()>=ax);}c4.addEventListener(cj,e=>{e.preventDefault();e.stopPropagation();if(cM[key]){if(typeof window.openCartDrawer===cJ)window.openCartDrawer();return;}if(au()>=ax)return;if(!bT(key,{name:name,duration:duration,base:cy,guests:1,fixed:true,branch:br,slug:db.getAttribute('data-promo-slug')||'',image:da?da.getAttribute('src'):'',href:(cT&&cT.getAttribute('href')!=='#')?cT.getAttribute('href'):''}))return;cZ();if(typeof window.openCartDrawer===cJ)window.openCartDrawer();});aZ.push(a2);a2();});


const bb=document.querySelector('.cart_component');let bM=null,listEl=null,emptyEl=null,filledEl=null,footerEl=null,payBtn=null,bJ=null,termsLine=null,dateInput=null,timeChips=[],whenBlock=null,giftBlock=null,bodyEl=null;

function co(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');}function cv(n){return co(n)+cI;}function bW(root,sel,text){const el=(root||document).querySelector(sel);if(el)el.textContent=text;}function aq(el,off){if(!el)return;el.style.opacity=off?'0.35':'';el.style.pointerEvents=off?NONE:'';}
function aB(){let ap=0,giftTotal=0,fixedTotal=0;Object.keys(cM).forEach(k=>{const l=cM[k];if(cc(l))giftTotal+=bP(l);else if(bL(l))fixedTotal+=bP(l);else ap+=bP(l);});const S=Math.round(ap*(1-bV(am())));return{base:ap+giftTotal+fixedTotal,online:S+giftTotal+fixedTotal,saved:ap-S};}function bv(){const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);}



function al(){return(typeof window.NUA_BANGTAO_OPEN==='string'&&window.NUA_BANGTAO_OPEN)||'2026-12-20';}function aJ(){const t=bv();



const br=aC()||F(location.pathname);return(br==='bangtao'&&t<al())?al():t;}



function as(){const m=aJ();K().forEach(c8=>{c8.setAttribute('min',m);if(when.date&&when.date<m){when.date='';c8.value='';try{a4(cM);}catch(e){}}});}






function aD(cS){const h=(cS&&cS.href)||'';const s=h.split('?')[0].split('#')[0].replace(/\/+$/,'').split('/').pop();if(!s)return'';return s.split('-').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');}function I(cS,key){const n=cS.name||'';if(!/[\u0400-\u04FF\u3000-\u9FFF]/.test(n))return n;if(cS.kind==='package'){const c2=String(key||'').split(':')[1]||'';return c2?n+ ' / ' +c2.charAt(0).toUpperCase()+c2.slice(1)+ ' Package':n;}const en=aD(cS);return en?n+ ' / ' +en:n;}


function aL(iso){const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];const p=String(iso||'').split('-');if(p.length!==3)return iso||'';const m=parseInt(p[1],10);return parseInt(p[2],10)+ ' ' +(M[m-1]||p[1])+ ' ' +p[0];}function ai(){const t=aB();const bu=[],gifts=[],deposits=[];Object.keys(cM).forEach(k=>{const l=cM[k];if(cc(l)){
const cr=Q(l);gifts.push(I(l,k)+ ' \u0e3f' +
Math.round(l.amount||0).toLocaleString('en-US')+
((l.qty||1)>1?' \u00d7 ' +l.qty:'')+
(cr?' (credit \u0e3f' +cr.toLocaleString('en-US')+ ')':''));}else if(aX(l)){
deposits.push(I(l,k)+(l.note?' (' +l.note+ ')':'')+
((l.guests||1)>1?' \u00d7 ' +l.guests:''));}else if(l.kind==='package'){bu.push(I(l,k)+(l.note?' (' +l.note+ ')':''));}else{bu.push(I(l,k)+ ' (' +l.duration+ ' min) \u00d7 ' +l.guests);}});

const aW=gifts.length>0&&bu.length===0&&deposits.length===0;
const bR=bu.length===0;const cx=[];if(bu.length)cx.push('Treatments: ' +bu.join(', '));
if(deposits.length)cx.push(deposits.join(', '));if(gifts.length){cx.push((gifts.length>1?'Gift cards: ':'Gift card: ')+gifts.join(', '));cx.push('Type: ' +(bd.type===PHYS?'Physical':'Digital'));if(bd.name)cx.push('Recipient: ' +bd.name);}if(bR){
cx.push('Order date: ' +aL(bv()));}else{if(when.date)cx.push('Date: ' +aL(when.date));if(when.time)cx.push('Preferred time: ' +(ag[when.time]||when.time));}cx.push('Total: \u0e3f' +Math.round(t.base).toLocaleString('en-US'));cx.push('Payment: Pay at salon');if(aW){return"Hi! I'd like to buy " +(gifts.length>1?'gift cards':'a gift card')+
'. ' +cx.join(', ')+ '. Thank you!';}if(bR){return"Hi! I'd like to top up my NUA balance. " +cx.join(', ')+ '. Thank you!';}return"Hi! I'd like to book at " +a9[am()]+ '. ' +cx.join(', ')+
'. Please confirm the exact appointment time. Thank you!';}






function G(){if(!footerEl||giftBlock)return;giftBlock=document.createElement(ck);giftBlock.className='nua-gift';const cB=document.createElement(ck);cB.className='nua-gift_title';cB.textContent=L.gift;const cF=document.createElement(ck);cF.className='nua-gift_types';[['digital',L.digital],[PHYS,L.physical]].forEach(pair=>{const b=document.createElement('button');b.type='button';b.className='nua-gift_type';b.setAttribute('data-type',pair[0]);b.textContent=pair[1];b.addEventListener(cj,()=>{bd.type=pair[0];a4(cM);ac();});cF.appendChild(b);});const cQ=document.createElement(ck);cQ.className='nua-gift_hint';const cq=document.createElement('label');cq.className='nua-gift_label';cq.setAttribute('for','nua-gift-name');cq.textContent=L.recipient;const name=document.createElement('input');name.className='nua-gift_name';name.id='nua-gift-name';name.type='text';name.autocomplete='name';name.placeholder=L.recipientPh;name.value=bd.name;name.setAttribute('aria-required','true');name.addEventListener('input',()=>{bd.name=name.value.replace(/\s+/g,' ').replace(/^\s/,'');a4(cM);
aN();ar();});const cW=document.createElement(ck);cW.className='nua-gift_need';cW.textContent=L.nameNeeded;giftBlock.appendChild(cB);giftBlock.appendChild(cF);giftBlock.appendChild(cQ);giftBlock.appendChild(cq);giftBlock.appendChild(name);giftBlock.appendChild(cW);
footerEl.insertBefore(giftBlock,footerEl.firstChild);}

function H(){if(!footerEl||termsLine)return;termsLine=document.createElement(ck);termsLine.className='nua-terms';const cT=document.createElement('a');cT.href=ay;cT.target='_blank';cT.rel='noopener';cT.textContent=L.termsLink;termsLine.appendChild(document.createTextNode(L.termsBefore));termsLine.appendChild(cT);termsLine.appendChild(document.createTextNode(L.termsAfter));footerEl.appendChild(termsLine);}function aN(){if(!giftBlock)return;const c0=aa();giftBlock.style.display=c0?'':NONE;if(!c0)return;Array.prototype.forEach.call(giftBlock.querySelectorAll('.nua-gift_type'),b=>{const on=b.getAttribute('data-type')===bd.type;b.classList.toggle(b1,on);b.setAttribute('aria-pressed',on?'true':'false');});const cQ=giftBlock.querySelector('.nua-gift_hint');if(cQ)cQ.textContent=bd.type===PHYS?L.atSalon:L.byEmail;const name=giftBlock.querySelector('.nua-gift_name');
if(name&&name!==document.activeElement)name.value=bd.name;
const cW=giftBlock.querySelector('.nua-gift_need');if(cW)cW.style.display=aG()?NONE:'';}







let ba=null,addrHome='',addrTail=false;function R(branch){if(!ba){const c1=document.querySelector('.cart_salon-addr');if(c1){ba=c1;addrTail=true;}else{const box=document.querySelector('.cart_info-text');if(!box)return;ba=Array.from(box.childNodes).find(n=>n.nodeType===3&&n.textContent.trim());if(!ba)return;}addrHome=ba.textContent;}if(!branch){ba.textContent=addrHome;return;}if(addrTail){ba.textContent=branch==='bangtao'?L.brTail:L.rwTail;return;}ba.textContent=(branch==='bangtao'&&L.brAddr)?L.brAddr:addrHome;}function ac(){if(!bb||!listEl||!bM)return;const keys=Object.keys(cM);const c6=keys.length>0;


const bq=bodyEl;const bN=bq&&bq.scrollTop;if(emptyEl)emptyEl.style.display=c6?NONE:'';if(filledEl)filledEl.style.display=c6?'':NONE;if(footerEl)footerEl.style.display=c6?'':NONE;



R(c6?am():null);listEl.innerHTML='';keys.forEach(key=>{const cS=cM[key];const db=bM.cloneNode(true);const c7=db.querySelector('.cart_item-img');if(c7){if(cS.image){c7.setAttribute('src',cS.image);c7.removeAttribute('srcset');c7.removeAttribute('sizes');}else{c7.style.display=NONE;}}bW(db,bF,cS.name);bW(db,'.cart_qty-val',String(bO(cS)));if(cc(cS)){
const cC=db.querySelector(bE);if(cC)cC.style.display=NONE;const cw=db.querySelector(bD);if(cw)cw.style.display=NONE;const credit=Q(cS);bW(db,by,credit?L.gift+ ' \u00b7 ' +L.credit+ ' ' +cv(credit)
:L.gift);bW(db,bB,cv(bP(cS)));}else if(cS.kind==='package'||aX(cS)){

const ci=db.querySelector(bE);if(ci)ci.style.display=NONE;bW(db,by,cS.note||cS.category||'');

const b7=db.querySelector(by);if(b7){b7.style.textTransform=NONE;b7.style.letterSpacing='0';b7.style.fontSize='13px';b7.style.lineHeight='1.45';b7.style.opacity='0.7';}const ce=db.querySelector(bD);if(ce)ce.style.display=NONE;bW(db,bB,cv(bP(cS)));}else if(bL(cS)){
bW(db,bE,cS.duration+L.min);bW(db,by,cS.category||L.promo);const bi=db.querySelector(bD);if(bi)bi.style.display=NONE;bW(db,bB,cv(bP(cS)));}else{bW(db,bE,cS.duration+L.min);bW(db,by,cS.category||'');const bI=bP(cS);const cY=bV(aI(key,cS)||am());bW(db,bB,cv(bI*(1-cY)));const cf=db.querySelector(bD);if(cf)cf.style.display=cY?'':NONE;bW(db,bD,cv(bI));}
if(cS.href){[c7,db.querySelector(bF)].forEach(el=>{if(!el)return;el.style.cursor='pointer';el.addEventListener(cj,()=>{location.href=cS.href;});});}const bU=db.querySelectorAll('.cart_qty-btn');if(bU[0])bU[0].addEventListener(cj,()=>{const l=cM[key];if(!l)return;if(bO(l)<=1)delete cM[key];else if(cc(l))l.qty-=1;else l.guests-=1;cZ();});if(bU[1])bU[1].addEventListener(cj,()=>{const l=cM[key];if(!l)return;if(cc(l)){l.qty+=1;}else{if(au()>=ax)return;l.guests+=1;}cZ();});const rm=db.querySelector('.cart_item-remove');if(rm){rm.style.cursor='pointer';rm.addEventListener(cj,()=>{delete cM[key];cZ();});}listEl.appendChild(db);});const t=aB();

const bo=bb.querySelector('.cart_save-note');if(bo)bo.style.display=t.saved>0?'':NONE;



['.cart_sum-discount','.cart_sum-base'].forEach(sel=>{const el=bb.querySelector(sel);const db=el?el.closest('.cart_summary-row'):null;if(db)db.style.display=t.saved>0?'':NONE;});bW(bb,'.cart_sum-base',cv(t.base));bW(bb,'.cart_sum-discount','−' +cv(t.saved));bW(bb,'.cart_sum-total',cv(t.online));bW(bb,'.cart_pay-sum',cv(t.online));


if(bJ){let bs=bJ.querySelector('.cart_pay-sum');if(!bs){bs=document.createElement(ck);bs.className='cart_pay-sum';bJ.appendChild(bs);}bs.textContent=cv(t.base);}aO();aN();ar();if(bq)bq.scrollTop=bN;}

function ar(){const c6=Object.keys(cM).length>0;
const bh=A();const cA=c6&&(!bh||(!!when.date&&!!when.time))&&aG();if(whenBlock)whenBlock.style.display=bh?'':NONE;const b6=D&&ab();if(payBtn)payBtn.style.display=b6?'':NONE;if(termsLine)termsLine.style.display=b6?'':NONE;aq(payBtn,!cA);aq(bJ,!cA);if(bJ){bJ.setAttribute('href',cA
?'https://wa.me/' +b0()+ '?text=' +encodeURIComponent(ai())
:'#');bJ.setAttribute('target','_blank');bJ.setAttribute('rel','noopener');}}


function aT(){if(!bb)return;const vv=window.visualViewport;const h=vv?vv.height:window.innerHeight;bb.style.setProperty('height',Math.round(h)+ 'px','important');}
function N(root){if(!root)return;Array.prototype.forEach.call(root.querySelectorAll('form'),function(cP){var cD=cP.querySelector('input[name="cf-turnstile-response"]');if(cD){var box=cD;while(box.parentNode&&box.parentNode!==cP)box=box.parentNode;if(box.parentNode===cP&&!box.querySelector('input:not([type="hidden"]), select, textarea')){cP.removeChild(box);}}cP.addEventListener('submit',function(e){e.preventDefault();});var c3=cP.closest('.w-form');if(c3)c3.classList.remove('w-form-loading','w-form-done','w-form-fail');});}if(bb){N(bb);aT();window.addEventListener('resize',aT);window.addEventListener('orientationchange',aT);if(window.visualViewport){window.visualViewport.addEventListener('resize',aT);window.visualViewport.addEventListener('scroll',aT);}listEl=bb.querySelector('.cart_list');emptyEl=bb.querySelector('.cart_empty');filledEl=bb.querySelector('.cart_filled');footerEl=bb.querySelector('.cart_footer');G();H();payBtn=bb.querySelector('.card-shop_main-btn.cart, .cart_btn-pay');bJ=bb.querySelector('.cart_btn-book');dateInput=bb.querySelector(a6);whenBlock=bb.querySelector('.cart_when');timeChips=Array.from(bb.querySelectorAll('.cart_time-row .select-item_wrapper'));
bodyEl=bb.querySelector('.cart_body');if(bodyEl){if(giftBlock)bodyEl.appendChild(giftBlock);if(whenBlock)bodyEl.appendChild(whenBlock);}
if(listEl){bM=listEl.querySelector('.cart_item');if(bM)bM.remove();}

B();C();if(payBtn)payBtn.addEventListener(cj,e=>{e.preventDefault();if(!D||!ab())return;if(A()&&(!when.date||!when.time))return;if(!aG())return;Z();});}
window.addEventListener('storage',e=>{if(e.key===aQ){cM=bl();when=bn();bd=bm();a1();}});


if(/\/payment-successful\/?$/.test(location.pathname)&&Object.keys(cM).length){cM={};cZ();}B();o();q();a1();


const aE=document.querySelectorAll('.shop_filter-btn[data-filter]');const aS=document.querySelectorAll('.shop-list .w-dyn-item');function ah(c4){const bt=(c4.getAttribute('data-filter')||'').trim().toUpperCase();aE.forEach(b=>b.classList.remove(b1));c4.classList.add(b1);aS.forEach(item=>{const cC=item.querySelector('.shop-card_tag');const dc=cC?cC.textContent.trim().toUpperCase():'';if(bt==='ALL'||dc.includes(bt)){item.classList.remove('is-hidden');item.style.opacity='0';item.style.transform='translateY(10px)';setTimeout(()=>{item.style.opacity='1';item.style.transform='translateY(0)';},30);}else{item.classList.add('is-hidden');}});}aE.forEach(c4=>{c4.style.cursor='pointer';c4.addEventListener(cj,()=>ah(c4));});const b4=Array.from(aE).find(b=>(b.getAttribute('data-filter')||'').toLowerCase()==='all')||aE[0];if(b4)b4.classList.add(b1);});
