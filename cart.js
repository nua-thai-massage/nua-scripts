/* Корзина iamnua.com.
   Это рабочая, сжатая версия — ровно та, что стояла в Footer code
   до выноса. Читаемый исходник лежит в приватном nua-site,
   файл shop-cart-script.html; сжимается скриптом minify-cart.py.
   Править здесь руками не нужно: правка пойдёт в исходник. */

document.addEventListener('DOMContentLoaded',()=>{if(window.__nuaShopInit)return;window.__nuaShopInit=true;const DISCOUNT_RATE=0.15;


const j=['bangtao'];function bO(branch){return j.indexOf(branch)===-1?DISCOUNT_RATE:0;}




function o(){if(bO(B(location.pathname)))return;const bY=document.querySelector('.shop_banner-sale');if(bY)bY.style.display=NONE;const cI=document.querySelector('.side-info-row img[src*="discount"]');const c1=cI?cI.closest('.side-info-row'):null;if(c1)c1.style.display=NONE;}const ar=4;const a1=1000;const aJ='nua_cart_v1';const cz=' ฿';const C=true;const Q='https://hook.eu1.make.com/gu8q1heohu68pvhdsg38uretbwx75b7w';

const aK={rawai:'66937680980',bangtao:'66640588881'};
const a2={rawai:'Nua Thai Massage \u2014 Rawai',bangtao:'Nua Thai Massage \u2014 Bang Tao'};const bU='is-active';const cc='click';const bq='.cart-counter_btn';const PHYS='physical';const a0='data-duration';const cA='function';const NONE='none';const by='.cart_item-title';const cd='div';const bw='.cart_price-old';const bv='.cart_price-new';const bt='.cart-counter_value';const aY='.cart-btn-wrapper';const aZ='.cart_date-field';const bp='.cart_item-cat';const bu='is-disabled';const bx='.cart_item-tag';const ab={morning:'10:00–13:00',day:'13:00–17:00',evening:'17:00–21:00'};





const bV=(document.documentElement.lang||'en').toLowerCase().slice(0,2);const cC={en:{min:' min',gift:'Gift card',promo:'Special offer',datePh:'Select date',digital:'Digital',physical:'Physical',byEmail:'We send a PDF certificate by email.',atSalon:'Printed card, collect at either branch.',recipient:'Who is it for?',recipientPh:'Recipient name',nameNeeded:'Needed to issue the certificate.',termsBefore:'By paying you agree to the ',termsLink:'Booking, Payment & Cancellation Terms',termsAfter:'.',brNote:'Booking at: ',brRawai:'Rawai',brBangtao:'Bang Tao',brAddr:' Nua Thai Massage Bang Tao, Si Sunthon ',payOnline:'Pay online',payNote:'Pay now, booking confirmed instantly',brAsk:'Your cart holds treatments from the other spa. Clear it and start a new order for {b}?'},ru:{min:' мин',gift:'Подарочная карта',promo:'Акция',datePh:'Выберите дату',digital:'Электронный',physical:'Пластиковый',byEmail:'Пришлём сертификат PDF на почту.',atSalon:'Печатная карта, забрать в любом салоне.',recipient:'Кому сертификат',recipientPh:'Имя получателя',nameNeeded:'Нужно, чтобы оформить сертификат.',termsBefore:'Оплачивая, вы соглашаетесь с ',termsLink:'условиями бронирования, оплаты и отмены',termsAfter:'.',brNote:'Запись в салон: ',brRawai:'Раваи',brBangtao:'Банг Тао',brAddr:' салон IAMNUA Bang Tao, Si Sunthon ',payOnline:'Оплата онлайн',payNote:'Оплатите сейчас — бронь подтвердим сразу',brAsk:'В корзине услуги другого салона. Очистить её и начать заказ для филиала «{b}»?'},zh:{min:' 分钟',gift:'礼品卡',promo:'特惠',datePh:'选择日期',digital:'电子卡',physical:'实体卡',byEmail:'我们会将 PDF 礼品卡发送到邮箱。',atSalon:'实体卡，可在任一门店领取。',recipient:'送给谁',recipientPh:'收礼人姓名',nameNeeded:'开具礼品卡需要填写姓名。',termsBefore:'付款即表示您同意',termsLink:'预订、付款和取消条款',termsAfter:'。',brNote:'预约门店：',brRawai:'拉威',brBangtao:'邦涛',brAddr:' IAMNUA Bang Tao 沙龙，Si Sunthon ',payOnline:'在线支付',payNote:'立即付款，预约即刻确认',brAsk:'购物车中有另一家门店的项目。清空并为「{b}」开始新订单吗？'}};const L=cC[bV]||cC.en;
const as=(bV==='en'?'':'/' +bV)+ '/terms';function be(){try{const cF=JSON.parse(localStorage.getItem(aJ)||'null');return(cF&&cF.items&&typeof cF.items==='object')?cF.items:{};}catch(e){return{};}}function bg(){try{const cF=JSON.parse(localStorage.getItem(aJ)||'null');const w=cF&&cF.when;return(w&&typeof w==='object')?{date:w.date||'',time:w.time||''}:{date:'',time:''};}catch(e){return{date:'',time:''};}}

function bf(){try{const cF=JSON.parse(localStorage.getItem(aJ)||'null');const g=cF&&cF.gift;return(g&&typeof g==='object')
?{type:g.type===PHYS?PHYS:'digital',name:g.name||''}:{type:'digital',name:''};}catch(e){return{type:'digital',name:''};}}function aX(items){try{localStorage.setItem(aJ,JSON.stringify({items:items,when:when,gift:a6}));}catch(e){}}let cD=be();let when=bg();let a6=bf();


if(!Object.keys(cD).length){when={date:'',time:''};a6={type:'digital',name:''};}


function b5(cJ){return!!cJ&&cJ.kind==='gift';}

function aQ(cJ){return!!cJ&&cJ.kind==='deposit';}
function bE(cJ){return!!cJ&&cJ.fixed===true;}function bH(cJ){return b5(cJ)?(cJ.qty||1):(cJ.guests||1);}function bI(cJ){return b5(cJ)?(cJ.amount||0)*(cJ.qty||1)
:(cJ.base||0)*(cJ.guests||1);}function y(){return Object.keys(cD).some(k=>!b5(cD[k])&&!aQ(cD[k]));}function V(){return Object.keys(cD).some(k=>b5(cD[k]));}









const q='custom-amount-gift-card';const aq={'gift:custom-amount':q,'gift:golden-resonance':'golden-resonance-therapy-gift-card-special-edition'};
function Z(href){const cO=String(href||'').split(/[?#]/)[0].replace(/\/+$/,'');const co=cO.split('/');return co.length>1?co[co.length-1]:'';}



















const ap='nua_branch';function B(p){return/-bangtao(\/|$)/.test(String(p||''))?'bangtao':'rawai';}function aB(key,cJ){if(cJ&&cJ.branch)return cJ.branch;if(b5(cJ)||aQ(cJ))return null;const href=cJ&&cJ.href;if(key.indexOf('package:')===0){return B(key.slice(8))==='bangtao'?'bangtao':B(href);}
if(key.indexOf('promo:')===0)return null;return B(Z(href));}
function av(){const keys=Object.keys(cD);for(let i=0;i<keys.length;i++){const b=aB(keys[i],cD[keys[i]]);if(b)return b;}return null;}function P(){try{return localStorage.getItem(ap)||'';}catch(e){return'';}}function au(b){return b==='bangtao'?L.brBangtao:L.brRawai;}


function ag(){return av()||P()||'rawai';}function bT(){return aK[ag()]||aK.rawai;}


function bM(key,cJ){const b=aB(key,cJ);const cV=av();if(b&&cV&&b!==cV){if(!window.confirm(L.brAsk.replace('{b}',au(b))))return false;Object.keys(cD).forEach(k=>{delete cD[k];});}cD[key]=cJ;return true;}function aR(key,cJ){if(key.indexOf('package:')===0){return{kind:'package',slug:key.slice(8),qty:1};}if(b5(cJ)){const slug=aq[key]||Z(cJ.href);const cZ={kind:'gift',slug:slug,qty:cJ.qty||1};if(slug===q)cZ.amount=cJ.amount||0;return cZ;}if(key.indexOf('deposit:')===0){return{kind:'deposit',slug:key.slice(8),qty:cJ.guests||1};}if(key.indexOf('promo:')===0){return{kind:'promo',slug:cJ.slug||'',qty:1};}return{kind:'service',slug:Z(cJ.href),duration:parseInt(cJ.duration,10)||0,guests:cJ.guests||1};}function aD(){return Object.keys(cD).map(k=>aR(k,cD[k]));}


function W(){const ck=aD();return ck.length>0&&ck.every(l=>
!!l.slug&&(l.kind!=='service'||l.duration>0));}function u(){return{locale:bV,branch:ag(),when:{date:when.date||'',time:when.time||''},gift:{type:a6.type||'digital',name:a6.name||''},items:aD()};}


function U(){const cG=document.createElement('form');cG.method='POST';cG.action=Q;cG.style.display=NONE;const cg=document.createElement('input');cg.type='hidden';cg.name='payload';cg.value=JSON.stringify(u());cG.appendChild(cg);document.body.appendChild(cG);cG.submit();}
function aA(){return!V()||!!String(a6.name||'').trim();}
function ao(){return Object.keys(cD).reduce((n,k)=>
n+(b5(cD[k])||aQ(cD[k])?0:(cD[k].guests||0)),0);}
function aI(){return Object.keys(cD).reduce((n,k)=>n+bH(cD[k]),0);}


const cx=document.querySelectorAll('.shop_card, .service_info');function bQ(unit){return unit.querySelector('.txt-headpost, h1')||document.querySelector('h1');}function bo(unit){const t=bQ(unit);return t?t.textContent.trim():'';}





function bS(unit){const slug=bo(unit).toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');return slug+(B(bn(unit))==='bangtao'?'-bangtao':'');}function cf(unit){return Array.from(unit.querySelectorAll('.select-item_wrapper')).filter(b=>
window.getComputedStyle(b).display!==NONE&&parseFloat(b.getAttribute('data-price'))
);}function at(unit){return cf(unit).find(b=>b.classList.contains(bU))||null;}function ae(unit){const cL=cf(unit);return cL.find(b=>b.getAttribute(a0)==='60')||cL[0]||null;}function O(unit,cE){unit.querySelectorAll('.select-item_wrapper[data-price]').forEach(b=>b.classList.remove(bU));if(cE)cE.classList.add(bU);}





function aW(unit){const cX=unit.querySelector('.shop_card-image')||
document.querySelector('.service_gallery-main img, .service_gallery img');return cX?(cX.currentSrc||cX.getAttribute('src')||''):'';}function aa(unit){const t=unit.querySelector('.shop-card_tag, .service_tag');return t?t.textContent.trim():'';}function bn(unit){const box=unit.closest('.w-dyn-item')||unit.parentElement;const a=box?box.querySelector('a.card-link-overlay'):null;if(a)return a.getAttribute('href')||'';


return/\/services\//.test(location.pathname)?location.pathname:'';}function a9(unit,cE){return{name:bo(unit),duration:cE.getAttribute(a0),base:parseFloat(cE.getAttribute('data-price')),guests:1,image:aW(unit),category:aa(unit),href:bn(unit)};}function aF(unit){const cJ=cD[bS(unit)];const cE=at(unit);const base=cE?parseFloat(cE.getAttribute('data-price')):0;const guests=cJ?cJ.guests:1;const bL=unit.querySelector('.price');const cn=unit.querySelector('.old-price');const cP=bO(B(bn(unit)));if(base){if(bL)bL.textContent=ch(base*(1-cP)*guests)+cz;if(cn){
cn.style.display=cP?'':NONE;cn.textContent=ch(base*guests)+cz;}}
const b1=unit.querySelector('.service_price-full');if(base&&b1)b1.textContent=ch(base*guests)+cz;




const bA=unit.querySelector('.service_pay-badge:not(.pat_at_salon)');if(bA&&!cP){const ci=bA.firstElementChild||bA;if(!bA.hasAttribute('data-nua-txt')){bA.setAttribute('data-nua-txt',ci.textContent);}ci.textContent=L.payOnline;}const b6=unit.querySelector('.service_pay-note');if(b6&&!cP){const ci=b6.firstElementChild||b6;if(!b6.hasAttribute('data-nua-txt')){b6.setAttribute('data-nua-txt',ci.textContent);}ci.textContent=L.payNote;}
const b2=unit.querySelectorAll('[data-guests]');if(b2.length){const b9=ao()-(cJ?cJ.guests:0);b2.forEach(c=>{const n=parseInt(c.getAttribute('data-guests'),10)||1;c.classList.toggle(bU,n===guests);c.classList.toggle(bu,b9+n>ar);});}const cT=unit.querySelector(aY);if(!cT)return;const cv=ao();cT.classList.toggle(bU,!!cJ);cT.classList.toggle(bu,!cJ&&cv>=ar);const cy=cT.querySelector(bt);if(cy)cy.textContent=guests;const cB=cT.querySelectorAll(bq);if(cB[1])cB[1].classList.toggle(bu,cv>=ar);}
function Y(){const cv=aI();document.querySelectorAll('.cart-stat').forEach(el=>{el.classList.toggle('has-items',cv>0);const v=el.querySelector('.cart-stat_value');if(v)v.textContent=cv;});}


function H(){return Array.from(document.querySelectorAll(aZ));}function T(){return Array.from(document.querySelectorAll('[data-time]'));}function aH(){H().forEach(cY=>{


if(cY.value!==(when.date||'')){cY.value=when.date||'';cY.dispatchEvent(new Event('input'));}});T().forEach(c=>
c.classList.toggle(bU,c.getAttribute('data-time')===when.time));G();}






const an=[];function z(){document.querySelectorAll('.cart_time-select').forEach(box=>{if(box.dataset.nuaWired)return;box.dataset.nuaWired='1';const value=box.querySelector('.cart_time-value');an.push({box:box,value:value,placeholder:value?value.textContent.trim():''});const bR=box.querySelector('.cart_time-trigger');if(bR){bR.style.cursor='pointer';bR.addEventListener(cc,e=>{e.preventDefault();e.stopPropagation();box.classList.toggle('is-open');});}});if(!document.body.dataset.nuaTimeWired){document.body.dataset.nuaTimeWired='1';document.addEventListener(cc,e=>{an.forEach(t=>{if(!t.box.contains(e.target))t.box.classList.remove('is-open');});});document.addEventListener('keydown',e=>{if(e.key==='Escape')r();});}}function r(){an.forEach(t=>t.box.classList.remove('is-open'));}function G(){if(!an.length)return;const cE=T().find(c=>c.getAttribute('data-time')===when.time);const cj=cE?cE.textContent.trim():null;an.forEach(t=>{if(t.value)t.value.textContent=cj||t.placeholder;

const cI=t.box.querySelector('.cart_time-icon');if(cI)cI.style.display=cj?NONE:'';});}function A(){H().forEach(cY=>{if(cY.dataset.nuaWired)return;cY.dataset.nuaWired='1';
if(cY.type!=='date'){try{cY.type='date';}catch(e){}}cY.setAttribute('min',bm());cY.addEventListener('change',()=>{when.date=cY.value;bi();});


cY.addEventListener(cc,()=>{try{cY.showPicker();}catch(e){}});

const box=cY.closest('.cart_date-form');if(box){box.setAttribute('data-ph',L.datePh);const cM=()=>box.classList.toggle('has-date',!!cY.value);cY.addEventListener('change',cM);cY.addEventListener('input',cM);cM();}const cG=cY.closest('form');if(cG)cG.addEventListener('submit',e=>e.preventDefault());});T().forEach(cE=>{if(cE.dataset.nuaWired)return;cE.dataset.nuaWired='1';cE.style.cursor='pointer';cE.addEventListener(cc,e=>{e.preventDefault();e.stopPropagation();when.time=cE.getAttribute('data-time')||'';r();bi();});});}function aU(){cx.forEach(aF);Y();ai();X();aH();aS.forEach(f=>f());}const aS=[];let a8=Object.keys(cD).length>0;

function bi(){aX(cD);aH();am();}function cQ(){const cW=Object.keys(cD).length>0;



if(a8&&!cW){when.date='';when.time='';a6.type='digital';a6.name='';}a8=cW;aX(cD);aU();}


window.nuaAddLine=function(key,cJ,open){if(!key||!cJ)return;if(!bM(key,cJ))return;cQ();if(open&&typeof window.openCartDrawer===cA)window.openCartDrawer();};


cx.forEach(unit=>{const key=bS(unit);const cJ=cD[key];
const ca=cJ&&cf(unit).find(b=>b.getAttribute(a0)===String(cJ.duration));O(unit,ca||ae(unit));unit.querySelectorAll('.select-item_wrapper').forEach(cE=>{cE.addEventListener(cc,e=>{e.preventDefault();const base=parseFloat(cE.getAttribute('data-price'));if(!base)return;O(unit,cE);if(cD[key]){cD[key].duration=cE.getAttribute(a0);cD[key].base=base;cQ();}else{aF(unit);}});});
unit.querySelectorAll('[data-guests]').forEach(cE=>{cE.style.cursor='pointer';cE.addEventListener(cc,e=>{e.preventDefault();e.stopPropagation();const n=parseInt(cE.getAttribute('data-guests'),10)||1;const b9=ao()-(cD[key]?cD[key].guests:0);if(b9+n>ar)return;if(!cD[key]){const c=at(unit);if(!c)return;if(!bM(key,a9(unit,c)))return;}cD[key].guests=n;cQ();});});
[unit.querySelector('.service_btn-online'),unit.querySelector('.service_btn-salon')].forEach(cU=>{if(!cU)return;cU.addEventListener(cc,e=>{if(typeof window.openCartDrawer!==cA)return;e.preventDefault();if(!cD[key]&&ao()<ar){const c=at(unit);if(c&&bM(key,a9(unit,c)))cQ();}window.openCartDrawer();});});
const bJ=unit.querySelector('.card-shop_main-btn');if(bJ)bJ.addEventListener(cc,e=>{
if(typeof window.openCartDrawer!==cA)return;e.preventDefault();if(!cD[key]&&ao()<ar){const cE=at(unit);if(cE&&bM(key,a9(unit,cE)))cQ();}window.openCartDrawer();});const cT=unit.querySelector(aY);if(!cT)return;const cB=cT.querySelectorAll(bq);cT.addEventListener(cc,e=>{if(e.target.closest(bq))return;if(cD[key]||ao()>=ar)return;const cE=at(unit);if(!cE)return;if(!bM(key,a9(unit,cE)))return;cQ();});if(cB[0])cB[0].addEventListener(cc,e=>{e.stopPropagation();if(!cD[key])return;if(cD[key].guests<=1)delete cD[key];else cD[key].guests-=1;cQ();});if(cB[1])cB[1].addEventListener(cc,e=>{e.stopPropagation();if(!cD[key]||ao()>=ar)return;cD[key].guests+=1;cQ();});});




const aN=Array.prototype.filter.call(
document.querySelectorAll('.gift-card, .gift-detail'),card=>!card.querySelector('.gc-input, .gc-buy')
);const af={};

const R='.gift-card_qty-btn, .cart_qty-btn';const S='.gift-card_qty-val, .cart_qty-val';function a7(card){const t=card.querySelector('.txt-headpost, h1, h2, h3, h4');return t?t.textContent.trim():L.gift;}function a5(card){
const a=card.querySelector('a.card-link-overlay')||card.querySelector('a[href*="/gift-cards-categories"]');if(a)return a.getAttribute('href')||'';
return/\/gift-cards-categories\//.test(location.pathname)?location.pathname:'';}function bD(card){const slug=(a5(card).split('/').filter(Boolean).pop()||'')||
a7(card).toLowerCase().replace(/[^a-z0-9]+/g,'-');return'gift:' +slug;}function aO(card){const im=card.querySelector('img');return im?(im.currentSrc||im.getAttribute('src')||''):'';}

function x(card){return card.querySelector('.gift-card_amount');}function J(card){return parseFloat((card.getAttribute('data-gift-price')||'').replace(/[^\d.]/g,''))||0;}function az(card){const cY=x(card);if(!cY)return J(card);const v=Math.round(parseFloat((cY.value||'').replace(/[^\d.]/g,''))||0);return v>=a1?v:a1;}function ai(){aN.forEach(card=>{const key=bD(card);const cJ=cD[key];const qty=cJ?(cJ.qty||1):(af[key]||1);bP(card,S,String(qty));const cl=card.querySelectorAll(R)[0];if(cl)cl.classList.toggle(bu,!cJ&&qty<=1);
const bW=card.querySelector('.gift-card_add');if(bW){bW.classList.toggle(bU,!!cJ);bP(bW,bt,String(qty));}const cY=x(card);if(cY&&cJ&&document.activeElement!==cY)cY.value=String(cJ.amount);});}aN.forEach(card=>{const key=bD(card);const cY=x(card);if(cY){if(cY.type!=='number'){try{cY.type='number';}catch(e){}}cY.setAttribute('min',String(a1));cY.setAttribute('step','100');if(!cY.value)cY.value=String(J(card)||a1);cY.addEventListener('change',()=>{cY.value=String(az(card));if(cD[key]){cD[key].amount=az(card);cQ();}});
const cG=cY.closest('form');if(cG)cG.addEventListener('submit',e=>e.preventDefault());}const cq=card.querySelectorAll(R);if(cq[0])cq[0].addEventListener(cc,e=>{e.preventDefault();e.stopPropagation();if(cD[key]){if((cD[key].qty||1)<=1)delete cD[key];else cD[key].qty-=1;cQ();}else{af[key]=Math.max(1,(af[key]||1)-1);ai();}});if(cq[1])cq[1].addEventListener(cc,e=>{e.preventDefault();e.stopPropagation();if(cD[key]){cD[key].qty=(cD[key].qty||1)+1;cQ();}else{af[key]=(af[key]||1)+1;ai();}});

function bz(openAfter){const aC=!!card.querySelector(S);const qty=cD[key]
?(aC?(cD[key].qty||1):(cD[key].qty||1)+1)
:(af[key]||1);

if(!bM(key,{kind:'gift',name:a7(card),amount:az(card),qty:qty,image:aO(card),href:a5(card)}))return;cQ();if(openAfter&&typeof window.openCartDrawer===cA)window.openCartDrawer();}const bW=card.querySelector('.gift-card_add');if(bW){
bW.addEventListener(cc,e=>{if(e.target.closest(bq))return;e.preventDefault();e.stopPropagation();if(cD[key])return;bz(false);});const ce=bW.querySelectorAll(bq);if(ce[0])ce[0].addEventListener(cc,e=>{e.preventDefault();e.stopPropagation();const l=cD[key];if(!l)return;if((l.qty||1)<=1)delete cD[key];else l.qty-=1;cQ();});if(ce[1])ce[1].addEventListener(cc,e=>{e.preventDefault();e.stopPropagation();const l=cD[key];if(!l)return;l.qty=(l.qty||1)+1;cQ();});}const bB=card.querySelector('.gift-card_btn')||
card.querySelector('.gift-card_actions a:not(.gift-card_add), .gift-card_actions .w-button:not(.gift-card_add)');if(bB&&bB!==bW)bB.addEventListener(cc,e=>{e.preventDefault();e.stopPropagation();
if(cD[key]){if(typeof window.openCartDrawer===cA)window.openCartDrawer();return;}bz(true);});});






function aT(c1,sel){const el=c1.querySelector(sel);return el?el.textContent.trim():'';}function bd(v){return parseFloat(String(v||'').replace(/[^\d.]/g,''))||0;}





function ah(c1){const b3=c1.closest('[data-promo-branch]');const v=b3?(b3.getAttribute('data-promo-branch')||'').trim().toLowerCase():'';if(v==='any')return'';if(v==='rawai'||v==='bangtao')return v;return B(location.pathname);}


function bc(name,branch){const slug=name.toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');return'promo:' +slug+(branch==='bangtao'?'-bangtao':'');}document.querySelectorAll('.promo_row').forEach(c1=>{const cU=c1.querySelector('.offer_row, .promo_row-add');if(!cU)return;const name=aT(c1,'.promo_row-name');const duration=aT(c1,'.promo_row-time').replace(/[^\d]/g,'');const cp=bd(aT(c1,'.promo_row-new'));if(!name||!cp)return;const br=ah(c1);const key=bc(name,br);const cK=c1.querySelector('a[href]');const c0=c1.querySelector('img:not(.w-dyn-bind-empty)');function aV(){const b4=!!cD[key];cU.classList.toggle(bU,b4);ak(cU,!b4&&ao()>=ar);}cU.addEventListener(cc,e=>{e.preventDefault();e.stopPropagation();if(cD[key]){if(typeof window.openCartDrawer===cA)window.openCartDrawer();return;}if(ao()>=ar)return;if(!bM(key,{name:name,duration:duration,base:cp,guests:1,fixed:true,branch:br,slug:c1.getAttribute('data-promo-slug')||'',image:c0?c0.getAttribute('src'):'',href:(cK&&cK.getAttribute('href')!=='#')?cK.getAttribute('href'):''}))return;cQ();if(typeof window.openCartDrawer===cA)window.openCartDrawer();});aS.push(aV);aV();});


const a4=document.querySelector('.cart_component');let bF=null,listEl=null,emptyEl=null,filledEl=null,footerEl=null,payBtn=null,bB=null,termsLine=null,dateInput=null,timeChips=[],whenBlock=null,giftBlock=null,bodyEl=null,branchRow=null;

function ch(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');}function cm(n){return ch(n)+cz;}function bP(root,sel,text){const el=(root||document).querySelector(sel);if(el)el.textContent=text;}function ak(el,off){if(!el)return;el.style.opacity=off?'0.35':'';el.style.pointerEvents=off?NONE:'';}
function aw(){let aj=0,giftTotal=0,fixedTotal=0;Object.keys(cD).forEach(k=>{const l=cD[k];if(b5(l))giftTotal+=bI(l);else if(bE(l))fixedTotal+=bI(l);else aj+=bI(l);});const N=Math.round(aj*(1-bO(ag())));return{base:aj+giftTotal+fixedTotal,online:N+giftTotal+fixedTotal,saved:aj-N};}function bm(){const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);}






function ax(cJ){const h=(cJ&&cJ.href)||'';const s=h.split('?')[0].split('#')[0].replace(/\/+$/,'').split('/').pop();if(!s)return'';return s.split('-').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');}function F(cJ,key){const n=cJ.name||'';if(!/[\u0400-\u04FF\u3000-\u9FFF]/.test(n))return n;if(cJ.kind==='package'){const cS=String(key||'').split(':')[1]||'';return cS?n+ ' / ' +cS.charAt(0).toUpperCase()+cS.slice(1)+ ' Package':n;}const en=ax(cJ);return en?n+ ' / ' +en:n;}


function aE(iso){const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];const p=String(iso||'').split('-');if(p.length!==3)return iso||'';const m=parseInt(p[1],10);return parseInt(p[2],10)+ ' ' +(M[m-1]||p[1])+ ' ' +p[0];}function ad(){const t=aw();const bl=[],gifts=[],deposits=[];Object.keys(cD).forEach(k=>{const l=cD[k];if(b5(l)){
gifts.push(F(l,k)+ ' \u0e3f' +
Math.round(l.amount||0).toLocaleString('en-US')+
((l.qty||1)>1?' \u00d7 ' +l.qty:''));}else if(aQ(l)){
deposits.push(F(l,k)+(l.note?' (' +l.note+ ')':'')+
((l.guests||1)>1?' \u00d7 ' +l.guests:''));}else if(l.kind==='package'){bl.push(F(l,k)+(l.note?' (' +l.note+ ')':''));}else{bl.push(F(l,k)+ ' (' +l.duration+ ' min) \u00d7 ' +l.guests);}});

const aP=gifts.length>0&&bl.length===0&&deposits.length===0;
const bK=bl.length===0;const co=[];if(bl.length)co.push('Treatments: ' +bl.join(', '));
if(deposits.length)co.push(deposits.join(', '));if(gifts.length){co.push((gifts.length>1?'Gift cards: ':'Gift card: ')+gifts.join(', '));co.push('Type: ' +(a6.type===PHYS?'Physical':'Digital'));if(a6.name)co.push('Recipient: ' +a6.name);}if(bK){
co.push('Order date: ' +aE(bm()));}else{if(when.date)co.push('Date: ' +aE(when.date));if(when.time)co.push('Preferred time: ' +(ab[when.time]||when.time));}co.push('Total: \u0e3f' +Math.round(t.base).toLocaleString('en-US'));co.push('Payment: Pay at salon');if(aP){return"Hi! I'd like to buy " +(gifts.length>1?'gift cards':'a gift card')+
'. ' +co.join(', ')+ '. Thank you!';}if(bK){return"Hi! I'd like to top up my NUA balance. " +co.join(', ')+ '. Thank you!';}return"Hi! I'd like to book at " +a2[ag()]+ '. ' +co.join(', ')+
'. Please confirm the exact appointment time. Thank you!';}






function D(){if(!footerEl||giftBlock)return;giftBlock=document.createElement(cd);giftBlock.className='nua-gift';const ct=document.createElement(cd);ct.className='nua-gift_title';ct.textContent=L.gift;const cw=document.createElement(cd);cw.className='nua-gift_types';[['digital',L.digital],[PHYS,L.physical]].forEach(pair=>{const b=document.createElement('button');b.type='button';b.className='nua-gift_type';b.setAttribute('data-type',pair[0]);b.textContent=pair[1];b.addEventListener(cc,()=>{a6.type=pair[0];aX(cD);X();});cw.appendChild(b);});const cH=document.createElement(cd);cH.className='nua-gift_hint';const cj=document.createElement('label');cj.className='nua-gift_label';cj.setAttribute('for','nua-gift-name');cj.textContent=L.recipient;const name=document.createElement('input');name.className='nua-gift_name';name.id='nua-gift-name';name.type='text';name.autocomplete='name';name.placeholder=L.recipientPh;name.value=a6.name;name.setAttribute('aria-required','true');name.addEventListener('input',()=>{a6.name=name.value.replace(/\s+/g,' ').replace(/^\s/,'');aX(cD);
aG();am();});const cN=document.createElement(cd);cN.className='nua-gift_need';cN.textContent=L.nameNeeded;giftBlock.appendChild(ct);giftBlock.appendChild(cw);giftBlock.appendChild(cH);giftBlock.appendChild(cj);giftBlock.appendChild(name);giftBlock.appendChild(cN);
footerEl.insertBefore(giftBlock,footerEl.firstChild);}

function E(){if(!footerEl||termsLine)return;termsLine=document.createElement(cd);termsLine.className='nua-terms';const cK=document.createElement('a');cK.href=as;cK.target='_blank';cK.rel='noopener';cK.textContent=L.termsLink;termsLine.appendChild(document.createTextNode(L.termsBefore));termsLine.appendChild(cK);termsLine.appendChild(document.createTextNode(L.termsAfter));footerEl.appendChild(termsLine);}function aG(){if(!giftBlock)return;const cR=V();giftBlock.style.display=cR?'':NONE;if(!cR)return;Array.prototype.forEach.call(giftBlock.querySelectorAll('.nua-gift_type'),b=>{const on=b.getAttribute('data-type')===a6.type;b.classList.toggle(bU,on);b.setAttribute('aria-pressed',on?'true':'false');});const cH=giftBlock.querySelector('.nua-gift_hint');if(cH)cH.textContent=a6.type===PHYS?L.atSalon:L.byEmail;const name=giftBlock.querySelector('.nua-gift_name');
if(name&&name!==document.activeElement)name.value=a6.name;
const cN=giftBlock.querySelector('.nua-gift_need');if(cN)cN.style.display=aA()?NONE:'';}



let a3=null,addrHome='';function K(branch){if(!a3){const box=document.querySelector('.cart_info-text');if(!box)return;a3=Array.from(box.childNodes).find(n=>n.nodeType===3&&n.textContent.trim());if(!a3)return;addrHome=a3.textContent;}a3.textContent=(branch==='bangtao'&&L.brAddr)?L.brAddr:addrHome;}function X(){if(!a4||!listEl||!bF)return;const keys=Object.keys(cD);const cW=keys.length>0;


const bj=bodyEl;const bG=bj&&bj.scrollTop;if(emptyEl)emptyEl.style.display=cW?NONE:'';if(filledEl)filledEl.style.display=cW?'':NONE;if(footerEl)footerEl.style.display=cW?'':NONE;



const al=cW?av():null;if(al&&listEl.parentNode){if(!branchRow){branchRow=document.createElement(cd);branchRow.className='nua-branch';listEl.parentNode.insertBefore(branchRow,listEl);}branchRow.textContent=L.brNote+au(al);branchRow.style.display='';}else if(branchRow){branchRow.style.display=NONE;}K(al);listEl.innerHTML='';keys.forEach(key=>{const cJ=cD[key];const c1=bF.cloneNode(true);const cX=c1.querySelector('.cart_item-img');if(cX){if(cJ.image){cX.setAttribute('src',cJ.image);cX.removeAttribute('srcset');cX.removeAttribute('sizes');}else{cX.style.display=NONE;}}bP(c1,by,cJ.name);bP(c1,'.cart_qty-val',String(bH(cJ)));if(b5(cJ)){
const cs=c1.querySelector(bx);if(cs)cs.style.display=NONE;const cn=c1.querySelector(bw);if(cn)cn.style.display=NONE;bP(c1,bp,L.gift);bP(c1,bv,cm(bI(cJ)));}else if(cJ.kind==='package'||aQ(cJ)){

const cb=c1.querySelector(bx);if(cb)cb.style.display=NONE;bP(c1,bp,cJ.note||cJ.category||'');

const b0=c1.querySelector(bp);if(b0){b0.style.textTransform=NONE;b0.style.letterSpacing='0';b0.style.fontSize='13px';b0.style.lineHeight='1.45';b0.style.opacity='0.7';}const b7=c1.querySelector(bw);if(b7)b7.style.display=NONE;bP(c1,bv,cm(bI(cJ)));}else if(bE(cJ)){
bP(c1,bx,cJ.duration+L.min);bP(c1,bp,cJ.category||L.promo);const bb=c1.querySelector(bw);if(bb)bb.style.display=NONE;bP(c1,bv,cm(bI(cJ)));}else{bP(c1,bx,cJ.duration+L.min);bP(c1,bp,cJ.category||'');const bC=bI(cJ);const cP=bO(aB(key,cJ)||ag());bP(c1,bv,cm(bC*(1-cP)));const b8=c1.querySelector(bw);if(b8)b8.style.display=cP?'':NONE;bP(c1,bw,cm(bC));}
if(cJ.href){[cX,c1.querySelector(by)].forEach(el=>{if(!el)return;el.style.cursor='pointer';el.addEventListener(cc,()=>{location.href=cJ.href;});});}const bN=c1.querySelectorAll('.cart_qty-btn');if(bN[0])bN[0].addEventListener(cc,()=>{const l=cD[key];if(!l)return;if(bH(l)<=1)delete cD[key];else if(b5(l))l.qty-=1;else l.guests-=1;cQ();});if(bN[1])bN[1].addEventListener(cc,()=>{const l=cD[key];if(!l)return;if(b5(l)){l.qty+=1;}else{if(ao()>=ar)return;l.guests+=1;}cQ();});const rm=c1.querySelector('.cart_item-remove');if(rm){rm.style.cursor='pointer';rm.addEventListener(cc,()=>{delete cD[key];cQ();});}listEl.appendChild(c1);});const t=aw();

const bh=a4.querySelector('.cart_save-note');if(bh)bh.style.display=t.saved>0?'':NONE;



['.cart_sum-discount','.cart_sum-base'].forEach(sel=>{const el=a4.querySelector(sel);const c1=el?el.closest('.cart_summary-row'):null;if(c1)c1.style.display=t.saved>0?'':NONE;});bP(a4,'.cart_sum-base',cm(t.base));bP(a4,'.cart_sum-discount','−' +cm(t.saved));bP(a4,'.cart_sum-total',cm(t.online));bP(a4,'.cart_pay-sum',cm(t.online));


if(bB){let bs=bB.querySelector('.cart_pay-sum');if(!bs){bs=document.createElement(cd);bs.className='cart_pay-sum';bB.appendChild(bs);}bs.textContent=cm(t.base);}aH();aG();am();if(bj)bj.scrollTop=bG;}

function am(){const cW=Object.keys(cD).length>0;
const ba=y();const cr=cW&&(!ba||(!!when.date&&!!when.time))&&aA();if(whenBlock)whenBlock.style.display=ba?'':NONE;const bZ=C&&W();if(payBtn)payBtn.style.display=bZ?'':NONE;if(termsLine)termsLine.style.display=bZ?'':NONE;ak(payBtn,!cr);ak(bB,!cr);if(bB){bB.setAttribute('href',cr
?'https://wa.me/' +bT()+ '?text=' +encodeURIComponent(ad())
:'#');bB.setAttribute('target','_blank');bB.setAttribute('rel','noopener');}}


function aM(){if(!a4)return;const vv=window.visualViewport;const h=vv?vv.height:window.innerHeight;a4.style.setProperty('height',Math.round(h)+ 'px','important');}
function I(root){if(!root)return;Array.prototype.forEach.call(root.querySelectorAll('form'),function(cG){var cu=cG.querySelector('input[name="cf-turnstile-response"]');if(cu){var box=cu;while(box.parentNode&&box.parentNode!==cG)box=box.parentNode;if(box.parentNode===cG&&!box.querySelector('input:not([type="hidden"]), select, textarea')){cG.removeChild(box);}}cG.addEventListener('submit',function(e){e.preventDefault();});var cT=cG.closest('.w-form');if(cT)cT.classList.remove('w-form-loading','w-form-done','w-form-fail');});}if(a4){I(a4);aM();window.addEventListener('resize',aM);window.addEventListener('orientationchange',aM);if(window.visualViewport){window.visualViewport.addEventListener('resize',aM);window.visualViewport.addEventListener('scroll',aM);}listEl=a4.querySelector('.cart_list');emptyEl=a4.querySelector('.cart_empty');filledEl=a4.querySelector('.cart_filled');footerEl=a4.querySelector('.cart_footer');D();E();payBtn=a4.querySelector('.card-shop_main-btn.cart, .cart_btn-pay');bB=a4.querySelector('.cart_btn-book');dateInput=a4.querySelector(aZ);whenBlock=a4.querySelector('.cart_when');timeChips=Array.from(a4.querySelectorAll('.cart_time-row .select-item_wrapper'));
bodyEl=a4.querySelector('.cart_body');if(bodyEl){if(giftBlock)bodyEl.appendChild(giftBlock);if(whenBlock)bodyEl.appendChild(whenBlock);}
if(listEl){bF=listEl.querySelector('.cart_item');if(bF)bF.remove();}

A();z();if(payBtn)payBtn.addEventListener(cc,e=>{e.preventDefault();if(!C||!W())return;if(y()&&(!when.date||!when.time))return;if(!aA())return;U();});}
window.addEventListener('storage',e=>{if(e.key===aJ){cD=be();when=bg();a6=bf();aU();}});


if(/\/payment-successful\/?$/.test(location.pathname)&&Object.keys(cD).length){cD={};cQ();}A();o();aU();


const ay=document.querySelectorAll('.shop_filter-btn[data-filter]');const aL=document.querySelectorAll('.shop-list .w-dyn-item');function ac(cU){const bk=(cU.getAttribute('data-filter')||'').trim().toUpperCase();ay.forEach(b=>b.classList.remove(bU));cU.classList.add(bU);aL.forEach(item=>{const cs=item.querySelector('.shop-card_tag');const c2=cs?cs.textContent.trim().toUpperCase():'';if(bk==='ALL'||c2.includes(bk)){item.classList.remove('is-hidden');item.style.opacity='0';item.style.transform='translateY(10px)';setTimeout(()=>{item.style.opacity='1';item.style.transform='translateY(0)';},30);}else{item.classList.add('is-hidden');}});}ay.forEach(cU=>{cU.style.cursor='pointer';cU.addEventListener(cc,()=>ac(cU));});const bX=Array.from(ay).find(b=>(b.getAttribute('data-filter')||'').toLowerCase()==='all')||ay[0];if(bX)bX.classList.add(bU);});
