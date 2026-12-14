/* Корзина iamnua.com.
   Это рабочая, сжатая версия — ровно та, что стояла в Footer code
   до выноса. Читаемый исходник лежит в приватном nua-site,
   файл shop-cart-script.html; сжимается скриптом minify-cart.py.
   Править здесь руками не нужно: правка пойдёт в исходник. */

document.addEventListener('DOMContentLoaded',()=>{if(window.__nuaShopInit)return;window.__nuaShopInit=true;const DISCOUNT_RATE=0.15;


const j=['bangtao'];function bO(branch){return j.indexOf(branch)===-1?DISCOUNT_RATE:0;}




function o(){if(bO(B(location.pathname)))return;const bY=document.querySelector('.shop_banner-sale');if(bY)bY.style.display=NONE;const cH=document.querySelector('.side-info-row img[src*="discount"]');const c0=cH?cH.closest('.side-info-row'):null;if(c0)c0.style.display=NONE;}const ar=4;const a1=1000;const aJ='nua_cart_v1';const cy=' ฿';const C=true;const Q='https://hook.eu1.make.com/gu8q1heohu68pvhdsg38uretbwx75b7w';

const aK={rawai:'66937680980',bangtao:'66640588881'};
const a2={rawai:'Nua Thai Massage \u2014 Rawai',bangtao:'Nua Thai Massage \u2014 Bang Tao'};const bU='is-active';const cc='click';const bq='.cart-counter_btn';const PHYS='physical';const a0='data-duration';const cz='function';const NONE='none';const by='.cart_item-title';const cd='div';const bw='.cart_price-old';const bv='.cart_price-new';const bt='.cart-counter_value';const aY='.cart-btn-wrapper';const aZ='.cart_date-field';const bp='.cart_item-cat';const bu='is-disabled';const bx='.cart_item-tag';const ab={morning:'10:00–13:00',day:'13:00–17:00',evening:'17:00–21:00'};





const bV=(document.documentElement.lang||'en').toLowerCase().slice(0,2);const cA={en:{min:' min',gift:'Gift card',promo:'Special offer',datePh:'Select date',digital:'Digital',physical:'Physical',byEmail:'We send a PDF certificate by email.',atSalon:'Printed card, collect at either branch.',recipient:'Who is it for?',recipientPh:'Recipient name',nameNeeded:'Needed to issue the certificate.',termsBefore:'By paying you agree to the ',termsLink:'Booking, Payment & Cancellation Terms',termsAfter:'.',brNote:'Booking at: ',brRawai:'Rawai',brBangtao:'Bang Tao',brAddr:' Nua Thai Massage Bang Tao, Si Sunthon ',brAsk:'Your cart holds treatments from the other spa. Clear it and start a new order for {b}?'},ru:{min:' мин',gift:'Подарочная карта',promo:'Акция',datePh:'Выберите дату',digital:'Электронный',physical:'Пластиковый',byEmail:'Пришлём сертификат PDF на почту.',atSalon:'Печатная карта, забрать в любом салоне.',recipient:'Кому сертификат',recipientPh:'Имя получателя',nameNeeded:'Нужно, чтобы оформить сертификат.',termsBefore:'Оплачивая, вы соглашаетесь с ',termsLink:'условиями бронирования, оплаты и отмены',termsAfter:'.',brNote:'Запись в салон: ',brRawai:'Раваи',brBangtao:'Банг Тао',brAddr:' салон IAMNUA Bang Tao, Si Sunthon ',brAsk:'В корзине услуги другого салона. Очистить её и начать заказ для филиала «{b}»?'},zh:{min:' 分钟',gift:'礼品卡',promo:'特惠',datePh:'选择日期',digital:'电子卡',physical:'实体卡',byEmail:'我们会将 PDF 礼品卡发送到邮箱。',atSalon:'实体卡，可在任一门店领取。',recipient:'送给谁',recipientPh:'收礼人姓名',nameNeeded:'开具礼品卡需要填写姓名。',termsBefore:'付款即表示您同意',termsLink:'预订、付款和取消条款',termsAfter:'。',brNote:'预约门店：',brRawai:'拉威',brBangtao:'邦涛',brAddr:' IAMNUA Bang Tao 沙龙，Si Sunthon ',brAsk:'购物车中有另一家门店的项目。清空并为「{b}」开始新订单吗？'}};const L=cA[bV]||cA.en;
const as=(bV==='en'?'':'/' +bV)+ '/terms';function be(){try{const cE=JSON.parse(localStorage.getItem(aJ)||'null');return(cE&&cE.items&&typeof cE.items==='object')?cE.items:{};}catch(e){return{};}}function bg(){try{const cE=JSON.parse(localStorage.getItem(aJ)||'null');const w=cE&&cE.when;return(w&&typeof w==='object')?{date:w.date||'',time:w.time||''}:{date:'',time:''};}catch(e){return{date:'',time:''};}}

function bf(){try{const cE=JSON.parse(localStorage.getItem(aJ)||'null');const g=cE&&cE.gift;return(g&&typeof g==='object')
?{type:g.type===PHYS?PHYS:'digital',name:g.name||''}:{type:'digital',name:''};}catch(e){return{type:'digital',name:''};}}function aX(items){try{localStorage.setItem(aJ,JSON.stringify({items:items,when:when,gift:a6}));}catch(e){}}let cB=be();let when=bg();let a6=bf();


if(!Object.keys(cB).length){when={date:'',time:''};a6={type:'digital',name:''};}


function b5(cI){return!!cI&&cI.kind==='gift';}

function aQ(cI){return!!cI&&cI.kind==='deposit';}
function bE(cI){return!!cI&&cI.fixed===true;}function bH(cI){return b5(cI)?(cI.qty||1):(cI.guests||1);}function bI(cI){return b5(cI)?(cI.amount||0)*(cI.qty||1)
:(cI.base||0)*(cI.guests||1);}function y(){return Object.keys(cB).some(k=>!b5(cB[k])&&!aQ(cB[k]));}function V(){return Object.keys(cB).some(k=>b5(cB[k]));}









const q='custom-amount-gift-card';const aq={'gift:custom-amount':q,'gift:golden-resonance':'golden-resonance-therapy-gift-card-special-edition'};
function Z(href){const cN=String(href||'').split(/[?#]/)[0].replace(/\/+$/,'');const cn=cN.split('/');return cn.length>1?cn[cn.length-1]:'';}



















const ap='nua_branch';function B(p){return/-bangtao(\/|$)/.test(String(p||''))?'bangtao':'rawai';}function aB(key,cI){if(cI&&cI.branch)return cI.branch;if(b5(cI)||aQ(cI))return null;const href=cI&&cI.href;if(key.indexOf('package:')===0){return B(key.slice(8))==='bangtao'?'bangtao':B(href);}
if(key.indexOf('promo:')===0)return null;return B(Z(href));}
function av(){const keys=Object.keys(cB);for(let i=0;i<keys.length;i++){const b=aB(keys[i],cB[keys[i]]);if(b)return b;}return null;}function P(){try{return localStorage.getItem(ap)||'';}catch(e){return'';}}function au(b){return b==='bangtao'?L.brBangtao:L.brRawai;}


function ag(){return av()||P()||'rawai';}function bT(){return aK[ag()]||aK.rawai;}


function bM(key,cI){const b=aB(key,cI);const cU=av();if(b&&cU&&b!==cU){if(!window.confirm(L.brAsk.replace('{b}',au(b))))return false;Object.keys(cB).forEach(k=>{delete cB[k];});}cB[key]=cI;return true;}function aR(key,cI){if(key.indexOf('package:')===0){return{kind:'package',slug:key.slice(8),qty:1};}if(b5(cI)){const slug=aq[key]||Z(cI.href);const cY={kind:'gift',slug:slug,qty:cI.qty||1};if(slug===q)cY.amount=cI.amount||0;return cY;}if(key.indexOf('deposit:')===0){return{kind:'deposit',slug:key.slice(8),qty:cI.guests||1};}if(key.indexOf('promo:')===0){return{kind:'promo',slug:cI.slug||'',qty:1};}return{kind:'service',slug:Z(cI.href),duration:parseInt(cI.duration,10)||0,guests:cI.guests||1};}function aD(){return Object.keys(cB).map(k=>aR(k,cB[k]));}


function W(){const cj=aD();return cj.length>0&&cj.every(l=>
!!l.slug&&(l.kind!=='service'||l.duration>0));}function u(){return{locale:bV,branch:ag(),when:{date:when.date||'',time:when.time||''},gift:{type:a6.type||'digital',name:a6.name||''},items:aD()};}


function U(){const cF=document.createElement('form');cF.method='POST';cF.action=Q;cF.style.display=NONE;const cg=document.createElement('input');cg.type='hidden';cg.name='payload';cg.value=JSON.stringify(u());cF.appendChild(cg);document.body.appendChild(cF);cF.submit();}
function aA(){return!V()||!!String(a6.name||'').trim();}
function ao(){return Object.keys(cB).reduce((n,k)=>
n+(b5(cB[k])||aQ(cB[k])?0:(cB[k].guests||0)),0);}
function aI(){return Object.keys(cB).reduce((n,k)=>n+bH(cB[k]),0);}


const cw=document.querySelectorAll('.shop_card, .service_info');function bQ(unit){return unit.querySelector('.txt-headpost, h1')||document.querySelector('h1');}function bo(unit){const t=bQ(unit);return t?t.textContent.trim():'';}





function bS(unit){const slug=bo(unit).toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');return slug+(B(bn(unit))==='bangtao'?'-bangtao':'');}function cf(unit){return Array.from(unit.querySelectorAll('.select-item_wrapper')).filter(b=>
window.getComputedStyle(b).display!==NONE&&parseFloat(b.getAttribute('data-price'))
);}function at(unit){return cf(unit).find(b=>b.classList.contains(bU))||null;}function ae(unit){const cK=cf(unit);return cK.find(b=>b.getAttribute(a0)==='60')||cK[0]||null;}function O(unit,cD){unit.querySelectorAll('.select-item_wrapper[data-price]').forEach(b=>b.classList.remove(bU));if(cD)cD.classList.add(bU);}





function aW(unit){const cW=unit.querySelector('.shop_card-image')||
document.querySelector('.service_gallery-main img, .service_gallery img');return cW?(cW.currentSrc||cW.getAttribute('src')||''):'';}function aa(unit){const t=unit.querySelector('.shop-card_tag, .service_tag');return t?t.textContent.trim():'';}function bn(unit){const box=unit.closest('.w-dyn-item')||unit.parentElement;const a=box?box.querySelector('a.card-link-overlay'):null;if(a)return a.getAttribute('href')||'';


return/\/services\//.test(location.pathname)?location.pathname:'';}function a9(unit,cD){return{name:bo(unit),duration:cD.getAttribute(a0),base:parseFloat(cD.getAttribute('data-price')),guests:1,image:aW(unit),category:aa(unit),href:bn(unit)};}function aF(unit){const cI=cB[bS(unit)];const cD=at(unit);const base=cD?parseFloat(cD.getAttribute('data-price')):0;const guests=cI?cI.guests:1;const bL=unit.querySelector('.price');const cm=unit.querySelector('.old-price');const cO=bO(B(bn(unit)));if(base){if(bL)bL.textContent=ch(base*(1-cO)*guests)+cy;if(cm){
cm.style.display=cO?'':NONE;cm.textContent=ch(base*guests)+cy;}}
const b1=unit.querySelector('.service_price-full');if(base&&b1)b1.textContent=ch(base*guests)+cy;


const bA=unit.querySelector('.service_pay-badge:not(.pat_at_salon)');if(bA)bA.style.display=cO?'':NONE;const b6=unit.querySelector('.service_pay-note');if(b6)b6.style.display=cO?'':NONE;
const b2=unit.querySelectorAll('[data-guests]');if(b2.length){const b9=ao()-(cI?cI.guests:0);b2.forEach(c=>{const n=parseInt(c.getAttribute('data-guests'),10)||1;c.classList.toggle(bU,n===guests);c.classList.toggle(bu,b9+n>ar);});}const cS=unit.querySelector(aY);if(!cS)return;const cu=ao();cS.classList.toggle(bU,!!cI);cS.classList.toggle(bu,!cI&&cu>=ar);const cx=cS.querySelector(bt);if(cx)cx.textContent=guests;const cC=cS.querySelectorAll(bq);if(cC[1])cC[1].classList.toggle(bu,cu>=ar);}
function Y(){const cu=aI();document.querySelectorAll('.cart-stat').forEach(el=>{el.classList.toggle('has-items',cu>0);const v=el.querySelector('.cart-stat_value');if(v)v.textContent=cu;});}


function H(){return Array.from(document.querySelectorAll(aZ));}function T(){return Array.from(document.querySelectorAll('[data-time]'));}function aH(){H().forEach(cX=>{


if(cX.value!==(when.date||'')){cX.value=when.date||'';cX.dispatchEvent(new Event('input'));}});T().forEach(c=>
c.classList.toggle(bU,c.getAttribute('data-time')===when.time));G();}






const an=[];function z(){document.querySelectorAll('.cart_time-select').forEach(box=>{if(box.dataset.nuaWired)return;box.dataset.nuaWired='1';const value=box.querySelector('.cart_time-value');an.push({box:box,value:value,placeholder:value?value.textContent.trim():''});const bR=box.querySelector('.cart_time-trigger');if(bR){bR.style.cursor='pointer';bR.addEventListener(cc,e=>{e.preventDefault();e.stopPropagation();box.classList.toggle('is-open');});}});if(!document.body.dataset.nuaTimeWired){document.body.dataset.nuaTimeWired='1';document.addEventListener(cc,e=>{an.forEach(t=>{if(!t.box.contains(e.target))t.box.classList.remove('is-open');});});document.addEventListener('keydown',e=>{if(e.key==='Escape')r();});}}function r(){an.forEach(t=>t.box.classList.remove('is-open'));}function G(){if(!an.length)return;const cD=T().find(c=>c.getAttribute('data-time')===when.time);const ci=cD?cD.textContent.trim():null;an.forEach(t=>{if(t.value)t.value.textContent=ci||t.placeholder;

const cH=t.box.querySelector('.cart_time-icon');if(cH)cH.style.display=ci?NONE:'';});}function A(){H().forEach(cX=>{if(cX.dataset.nuaWired)return;cX.dataset.nuaWired='1';
if(cX.type!=='date'){try{cX.type='date';}catch(e){}}cX.setAttribute('min',bm());cX.addEventListener('change',()=>{when.date=cX.value;bi();});


cX.addEventListener(cc,()=>{try{cX.showPicker();}catch(e){}});

const box=cX.closest('.cart_date-form');if(box){box.setAttribute('data-ph',L.datePh);const cL=()=>box.classList.toggle('has-date',!!cX.value);cX.addEventListener('change',cL);cX.addEventListener('input',cL);cL();}const cF=cX.closest('form');if(cF)cF.addEventListener('submit',e=>e.preventDefault());});T().forEach(cD=>{if(cD.dataset.nuaWired)return;cD.dataset.nuaWired='1';cD.style.cursor='pointer';cD.addEventListener(cc,e=>{e.preventDefault();e.stopPropagation();when.time=cD.getAttribute('data-time')||'';r();bi();});});}function aU(){cw.forEach(aF);Y();ai();X();aH();aS.forEach(f=>f());}const aS=[];let a8=Object.keys(cB).length>0;

function bi(){aX(cB);aH();am();}function cP(){const cV=Object.keys(cB).length>0;



if(a8&&!cV){when.date='';when.time='';a6.type='digital';a6.name='';}a8=cV;aX(cB);aU();}


window.nuaAddLine=function(key,cI,open){if(!key||!cI)return;if(!bM(key,cI))return;cP();if(open&&typeof window.openCartDrawer===cz)window.openCartDrawer();};


cw.forEach(unit=>{const key=bS(unit);const cI=cB[key];
const ca=cI&&cf(unit).find(b=>b.getAttribute(a0)===String(cI.duration));O(unit,ca||ae(unit));unit.querySelectorAll('.select-item_wrapper').forEach(cD=>{cD.addEventListener(cc,e=>{e.preventDefault();const base=parseFloat(cD.getAttribute('data-price'));if(!base)return;O(unit,cD);if(cB[key]){cB[key].duration=cD.getAttribute(a0);cB[key].base=base;cP();}else{aF(unit);}});});
unit.querySelectorAll('[data-guests]').forEach(cD=>{cD.style.cursor='pointer';cD.addEventListener(cc,e=>{e.preventDefault();e.stopPropagation();const n=parseInt(cD.getAttribute('data-guests'),10)||1;const b9=ao()-(cB[key]?cB[key].guests:0);if(b9+n>ar)return;if(!cB[key]){const c=at(unit);if(!c)return;if(!bM(key,a9(unit,c)))return;}cB[key].guests=n;cP();});});
[unit.querySelector('.service_btn-online'),unit.querySelector('.service_btn-salon')].forEach(cT=>{if(!cT)return;cT.addEventListener(cc,e=>{if(typeof window.openCartDrawer!==cz)return;e.preventDefault();if(!cB[key]&&ao()<ar){const c=at(unit);if(c&&bM(key,a9(unit,c)))cP();}window.openCartDrawer();});});
const bJ=unit.querySelector('.card-shop_main-btn');if(bJ)bJ.addEventListener(cc,e=>{
if(typeof window.openCartDrawer!==cz)return;e.preventDefault();if(!cB[key]&&ao()<ar){const cD=at(unit);if(cD&&bM(key,a9(unit,cD)))cP();}window.openCartDrawer();});const cS=unit.querySelector(aY);if(!cS)return;const cC=cS.querySelectorAll(bq);cS.addEventListener(cc,e=>{if(e.target.closest(bq))return;if(cB[key]||ao()>=ar)return;const cD=at(unit);if(!cD)return;if(!bM(key,a9(unit,cD)))return;cP();});if(cC[0])cC[0].addEventListener(cc,e=>{e.stopPropagation();if(!cB[key])return;if(cB[key].guests<=1)delete cB[key];else cB[key].guests-=1;cP();});if(cC[1])cC[1].addEventListener(cc,e=>{e.stopPropagation();if(!cB[key]||ao()>=ar)return;cB[key].guests+=1;cP();});});




const aN=Array.prototype.filter.call(
document.querySelectorAll('.gift-card, .gift-detail'),card=>!card.querySelector('.gc-input, .gc-buy')
);const af={};

const R='.gift-card_qty-btn, .cart_qty-btn';const S='.gift-card_qty-val, .cart_qty-val';function a7(card){const t=card.querySelector('.txt-headpost, h1, h2, h3, h4');return t?t.textContent.trim():L.gift;}function a5(card){
const a=card.querySelector('a.card-link-overlay')||card.querySelector('a[href*="/gift-cards-categories"]');if(a)return a.getAttribute('href')||'';
return/\/gift-cards-categories\//.test(location.pathname)?location.pathname:'';}function bD(card){const slug=(a5(card).split('/').filter(Boolean).pop()||'')||
a7(card).toLowerCase().replace(/[^a-z0-9]+/g,'-');return'gift:' +slug;}function aO(card){const im=card.querySelector('img');return im?(im.currentSrc||im.getAttribute('src')||''):'';}

function x(card){return card.querySelector('.gift-card_amount');}function J(card){return parseFloat((card.getAttribute('data-gift-price')||'').replace(/[^\d.]/g,''))||0;}function az(card){const cX=x(card);if(!cX)return J(card);const v=Math.round(parseFloat((cX.value||'').replace(/[^\d.]/g,''))||0);return v>=a1?v:a1;}function ai(){aN.forEach(card=>{const key=bD(card);const cI=cB[key];const qty=cI?(cI.qty||1):(af[key]||1);bP(card,S,String(qty));const ck=card.querySelectorAll(R)[0];if(ck)ck.classList.toggle(bu,!cI&&qty<=1);
const bW=card.querySelector('.gift-card_add');if(bW){bW.classList.toggle(bU,!!cI);bP(bW,bt,String(qty));}const cX=x(card);if(cX&&cI&&document.activeElement!==cX)cX.value=String(cI.amount);});}aN.forEach(card=>{const key=bD(card);const cX=x(card);if(cX){if(cX.type!=='number'){try{cX.type='number';}catch(e){}}cX.setAttribute('min',String(a1));cX.setAttribute('step','100');if(!cX.value)cX.value=String(J(card)||a1);cX.addEventListener('change',()=>{cX.value=String(az(card));if(cB[key]){cB[key].amount=az(card);cP();}});
const cF=cX.closest('form');if(cF)cF.addEventListener('submit',e=>e.preventDefault());}const cp=card.querySelectorAll(R);if(cp[0])cp[0].addEventListener(cc,e=>{e.preventDefault();e.stopPropagation();if(cB[key]){if((cB[key].qty||1)<=1)delete cB[key];else cB[key].qty-=1;cP();}else{af[key]=Math.max(1,(af[key]||1)-1);ai();}});if(cp[1])cp[1].addEventListener(cc,e=>{e.preventDefault();e.stopPropagation();if(cB[key]){cB[key].qty=(cB[key].qty||1)+1;cP();}else{af[key]=(af[key]||1)+1;ai();}});

function bz(openAfter){const aC=!!card.querySelector(S);const qty=cB[key]
?(aC?(cB[key].qty||1):(cB[key].qty||1)+1)
:(af[key]||1);

if(!bM(key,{kind:'gift',name:a7(card),amount:az(card),qty:qty,image:aO(card),href:a5(card)}))return;cP();if(openAfter&&typeof window.openCartDrawer===cz)window.openCartDrawer();}const bW=card.querySelector('.gift-card_add');if(bW){
bW.addEventListener(cc,e=>{if(e.target.closest(bq))return;e.preventDefault();e.stopPropagation();if(cB[key])return;bz(false);});const ce=bW.querySelectorAll(bq);if(ce[0])ce[0].addEventListener(cc,e=>{e.preventDefault();e.stopPropagation();const l=cB[key];if(!l)return;if((l.qty||1)<=1)delete cB[key];else l.qty-=1;cP();});if(ce[1])ce[1].addEventListener(cc,e=>{e.preventDefault();e.stopPropagation();const l=cB[key];if(!l)return;l.qty=(l.qty||1)+1;cP();});}const bB=card.querySelector('.gift-card_btn')||
card.querySelector('.gift-card_actions a:not(.gift-card_add), .gift-card_actions .w-button:not(.gift-card_add)');if(bB&&bB!==bW)bB.addEventListener(cc,e=>{e.preventDefault();e.stopPropagation();
if(cB[key]){if(typeof window.openCartDrawer===cz)window.openCartDrawer();return;}bz(true);});});






function aT(c0,sel){const el=c0.querySelector(sel);return el?el.textContent.trim():'';}function bd(v){return parseFloat(String(v||'').replace(/[^\d.]/g,''))||0;}





function ah(c0){const b3=c0.closest('[data-promo-branch]');const v=b3?(b3.getAttribute('data-promo-branch')||'').trim().toLowerCase():'';if(v==='any')return'';if(v==='rawai'||v==='bangtao')return v;return B(location.pathname);}


function bc(name,branch){const slug=name.toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');return'promo:' +slug+(branch==='bangtao'?'-bangtao':'');}document.querySelectorAll('.promo_row').forEach(c0=>{const cT=c0.querySelector('.offer_row, .promo_row-add');if(!cT)return;const name=aT(c0,'.promo_row-name');const duration=aT(c0,'.promo_row-time').replace(/[^\d]/g,'');const co=bd(aT(c0,'.promo_row-new'));if(!name||!co)return;const br=ah(c0);const key=bc(name,br);const cJ=c0.querySelector('a[href]');const cZ=c0.querySelector('img:not(.w-dyn-bind-empty)');function aV(){const b4=!!cB[key];cT.classList.toggle(bU,b4);ak(cT,!b4&&ao()>=ar);}cT.addEventListener(cc,e=>{e.preventDefault();e.stopPropagation();if(cB[key]){if(typeof window.openCartDrawer===cz)window.openCartDrawer();return;}if(ao()>=ar)return;if(!bM(key,{name:name,duration:duration,base:co,guests:1,fixed:true,branch:br,slug:c0.getAttribute('data-promo-slug')||'',image:cZ?cZ.getAttribute('src'):'',href:(cJ&&cJ.getAttribute('href')!=='#')?cJ.getAttribute('href'):''}))return;cP();if(typeof window.openCartDrawer===cz)window.openCartDrawer();});aS.push(aV);aV();});


const a4=document.querySelector('.cart_component');let bF=null,listEl=null,emptyEl=null,filledEl=null,footerEl=null,payBtn=null,bB=null,termsLine=null,dateInput=null,timeChips=[],whenBlock=null,giftBlock=null,bodyEl=null,branchRow=null;

function ch(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');}function cl(n){return ch(n)+cy;}function bP(root,sel,text){const el=(root||document).querySelector(sel);if(el)el.textContent=text;}function ak(el,off){if(!el)return;el.style.opacity=off?'0.35':'';el.style.pointerEvents=off?NONE:'';}
function aw(){let aj=0,giftTotal=0,fixedTotal=0;Object.keys(cB).forEach(k=>{const l=cB[k];if(b5(l))giftTotal+=bI(l);else if(bE(l))fixedTotal+=bI(l);else aj+=bI(l);});const N=Math.round(aj*(1-bO(ag())));return{base:aj+giftTotal+fixedTotal,online:N+giftTotal+fixedTotal,saved:aj-N};}function bm(){const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);}






function ax(cI){const h=(cI&&cI.href)||'';const s=h.split('?')[0].split('#')[0].replace(/\/+$/,'').split('/').pop();if(!s)return'';return s.split('-').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');}function F(cI,key){const n=cI.name||'';if(!/[\u0400-\u04FF\u3000-\u9FFF]/.test(n))return n;if(cI.kind==='package'){const cR=String(key||'').split(':')[1]||'';return cR?n+ ' / ' +cR.charAt(0).toUpperCase()+cR.slice(1)+ ' Package':n;}const en=ax(cI);return en?n+ ' / ' +en:n;}


function aE(iso){const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];const p=String(iso||'').split('-');if(p.length!==3)return iso||'';const m=parseInt(p[1],10);return parseInt(p[2],10)+ ' ' +(M[m-1]||p[1])+ ' ' +p[0];}function ad(){const t=aw();const bl=[],gifts=[],deposits=[];Object.keys(cB).forEach(k=>{const l=cB[k];if(b5(l)){
gifts.push(F(l,k)+ ' \u0e3f' +
Math.round(l.amount||0).toLocaleString('en-US')+
((l.qty||1)>1?' \u00d7 ' +l.qty:''));}else if(aQ(l)){
deposits.push(F(l,k)+(l.note?' (' +l.note+ ')':'')+
((l.guests||1)>1?' \u00d7 ' +l.guests:''));}else if(l.kind==='package'){bl.push(F(l,k)+(l.note?' (' +l.note+ ')':''));}else{bl.push(F(l,k)+ ' (' +l.duration+ ' min) \u00d7 ' +l.guests);}});

const aP=gifts.length>0&&bl.length===0&&deposits.length===0;
const bK=bl.length===0;const cn=[];if(bl.length)cn.push('Treatments: ' +bl.join(', '));
if(deposits.length)cn.push(deposits.join(', '));if(gifts.length){cn.push((gifts.length>1?'Gift cards: ':'Gift card: ')+gifts.join(', '));cn.push('Type: ' +(a6.type===PHYS?'Physical':'Digital'));if(a6.name)cn.push('Recipient: ' +a6.name);}if(bK){
cn.push('Order date: ' +aE(bm()));}else{if(when.date)cn.push('Date: ' +aE(when.date));if(when.time)cn.push('Preferred time: ' +(ab[when.time]||when.time));}cn.push('Total: \u0e3f' +Math.round(t.base).toLocaleString('en-US'));cn.push('Payment: Pay at salon');if(aP){return"Hi! I'd like to buy " +(gifts.length>1?'gift cards':'a gift card')+
'. ' +cn.join(', ')+ '. Thank you!';}if(bK){return"Hi! I'd like to top up my NUA balance. " +cn.join(', ')+ '. Thank you!';}return"Hi! I'd like to book at " +a2[ag()]+ '. ' +cn.join(', ')+
'. Please confirm the exact appointment time. Thank you!';}






function D(){if(!footerEl||giftBlock)return;giftBlock=document.createElement(cd);giftBlock.className='nua-gift';const cs=document.createElement(cd);cs.className='nua-gift_title';cs.textContent=L.gift;const cv=document.createElement(cd);cv.className='nua-gift_types';[['digital',L.digital],[PHYS,L.physical]].forEach(pair=>{const b=document.createElement('button');b.type='button';b.className='nua-gift_type';b.setAttribute('data-type',pair[0]);b.textContent=pair[1];b.addEventListener(cc,()=>{a6.type=pair[0];aX(cB);X();});cv.appendChild(b);});const cG=document.createElement(cd);cG.className='nua-gift_hint';const ci=document.createElement('label');ci.className='nua-gift_label';ci.setAttribute('for','nua-gift-name');ci.textContent=L.recipient;const name=document.createElement('input');name.className='nua-gift_name';name.id='nua-gift-name';name.type='text';name.autocomplete='name';name.placeholder=L.recipientPh;name.value=a6.name;name.setAttribute('aria-required','true');name.addEventListener('input',()=>{a6.name=name.value.replace(/\s+/g,' ').replace(/^\s/,'');aX(cB);
aG();am();});const cM=document.createElement(cd);cM.className='nua-gift_need';cM.textContent=L.nameNeeded;giftBlock.appendChild(cs);giftBlock.appendChild(cv);giftBlock.appendChild(cG);giftBlock.appendChild(ci);giftBlock.appendChild(name);giftBlock.appendChild(cM);
footerEl.insertBefore(giftBlock,footerEl.firstChild);}

function E(){if(!footerEl||termsLine)return;termsLine=document.createElement(cd);termsLine.className='nua-terms';const cJ=document.createElement('a');cJ.href=as;cJ.target='_blank';cJ.rel='noopener';cJ.textContent=L.termsLink;termsLine.appendChild(document.createTextNode(L.termsBefore));termsLine.appendChild(cJ);termsLine.appendChild(document.createTextNode(L.termsAfter));footerEl.appendChild(termsLine);}function aG(){if(!giftBlock)return;const cQ=V();giftBlock.style.display=cQ?'':NONE;if(!cQ)return;Array.prototype.forEach.call(giftBlock.querySelectorAll('.nua-gift_type'),b=>{const on=b.getAttribute('data-type')===a6.type;b.classList.toggle(bU,on);b.setAttribute('aria-pressed',on?'true':'false');});const cG=giftBlock.querySelector('.nua-gift_hint');if(cG)cG.textContent=a6.type===PHYS?L.atSalon:L.byEmail;const name=giftBlock.querySelector('.nua-gift_name');
if(name&&name!==document.activeElement)name.value=a6.name;
const cM=giftBlock.querySelector('.nua-gift_need');if(cM)cM.style.display=aA()?NONE:'';}



let a3=null,addrHome='';function K(branch){if(!a3){const box=document.querySelector('.cart_info-text');if(!box)return;a3=Array.from(box.childNodes).find(n=>n.nodeType===3&&n.textContent.trim());if(!a3)return;addrHome=a3.textContent;}a3.textContent=(branch==='bangtao'&&L.brAddr)?L.brAddr:addrHome;}function X(){if(!a4||!listEl||!bF)return;const keys=Object.keys(cB);const cV=keys.length>0;


const bj=bodyEl;const bG=bj&&bj.scrollTop;if(emptyEl)emptyEl.style.display=cV?NONE:'';if(filledEl)filledEl.style.display=cV?'':NONE;if(footerEl)footerEl.style.display=cV?'':NONE;



const al=cV?av():null;if(al&&listEl.parentNode){if(!branchRow){branchRow=document.createElement(cd);branchRow.className='nua-branch';listEl.parentNode.insertBefore(branchRow,listEl);}branchRow.textContent=L.brNote+au(al);branchRow.style.display='';}else if(branchRow){branchRow.style.display=NONE;}K(al);listEl.innerHTML='';keys.forEach(key=>{const cI=cB[key];const c0=bF.cloneNode(true);const cW=c0.querySelector('.cart_item-img');if(cW){if(cI.image){cW.setAttribute('src',cI.image);cW.removeAttribute('srcset');cW.removeAttribute('sizes');}else{cW.style.display=NONE;}}bP(c0,by,cI.name);bP(c0,'.cart_qty-val',String(bH(cI)));if(b5(cI)){
const cr=c0.querySelector(bx);if(cr)cr.style.display=NONE;const cm=c0.querySelector(bw);if(cm)cm.style.display=NONE;bP(c0,bp,L.gift);bP(c0,bv,cl(bI(cI)));}else if(cI.kind==='package'||aQ(cI)){

const cb=c0.querySelector(bx);if(cb)cb.style.display=NONE;bP(c0,bp,cI.note||cI.category||'');

const b0=c0.querySelector(bp);if(b0){b0.style.textTransform=NONE;b0.style.letterSpacing='0';b0.style.fontSize='13px';b0.style.lineHeight='1.45';b0.style.opacity='0.7';}const b7=c0.querySelector(bw);if(b7)b7.style.display=NONE;bP(c0,bv,cl(bI(cI)));}else if(bE(cI)){
bP(c0,bx,cI.duration+L.min);bP(c0,bp,cI.category||L.promo);const bb=c0.querySelector(bw);if(bb)bb.style.display=NONE;bP(c0,bv,cl(bI(cI)));}else{bP(c0,bx,cI.duration+L.min);bP(c0,bp,cI.category||'');const bC=bI(cI);const cO=bO(aB(key,cI)||ag());bP(c0,bv,cl(bC*(1-cO)));const b8=c0.querySelector(bw);if(b8)b8.style.display=cO?'':NONE;bP(c0,bw,cl(bC));}
if(cI.href){[cW,c0.querySelector(by)].forEach(el=>{if(!el)return;el.style.cursor='pointer';el.addEventListener(cc,()=>{location.href=cI.href;});});}const bN=c0.querySelectorAll('.cart_qty-btn');if(bN[0])bN[0].addEventListener(cc,()=>{const l=cB[key];if(!l)return;if(bH(l)<=1)delete cB[key];else if(b5(l))l.qty-=1;else l.guests-=1;cP();});if(bN[1])bN[1].addEventListener(cc,()=>{const l=cB[key];if(!l)return;if(b5(l)){l.qty+=1;}else{if(ao()>=ar)return;l.guests+=1;}cP();});const rm=c0.querySelector('.cart_item-remove');if(rm){rm.style.cursor='pointer';rm.addEventListener(cc,()=>{delete cB[key];cP();});}listEl.appendChild(c0);});const t=aw();

const bh=a4.querySelector('.cart_save-note');if(bh)bh.style.display=t.saved>0?'':NONE;



['.cart_sum-discount','.cart_sum-base'].forEach(sel=>{const el=a4.querySelector(sel);const c0=el?el.closest('.cart_summary-row'):null;if(c0)c0.style.display=t.saved>0?'':NONE;});bP(a4,'.cart_sum-base',cl(t.base));bP(a4,'.cart_sum-discount','−' +cl(t.saved));bP(a4,'.cart_sum-total',cl(t.online));bP(a4,'.cart_pay-sum',cl(t.online));


if(bB){let bs=bB.querySelector('.cart_pay-sum');if(!bs){bs=document.createElement(cd);bs.className='cart_pay-sum';bB.appendChild(bs);}bs.textContent=cl(t.base);}aH();aG();am();if(bj)bj.scrollTop=bG;}

function am(){const cV=Object.keys(cB).length>0;
const ba=y();const cq=cV&&(!ba||(!!when.date&&!!when.time))&&aA();if(whenBlock)whenBlock.style.display=ba?'':NONE;const bZ=C&&W();if(payBtn)payBtn.style.display=bZ?'':NONE;if(termsLine)termsLine.style.display=bZ?'':NONE;ak(payBtn,!cq);ak(bB,!cq);if(bB){bB.setAttribute('href',cq
?'https://wa.me/' +bT()+ '?text=' +encodeURIComponent(ad())
:'#');bB.setAttribute('target','_blank');bB.setAttribute('rel','noopener');}}


function aM(){if(!a4)return;const vv=window.visualViewport;const h=vv?vv.height:window.innerHeight;a4.style.setProperty('height',Math.round(h)+ 'px','important');}
function I(root){if(!root)return;Array.prototype.forEach.call(root.querySelectorAll('form'),function(cF){var ct=cF.querySelector('input[name="cf-turnstile-response"]');if(ct){var box=ct;while(box.parentNode&&box.parentNode!==cF)box=box.parentNode;if(box.parentNode===cF&&!box.querySelector('input:not([type="hidden"]), select, textarea')){cF.removeChild(box);}}cF.addEventListener('submit',function(e){e.preventDefault();});var cS=cF.closest('.w-form');if(cS)cS.classList.remove('w-form-loading','w-form-done','w-form-fail');});}if(a4){I(a4);aM();window.addEventListener('resize',aM);window.addEventListener('orientationchange',aM);if(window.visualViewport){window.visualViewport.addEventListener('resize',aM);window.visualViewport.addEventListener('scroll',aM);}listEl=a4.querySelector('.cart_list');emptyEl=a4.querySelector('.cart_empty');filledEl=a4.querySelector('.cart_filled');footerEl=a4.querySelector('.cart_footer');D();E();payBtn=a4.querySelector('.card-shop_main-btn.cart, .cart_btn-pay');bB=a4.querySelector('.cart_btn-book');dateInput=a4.querySelector(aZ);whenBlock=a4.querySelector('.cart_when');timeChips=Array.from(a4.querySelectorAll('.cart_time-row .select-item_wrapper'));
bodyEl=a4.querySelector('.cart_body');if(bodyEl){if(giftBlock)bodyEl.appendChild(giftBlock);if(whenBlock)bodyEl.appendChild(whenBlock);}
if(listEl){bF=listEl.querySelector('.cart_item');if(bF)bF.remove();}

A();z();if(payBtn)payBtn.addEventListener(cc,e=>{e.preventDefault();if(!C||!W())return;if(y()&&(!when.date||!when.time))return;if(!aA())return;U();});}
window.addEventListener('storage',e=>{if(e.key===aJ){cB=be();when=bg();a6=bf();aU();}});


if(/\/payment-successful\/?$/.test(location.pathname)&&Object.keys(cB).length){cB={};cP();}A();o();aU();


const ay=document.querySelectorAll('.shop_filter-btn[data-filter]');const aL=document.querySelectorAll('.shop-list .w-dyn-item');function ac(cT){const bk=(cT.getAttribute('data-filter')||'').trim().toUpperCase();ay.forEach(b=>b.classList.remove(bU));cT.classList.add(bU);aL.forEach(item=>{const cr=item.querySelector('.shop-card_tag');const c1=cr?cr.textContent.trim().toUpperCase():'';if(bk==='ALL'||c1.includes(bk)){item.classList.remove('is-hidden');item.style.opacity='0';item.style.transform='translateY(10px)';setTimeout(()=>{item.style.opacity='1';item.style.transform='translateY(0)';},30);}else{item.classList.add('is-hidden');}});}ay.forEach(cT=>{cT.style.cursor='pointer';cT.addEventListener(cc,()=>ac(cT));});const bX=Array.from(ay).find(b=>(b.getAttribute('data-filter')||'').toLowerCase()==='all')||ay[0];if(bX)bX.classList.add(bU);});
