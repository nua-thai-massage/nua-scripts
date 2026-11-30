/* Корзина iamnua.com.
   Это рабочая, сжатая версия — ровно та, что стояла в Footer code
   до выноса. Читаемый исходник лежит в приватном nua-site,
   файл shop-cart-script.html; сжимается скриптом minify-cart.py.
   Править здесь руками не нужно: правка пойдёт в исходник. */

document.addEventListener('DOMContentLoaded',()=>{if(window.__nuaShopInit)return;window.__nuaShopInit=true;const F=0.15;const ap=4;const aY=1000;const aH='nua_cart_v1';const cp=' ฿';const z=true;const P='https://hook.eu1.make.com/gu8q1heohu68pvhdsg38uretbwx75b7w';const aZ='66937680980';const bO='is-active';const b3='click';const bn='.cart-counter_btn';const PHYS='physical';const aX='data-duration';const cq='function';const NONE='none';const bv='.cart_item-title';const b4='div';const bt='.cart_price-old';const bq='.cart_price-new';const bo='.cart-counter_value';const aV='.cart-btn-wrapper';const aW='.cart_date-field';const bm='.cart_item-cat';const bp='is-disabled';const bu='.cart_item-tag';const aa={morning:'10:00–13:00',day:'13:00–17:00',evening:'17:00–21:00'};





const bP=(document.documentElement.lang||'en').toLowerCase().slice(0,2);const cr={en:{min:' min',gift:'Gift card',promo:'Special offer',datePh:'Select date',digital:'Digital',physical:'Physical',byEmail:'We send a PDF certificate by email.',atSalon:'Printed card, collect at either branch.',recipient:'Who is it for?',recipientPh:'Recipient name',nameNeeded:'Needed to issue the certificate.',termsBefore:'By paying you agree to the ',termsLink:'Booking, Payment & Cancellation Terms',termsAfter:'.',brNote:'Booking at: ',brRawai:'Rawai',brBangtao:'Bang Tao',brAddr:' Nua Thai Massage Bang Tao, Si Sunthon ',brAsk:'Your cart holds treatments from the other spa. Clear it and start a new order for {b}?'},ru:{min:' мин',gift:'Подарочная карта',promo:'Акция',datePh:'Выберите дату',digital:'Электронный',physical:'Пластиковый',byEmail:'Пришлём сертификат PDF на почту.',atSalon:'Печатная карта, забрать в любом салоне.',recipient:'Кому сертификат',recipientPh:'Имя получателя',nameNeeded:'Нужно, чтобы оформить сертификат.',termsBefore:'Оплачивая, вы соглашаетесь с ',termsLink:'условиями бронирования, оплаты и отмены',termsAfter:'.',brNote:'Запись в салон: ',brRawai:'Раваи',brBangtao:'Банг Тао',brAddr:' салон IAMNUA Bang Tao, Si Sunthon ',brAsk:'В корзине услуги другого салона. Очистить её и начать заказ для филиала «{b}»?'},zh:{min:' 分钟',gift:'礼品卡',promo:'特惠',datePh:'选择日期',digital:'电子卡',physical:'实体卡',byEmail:'我们会将 PDF 礼品卡发送到邮箱。',atSalon:'实体卡，可在任一门店领取。',recipient:'送给谁',recipientPh:'收礼人姓名',nameNeeded:'开具礼品卡需要填写姓名。',termsBefore:'付款即表示您同意',termsLink:'预订、付款和取消条款',termsAfter:'。',brNote:'预约门店：',brRawai:'拉威',brBangtao:'邦涛',brAddr:' IAMNUA Bang Tao 沙龙，Si Sunthon ',brAsk:'购物车中有另一家门店的项目。清空并为「{b}」开始新订单吗？'}};const L=cr[bP]||cr.en;
const aq=(bP==='en'?'':'/' +bP)+ '/terms';function bb(){try{const cv=JSON.parse(localStorage.getItem(aH)||'null');return(cv&&cv.items&&typeof cv.items==='object')?cv.items:{};}catch(e){return{};}}function bd(){try{const cv=JSON.parse(localStorage.getItem(aH)||'null');const w=cv&&cv.when;return(w&&typeof w==='object')?{date:w.date||'',time:w.time||''}:{date:'',time:''};}catch(e){return{date:'',time:''};}}

function bc(){try{const cv=JSON.parse(localStorage.getItem(aH)||'null');const g=cv&&cv.gift;return(g&&typeof g==='object')
?{type:g.type===PHYS?PHYS:'digital',name:g.name||''}:{type:'digital',name:''};}catch(e){return{type:'digital',name:''};}}function aU(items){try{localStorage.setItem(aH,JSON.stringify({items:items,when:when,gift:a3}));}catch(e){}}let ct=bb();let when=bd();let a3=bc();


if(!Object.keys(ct).length){when={date:'',time:''};a3={type:'digital',name:''};}


function bY(cz){return!!cz&&cz.kind==='gift';}

function aN(cz){return!!cz&&cz.kind==='deposit';}
function bA(cz){return!!cz&&cz.fixed===true;}function bD(cz){return bY(cz)?(cz.qty||1):(cz.guests||1);}function bE(cz){return bY(cz)?(cz.amount||0)*(cz.qty||1)
:(cz.base||0)*(cz.guests||1);}function u(){return Object.keys(ct).some(k=>!bY(ct[k])&&!aN(ct[k]));}function U(){return Object.keys(ct).some(k=>bY(ct[k]));}









const j='custom-amount-gift-card';const ao={'gift:custom-amount':j,'gift:golden-resonance':'golden-resonance-therapy-gift-card-special-edition'};
function Y(href){const cE=String(href||'').split(/[?#]/)[0].replace(/\/+$/,'');const ce=cE.split('/');return ce.length>1?ce[ce.length-1]:'';}



















const an='nua_branch';function A(p){return/-bangtao(\/|$)/.test(String(p||''))?'bangtao':'rawai';}function aA(key,cz){if(cz&&cz.branch)return cz.branch;if(bY(cz)||aN(cz))return null;const href=cz&&cz.href;if(key.indexOf('package:')===0){return A(key.slice(8))==='bangtao'?'bangtao':A(href);}
if(key.indexOf('promo:')===0)return null;return A(Y(href));}
function at(){const keys=Object.keys(ct);for(let i=0;i<keys.length;i++){const b=aA(keys[i],ct[keys[i]]);if(b)return b;}return null;}function O(){try{return localStorage.getItem(an)||'';}catch(e){return'';}}function as(b){return b==='bangtao'?L.brBangtao:L.brRawai;}


function bI(key,cz){const b=aA(key,cz);const cK=at();if(b&&cK&&b!==cK){if(!window.confirm(L.brAsk.replace('{b}',as(b))))return false;Object.keys(ct).forEach(k=>{delete ct[k];});}ct[key]=cz;return true;}function aO(key,cz){if(key.indexOf('package:')===0){return{kind:'package',slug:key.slice(8),qty:1};}if(bY(cz)){const slug=ao[key]||Y(cz.href);const cO={kind:'gift',slug:slug,qty:cz.qty||1};if(slug===j)cO.amount=cz.amount||0;return cO;}if(key.indexOf('deposit:')===0){return{kind:'deposit',slug:key.slice(8),qty:cz.guests||1};}if(key.indexOf('promo:')===0){return{kind:'promo',slug:cz.slug||'',qty:1};}return{kind:'service',slug:Y(cz.href),duration:parseInt(cz.duration,10)||0,guests:cz.guests||1};}function aC(){return Object.keys(ct).map(k=>aO(k,ct[k]));}


function V(){const ca=aC();return ca.length>0&&ca.every(l=>
!!l.slug&&(l.kind!=='service'||l.duration>0));}function q(){return{locale:bP,branch:at()||O()||'rawai',when:{date:when.date||'',time:when.time||''},gift:{type:a3.type||'digital',name:a3.name||''},items:aC()};}


function T(){const cw=document.createElement('form');cw.method='POST';cw.action=P;cw.style.display=NONE;const b7=document.createElement('input');b7.type='hidden';b7.name='payload';b7.value=JSON.stringify(q());cw.appendChild(b7);document.body.appendChild(cw);cw.submit();}
function ay(){return!U()||!!String(a3.name||'').trim();}
function am(){return Object.keys(ct).reduce((n,k)=>
n+(bY(ct[k])||aN(ct[k])?0:(ct[k].guests||0)),0);}
function aG(){return Object.keys(ct).reduce((n,k)=>n+bD(ct[k]),0);}


const cn=document.querySelectorAll('.shop_card, .service_info');function bL(unit){return unit.querySelector('.txt-headpost, h1')||document.querySelector('h1');}function bl(unit){const t=bL(unit);return t?t.textContent.trim():'';}





function bN(unit){const slug=bl(unit).toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');return slug+(A(bk(unit))==='bangtao'?'-bangtao':'');}function b6(unit){return Array.from(unit.querySelectorAll('.select-item_wrapper')).filter(b=>
window.getComputedStyle(b).display!==NONE&&parseFloat(b.getAttribute('data-price'))
);}function ar(unit){return b6(unit).find(b=>b.classList.contains(bO))||null;}function ad(unit){const cC=b6(unit);return cC.find(b=>b.getAttribute(aX)==='60')||cC[0]||null;}function N(unit,cu){unit.querySelectorAll('.select-item_wrapper[data-price]').forEach(b=>b.classList.remove(bO));if(cu)cu.classList.add(bO);}





function aT(unit){const cM=unit.querySelector('.shop_card-image')||
document.querySelector('.service_gallery-main img, .service_gallery img');return cM?(cM.currentSrc||cM.getAttribute('src')||''):'';}function Z(unit){const t=unit.querySelector('.shop-card_tag, .service_tag');return t?t.textContent.trim():'';}function bk(unit){const box=unit.closest('.w-dyn-item')||unit.parentElement;const a=box?box.querySelector('a.card-link-overlay'):null;if(a)return a.getAttribute('href')||'';


return/\/services\//.test(location.pathname)?location.pathname:'';}function a6(unit,cu){return{name:bl(unit),duration:cu.getAttribute(aX),base:parseFloat(cu.getAttribute('data-price')),guests:1,image:aT(unit),category:Z(unit),href:bk(unit)};}function aD(unit){const cz=ct[bN(unit)];const cu=ar(unit);const base=cu?parseFloat(cu.getAttribute('data-price')):0;const guests=cz?cz.guests:1;const bH=unit.querySelector('.price');const cd=unit.querySelector('.old-price');if(base){if(bH)bH.textContent=b8(base*(1-F)*guests)+cp;if(cd)cd.textContent=b8(base*guests)+cp;}
const bU=unit.querySelector('.service_price-full');if(base&&bU)bU.textContent=b8(base*guests)+cp;
const bV=unit.querySelectorAll('[data-guests]');if(bV.length){const b0=am()-(cz?cz.guests:0);bV.forEach(c=>{const n=parseInt(c.getAttribute('data-guests'),10)||1;c.classList.toggle(bO,n===guests);c.classList.toggle(bp,b0+n>ap);});}const cI=unit.querySelector(aV);if(!cI)return;const cl=am();cI.classList.toggle(bO,!!cz);cI.classList.toggle(bp,!cz&&cl>=ap);const co=cI.querySelector(bo);if(co)co.textContent=guests;const cs=cI.querySelectorAll(bn);if(cs[1])cs[1].classList.toggle(bp,cl>=ap);}
function X(){const cl=aG();document.querySelectorAll('.cart-stat').forEach(el=>{el.classList.toggle('has-items',cl>0);const v=el.querySelector('.cart-stat_value');if(v)v.textContent=cl;});}


function G(){return Array.from(document.querySelectorAll(aW));}function S(){return Array.from(document.querySelectorAll('[data-time]'));}function aF(){G().forEach(cN=>{


if(cN.value!==(when.date||'')){cN.value=when.date||'';cN.dispatchEvent(new Event('input'));}});S().forEach(c=>
c.classList.toggle(bO,c.getAttribute('data-time')===when.time));E();}






const al=[];function x(){document.querySelectorAll('.cart_time-select').forEach(box=>{if(box.dataset.nuaWired)return;box.dataset.nuaWired='1';const value=box.querySelector('.cart_time-value');al.push({box:box,value:value,placeholder:value?value.textContent.trim():''});const bM=box.querySelector('.cart_time-trigger');if(bM){bM.style.cursor='pointer';bM.addEventListener(b3,e=>{e.preventDefault();e.stopPropagation();box.classList.toggle('is-open');});}});if(!document.body.dataset.nuaTimeWired){document.body.dataset.nuaTimeWired='1';document.addEventListener(b3,e=>{al.forEach(t=>{if(!t.box.contains(e.target))t.box.classList.remove('is-open');});});document.addEventListener('keydown',e=>{if(e.key==='Escape')o();});}}function o(){al.forEach(t=>t.box.classList.remove('is-open'));}function E(){if(!al.length)return;const cu=S().find(c=>c.getAttribute('data-time')===when.time);const b9=cu?cu.textContent.trim():null;al.forEach(t=>{if(t.value)t.value.textContent=b9||t.placeholder;

const cy=t.box.querySelector('.cart_time-icon');if(cy)cy.style.display=b9?NONE:'';});}function y(){G().forEach(cN=>{if(cN.dataset.nuaWired)return;cN.dataset.nuaWired='1';
if(cN.type!=='date'){try{cN.type='date';}catch(e){}}cN.setAttribute('min',bj());cN.addEventListener('change',()=>{when.date=cN.value;bf();});


cN.addEventListener(b3,()=>{try{cN.showPicker();}catch(e){}});

const box=cN.closest('.cart_date-form');if(box){box.setAttribute('data-ph',L.datePh);const cB=()=>box.classList.toggle('has-date',!!cN.value);cN.addEventListener('change',cB);cN.addEventListener('input',cB);cB();}const cw=cN.closest('form');if(cw)cw.addEventListener('submit',e=>e.preventDefault());});S().forEach(cu=>{if(cu.dataset.nuaWired)return;cu.dataset.nuaWired='1';cu.style.cursor='pointer';cu.addEventListener(b3,e=>{e.preventDefault();e.stopPropagation();when.time=cu.getAttribute('data-time')||'';o();bf();});});}function aR(){cn.forEach(aD);X();ag();W();aF();aP.forEach(f=>f());}const aP=[];let a5=Object.keys(ct).length>0;

function bf(){aU(ct);aF();ak();}function cF(){const cL=Object.keys(ct).length>0;



if(a5&&!cL){when.date='';when.time='';a3.type='digital';a3.name='';}a5=cL;aU(ct);aR();}


window.nuaAddLine=function(key,cz,open){if(!key||!cz)return;if(!bI(key,cz))return;cF();if(open&&typeof window.openCartDrawer===cq)window.openCartDrawer();};


cn.forEach(unit=>{const key=bN(unit);const cz=ct[key];
const b1=cz&&b6(unit).find(b=>b.getAttribute(aX)===String(cz.duration));N(unit,b1||ad(unit));unit.querySelectorAll('.select-item_wrapper').forEach(cu=>{cu.addEventListener(b3,e=>{e.preventDefault();const base=parseFloat(cu.getAttribute('data-price'));if(!base)return;N(unit,cu);if(ct[key]){ct[key].duration=cu.getAttribute(aX);ct[key].base=base;cF();}else{aD(unit);}});});
unit.querySelectorAll('[data-guests]').forEach(cu=>{cu.style.cursor='pointer';cu.addEventListener(b3,e=>{e.preventDefault();e.stopPropagation();const n=parseInt(cu.getAttribute('data-guests'),10)||1;const b0=am()-(ct[key]?ct[key].guests:0);if(b0+n>ap)return;if(!ct[key]){const c=ar(unit);if(!c)return;if(!bI(key,a6(unit,c)))return;}ct[key].guests=n;cF();});});
[unit.querySelector('.service_btn-online'),unit.querySelector('.service_btn-salon')].forEach(cJ=>{if(!cJ)return;cJ.addEventListener(b3,e=>{if(typeof window.openCartDrawer!==cq)return;e.preventDefault();if(!ct[key]&&am()<ap){const c=ar(unit);if(c&&bI(key,a6(unit,c)))cF();}window.openCartDrawer();});});
const bF=unit.querySelector('.card-shop_main-btn');if(bF)bF.addEventListener(b3,e=>{
if(typeof window.openCartDrawer!==cq)return;e.preventDefault();if(!ct[key]&&am()<ap){const cu=ar(unit);if(cu&&bI(key,a6(unit,cu)))cF();}window.openCartDrawer();});const cI=unit.querySelector(aV);if(!cI)return;const cs=cI.querySelectorAll(bn);cI.addEventListener(b3,e=>{if(e.target.closest(bn))return;if(ct[key]||am()>=ap)return;const cu=ar(unit);if(!cu)return;if(!bI(key,a6(unit,cu)))return;cF();});if(cs[0])cs[0].addEventListener(b3,e=>{e.stopPropagation();if(!ct[key])return;if(ct[key].guests<=1)delete ct[key];else ct[key].guests-=1;cF();});if(cs[1])cs[1].addEventListener(b3,e=>{e.stopPropagation();if(!ct[key]||am()>=ap)return;ct[key].guests+=1;cF();});});




const aK=Array.prototype.filter.call(
document.querySelectorAll('.gift-card, .gift-detail'),card=>!card.querySelector('.gc-input, .gc-buy')
);const ae={};

const Q='.gift-card_qty-btn, .cart_qty-btn';const R='.gift-card_qty-val, .cart_qty-val';function a4(card){const t=card.querySelector('.txt-headpost, h1, h2, h3, h4');return t?t.textContent.trim():L.gift;}function a2(card){
const a=card.querySelector('a.card-link-overlay')||card.querySelector('a[href*="/gift-cards-categories"]');if(a)return a.getAttribute('href')||'';
return/\/gift-cards-categories\//.test(location.pathname)?location.pathname:'';}function bz(card){const slug=(a2(card).split('/').filter(Boolean).pop()||'')||
a4(card).toLowerCase().replace(/[^a-z0-9]+/g,'-');return'gift:' +slug;}function aL(card){const im=card.querySelector('img');return im?(im.currentSrc||im.getAttribute('src')||''):'';}

function r(card){return card.querySelector('.gift-card_amount');}function I(card){return parseFloat((card.getAttribute('data-gift-price')||'').replace(/[^\d.]/g,''))||0;}function ax(card){const cN=r(card);if(!cN)return I(card);const v=Math.round(parseFloat((cN.value||'').replace(/[^\d.]/g,''))||0);return v>=aY?v:aY;}function ag(){aK.forEach(card=>{const key=bz(card);const cz=ct[key];const qty=cz?(cz.qty||1):(ae[key]||1);bK(card,R,String(qty));const cb=card.querySelectorAll(Q)[0];if(cb)cb.classList.toggle(bp,!cz&&qty<=1);
const bQ=card.querySelector('.gift-card_add');if(bQ){bQ.classList.toggle(bO,!!cz);bK(bQ,bo,String(qty));}const cN=r(card);if(cN&&cz&&document.activeElement!==cN)cN.value=String(cz.amount);});}aK.forEach(card=>{const key=bz(card);const cN=r(card);if(cN){if(cN.type!=='number'){try{cN.type='number';}catch(e){}}cN.setAttribute('min',String(aY));cN.setAttribute('step','100');if(!cN.value)cN.value=String(I(card)||aY);cN.addEventListener('change',()=>{cN.value=String(ax(card));if(ct[key]){ct[key].amount=ax(card);cF();}});
const cw=cN.closest('form');if(cw)cw.addEventListener('submit',e=>e.preventDefault());}const cg=card.querySelectorAll(Q);if(cg[0])cg[0].addEventListener(b3,e=>{e.preventDefault();e.stopPropagation();if(ct[key]){if((ct[key].qty||1)<=1)delete ct[key];else ct[key].qty-=1;cF();}else{ae[key]=Math.max(1,(ae[key]||1)-1);ag();}});if(cg[1])cg[1].addEventListener(b3,e=>{e.preventDefault();e.stopPropagation();if(ct[key]){ct[key].qty=(ct[key].qty||1)+1;cF();}else{ae[key]=(ae[key]||1)+1;ag();}});

function bw(openAfter){const az=!!card.querySelector(R);const qty=ct[key]
?(az?(ct[key].qty||1):(ct[key].qty||1)+1)
:(ae[key]||1);

if(!bI(key,{kind:'gift',name:a4(card),amount:ax(card),qty:qty,image:aL(card),href:a2(card)}))return;cF();if(openAfter&&typeof window.openCartDrawer===cq)window.openCartDrawer();}const bQ=card.querySelector('.gift-card_add');if(bQ){
bQ.addEventListener(b3,e=>{if(e.target.closest(bn))return;e.preventDefault();e.stopPropagation();if(ct[key])return;bw(false);});const b5=bQ.querySelectorAll(bn);if(b5[0])b5[0].addEventListener(b3,e=>{e.preventDefault();e.stopPropagation();const l=ct[key];if(!l)return;if((l.qty||1)<=1)delete ct[key];else l.qty-=1;cF();});if(b5[1])b5[1].addEventListener(b3,e=>{e.preventDefault();e.stopPropagation();const l=ct[key];if(!l)return;l.qty=(l.qty||1)+1;cF();});}const by=card.querySelector('.gift-card_btn')||
card.querySelector('.gift-card_actions a:not(.gift-card_add), .gift-card_actions .w-button:not(.gift-card_add)');if(by&&by!==bQ)by.addEventListener(b3,e=>{e.preventDefault();e.stopPropagation();
if(ct[key]){if(typeof window.openCartDrawer===cq)window.openCartDrawer();return;}bw(true);});});






function aQ(cQ,sel){const el=cQ.querySelector(sel);return el?el.textContent.trim():'';}function ba(v){return parseFloat(String(v||'').replace(/[^\d.]/g,''))||0;}





function af(cQ){const bW=cQ.closest('[data-promo-branch]');const v=bW?(bW.getAttribute('data-promo-branch')||'').trim().toLowerCase():'';if(v==='any')return'';if(v==='rawai'||v==='bangtao')return v;return A(location.pathname);}


function a9(name,branch){const slug=name.toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');return'promo:' +slug+(branch==='bangtao'?'-bangtao':'');}document.querySelectorAll('.promo_row').forEach(cQ=>{const cJ=cQ.querySelector('.offer_row, .promo_row-add');if(!cJ)return;const name=aQ(cQ,'.promo_row-name');const duration=aQ(cQ,'.promo_row-time').replace(/[^\d]/g,'');const cf=ba(aQ(cQ,'.promo_row-new'));if(!name||!cf)return;const br=af(cQ);const key=a9(name,br);const cA=cQ.querySelector('a[href]');const cP=cQ.querySelector('img:not(.w-dyn-bind-empty)');function aS(){const bX=!!ct[key];cJ.classList.toggle(bO,bX);ai(cJ,!bX&&am()>=ap);}cJ.addEventListener(b3,e=>{e.preventDefault();e.stopPropagation();if(ct[key]){if(typeof window.openCartDrawer===cq)window.openCartDrawer();return;}if(am()>=ap)return;if(!bI(key,{name:name,duration:duration,base:cf,guests:1,fixed:true,branch:br,slug:cQ.getAttribute('data-promo-slug')||'',image:cP?cP.getAttribute('src'):'',href:(cA&&cA.getAttribute('href')!=='#')?cA.getAttribute('href'):''}))return;cF();if(typeof window.openCartDrawer===cq)window.openCartDrawer();});aP.push(aS);aS();});


const a1=document.querySelector('.cart_component');let bC=null,listEl=null,emptyEl=null,filledEl=null,footerEl=null,payBtn=null,by=null,termsLine=null,dateInput=null,timeChips=[],whenBlock=null,giftBlock=null,bodyEl=null,branchRow=null;

function b8(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');}function cc(n){return b8(n)+cp;}function bK(root,sel,text){const el=(root||document).querySelector(sel);if(el)el.textContent=text;}function ai(el,off){if(!el)return;el.style.opacity=off?'0.35':'';el.style.pointerEvents=off?NONE:'';}
function au(){let ah=0,giftTotal=0,fixedTotal=0;Object.keys(ct).forEach(k=>{const l=ct[k];if(bY(l))giftTotal+=bE(l);else if(bA(l))fixedTotal+=bE(l);else ah+=bE(l);});const K=Math.round(ah*(1-F));return{base:ah+giftTotal+fixedTotal,online:K+giftTotal+fixedTotal,saved:ah-K};}function bj(){const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);}






function av(cz){const h=(cz&&cz.href)||'';const s=h.split('?')[0].split('#')[0].replace(/\/+$/,'').split('/').pop();if(!s)return'';return s.split('-').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');}function D(cz,key){const n=cz.name||'';if(!/[\u0400-\u04FF\u3000-\u9FFF]/.test(n))return n;if(cz.kind==='package'){const cH=String(key||'').split(':')[1]||'';return cH?n+ ' / ' +cH.charAt(0).toUpperCase()+cH.slice(1)+ ' Package':n;}const en=av(cz);return en?n+ ' / ' +en:n;}


function aB(iso){const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];const p=String(iso||'').split('-');if(p.length!==3)return iso||'';const m=parseInt(p[1],10);return parseInt(p[2],10)+ ' ' +(M[m-1]||p[1])+ ' ' +p[0];}function ac(){const t=au();const bi=[],gifts=[],deposits=[];Object.keys(ct).forEach(k=>{const l=ct[k];if(bY(l)){
gifts.push(D(l,k)+ ' \u0e3f' +
Math.round(l.amount||0).toLocaleString('en-US')+
((l.qty||1)>1?' \u00d7 ' +l.qty:''));}else if(aN(l)){
deposits.push(D(l,k)+(l.note?' (' +l.note+ ')':'')+
((l.guests||1)>1?' \u00d7 ' +l.guests:''));}else if(l.kind==='package'){bi.push(D(l,k)+(l.note?' (' +l.note+ ')':''));}else{bi.push(D(l,k)+ ' (' +l.duration+ ' min) \u00d7 ' +l.guests);}});

const aM=gifts.length>0&&bi.length===0&&deposits.length===0;
const bG=bi.length===0;const ce=[];if(bi.length)ce.push('Treatments: ' +bi.join(', '));
if(deposits.length)ce.push(deposits.join(', '));if(gifts.length){ce.push((gifts.length>1?'Gift cards: ':'Gift card: ')+gifts.join(', '));ce.push('Type: ' +(a3.type===PHYS?'Physical':'Digital'));if(a3.name)ce.push('Recipient: ' +a3.name);}if(bG){
ce.push('Order date: ' +aB(bj()));}else{if(when.date)ce.push('Date: ' +aB(when.date));if(when.time)ce.push('Preferred time: ' +(aa[when.time]||when.time));}ce.push('Total: \u0e3f' +Math.round(t.base).toLocaleString('en-US'));ce.push('Payment: Pay at salon');if(aM){return"Hi! I'd like to buy " +(gifts.length>1?'gift cards':'a gift card')+
'. ' +ce.join(', ')+ '. Thank you!';}if(bG){return"Hi! I'd like to top up my NUA balance. " +ce.join(', ')+ '. Thank you!';}return"Hi! I'd like to book at Nua Thai Massage. " +ce.join(', ')+
'. Please confirm the exact appointment time. Thank you!';}






function C(){if(!footerEl||giftBlock)return;giftBlock=document.createElement(b4);giftBlock.className='nua-gift';const cj=document.createElement(b4);cj.className='nua-gift_title';cj.textContent=L.gift;const cm=document.createElement(b4);cm.className='nua-gift_types';[['digital',L.digital],[PHYS,L.physical]].forEach(pair=>{const b=document.createElement('button');b.type='button';b.className='nua-gift_type';b.setAttribute('data-type',pair[0]);b.textContent=pair[1];b.addEventListener(b3,()=>{a3.type=pair[0];aU(ct);W();});cm.appendChild(b);});const cx=document.createElement(b4);cx.className='nua-gift_hint';const b9=document.createElement('label');b9.className='nua-gift_label';b9.setAttribute('for','nua-gift-name');b9.textContent=L.recipient;const name=document.createElement('input');name.className='nua-gift_name';name.id='nua-gift-name';name.type='text';name.autocomplete='name';name.placeholder=L.recipientPh;name.value=a3.name;name.setAttribute('aria-required','true');name.addEventListener('input',()=>{a3.name=name.value.replace(/\s+/g,' ').replace(/^\s/,'');aU(ct);
aE();ak();});const cD=document.createElement(b4);cD.className='nua-gift_need';cD.textContent=L.nameNeeded;giftBlock.appendChild(cj);giftBlock.appendChild(cm);giftBlock.appendChild(cx);giftBlock.appendChild(b9);giftBlock.appendChild(name);giftBlock.appendChild(cD);
footerEl.insertBefore(giftBlock,footerEl.firstChild);}

function B(){if(!footerEl||termsLine)return;termsLine=document.createElement(b4);termsLine.className='nua-terms';const cA=document.createElement('a');cA.href=aq;cA.target='_blank';cA.rel='noopener';cA.textContent=L.termsLink;termsLine.appendChild(document.createTextNode(L.termsBefore));termsLine.appendChild(cA);termsLine.appendChild(document.createTextNode(L.termsAfter));footerEl.appendChild(termsLine);}function aE(){if(!giftBlock)return;const cG=U();giftBlock.style.display=cG?'':NONE;if(!cG)return;Array.prototype.forEach.call(giftBlock.querySelectorAll('.nua-gift_type'),b=>{const on=b.getAttribute('data-type')===a3.type;b.classList.toggle(bO,on);b.setAttribute('aria-pressed',on?'true':'false');});const cx=giftBlock.querySelector('.nua-gift_hint');if(cx)cx.textContent=a3.type===PHYS?L.atSalon:L.byEmail;const name=giftBlock.querySelector('.nua-gift_name');
if(name&&name!==document.activeElement)name.value=a3.name;
const cD=giftBlock.querySelector('.nua-gift_need');if(cD)cD.style.display=ay()?NONE:'';}



let a0=null,addrHome='';function J(branch){if(!a0){const box=document.querySelector('.cart_info-text');if(!box)return;a0=Array.from(box.childNodes).find(n=>n.nodeType===3&&n.textContent.trim());if(!a0)return;addrHome=a0.textContent;}a0.textContent=(branch==='bangtao'&&L.brAddr)?L.brAddr:addrHome;}function W(){if(!a1||!listEl||!bC)return;const keys=Object.keys(ct);const cL=keys.length>0;


const bg=bodyEl;const bB=bg&&bg.scrollTop;if(emptyEl)emptyEl.style.display=cL?NONE:'';if(filledEl)filledEl.style.display=cL?'':NONE;if(footerEl)footerEl.style.display=cL?'':NONE;



const aj=cL?at():null;if(aj&&listEl.parentNode){if(!branchRow){branchRow=document.createElement(b4);branchRow.className='nua-branch';listEl.parentNode.insertBefore(branchRow,listEl);}branchRow.textContent=L.brNote+as(aj);branchRow.style.display='';}else if(branchRow){branchRow.style.display=NONE;}J(aj);listEl.innerHTML='';keys.forEach(key=>{const cz=ct[key];const cQ=bC.cloneNode(true);const cM=cQ.querySelector('.cart_item-img');if(cM){if(cz.image){cM.setAttribute('src',cz.image);cM.removeAttribute('srcset');cM.removeAttribute('sizes');}else{cM.style.display=NONE;}}bK(cQ,bv,cz.name);bK(cQ,'.cart_qty-val',String(bD(cz)));if(bY(cz)){
const ci=cQ.querySelector(bu);if(ci)ci.style.display=NONE;const cd=cQ.querySelector(bt);if(cd)cd.style.display=NONE;bK(cQ,bm,L.gift);bK(cQ,bq,cc(bE(cz)));}else if(cz.kind==='package'||aN(cz)){

const b2=cQ.querySelector(bu);if(b2)b2.style.display=NONE;bK(cQ,bm,cz.note||cz.category||'');

const bT=cQ.querySelector(bm);if(bT){bT.style.textTransform=NONE;bT.style.letterSpacing='0';bT.style.fontSize='13px';bT.style.lineHeight='1.45';bT.style.opacity='0.7';}const bZ=cQ.querySelector(bt);if(bZ)bZ.style.display=NONE;bK(cQ,bq,cc(bE(cz)));}else if(bA(cz)){
bK(cQ,bu,cz.duration+L.min);bK(cQ,bm,cz.category||L.promo);const a8=cQ.querySelector(bt);if(a8)a8.style.display=NONE;bK(cQ,bq,cc(bE(cz)));}else{bK(cQ,bu,cz.duration+L.min);bK(cQ,bm,cz.category||'');const bx=bE(cz);bK(cQ,bq,cc(bx*(1-F)));bK(cQ,bt,cc(bx));}
if(cz.href){[cM,cQ.querySelector(bv)].forEach(el=>{if(!el)return;el.style.cursor='pointer';el.addEventListener(b3,()=>{location.href=cz.href;});});}const bJ=cQ.querySelectorAll('.cart_qty-btn');if(bJ[0])bJ[0].addEventListener(b3,()=>{const l=ct[key];if(!l)return;if(bD(l)<=1)delete ct[key];else if(bY(l))l.qty-=1;else l.guests-=1;cF();});if(bJ[1])bJ[1].addEventListener(b3,()=>{const l=ct[key];if(!l)return;if(bY(l)){l.qty+=1;}else{if(am()>=ap)return;l.guests+=1;}cF();});const rm=cQ.querySelector('.cart_item-remove');if(rm){rm.style.cursor='pointer';rm.addEventListener(b3,()=>{delete ct[key];cF();});}listEl.appendChild(cQ);});const t=au();

const be=a1.querySelector('.cart_save-note');if(be)be.style.display=t.saved>0?'':NONE;



['.cart_sum-discount','.cart_sum-base'].forEach(sel=>{const el=a1.querySelector(sel);const cQ=el?el.closest('.cart_summary-row'):null;if(cQ)cQ.style.display=t.saved>0?'':NONE;});bK(a1,'.cart_sum-base',cc(t.base));bK(a1,'.cart_sum-discount','−' +cc(t.saved));bK(a1,'.cart_sum-total',cc(t.online));bK(a1,'.cart_pay-sum',cc(t.online));


if(by){let bs=by.querySelector('.cart_pay-sum');if(!bs){bs=document.createElement(b4);bs.className='cart_pay-sum';by.appendChild(bs);}bs.textContent=cc(t.base);}aF();aE();ak();if(bg)bg.scrollTop=bB;}

function ak(){const cL=Object.keys(ct).length>0;
const a7=u();const ch=cL&&(!a7||(!!when.date&&!!when.time))&&ay();if(whenBlock)whenBlock.style.display=a7?'':NONE;const bS=z&&V();if(payBtn)payBtn.style.display=bS?'':NONE;if(termsLine)termsLine.style.display=bS?'':NONE;ai(payBtn,!ch);ai(by,!ch);if(by){by.setAttribute('href',ch
?'https://wa.me/' +aZ+ '?text=' +encodeURIComponent(ac())
:'#');by.setAttribute('target','_blank');by.setAttribute('rel','noopener');}}


function aJ(){if(!a1)return;const vv=window.visualViewport;const h=vv?vv.height:window.innerHeight;a1.style.setProperty('height',Math.round(h)+ 'px','important');}
function H(root){if(!root)return;Array.prototype.forEach.call(root.querySelectorAll('form'),function(cw){var ck=cw.querySelector('input[name="cf-turnstile-response"]');if(ck){var box=ck;while(box.parentNode&&box.parentNode!==cw)box=box.parentNode;if(box.parentNode===cw&&!box.querySelector('input:not([type="hidden"]), select, textarea')){cw.removeChild(box);}}cw.addEventListener('submit',function(e){e.preventDefault();});var cI=cw.closest('.w-form');if(cI)cI.classList.remove('w-form-loading','w-form-done','w-form-fail');});}if(a1){H(a1);aJ();window.addEventListener('resize',aJ);window.addEventListener('orientationchange',aJ);if(window.visualViewport){window.visualViewport.addEventListener('resize',aJ);window.visualViewport.addEventListener('scroll',aJ);}listEl=a1.querySelector('.cart_list');emptyEl=a1.querySelector('.cart_empty');filledEl=a1.querySelector('.cart_filled');footerEl=a1.querySelector('.cart_footer');C();B();payBtn=a1.querySelector('.card-shop_main-btn.cart, .cart_btn-pay');by=a1.querySelector('.cart_btn-book');dateInput=a1.querySelector(aW);whenBlock=a1.querySelector('.cart_when');timeChips=Array.from(a1.querySelectorAll('.cart_time-row .select-item_wrapper'));
bodyEl=a1.querySelector('.cart_body');if(bodyEl){if(giftBlock)bodyEl.appendChild(giftBlock);if(whenBlock)bodyEl.appendChild(whenBlock);}
if(listEl){bC=listEl.querySelector('.cart_item');if(bC)bC.remove();}

y();x();if(payBtn)payBtn.addEventListener(b3,e=>{e.preventDefault();if(!z||!V())return;if(u()&&(!when.date||!when.time))return;if(!ay())return;T();});}
window.addEventListener('storage',e=>{if(e.key===aH){ct=bb();when=bd();a3=bc();aR();}});


if(/\/payment-successful\/?$/.test(location.pathname)&&Object.keys(ct).length){ct={};cF();}y();aR();


const aw=document.querySelectorAll('.shop_filter-btn[data-filter]');const aI=document.querySelectorAll('.shop-list .w-dyn-item');function ab(cJ){const bh=(cJ.getAttribute('data-filter')||'').trim().toUpperCase();aw.forEach(b=>b.classList.remove(bO));cJ.classList.add(bO);aI.forEach(item=>{const ci=item.querySelector('.shop-card_tag');const cR=ci?ci.textContent.trim().toUpperCase():'';if(bh==='ALL'||cR.includes(bh)){item.classList.remove('is-hidden');item.style.opacity='0';item.style.transform='translateY(10px)';setTimeout(()=>{item.style.opacity='1';item.style.transform='translateY(0)';},30);}else{item.classList.add('is-hidden');}});}aw.forEach(cJ=>{cJ.style.cursor='pointer';cJ.addEventListener(b3,()=>ab(cJ));});const bR=Array.from(aw).find(b=>(b.getAttribute('data-filter')||'').toLowerCase()==='all')||aw[0];if(bR)bR.classList.add(bO);});
