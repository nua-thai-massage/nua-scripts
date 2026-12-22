/* Корзина iamnua.com.
   Это рабочая, сжатая версия — ровно та, что стояла в Footer code
   до выноса. Читаемый исходник лежит в приватном nua-site,
   файл shop-cart-script.html; сжимается скриптом minify-cart.py.
   Править здесь руками не нужно: правка пойдёт в исходник. */


document.addEventListener('DOMContentLoaded',()=>{if(window.__nuaShopInit)return;window.__nuaShopInit=true;const DISCOUNT_RATE=0.15;


const j=['bangtao'];function bQ(branch){return j.indexOf(branch)===-1?DISCOUNT_RATE:0;}




function o(){if(bQ(B(location.pathname)))return;const b0=document.querySelector('.shop_banner-sale');if(b0)b0.style.display=NONE;const cK=document.querySelector('.side-info-row img[src*="discount"]');const c3=cK?cK.closest('.side-info-row'):null;if(c3)c3.style.display=NONE;}const as=4;const a3=1000;const aL='nua_cart_v1';const cC=' ฿';const C=true;const Q='https://hook.eu1.make.com/gu8q1heohu68pvhdsg38uretbwx75b7w';

const aM={rawai:'66937680980',bangtao:'66640588881'};
const a4={rawai:'Nua Thai Massage \u2014 Rawai',bangtao:'Nua Thai Massage \u2014 Bang Tao'};const bW='is-active';const ce='click';const bu='.cart-counter_btn';const PHYS='physical';const a2='data-duration';const cB='function';const NONE='none';const bA='.cart_item-title';const cf='div';const by='.cart_price-old';const bx='.cart_price-new';const bv='.cart-counter_value';const a0='.cart-btn-wrapper';const a1='.cart_date-field';const bt='.cart_item-cat';const bw='is-disabled';const bz='.cart_item-tag';const ab={morning:'10:00–13:00',day:'13:00–17:00',evening:'17:00–21:00'};





const bX=(document.documentElement.lang||'en').toLowerCase().slice(0,2);const cD={en:{min:' min',gift:'Gift card',promo:'Special offer',datePh:'Select date',digital:'Digital',physical:'Physical',byEmail:'We send a PDF certificate by email.',atSalon:'Printed card, collect at either branch.',recipient:'Who is it for?',recipientPh:'Recipient name',nameNeeded:'Needed to issue the certificate.',termsBefore:'By paying you agree to the ',termsLink:'Booking, Payment & Cancellation Terms',termsAfter:'.',brRawai:'Rawai',brBangtao:'Bang Tao',brAddr:' Nua Thai Massage Bang Tao, Si Sunthon ',payOnline:'Pay online',payNote:'Pay now, booking confirmed instantly',brAsk:'Your cart holds treatments from the other spa. Clear it and start a new order for {b}?'},ru:{min:' мин',gift:'Подарочная карта',promo:'Акция',datePh:'Выберите дату',digital:'Электронный',physical:'Пластиковый',byEmail:'Пришлём сертификат PDF на почту.',atSalon:'Печатная карта, забрать в любом салоне.',recipient:'Кому сертификат',recipientPh:'Имя получателя',nameNeeded:'Нужно, чтобы оформить сертификат.',termsBefore:'Оплачивая, вы соглашаетесь с ',termsLink:'условиями бронирования, оплаты и отмены',termsAfter:'.',brRawai:'Раваи',brBangtao:'Банг Тао',brAddr:' салон IAMNUA Bang Tao, Si Sunthon ',payOnline:'Оплата онлайн',payNote:'Оплатите сейчас — бронь подтвердим сразу',brAsk:'В корзине услуги другого салона. Очистить её и начать заказ для филиала «{b}»?'},zh:{min:' 分钟',gift:'礼品卡',promo:'特惠',datePh:'选择日期',digital:'电子卡',physical:'实体卡',byEmail:'我们会将 PDF 礼品卡发送到邮箱。',atSalon:'实体卡，可在任一门店领取。',recipient:'送给谁',recipientPh:'收礼人姓名',nameNeeded:'开具礼品卡需要填写姓名。',termsBefore:'付款即表示您同意',termsLink:'预订、付款和取消条款',termsAfter:'。',brRawai:'拉威',brBangtao:'邦涛',brAddr:' IAMNUA Bang Tao 沙龙，Si Sunthon ',payOnline:'在线支付',payNote:'立即付款，预约即刻确认',brAsk:'购物车中有另一家门店的项目。清空并为「{b}」开始新订单吗？'}};const L=cD[bX]||cD.en;
const at=(bX==='en'?'':'/' +bX)+ '/terms';function bg(){try{const cH=JSON.parse(localStorage.getItem(aL)||'null');return(cH&&cH.items&&typeof cH.items==='object')?cH.items:{};}catch(e){return{};}}function bi(){try{const cH=JSON.parse(localStorage.getItem(aL)||'null');const w=cH&&cH.when;return(w&&typeof w==='object')?{date:w.date||'',time:w.time||''}:{date:'',time:''};}catch(e){return{date:'',time:''};}}

function bh(){try{const cH=JSON.parse(localStorage.getItem(aL)||'null');const g=cH&&cH.gift;return(g&&typeof g==='object')
?{type:g.type===PHYS?PHYS:'digital',name:g.name||''}:{type:'digital',name:''};}catch(e){return{type:'digital',name:''};}}function aZ(items){try{localStorage.setItem(aL,JSON.stringify({items:items,when:when,gift:a8}));}catch(e){}}let cF=bg();let when=bi();let a8=bh();


if(!Object.keys(cF).length){when={date:'',time:''};a8={type:'digital',name:''};}


function b7(cL){return!!cL&&cL.kind==='gift';}

function aS(cL){return!!cL&&cL.kind==='deposit';}
function bG(cL){return!!cL&&cL.fixed===true;}function bJ(cL){return b7(cL)?(cL.qty||1):(cL.guests||1);}function bK(cL){return b7(cL)?(cL.amount||0)*(cL.qty||1)
:(cL.base||0)*(cL.guests||1);}function y(){return Object.keys(cF).some(k=>!b7(cF[k])&&!aS(cF[k]));}function V(){return Object.keys(cF).some(k=>b7(cF[k]));}









const q='custom-amount-gift-card';const ar={'gift:custom-amount':q,'gift:golden-resonance':'golden-resonance-therapy-gift-card-special-edition'};
function Z(href){const cQ=String(href||'').split(/[?#]/)[0].replace(/\/+$/,'');const cq=cQ.split('/');return cq.length>1?cq[cq.length-1]:'';}



















const aq='nua_branch';function B(p){return/-bangtao(\/|$)/.test(String(p||''))?'bangtao':'rawai';}function aD(key,cL){if(cL&&cL.branch)return cL.branch;if(b7(cL)||aS(cL))return null;const href=cL&&cL.href;if(key.indexOf('package:')===0){return B(key.slice(8))==='bangtao'?'bangtao':B(href);}
if(key.indexOf('promo:')===0)return null;return B(Z(href));}
function aw(){const keys=Object.keys(cF);for(let i=0;i<keys.length;i++){const b=aD(keys[i],cF[keys[i]]);if(b)return b;}return null;}function P(){try{return localStorage.getItem(aq)||'';}catch(e){return'';}}function av(b){return b==='bangtao'?L.brBangtao:L.brRawai;}


function ah(){return aw()||P()||'rawai';}function bV(){return aM[ah()]||aM.rawai;}


function bO(key,cL){const b=aD(key,cL);const cX=aw();if(b&&cX&&b!==cX){if(!window.confirm(L.brAsk.replace('{b}',av(b))))return false;Object.keys(cF).forEach(k=>{delete cF[k];});}cF[key]=cL;return true;}function aT(key,cL){if(key.indexOf('package:')===0){return{kind:'package',slug:key.slice(8),qty:1};}if(b7(cL)){const slug=ar[key]||Z(cL.href);const c1={kind:'gift',slug:slug,qty:cL.qty||1};if(slug===q)c1.amount=cL.amount||0;return c1;}if(key.indexOf('deposit:')===0){return{kind:'deposit',slug:key.slice(8),qty:cL.guests||1};}if(key.indexOf('promo:')===0){return{kind:'promo',slug:cL.slug||'',qty:1};}return{kind:'service',slug:Z(cL.href),duration:parseInt(cL.duration,10)||0,guests:cL.guests||1};}function aF(){return Object.keys(cF).map(k=>aT(k,cF[k]));}


function W(){const cm=aF();return cm.length>0&&cm.every(l=>
!!l.slug&&(l.kind!=='service'||l.duration>0));}function u(){return{locale:bX,branch:ah(),when:{date:when.date||'',time:when.time||''},gift:{type:a8.type||'digital',name:a8.name||''},items:aF()};}


function U(){const cI=document.createElement('form');cI.method='POST';cI.action=Q;cI.style.display=NONE;const ci=document.createElement('input');ci.type='hidden';ci.name='payload';ci.value=JSON.stringify(u());cI.appendChild(ci);document.body.appendChild(cI);cI.submit();}
function aC(){return!V()||!!String(a8.name||'').trim();}
function ap(){return Object.keys(cF).reduce((n,k)=>
n+(b7(cF[k])||aS(cF[k])?0:(cF[k].guests||0)),0);}
function aK(){return Object.keys(cF).reduce((n,k)=>n+bJ(cF[k]),0);}


const cz=document.querySelectorAll('.shop_card, .service_info');function bS(unit){return unit.querySelector('.txt-headpost, h1')||document.querySelector('h1');}function bq(unit){const t=bS(unit);return t?t.textContent.trim():'';}





function bU(unit){const slug=bq(unit).toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');return slug+(B(bp(unit))==='bangtao'?'-bangtao':'');}function ch(unit){return Array.from(unit.querySelectorAll('.select-item_wrapper')).filter(b=>
window.getComputedStyle(b).display!==NONE&&parseFloat(b.getAttribute('data-price'))
);}function au(unit){return ch(unit).find(b=>b.classList.contains(bW))||null;}function ae(unit){const cN=ch(unit);return cN.find(b=>b.getAttribute(a2)==='60')||cN[0]||null;}function O(unit,cG){unit.querySelectorAll('.select-item_wrapper[data-price]').forEach(b=>b.classList.remove(bW));if(cG)cG.classList.add(bW);}





function aY(unit){const cZ=unit.querySelector('.shop_card-image')||
document.querySelector('.service_gallery-main img, .service_gallery img');return cZ?(cZ.currentSrc||cZ.getAttribute('src')||''):'';}function aa(unit){const t=unit.querySelector('.shop-card_tag, .service_tag');return t?t.textContent.trim():'';}function bp(unit){const box=unit.closest('.w-dyn-item')||unit.parentElement;const a=box?box.querySelector('a.card-link-overlay'):null;if(a)return a.getAttribute('href')||'';


return/\/services\//.test(location.pathname)?location.pathname:'';}function bb(unit,cG){return{name:bq(unit),duration:cG.getAttribute(a2),base:parseFloat(cG.getAttribute('data-price')),guests:1,image:aY(unit),category:aa(unit),href:bp(unit)};}function aH(unit){const cL=cF[bU(unit)];const cG=au(unit);const base=cG?parseFloat(cG.getAttribute('data-price')):0;const guests=cL?cL.guests:1;const bN=unit.querySelector('.price');const cp=unit.querySelector('.old-price');const cR=bQ(B(bp(unit)));if(base){if(bN)bN.textContent=cj(base*(1-cR)*guests)+cC;if(cp){
cp.style.display=cR?'':NONE;cp.textContent=cj(base*guests)+cC;}}
const b3=unit.querySelector('.service_price-full');if(base&&b3)b3.textContent=cj(base*guests)+cC;




const bB=unit.querySelector('.service_pay-badge:not(.pat_at_salon)');if(bB&&!cR){const ck=bB.firstElementChild||bB;if(!bB.hasAttribute('data-nua-txt')){bB.setAttribute('data-nua-txt',ck.textContent);}ck.textContent=L.payOnline;}const b8=unit.querySelector('.service_pay-note');if(b8&&!cR){const ck=b8.firstElementChild||b8;if(!b8.hasAttribute('data-nua-txt')){b8.setAttribute('data-nua-txt',ck.textContent);}ck.textContent=L.payNote;}
const b4=unit.querySelectorAll('[data-guests]');if(b4.length){const cb=ap()-(cL?cL.guests:0);b4.forEach(c=>{const n=parseInt(c.getAttribute('data-guests'),10)||1;c.classList.toggle(bW,n===guests);c.classList.toggle(bw,cb+n>as);});}const cV=unit.querySelector(a0);if(!cV)return;const cx=ap();cV.classList.toggle(bW,!!cL);cV.classList.toggle(bw,!cL&&cx>=as);const cA=cV.querySelector(bv);if(cA)cA.textContent=guests;const cE=cV.querySelectorAll(bu);if(cE[1])cE[1].classList.toggle(bw,cx>=as);}
function Y(){const cx=aK();document.querySelectorAll('.cart-stat').forEach(el=>{el.classList.toggle('has-items',cx>0);const v=el.querySelector('.cart-stat_value');if(v)v.textContent=cx;});}


function H(){return Array.from(document.querySelectorAll(a1));}function T(){return Array.from(document.querySelectorAll('[data-time]'));}function aJ(){H().forEach(c0=>{


if(c0.value!==(when.date||'')){c0.value=when.date||'';c0.dispatchEvent(new Event('input'));}});T().forEach(c=>
c.classList.toggle(bW,c.getAttribute('data-time')===when.time));G();}






const ao=[];function z(){document.querySelectorAll('.cart_time-select').forEach(box=>{if(box.dataset.nuaWired)return;box.dataset.nuaWired='1';const value=box.querySelector('.cart_time-value');ao.push({box:box,value:value,placeholder:value?value.textContent.trim():''});const bT=box.querySelector('.cart_time-trigger');if(bT){bT.style.cursor='pointer';bT.addEventListener(ce,e=>{e.preventDefault();e.stopPropagation();box.classList.toggle('is-open');});}});if(!document.body.dataset.nuaTimeWired){document.body.dataset.nuaTimeWired='1';document.addEventListener(ce,e=>{ao.forEach(t=>{if(!t.box.contains(e.target))t.box.classList.remove('is-open');});});document.addEventListener('keydown',e=>{if(e.key==='Escape')r();});}}function r(){ao.forEach(t=>t.box.classList.remove('is-open'));}function G(){if(!ao.length)return;const cG=T().find(c=>c.getAttribute('data-time')===when.time);const cl=cG?cG.textContent.trim():null;ao.forEach(t=>{if(t.value)t.value.textContent=cl||t.placeholder;

const cK=t.box.querySelector('.cart_time-icon');if(cK)cK.style.display=cl?NONE:'';});}function A(){H().forEach(c0=>{if(c0.dataset.nuaWired)return;c0.dataset.nuaWired='1';
if(c0.type!=='date'){try{c0.type='date';}catch(e){}}c0.setAttribute('min',aE());c0.addEventListener('change',()=>{when.date=c0.value;bk();});


c0.addEventListener(ce,()=>{try{c0.showPicker();}catch(e){}});

const box=c0.closest('.cart_date-form');if(box){box.setAttribute('data-ph',L.datePh);const cO=()=>box.classList.toggle('has-date',!!c0.value);c0.addEventListener('change',cO);c0.addEventListener('input',cO);cO();}const cI=c0.closest('form');if(cI)cI.addEventListener('submit',e=>e.preventDefault());});T().forEach(cG=>{if(cG.dataset.nuaWired)return;cG.dataset.nuaWired='1';cG.style.cursor='pointer';cG.addEventListener(ce,e=>{e.preventDefault();e.stopPropagation();when.time=cG.getAttribute('data-time')||'';r();bk();});});}function aW(){cz.forEach(aH);Y();aj();X();aJ();an();aU.forEach(f=>f());}const aU=[];let ba=Object.keys(cF).length>0;

function bk(){aZ(cF);aJ();am();}function cS(){const cY=Object.keys(cF).length>0;



if(ba&&!cY){when.date='';when.time='';a8.type='digital';a8.name='';}ba=cY;aZ(cF);aW();}


window.nuaAddLine=function(key,cL,open){if(!key||!cL)return;if(!bO(key,cL))return;cS();if(open&&typeof window.openCartDrawer===cB)window.openCartDrawer();};


cz.forEach(unit=>{const key=bU(unit);const cL=cF[key];
const cc=cL&&ch(unit).find(b=>b.getAttribute(a2)===String(cL.duration));O(unit,cc||ae(unit));unit.querySelectorAll('.select-item_wrapper').forEach(cG=>{cG.addEventListener(ce,e=>{e.preventDefault();const base=parseFloat(cG.getAttribute('data-price'));if(!base)return;O(unit,cG);if(cF[key]){cF[key].duration=cG.getAttribute(a2);cF[key].base=base;cS();}else{aH(unit);}});});
unit.querySelectorAll('[data-guests]').forEach(cG=>{cG.style.cursor='pointer';cG.addEventListener(ce,e=>{e.preventDefault();e.stopPropagation();const n=parseInt(cG.getAttribute('data-guests'),10)||1;const cb=ap()-(cF[key]?cF[key].guests:0);if(cb+n>as)return;if(!cF[key]){const c=au(unit);if(!c)return;if(!bO(key,bb(unit,c)))return;}cF[key].guests=n;cS();});});
[unit.querySelector('.service_btn-online'),unit.querySelector('.service_btn-salon')].forEach(cW=>{if(!cW)return;cW.addEventListener(ce,e=>{if(typeof window.openCartDrawer!==cB)return;e.preventDefault();if(!cF[key]&&ap()<as){const c=au(unit);if(c&&bO(key,bb(unit,c)))cS();}window.openCartDrawer();});});
const bL=unit.querySelector('.card-shop_main-btn');if(bL)bL.addEventListener(ce,e=>{
if(typeof window.openCartDrawer!==cB)return;e.preventDefault();if(!cF[key]&&ap()<as){const cG=au(unit);if(cG&&bO(key,bb(unit,cG)))cS();}window.openCartDrawer();});const cV=unit.querySelector(a0);if(!cV)return;const cE=cV.querySelectorAll(bu);cV.addEventListener(ce,e=>{if(e.target.closest(bu))return;if(cF[key]||ap()>=as)return;const cG=au(unit);if(!cG)return;if(!bO(key,bb(unit,cG)))return;cS();});if(cE[0])cE[0].addEventListener(ce,e=>{e.stopPropagation();if(!cF[key])return;if(cF[key].guests<=1)delete cF[key];else cF[key].guests-=1;cS();});if(cE[1])cE[1].addEventListener(ce,e=>{e.stopPropagation();if(!cF[key]||ap()>=as)return;cF[key].guests+=1;cS();});});




const aP=Array.prototype.filter.call(
document.querySelectorAll('.gift-card, .gift-detail'),card=>!card.querySelector('.gc-input, .gc-buy')
);const af={};

const R='.gift-card_qty-btn, .cart_qty-btn';const S='.gift-card_qty-val, .cart_qty-val';function a9(card){const t=card.querySelector('.txt-headpost, h1, h2, h3, h4');return t?t.textContent.trim():L.gift;}function a7(card){
const a=card.querySelector('a.card-link-overlay')||card.querySelector('a[href*="/gift-cards-categories"]');if(a)return a.getAttribute('href')||'';
return/\/gift-cards-categories\//.test(location.pathname)?location.pathname:'';}function bF(card){const slug=(a7(card).split('/').filter(Boolean).pop()||'')||
a9(card).toLowerCase().replace(/[^a-z0-9]+/g,'-');return'gift:' +slug;}function aQ(card){const im=card.querySelector('img');return im?(im.currentSrc||im.getAttribute('src')||''):'';}

function x(card){return card.querySelector('.gift-card_amount');}function J(card){return parseFloat((card.getAttribute('data-gift-price')||'').replace(/[^\d.]/g,''))||0;}function aA(card){const c0=x(card);if(!c0)return J(card);const v=Math.round(parseFloat((c0.value||'').replace(/[^\d.]/g,''))||0);return v>=a3?v:a3;}function aj(){aP.forEach(card=>{const key=bF(card);const cL=cF[key];const qty=cL?(cL.qty||1):(af[key]||1);bR(card,S,String(qty));const cn=card.querySelectorAll(R)[0];if(cn)cn.classList.toggle(bw,!cL&&qty<=1);
const bY=card.querySelector('.gift-card_add');if(bY){bY.classList.toggle(bW,!!cL);bR(bY,bv,String(qty));}const c0=x(card);if(c0&&cL&&document.activeElement!==c0)c0.value=String(cL.amount);});}aP.forEach(card=>{const key=bF(card);const c0=x(card);if(c0){if(c0.type!=='number'){try{c0.type='number';}catch(e){}}c0.setAttribute('min',String(a3));c0.setAttribute('step','100');if(!c0.value)c0.value=String(J(card)||a3);c0.addEventListener('change',()=>{c0.value=String(aA(card));if(cF[key]){cF[key].amount=aA(card);cS();}});
const cI=c0.closest('form');if(cI)cI.addEventListener('submit',e=>e.preventDefault());}const cs=card.querySelectorAll(R);if(cs[0])cs[0].addEventListener(ce,e=>{e.preventDefault();e.stopPropagation();if(cF[key]){if((cF[key].qty||1)<=1)delete cF[key];else cF[key].qty-=1;cS();}else{af[key]=Math.max(1,(af[key]||1)-1);aj();}});if(cs[1])cs[1].addEventListener(ce,e=>{e.preventDefault();e.stopPropagation();if(cF[key]){cF[key].qty=(cF[key].qty||1)+1;cS();}else{af[key]=(af[key]||1)+1;aj();}});

function bC(openAfter){const aB=!!card.querySelector(S);const qty=cF[key]
?(aB?(cF[key].qty||1):(cF[key].qty||1)+1)
:(af[key]||1);

if(!bO(key,{kind:'gift',name:a9(card),amount:aA(card),qty:qty,image:aQ(card),href:a7(card)}))return;cS();if(openAfter&&typeof window.openCartDrawer===cB)window.openCartDrawer();}const bY=card.querySelector('.gift-card_add');if(bY){
bY.addEventListener(ce,e=>{if(e.target.closest(bu))return;e.preventDefault();e.stopPropagation();if(cF[key])return;bC(false);});const cg=bY.querySelectorAll(bu);if(cg[0])cg[0].addEventListener(ce,e=>{e.preventDefault();e.stopPropagation();const l=cF[key];if(!l)return;if((l.qty||1)<=1)delete cF[key];else l.qty-=1;cS();});if(cg[1])cg[1].addEventListener(ce,e=>{e.preventDefault();e.stopPropagation();const l=cF[key];if(!l)return;l.qty=(l.qty||1)+1;cS();});}const bE=card.querySelector('.gift-card_btn')||
card.querySelector('.gift-card_actions a:not(.gift-card_add), .gift-card_actions .w-button:not(.gift-card_add)');if(bE&&bE!==bY)bE.addEventListener(ce,e=>{e.preventDefault();e.stopPropagation();
if(cF[key]){if(typeof window.openCartDrawer===cB)window.openCartDrawer();return;}bC(true);});});






function aV(c3,sel){const el=c3.querySelector(sel);return el?el.textContent.trim():'';}function bf(v){return parseFloat(String(v||'').replace(/[^\d.]/g,''))||0;}





function ai(c3){const b5=c3.closest('[data-promo-branch]');const v=b5?(b5.getAttribute('data-promo-branch')||'').trim().toLowerCase():'';if(v==='any')return'';if(v==='rawai'||v==='bangtao')return v;return B(location.pathname);}


function be(name,branch){const slug=name.toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');return'promo:' +slug+(branch==='bangtao'?'-bangtao':'');}document.querySelectorAll('.promo_row').forEach(c3=>{const cW=c3.querySelector('.offer_row, .promo_row-add');if(!cW)return;const name=aV(c3,'.promo_row-name');const duration=aV(c3,'.promo_row-time').replace(/[^\d]/g,'');const cr=bf(aV(c3,'.promo_row-new'));if(!name||!cr)return;const br=ai(c3);const key=be(name,br);const cM=c3.querySelector('a[href]');const c2=c3.querySelector('img:not(.w-dyn-bind-empty)');function aX(){const b6=!!cF[key];cW.classList.toggle(bW,b6);al(cW,!b6&&ap()>=as);}cW.addEventListener(ce,e=>{e.preventDefault();e.stopPropagation();if(cF[key]){if(typeof window.openCartDrawer===cB)window.openCartDrawer();return;}if(ap()>=as)return;if(!bO(key,{name:name,duration:duration,base:cr,guests:1,fixed:true,branch:br,slug:c3.getAttribute('data-promo-slug')||'',image:c2?c2.getAttribute('src'):'',href:(cM&&cM.getAttribute('href')!=='#')?cM.getAttribute('href'):''}))return;cS();if(typeof window.openCartDrawer===cB)window.openCartDrawer();});aU.push(aX);aX();});


const a6=document.querySelector('.cart_component');let bH=null,listEl=null,emptyEl=null,filledEl=null,footerEl=null,payBtn=null,bE=null,termsLine=null,dateInput=null,timeChips=[],whenBlock=null,giftBlock=null,bodyEl=null;

function cj(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');}function co(n){return cj(n)+cC;}function bR(root,sel,text){const el=(root||document).querySelector(sel);if(el)el.textContent=text;}function al(el,off){if(!el)return;el.style.opacity=off?'0.35':'';el.style.pointerEvents=off?NONE:'';}
function ax(){let ak=0,giftTotal=0,fixedTotal=0;Object.keys(cF).forEach(k=>{const l=cF[k];if(b7(l))giftTotal+=bK(l);else if(bG(l))fixedTotal+=bK(l);else ak+=bK(l);});const N=Math.round(ak*(1-bQ(ah())));return{base:ak+giftTotal+fixedTotal,online:N+giftTotal+fixedTotal,saved:ak-N};}function bo(){const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);}



function ag(){return(typeof window.NUA_BANGTAO_OPEN==='string'&&window.NUA_BANGTAO_OPEN)||'2026-12-20';}function aE(){const t=bo();



const br=aw()||B(location.pathname);return(br==='bangtao'&&t<ag())?ag():t;}



function an(){const m=aE();H().forEach(c0=>{c0.setAttribute('min',m);if(when.date&&when.date<m){when.date='';c0.value='';try{aZ(cF);}catch(e){}}});}






function ay(cL){const h=(cL&&cL.href)||'';const s=h.split('?')[0].split('#')[0].replace(/\/+$/,'').split('/').pop();if(!s)return'';return s.split('-').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');}function F(cL,key){const n=cL.name||'';if(!/[\u0400-\u04FF\u3000-\u9FFF]/.test(n))return n;if(cL.kind==='package'){const cU=String(key||'').split(':')[1]||'';return cU?n+ ' / ' +cU.charAt(0).toUpperCase()+cU.slice(1)+ ' Package':n;}const en=ay(cL);return en?n+ ' / ' +en:n;}


function aG(iso){const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];const p=String(iso||'').split('-');if(p.length!==3)return iso||'';const m=parseInt(p[1],10);return parseInt(p[2],10)+ ' ' +(M[m-1]||p[1])+ ' ' +p[0];}function ad(){const t=ax();const bn=[],gifts=[],deposits=[];Object.keys(cF).forEach(k=>{const l=cF[k];if(b7(l)){
gifts.push(F(l,k)+ ' \u0e3f' +
Math.round(l.amount||0).toLocaleString('en-US')+
((l.qty||1)>1?' \u00d7 ' +l.qty:''));}else if(aS(l)){
deposits.push(F(l,k)+(l.note?' (' +l.note+ ')':'')+
((l.guests||1)>1?' \u00d7 ' +l.guests:''));}else if(l.kind==='package'){bn.push(F(l,k)+(l.note?' (' +l.note+ ')':''));}else{bn.push(F(l,k)+ ' (' +l.duration+ ' min) \u00d7 ' +l.guests);}});

const aR=gifts.length>0&&bn.length===0&&deposits.length===0;
const bM=bn.length===0;const cq=[];if(bn.length)cq.push('Treatments: ' +bn.join(', '));
if(deposits.length)cq.push(deposits.join(', '));if(gifts.length){cq.push((gifts.length>1?'Gift cards: ':'Gift card: ')+gifts.join(', '));cq.push('Type: ' +(a8.type===PHYS?'Physical':'Digital'));if(a8.name)cq.push('Recipient: ' +a8.name);}if(bM){
cq.push('Order date: ' +aG(bo()));}else{if(when.date)cq.push('Date: ' +aG(when.date));if(when.time)cq.push('Preferred time: ' +(ab[when.time]||when.time));}cq.push('Total: \u0e3f' +Math.round(t.base).toLocaleString('en-US'));cq.push('Payment: Pay at salon');if(aR){return"Hi! I'd like to buy " +(gifts.length>1?'gift cards':'a gift card')+
'. ' +cq.join(', ')+ '. Thank you!';}if(bM){return"Hi! I'd like to top up my NUA balance. " +cq.join(', ')+ '. Thank you!';}return"Hi! I'd like to book at " +a4[ah()]+ '. ' +cq.join(', ')+
'. Please confirm the exact appointment time. Thank you!';}






function D(){if(!footerEl||giftBlock)return;giftBlock=document.createElement(cf);giftBlock.className='nua-gift';const cv=document.createElement(cf);cv.className='nua-gift_title';cv.textContent=L.gift;const cy=document.createElement(cf);cy.className='nua-gift_types';[['digital',L.digital],[PHYS,L.physical]].forEach(pair=>{const b=document.createElement('button');b.type='button';b.className='nua-gift_type';b.setAttribute('data-type',pair[0]);b.textContent=pair[1];b.addEventListener(ce,()=>{a8.type=pair[0];aZ(cF);X();});cy.appendChild(b);});const cJ=document.createElement(cf);cJ.className='nua-gift_hint';const cl=document.createElement('label');cl.className='nua-gift_label';cl.setAttribute('for','nua-gift-name');cl.textContent=L.recipient;const name=document.createElement('input');name.className='nua-gift_name';name.id='nua-gift-name';name.type='text';name.autocomplete='name';name.placeholder=L.recipientPh;name.value=a8.name;name.setAttribute('aria-required','true');name.addEventListener('input',()=>{a8.name=name.value.replace(/\s+/g,' ').replace(/^\s/,'');aZ(cF);
aI();am();});const cP=document.createElement(cf);cP.className='nua-gift_need';cP.textContent=L.nameNeeded;giftBlock.appendChild(cv);giftBlock.appendChild(cy);giftBlock.appendChild(cJ);giftBlock.appendChild(cl);giftBlock.appendChild(name);giftBlock.appendChild(cP);
footerEl.insertBefore(giftBlock,footerEl.firstChild);}

function E(){if(!footerEl||termsLine)return;termsLine=document.createElement(cf);termsLine.className='nua-terms';const cM=document.createElement('a');cM.href=at;cM.target='_blank';cM.rel='noopener';cM.textContent=L.termsLink;termsLine.appendChild(document.createTextNode(L.termsBefore));termsLine.appendChild(cM);termsLine.appendChild(document.createTextNode(L.termsAfter));footerEl.appendChild(termsLine);}function aI(){if(!giftBlock)return;const cT=V();giftBlock.style.display=cT?'':NONE;if(!cT)return;Array.prototype.forEach.call(giftBlock.querySelectorAll('.nua-gift_type'),b=>{const on=b.getAttribute('data-type')===a8.type;b.classList.toggle(bW,on);b.setAttribute('aria-pressed',on?'true':'false');});const cJ=giftBlock.querySelector('.nua-gift_hint');if(cJ)cJ.textContent=a8.type===PHYS?L.atSalon:L.byEmail;const name=giftBlock.querySelector('.nua-gift_name');
if(name&&name!==document.activeElement)name.value=a8.name;
const cP=giftBlock.querySelector('.nua-gift_need');if(cP)cP.style.display=aC()?NONE:'';}



let a5=null,addrHome='';function K(branch){if(!a5){const box=document.querySelector('.cart_info-text');if(!box)return;a5=Array.from(box.childNodes).find(n=>n.nodeType===3&&n.textContent.trim());if(!a5)return;addrHome=a5.textContent;}a5.textContent=(branch==='bangtao'&&L.brAddr)?L.brAddr:addrHome;}function X(){if(!a6||!listEl||!bH)return;const keys=Object.keys(cF);const cY=keys.length>0;


const bl=bodyEl;const bI=bl&&bl.scrollTop;if(emptyEl)emptyEl.style.display=cY?NONE:'';if(filledEl)filledEl.style.display=cY?'':NONE;if(footerEl)footerEl.style.display=cY?'':NONE;



K(cY?ah():null);listEl.innerHTML='';keys.forEach(key=>{const cL=cF[key];const c3=bH.cloneNode(true);const cZ=c3.querySelector('.cart_item-img');if(cZ){if(cL.image){cZ.setAttribute('src',cL.image);cZ.removeAttribute('srcset');cZ.removeAttribute('sizes');}else{cZ.style.display=NONE;}}bR(c3,bA,cL.name);bR(c3,'.cart_qty-val',String(bJ(cL)));if(b7(cL)){
const cu=c3.querySelector(bz);if(cu)cu.style.display=NONE;const cp=c3.querySelector(by);if(cp)cp.style.display=NONE;bR(c3,bt,L.gift);bR(c3,bx,co(bK(cL)));}else if(cL.kind==='package'||aS(cL)){

const cd=c3.querySelector(bz);if(cd)cd.style.display=NONE;bR(c3,bt,cL.note||cL.category||'');

const b2=c3.querySelector(bt);if(b2){b2.style.textTransform=NONE;b2.style.letterSpacing='0';b2.style.fontSize='13px';b2.style.lineHeight='1.45';b2.style.opacity='0.7';}const b9=c3.querySelector(by);if(b9)b9.style.display=NONE;bR(c3,bx,co(bK(cL)));}else if(bG(cL)){
bR(c3,bz,cL.duration+L.min);bR(c3,bt,cL.category||L.promo);const bd=c3.querySelector(by);if(bd)bd.style.display=NONE;bR(c3,bx,co(bK(cL)));}else{bR(c3,bz,cL.duration+L.min);bR(c3,bt,cL.category||'');const bD=bK(cL);const cR=bQ(aD(key,cL)||ah());bR(c3,bx,co(bD*(1-cR)));const ca=c3.querySelector(by);if(ca)ca.style.display=cR?'':NONE;bR(c3,by,co(bD));}
if(cL.href){[cZ,c3.querySelector(bA)].forEach(el=>{if(!el)return;el.style.cursor='pointer';el.addEventListener(ce,()=>{location.href=cL.href;});});}const bP=c3.querySelectorAll('.cart_qty-btn');if(bP[0])bP[0].addEventListener(ce,()=>{const l=cF[key];if(!l)return;if(bJ(l)<=1)delete cF[key];else if(b7(l))l.qty-=1;else l.guests-=1;cS();});if(bP[1])bP[1].addEventListener(ce,()=>{const l=cF[key];if(!l)return;if(b7(l)){l.qty+=1;}else{if(ap()>=as)return;l.guests+=1;}cS();});const rm=c3.querySelector('.cart_item-remove');if(rm){rm.style.cursor='pointer';rm.addEventListener(ce,()=>{delete cF[key];cS();});}listEl.appendChild(c3);});const t=ax();

const bj=a6.querySelector('.cart_save-note');if(bj)bj.style.display=t.saved>0?'':NONE;



['.cart_sum-discount','.cart_sum-base'].forEach(sel=>{const el=a6.querySelector(sel);const c3=el?el.closest('.cart_summary-row'):null;if(c3)c3.style.display=t.saved>0?'':NONE;});bR(a6,'.cart_sum-base',co(t.base));bR(a6,'.cart_sum-discount','−' +co(t.saved));bR(a6,'.cart_sum-total',co(t.online));bR(a6,'.cart_pay-sum',co(t.online));


if(bE){let bs=bE.querySelector('.cart_pay-sum');if(!bs){bs=document.createElement(cf);bs.className='cart_pay-sum';bE.appendChild(bs);}bs.textContent=co(t.base);}aJ();aI();am();if(bl)bl.scrollTop=bI;}

function am(){const cY=Object.keys(cF).length>0;
const bc=y();const ct=cY&&(!bc||(!!when.date&&!!when.time))&&aC();if(whenBlock)whenBlock.style.display=bc?'':NONE;const b1=C&&W();if(payBtn)payBtn.style.display=b1?'':NONE;if(termsLine)termsLine.style.display=b1?'':NONE;al(payBtn,!ct);al(bE,!ct);if(bE){bE.setAttribute('href',ct
?'https://wa.me/' +bV()+ '?text=' +encodeURIComponent(ad())
:'#');bE.setAttribute('target','_blank');bE.setAttribute('rel','noopener');}}


function aO(){if(!a6)return;const vv=window.visualViewport;const h=vv?vv.height:window.innerHeight;a6.style.setProperty('height',Math.round(h)+ 'px','important');}
function I(root){if(!root)return;Array.prototype.forEach.call(root.querySelectorAll('form'),function(cI){var cw=cI.querySelector('input[name="cf-turnstile-response"]');if(cw){var box=cw;while(box.parentNode&&box.parentNode!==cI)box=box.parentNode;if(box.parentNode===cI&&!box.querySelector('input:not([type="hidden"]), select, textarea')){cI.removeChild(box);}}cI.addEventListener('submit',function(e){e.preventDefault();});var cV=cI.closest('.w-form');if(cV)cV.classList.remove('w-form-loading','w-form-done','w-form-fail');});}if(a6){I(a6);aO();window.addEventListener('resize',aO);window.addEventListener('orientationchange',aO);if(window.visualViewport){window.visualViewport.addEventListener('resize',aO);window.visualViewport.addEventListener('scroll',aO);}listEl=a6.querySelector('.cart_list');emptyEl=a6.querySelector('.cart_empty');filledEl=a6.querySelector('.cart_filled');footerEl=a6.querySelector('.cart_footer');D();E();payBtn=a6.querySelector('.card-shop_main-btn.cart, .cart_btn-pay');bE=a6.querySelector('.cart_btn-book');dateInput=a6.querySelector(a1);whenBlock=a6.querySelector('.cart_when');timeChips=Array.from(a6.querySelectorAll('.cart_time-row .select-item_wrapper'));
bodyEl=a6.querySelector('.cart_body');if(bodyEl){if(giftBlock)bodyEl.appendChild(giftBlock);if(whenBlock)bodyEl.appendChild(whenBlock);}
if(listEl){bH=listEl.querySelector('.cart_item');if(bH)bH.remove();}

A();z();if(payBtn)payBtn.addEventListener(ce,e=>{e.preventDefault();if(!C||!W())return;if(y()&&(!when.date||!when.time))return;if(!aC())return;U();});}
window.addEventListener('storage',e=>{if(e.key===aL){cF=bg();when=bi();a8=bh();aW();}});


if(/\/payment-successful\/?$/.test(location.pathname)&&Object.keys(cF).length){cF={};cS();}A();o();aW();


const az=document.querySelectorAll('.shop_filter-btn[data-filter]');const aN=document.querySelectorAll('.shop-list .w-dyn-item');function ac(cW){const bm=(cW.getAttribute('data-filter')||'').trim().toUpperCase();az.forEach(b=>b.classList.remove(bW));cW.classList.add(bW);aN.forEach(item=>{const cu=item.querySelector('.shop-card_tag');const c4=cu?cu.textContent.trim().toUpperCase():'';if(bm==='ALL'||c4.includes(bm)){item.classList.remove('is-hidden');item.style.opacity='0';item.style.transform='translateY(10px)';setTimeout(()=>{item.style.opacity='1';item.style.transform='translateY(0)';},30);}else{item.classList.add('is-hidden');}});}az.forEach(cW=>{cW.style.cursor='pointer';cW.addEventListener(ce,()=>ac(cW));});const bZ=Array.from(az).find(b=>(b.getAttribute('data-filter')||'').toLowerCase()==='all')||az[0];if(bZ)bZ.classList.add(bW);});
