/* Корзина iamnua.com.
   Это рабочая, сжатая версия — ровно та, что стояла в Footer code
   до выноса. Читаемый исходник лежит в приватном nua-site,
   файл shop-cart-script.html; сжимается скриптом minify-cart.py.
   Править здесь руками не нужно: правка пойдёт в исходник. */

document.addEventListener('DOMContentLoaded',()=>{if(window.__nuaShopInit)return;window.__nuaShopInit=true;const F=0.15;const aq=4;const a0=1000;const aI='nua_cart_v1';const cs=' ฿';const z=true;const P='https://hook.eu1.make.com/gu8q1heohu68pvhdsg38uretbwx75b7w';

const aJ={rawai:'66937680980',bangtao:'66640588881'};
const a1={rawai:'Nua Thai Massage \u2014 Rawai',bangtao:'Nua Thai Massage \u2014 Bang Tao'};const bR='is-active';const b6='click';const bp='.cart-counter_btn';const PHYS='physical';const aZ='data-duration';const ct='function';const NONE='none';const bx='.cart_item-title';const b7='div';const bv='.cart_price-old';const bu='.cart_price-new';const bq='.cart-counter_value';const aX='.cart-btn-wrapper';const aY='.cart_date-field';const bo='.cart_item-cat';const bt='is-disabled';const bw='.cart_item-tag';const aa={morning:'10:00–13:00',day:'13:00–17:00',evening:'17:00–21:00'};





const bS=(document.documentElement.lang||'en').toLowerCase().slice(0,2);const cu={en:{min:' min',gift:'Gift card',promo:'Special offer',datePh:'Select date',digital:'Digital',physical:'Physical',byEmail:'We send a PDF certificate by email.',atSalon:'Printed card, collect at either branch.',recipient:'Who is it for?',recipientPh:'Recipient name',nameNeeded:'Needed to issue the certificate.',termsBefore:'By paying you agree to the ',termsLink:'Booking, Payment & Cancellation Terms',termsAfter:'.',brNote:'Booking at: ',brRawai:'Rawai',brBangtao:'Bang Tao',brAddr:' Nua Thai Massage Bang Tao, Si Sunthon ',brAsk:'Your cart holds treatments from the other spa. Clear it and start a new order for {b}?'},ru:{min:' мин',gift:'Подарочная карта',promo:'Акция',datePh:'Выберите дату',digital:'Электронный',physical:'Пластиковый',byEmail:'Пришлём сертификат PDF на почту.',atSalon:'Печатная карта, забрать в любом салоне.',recipient:'Кому сертификат',recipientPh:'Имя получателя',nameNeeded:'Нужно, чтобы оформить сертификат.',termsBefore:'Оплачивая, вы соглашаетесь с ',termsLink:'условиями бронирования, оплаты и отмены',termsAfter:'.',brNote:'Запись в салон: ',brRawai:'Раваи',brBangtao:'Банг Тао',brAddr:' салон IAMNUA Bang Tao, Si Sunthon ',brAsk:'В корзине услуги другого салона. Очистить её и начать заказ для филиала «{b}»?'},zh:{min:' 分钟',gift:'礼品卡',promo:'特惠',datePh:'选择日期',digital:'电子卡',physical:'实体卡',byEmail:'我们会将 PDF 礼品卡发送到邮箱。',atSalon:'实体卡，可在任一门店领取。',recipient:'送给谁',recipientPh:'收礼人姓名',nameNeeded:'开具礼品卡需要填写姓名。',termsBefore:'付款即表示您同意',termsLink:'预订、付款和取消条款',termsAfter:'。',brNote:'预约门店：',brRawai:'拉威',brBangtao:'邦涛',brAddr:' IAMNUA Bang Tao 沙龙，Si Sunthon ',brAsk:'购物车中有另一家门店的项目。清空并为「{b}」开始新订单吗？'}};const L=cu[bS]||cu.en;
const ar=(bS==='en'?'':'/' +bS)+ '/terms';function bd(){try{const cy=JSON.parse(localStorage.getItem(aI)||'null');return(cy&&cy.items&&typeof cy.items==='object')?cy.items:{};}catch(e){return{};}}function bf(){try{const cy=JSON.parse(localStorage.getItem(aI)||'null');const w=cy&&cy.when;return(w&&typeof w==='object')?{date:w.date||'',time:w.time||''}:{date:'',time:''};}catch(e){return{date:'',time:''};}}

function be(){try{const cy=JSON.parse(localStorage.getItem(aI)||'null');const g=cy&&cy.gift;return(g&&typeof g==='object')
?{type:g.type===PHYS?PHYS:'digital',name:g.name||''}:{type:'digital',name:''};}catch(e){return{type:'digital',name:''};}}function aW(items){try{localStorage.setItem(aI,JSON.stringify({items:items,when:when,gift:a5}));}catch(e){}}let cw=bd();let when=bf();let a5=be();


if(!Object.keys(cw).length){when={date:'',time:''};a5={type:'digital',name:''};}


function b1(cB){return!!cB&&cB.kind==='gift';}

function aP(cB){return!!cB&&cB.kind==='deposit';}
function bB(cB){return!!cB&&cB.fixed===true;}function bF(cB){return b1(cB)?(cB.qty||1):(cB.guests||1);}function bG(cB){return b1(cB)?(cB.amount||0)*(cB.qty||1)
:(cB.base||0)*(cB.guests||1);}function u(){return Object.keys(cw).some(k=>!b1(cw[k])&&!aP(cw[k]));}function U(){return Object.keys(cw).some(k=>b1(cw[k]));}









const j='custom-amount-gift-card';const ap={'gift:custom-amount':j,'gift:golden-resonance':'golden-resonance-therapy-gift-card-special-edition'};
function Y(href){const cH=String(href||'').split(/[?#]/)[0].replace(/\/+$/,'');const ch=cH.split('/');return ch.length>1?ch[ch.length-1]:'';}



















const ao='nua_branch';function A(p){return/-bangtao(\/|$)/.test(String(p||''))?'bangtao':'rawai';}function aC(key,cB){if(cB&&cB.branch)return cB.branch;if(b1(cB)||aP(cB))return null;const href=cB&&cB.href;if(key.indexOf('package:')===0){return A(key.slice(8))==='bangtao'?'bangtao':A(href);}
if(key.indexOf('promo:')===0)return null;return A(Y(href));}
function au(){const keys=Object.keys(cw);for(let i=0;i<keys.length;i++){const b=aC(keys[i],cw[keys[i]]);if(b)return b;}return null;}function O(){try{return localStorage.getItem(ao)||'';}catch(e){return'';}}function at(b){return b==='bangtao'?L.brBangtao:L.brRawai;}


function af(){return au()||O()||'rawai';}function bQ(){return aJ[af()]||aJ.rawai;}


function bK(key,cB){const b=aC(key,cB);const cN=au();if(b&&cN&&b!==cN){if(!window.confirm(L.brAsk.replace('{b}',at(b))))return false;Object.keys(cw).forEach(k=>{delete cw[k];});}cw[key]=cB;return true;}function aQ(key,cB){if(key.indexOf('package:')===0){return{kind:'package',slug:key.slice(8),qty:1};}if(b1(cB)){const slug=ap[key]||Y(cB.href);const cR={kind:'gift',slug:slug,qty:cB.qty||1};if(slug===j)cR.amount=cB.amount||0;return cR;}if(key.indexOf('deposit:')===0){return{kind:'deposit',slug:key.slice(8),qty:cB.guests||1};}if(key.indexOf('promo:')===0){return{kind:'promo',slug:cB.slug||'',qty:1};}return{kind:'service',slug:Y(cB.href),duration:parseInt(cB.duration,10)||0,guests:cB.guests||1};}function aB(){return Object.keys(cw).map(k=>aQ(k,cw[k]));}


function V(){const cd=aB();return cd.length>0&&cd.every(l=>
!!l.slug&&(l.kind!=='service'||l.duration>0));}function q(){return{locale:bS,branch:af(),when:{date:when.date||'',time:when.time||''},gift:{type:a5.type||'digital',name:a5.name||''},items:aB()};}


function T(){const cz=document.createElement('form');cz.method='POST';cz.action=P;cz.style.display=NONE;const ca=document.createElement('input');ca.type='hidden';ca.name='payload';ca.value=JSON.stringify(q());cz.appendChild(ca);document.body.appendChild(cz);cz.submit();}
function az(){return!U()||!!String(a5.name||'').trim();}
function an(){return Object.keys(cw).reduce((n,k)=>
n+(b1(cw[k])||aP(cw[k])?0:(cw[k].guests||0)),0);}
function aH(){return Object.keys(cw).reduce((n,k)=>n+bF(cw[k]),0);}


const cq=document.querySelectorAll('.shop_card, .service_info');function bN(unit){return unit.querySelector('.txt-headpost, h1')||document.querySelector('h1');}function bn(unit){const t=bN(unit);return t?t.textContent.trim():'';}





function bP(unit){const slug=bn(unit).toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');return slug+(A(bm(unit))==='bangtao'?'-bangtao':'');}function b9(unit){return Array.from(unit.querySelectorAll('.select-item_wrapper')).filter(b=>
window.getComputedStyle(b).display!==NONE&&parseFloat(b.getAttribute('data-price'))
);}function as(unit){return b9(unit).find(b=>b.classList.contains(bR))||null;}function ad(unit){const cE=b9(unit);return cE.find(b=>b.getAttribute(aZ)==='60')||cE[0]||null;}function N(unit,cx){unit.querySelectorAll('.select-item_wrapper[data-price]').forEach(b=>b.classList.remove(bR));if(cx)cx.classList.add(bR);}





function aV(unit){const cP=unit.querySelector('.shop_card-image')||
document.querySelector('.service_gallery-main img, .service_gallery img');return cP?(cP.currentSrc||cP.getAttribute('src')||''):'';}function Z(unit){const t=unit.querySelector('.shop-card_tag, .service_tag');return t?t.textContent.trim():'';}function bm(unit){const box=unit.closest('.w-dyn-item')||unit.parentElement;const a=box?box.querySelector('a.card-link-overlay'):null;if(a)return a.getAttribute('href')||'';


return/\/services\//.test(location.pathname)?location.pathname:'';}function a8(unit,cx){return{name:bn(unit),duration:cx.getAttribute(aZ),base:parseFloat(cx.getAttribute('data-price')),guests:1,image:aV(unit),category:Z(unit),href:bm(unit)};}function aE(unit){const cB=cw[bP(unit)];const cx=as(unit);const base=cx?parseFloat(cx.getAttribute('data-price')):0;const guests=cB?cB.guests:1;const bJ=unit.querySelector('.price');const cg=unit.querySelector('.old-price');if(base){if(bJ)bJ.textContent=cb(base*(1-F)*guests)+cs;if(cg)cg.textContent=cb(base*guests)+cs;}
const bX=unit.querySelector('.service_price-full');if(base&&bX)bX.textContent=cb(base*guests)+cs;
const bY=unit.querySelectorAll('[data-guests]');if(bY.length){const b3=an()-(cB?cB.guests:0);bY.forEach(c=>{const n=parseInt(c.getAttribute('data-guests'),10)||1;c.classList.toggle(bR,n===guests);c.classList.toggle(bt,b3+n>aq);});}const cL=unit.querySelector(aX);if(!cL)return;const co=an();cL.classList.toggle(bR,!!cB);cL.classList.toggle(bt,!cB&&co>=aq);const cr=cL.querySelector(bq);if(cr)cr.textContent=guests;const cv=cL.querySelectorAll(bp);if(cv[1])cv[1].classList.toggle(bt,co>=aq);}
function X(){const co=aH();document.querySelectorAll('.cart-stat').forEach(el=>{el.classList.toggle('has-items',co>0);const v=el.querySelector('.cart-stat_value');if(v)v.textContent=co;});}


function G(){return Array.from(document.querySelectorAll(aY));}function S(){return Array.from(document.querySelectorAll('[data-time]'));}function aG(){G().forEach(cQ=>{


if(cQ.value!==(when.date||'')){cQ.value=when.date||'';cQ.dispatchEvent(new Event('input'));}});S().forEach(c=>
c.classList.toggle(bR,c.getAttribute('data-time')===when.time));E();}






const am=[];function x(){document.querySelectorAll('.cart_time-select').forEach(box=>{if(box.dataset.nuaWired)return;box.dataset.nuaWired='1';const value=box.querySelector('.cart_time-value');am.push({box:box,value:value,placeholder:value?value.textContent.trim():''});const bO=box.querySelector('.cart_time-trigger');if(bO){bO.style.cursor='pointer';bO.addEventListener(b6,e=>{e.preventDefault();e.stopPropagation();box.classList.toggle('is-open');});}});if(!document.body.dataset.nuaTimeWired){document.body.dataset.nuaTimeWired='1';document.addEventListener(b6,e=>{am.forEach(t=>{if(!t.box.contains(e.target))t.box.classList.remove('is-open');});});document.addEventListener('keydown',e=>{if(e.key==='Escape')o();});}}function o(){am.forEach(t=>t.box.classList.remove('is-open'));}function E(){if(!am.length)return;const cx=S().find(c=>c.getAttribute('data-time')===when.time);const cc=cx?cx.textContent.trim():null;am.forEach(t=>{if(t.value)t.value.textContent=cc||t.placeholder;

const cC=t.box.querySelector('.cart_time-icon');if(cC)cC.style.display=cc?NONE:'';});}function y(){G().forEach(cQ=>{if(cQ.dataset.nuaWired)return;cQ.dataset.nuaWired='1';
if(cQ.type!=='date'){try{cQ.type='date';}catch(e){}}cQ.addEventListener('change',()=>{when.date=cQ.value;bh();});


cQ.addEventListener(b6,()=>{try{cQ.showPicker();}catch(e){}});

const box=cQ.closest('.cart_date-form');if(box){box.setAttribute('data-ph',L.datePh);const cF=()=>box.classList.toggle('has-date',!!cQ.value);cQ.addEventListener('change',cF);cQ.addEventListener('input',cF);cF();}const cz=cQ.closest('form');if(cz)cz.addEventListener('submit',e=>e.preventDefault());});S().forEach(cx=>{if(cx.dataset.nuaWired)return;cx.dataset.nuaWired='1';cx.style.cursor='pointer';cx.addEventListener(b6,e=>{e.preventDefault();e.stopPropagation();when.time=cx.getAttribute('data-time')||'';o();bh();});});}function aT(){cq.forEach(aE);X();ah();W();aG();nuaSyncMin();aR.forEach(f=>f());}const aR=[];let a7=Object.keys(cw).length>0;

function bh(){aW(cw);aG();al();}function cI(){const cO=Object.keys(cw).length>0;



if(a7&&!cO){when.date='';when.time='';a5.type='digital';a5.name='';}a7=cO;aW(cw);aT();}


window.nuaAddLine=function(key,cB,open){if(!key||!cB)return;if(!bK(key,cB))return;cI();if(open&&typeof window.openCartDrawer===ct)window.openCartDrawer();};


cq.forEach(unit=>{const key=bP(unit);const cB=cw[key];
const b4=cB&&b9(unit).find(b=>b.getAttribute(aZ)===String(cB.duration));N(unit,b4||ad(unit));unit.querySelectorAll('.select-item_wrapper').forEach(cx=>{cx.addEventListener(b6,e=>{e.preventDefault();const base=parseFloat(cx.getAttribute('data-price'));if(!base)return;N(unit,cx);if(cw[key]){cw[key].duration=cx.getAttribute(aZ);cw[key].base=base;cI();}else{aE(unit);}});});
unit.querySelectorAll('[data-guests]').forEach(cx=>{cx.style.cursor='pointer';cx.addEventListener(b6,e=>{e.preventDefault();e.stopPropagation();const n=parseInt(cx.getAttribute('data-guests'),10)||1;const b3=an()-(cw[key]?cw[key].guests:0);if(b3+n>aq)return;if(!cw[key]){const c=as(unit);if(!c)return;if(!bK(key,a8(unit,c)))return;}cw[key].guests=n;cI();});});
[unit.querySelector('.service_btn-online'),unit.querySelector('.service_btn-salon')].forEach(cM=>{if(!cM)return;cM.addEventListener(b6,e=>{if(typeof window.openCartDrawer!==ct)return;e.preventDefault();if(!cw[key]&&an()<aq){const c=as(unit);if(c&&bK(key,a8(unit,c)))cI();}window.openCartDrawer();});});
const bH=unit.querySelector('.card-shop_main-btn');if(bH)bH.addEventListener(b6,e=>{
if(typeof window.openCartDrawer!==ct)return;e.preventDefault();if(!cw[key]&&an()<aq){const cx=as(unit);if(cx&&bK(key,a8(unit,cx)))cI();}window.openCartDrawer();});const cL=unit.querySelector(aX);if(!cL)return;const cv=cL.querySelectorAll(bp);cL.addEventListener(b6,e=>{if(e.target.closest(bp))return;if(cw[key]||an()>=aq)return;const cx=as(unit);if(!cx)return;if(!bK(key,a8(unit,cx)))return;cI();});if(cv[0])cv[0].addEventListener(b6,e=>{e.stopPropagation();if(!cw[key])return;if(cw[key].guests<=1)delete cw[key];else cw[key].guests-=1;cI();});if(cv[1])cv[1].addEventListener(b6,e=>{e.stopPropagation();if(!cw[key]||an()>=aq)return;cw[key].guests+=1;cI();});});




const aM=Array.prototype.filter.call(
document.querySelectorAll('.gift-card, .gift-detail'),card=>!card.querySelector('.gc-input, .gc-buy')
);const ae={};

const Q='.gift-card_qty-btn, .cart_qty-btn';const R='.gift-card_qty-val, .cart_qty-val';function a6(card){const t=card.querySelector('.txt-headpost, h1, h2, h3, h4');return t?t.textContent.trim():L.gift;}function a4(card){
const a=card.querySelector('a.card-link-overlay')||card.querySelector('a[href*="/gift-cards-categories"]');if(a)return a.getAttribute('href')||'';
return/\/gift-cards-categories\//.test(location.pathname)?location.pathname:'';}function bC(card){const slug=(a4(card).split('/').filter(Boolean).pop()||'')||
a6(card).toLowerCase().replace(/[^a-z0-9]+/g,'-');return'gift:' +slug;}function aN(card){const im=card.querySelector('img');return im?(im.currentSrc||im.getAttribute('src')||''):'';}

function r(card){return card.querySelector('.gift-card_amount');}function I(card){return parseFloat((card.getAttribute('data-gift-price')||'').replace(/[^\d.]/g,''))||0;}function ay(card){const cQ=r(card);if(!cQ)return I(card);const v=Math.round(parseFloat((cQ.value||'').replace(/[^\d.]/g,''))||0);return v>=a0?v:a0;}function ah(){aM.forEach(card=>{const key=bC(card);const cB=cw[key];const qty=cB?(cB.qty||1):(ae[key]||1);bM(card,R,String(qty));const ce=card.querySelectorAll(Q)[0];if(ce)ce.classList.toggle(bt,!cB&&qty<=1);
const bT=card.querySelector('.gift-card_add');if(bT){bT.classList.toggle(bR,!!cB);bM(bT,bq,String(qty));}const cQ=r(card);if(cQ&&cB&&document.activeElement!==cQ)cQ.value=String(cB.amount);});}aM.forEach(card=>{const key=bC(card);const cQ=r(card);if(cQ){if(cQ.type!=='number'){try{cQ.type='number';}catch(e){}}cQ.setAttribute('min',String(a0));cQ.setAttribute('step','100');if(!cQ.value)cQ.value=String(I(card)||a0);cQ.addEventListener('change',()=>{cQ.value=String(ay(card));if(cw[key]){cw[key].amount=ay(card);cI();}});
const cz=cQ.closest('form');if(cz)cz.addEventListener('submit',e=>e.preventDefault());}const cj=card.querySelectorAll(Q);if(cj[0])cj[0].addEventListener(b6,e=>{e.preventDefault();e.stopPropagation();if(cw[key]){if((cw[key].qty||1)<=1)delete cw[key];else cw[key].qty-=1;cI();}else{ae[key]=Math.max(1,(ae[key]||1)-1);ah();}});if(cj[1])cj[1].addEventListener(b6,e=>{e.preventDefault();e.stopPropagation();if(cw[key]){cw[key].qty=(cw[key].qty||1)+1;cI();}else{ae[key]=(ae[key]||1)+1;ah();}});

function by(openAfter){const aA=!!card.querySelector(R);const qty=cw[key]
?(aA?(cw[key].qty||1):(cw[key].qty||1)+1)
:(ae[key]||1);

if(!bK(key,{kind:'gift',name:a6(card),amount:ay(card),qty:qty,image:aN(card),href:a4(card)}))return;cI();if(openAfter&&typeof window.openCartDrawer===ct)window.openCartDrawer();}const bT=card.querySelector('.gift-card_add');if(bT){
bT.addEventListener(b6,e=>{if(e.target.closest(bp))return;e.preventDefault();e.stopPropagation();if(cw[key])return;by(false);});const b8=bT.querySelectorAll(bp);if(b8[0])b8[0].addEventListener(b6,e=>{e.preventDefault();e.stopPropagation();const l=cw[key];if(!l)return;if((l.qty||1)<=1)delete cw[key];else l.qty-=1;cI();});if(b8[1])b8[1].addEventListener(b6,e=>{e.preventDefault();e.stopPropagation();const l=cw[key];if(!l)return;l.qty=(l.qty||1)+1;cI();});}const bA=card.querySelector('.gift-card_btn')||
card.querySelector('.gift-card_actions a:not(.gift-card_add), .gift-card_actions .w-button:not(.gift-card_add)');if(bA&&bA!==bT)bA.addEventListener(b6,e=>{e.preventDefault();e.stopPropagation();
if(cw[key]){if(typeof window.openCartDrawer===ct)window.openCartDrawer();return;}by(true);});});






function aS(cT,sel){const el=cT.querySelector(sel);return el?el.textContent.trim():'';}function bc(v){return parseFloat(String(v||'').replace(/[^\d.]/g,''))||0;}





function ag(cT){const bZ=cT.closest('[data-promo-branch]');const v=bZ?(bZ.getAttribute('data-promo-branch')||'').trim().toLowerCase():'';if(v==='any')return'';if(v==='rawai'||v==='bangtao')return v;return A(location.pathname);}


function bb(name,branch){const slug=name.toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');return'promo:' +slug+(branch==='bangtao'?'-bangtao':'');}document.querySelectorAll('.promo_row').forEach(cT=>{const cM=cT.querySelector('.offer_row, .promo_row-add');if(!cM)return;const name=aS(cT,'.promo_row-name');const duration=aS(cT,'.promo_row-time').replace(/[^\d]/g,'');const ci=bc(aS(cT,'.promo_row-new'));if(!name||!ci)return;const br=ag(cT);const key=bb(name,br);const cD=cT.querySelector('a[href]');const cS=cT.querySelector('img:not(.w-dyn-bind-empty)');function aU(){const b0=!!cw[key];cM.classList.toggle(bR,b0);aj(cM,!b0&&an()>=aq);}cM.addEventListener(b6,e=>{e.preventDefault();e.stopPropagation();if(cw[key]){if(typeof window.openCartDrawer===ct)window.openCartDrawer();return;}if(an()>=aq)return;if(!bK(key,{name:name,duration:duration,base:ci,guests:1,fixed:true,branch:br,slug:cT.getAttribute('data-promo-slug')||'',image:cS?cS.getAttribute('src'):'',href:(cD&&cD.getAttribute('href')!=='#')?cD.getAttribute('href'):''}))return;cI();if(typeof window.openCartDrawer===ct)window.openCartDrawer();});aR.push(aU);aU();});


const a3=document.querySelector('.cart_component');let bD=null,listEl=null,emptyEl=null,filledEl=null,footerEl=null,payBtn=null,bA=null,termsLine=null,dateInput=null,timeChips=[],whenBlock=null,giftBlock=null,bodyEl=null,branchRow=null;

function cb(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');}function cf(n){return cb(n)+cs;}function bM(root,sel,text){const el=(root||document).querySelector(sel);if(el)el.textContent=text;}function aj(el,off){if(!el)return;el.style.opacity=off?'0.35':'';el.style.pointerEvents=off?NONE:'';}
function av(){let ai=0,giftTotal=0,fixedTotal=0;Object.keys(cw).forEach(k=>{const l=cw[k];if(b1(l))giftTotal+=bG(l);else if(bB(l))fixedTotal+=bG(l);else ai+=bG(l);});const K=Math.round(ai*(1-F));return{base:ai+giftTotal+fixedTotal,online:K+giftTotal+fixedTotal,saved:ai-K};}function bl(){const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);}function nuaOpenDate(){return (typeof window.NUA_BANGTAO_OPEN==='string'&&window.NUA_BANGTAO_OPEN)||'2026-12-19';}function nuaMinDate(){const t=bl();return (au()==='bangtao'&&t<nuaOpenDate())?nuaOpenDate():t;}function nuaSyncMin(){const m=nuaMinDate();G().forEach(cQ=>{cQ.setAttribute('min',m);if(when.date&&when.date<m){when.date='';cQ.value='';try{aW(cw);}catch(e){}}});}






function aw(cB){const h=(cB&&cB.href)||'';const s=h.split('?')[0].split('#')[0].replace(/\/+$/,'').split('/').pop();if(!s)return'';return s.split('-').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');}function D(cB,key){const n=cB.name||'';if(!/[\u0400-\u04FF\u3000-\u9FFF]/.test(n))return n;if(cB.kind==='package'){const cK=String(key||'').split(':')[1]||'';return cK?n+ ' / ' +cK.charAt(0).toUpperCase()+cK.slice(1)+ ' Package':n;}const en=aw(cB);return en?n+ ' / ' +en:n;}


function aD(iso){const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];const p=String(iso||'').split('-');if(p.length!==3)return iso||'';const m=parseInt(p[1],10);return parseInt(p[2],10)+ ' ' +(M[m-1]||p[1])+ ' ' +p[0];}function ac(){const t=av();const bk=[],gifts=[],deposits=[];Object.keys(cw).forEach(k=>{const l=cw[k];if(b1(l)){
gifts.push(D(l,k)+ ' \u0e3f' +
Math.round(l.amount||0).toLocaleString('en-US')+
((l.qty||1)>1?' \u00d7 ' +l.qty:''));}else if(aP(l)){
deposits.push(D(l,k)+(l.note?' (' +l.note+ ')':'')+
((l.guests||1)>1?' \u00d7 ' +l.guests:''));}else if(l.kind==='package'){bk.push(D(l,k)+(l.note?' (' +l.note+ ')':''));}else{bk.push(D(l,k)+ ' (' +l.duration+ ' min) \u00d7 ' +l.guests);}});

const aO=gifts.length>0&&bk.length===0&&deposits.length===0;
const bI=bk.length===0;const ch=[];if(bk.length)ch.push('Treatments: ' +bk.join(', '));
if(deposits.length)ch.push(deposits.join(', '));if(gifts.length){ch.push((gifts.length>1?'Gift cards: ':'Gift card: ')+gifts.join(', '));ch.push('Type: ' +(a5.type===PHYS?'Physical':'Digital'));if(a5.name)ch.push('Recipient: ' +a5.name);}if(bI){
ch.push('Order date: ' +aD(bl()));}else{if(when.date)ch.push('Date: ' +aD(when.date));if(when.time)ch.push('Preferred time: ' +(aa[when.time]||when.time));}ch.push('Total: \u0e3f' +Math.round(t.base).toLocaleString('en-US'));ch.push('Payment: Pay at salon');if(aO){return"Hi! I'd like to buy " +(gifts.length>1?'gift cards':'a gift card')+
'. ' +ch.join(', ')+ '. Thank you!';}if(bI){return"Hi! I'd like to top up my NUA balance. " +ch.join(', ')+ '. Thank you!';}return"Hi! I'd like to book at " +a1[af()]+ '. ' +ch.join(', ')+
'. Please confirm the exact appointment time. Thank you!';}






function C(){if(!footerEl||giftBlock)return;giftBlock=document.createElement(b7);giftBlock.className='nua-gift';const cm=document.createElement(b7);cm.className='nua-gift_title';cm.textContent=L.gift;const cp=document.createElement(b7);cp.className='nua-gift_types';[['digital',L.digital],[PHYS,L.physical]].forEach(pair=>{const b=document.createElement('button');b.type='button';b.className='nua-gift_type';b.setAttribute('data-type',pair[0]);b.textContent=pair[1];b.addEventListener(b6,()=>{a5.type=pair[0];aW(cw);W();});cp.appendChild(b);});const cA=document.createElement(b7);cA.className='nua-gift_hint';const cc=document.createElement('label');cc.className='nua-gift_label';cc.setAttribute('for','nua-gift-name');cc.textContent=L.recipient;const name=document.createElement('input');name.className='nua-gift_name';name.id='nua-gift-name';name.type='text';name.autocomplete='name';name.placeholder=L.recipientPh;name.value=a5.name;name.setAttribute('aria-required','true');name.addEventListener('input',()=>{a5.name=name.value.replace(/\s+/g,' ').replace(/^\s/,'');aW(cw);
aF();al();});const cG=document.createElement(b7);cG.className='nua-gift_need';cG.textContent=L.nameNeeded;giftBlock.appendChild(cm);giftBlock.appendChild(cp);giftBlock.appendChild(cA);giftBlock.appendChild(cc);giftBlock.appendChild(name);giftBlock.appendChild(cG);
footerEl.insertBefore(giftBlock,footerEl.firstChild);}

function B(){if(!footerEl||termsLine)return;termsLine=document.createElement(b7);termsLine.className='nua-terms';const cD=document.createElement('a');cD.href=ar;cD.target='_blank';cD.rel='noopener';cD.textContent=L.termsLink;termsLine.appendChild(document.createTextNode(L.termsBefore));termsLine.appendChild(cD);termsLine.appendChild(document.createTextNode(L.termsAfter));footerEl.appendChild(termsLine);}function aF(){if(!giftBlock)return;const cJ=U();giftBlock.style.display=cJ?'':NONE;if(!cJ)return;Array.prototype.forEach.call(giftBlock.querySelectorAll('.nua-gift_type'),b=>{const on=b.getAttribute('data-type')===a5.type;b.classList.toggle(bR,on);b.setAttribute('aria-pressed',on?'true':'false');});const cA=giftBlock.querySelector('.nua-gift_hint');if(cA)cA.textContent=a5.type===PHYS?L.atSalon:L.byEmail;const name=giftBlock.querySelector('.nua-gift_name');
if(name&&name!==document.activeElement)name.value=a5.name;
const cG=giftBlock.querySelector('.nua-gift_need');if(cG)cG.style.display=az()?NONE:'';}



let a2=null,addrHome='';function J(branch){if(!a2){const box=document.querySelector('.cart_info-text');if(!box)return;a2=Array.from(box.childNodes).find(n=>n.nodeType===3&&n.textContent.trim());if(!a2)return;addrHome=a2.textContent;}a2.textContent=(branch==='bangtao'&&L.brAddr)?L.brAddr:addrHome;}function W(){if(!a3||!listEl||!bD)return;const keys=Object.keys(cw);const cO=keys.length>0;


const bi=bodyEl;const bE=bi&&bi.scrollTop;if(emptyEl)emptyEl.style.display=cO?NONE:'';if(filledEl)filledEl.style.display=cO?'':NONE;if(footerEl)footerEl.style.display=cO?'':NONE;



const ak=cO?au():null;if(ak&&listEl.parentNode){if(!branchRow){branchRow=document.createElement(b7);branchRow.className='nua-branch';listEl.parentNode.insertBefore(branchRow,listEl);}branchRow.textContent=L.brNote+at(ak);branchRow.style.display='';}else if(branchRow){branchRow.style.display=NONE;}J(ak);listEl.innerHTML='';keys.forEach(key=>{const cB=cw[key];const cT=bD.cloneNode(true);const cP=cT.querySelector('.cart_item-img');if(cP){if(cB.image){cP.setAttribute('src',cB.image);cP.removeAttribute('srcset');cP.removeAttribute('sizes');}else{cP.style.display=NONE;}}bM(cT,bx,cB.name);bM(cT,'.cart_qty-val',String(bF(cB)));if(b1(cB)){
const cl=cT.querySelector(bw);if(cl)cl.style.display=NONE;const cg=cT.querySelector(bv);if(cg)cg.style.display=NONE;bM(cT,bo,L.gift);bM(cT,bu,cf(bG(cB)));}else if(cB.kind==='package'||aP(cB)){

const b5=cT.querySelector(bw);if(b5)b5.style.display=NONE;bM(cT,bo,cB.note||cB.category||'');

const bW=cT.querySelector(bo);if(bW){bW.style.textTransform=NONE;bW.style.letterSpacing='0';bW.style.fontSize='13px';bW.style.lineHeight='1.45';bW.style.opacity='0.7';}const b2=cT.querySelector(bv);if(b2)b2.style.display=NONE;bM(cT,bu,cf(bG(cB)));}else if(bB(cB)){
bM(cT,bw,cB.duration+L.min);bM(cT,bo,cB.category||L.promo);const ba=cT.querySelector(bv);if(ba)ba.style.display=NONE;bM(cT,bu,cf(bG(cB)));}else{bM(cT,bw,cB.duration+L.min);bM(cT,bo,cB.category||'');const bz=bG(cB);bM(cT,bu,cf(bz*(1-F)));bM(cT,bv,cf(bz));}
if(cB.href){[cP,cT.querySelector(bx)].forEach(el=>{if(!el)return;el.style.cursor='pointer';el.addEventListener(b6,()=>{location.href=cB.href;});});}const bL=cT.querySelectorAll('.cart_qty-btn');if(bL[0])bL[0].addEventListener(b6,()=>{const l=cw[key];if(!l)return;if(bF(l)<=1)delete cw[key];else if(b1(l))l.qty-=1;else l.guests-=1;cI();});if(bL[1])bL[1].addEventListener(b6,()=>{const l=cw[key];if(!l)return;if(b1(l)){l.qty+=1;}else{if(an()>=aq)return;l.guests+=1;}cI();});const rm=cT.querySelector('.cart_item-remove');if(rm){rm.style.cursor='pointer';rm.addEventListener(b6,()=>{delete cw[key];cI();});}listEl.appendChild(cT);});const t=av();

const bg=a3.querySelector('.cart_save-note');if(bg)bg.style.display=t.saved>0?'':NONE;



['.cart_sum-discount','.cart_sum-base'].forEach(sel=>{const el=a3.querySelector(sel);const cT=el?el.closest('.cart_summary-row'):null;if(cT)cT.style.display=t.saved>0?'':NONE;});bM(a3,'.cart_sum-base',cf(t.base));bM(a3,'.cart_sum-discount','−' +cf(t.saved));bM(a3,'.cart_sum-total',cf(t.online));bM(a3,'.cart_pay-sum',cf(t.online));


if(bA){let bs=bA.querySelector('.cart_pay-sum');if(!bs){bs=document.createElement(b7);bs.className='cart_pay-sum';bA.appendChild(bs);}bs.textContent=cf(t.base);}aG();aF();al();if(bi)bi.scrollTop=bE;}

function al(){const cO=Object.keys(cw).length>0;
const a9=u();const ck=cO&&(!a9||(!!when.date&&!!when.time))&&az();if(whenBlock)whenBlock.style.display=a9?'':NONE;const bV=z&&V();if(payBtn)payBtn.style.display=bV?'':NONE;if(termsLine)termsLine.style.display=bV?'':NONE;aj(payBtn,!ck);aj(bA,!ck);if(bA){bA.setAttribute('href',ck
?'https://wa.me/' +bQ()+ '?text=' +encodeURIComponent(ac())
:'#');bA.setAttribute('target','_blank');bA.setAttribute('rel','noopener');}}


function aL(){if(!a3)return;const vv=window.visualViewport;const h=vv?vv.height:window.innerHeight;a3.style.setProperty('height',Math.round(h)+ 'px','important');}
function H(root){if(!root)return;Array.prototype.forEach.call(root.querySelectorAll('form'),function(cz){var cn=cz.querySelector('input[name="cf-turnstile-response"]');if(cn){var box=cn;while(box.parentNode&&box.parentNode!==cz)box=box.parentNode;if(box.parentNode===cz&&!box.querySelector('input:not([type="hidden"]), select, textarea')){cz.removeChild(box);}}cz.addEventListener('submit',function(e){e.preventDefault();});var cL=cz.closest('.w-form');if(cL)cL.classList.remove('w-form-loading','w-form-done','w-form-fail');});}if(a3){H(a3);aL();window.addEventListener('resize',aL);window.addEventListener('orientationchange',aL);if(window.visualViewport){window.visualViewport.addEventListener('resize',aL);window.visualViewport.addEventListener('scroll',aL);}listEl=a3.querySelector('.cart_list');emptyEl=a3.querySelector('.cart_empty');filledEl=a3.querySelector('.cart_filled');footerEl=a3.querySelector('.cart_footer');C();B();payBtn=a3.querySelector('.card-shop_main-btn.cart, .cart_btn-pay');bA=a3.querySelector('.cart_btn-book');dateInput=a3.querySelector(aY);whenBlock=a3.querySelector('.cart_when');timeChips=Array.from(a3.querySelectorAll('.cart_time-row .select-item_wrapper'));
bodyEl=a3.querySelector('.cart_body');if(bodyEl){if(giftBlock)bodyEl.appendChild(giftBlock);if(whenBlock)bodyEl.appendChild(whenBlock);}
if(listEl){bD=listEl.querySelector('.cart_item');if(bD)bD.remove();}

y();x();if(payBtn)payBtn.addEventListener(b6,e=>{e.preventDefault();if(!z||!V())return;if(u()&&(!when.date||!when.time))return;if(!az())return;T();});}
window.addEventListener('storage',e=>{if(e.key===aI){cw=bd();when=bf();a5=be();aT();}});


if(/\/payment-successful\/?$/.test(location.pathname)&&Object.keys(cw).length){cw={};cI();}y();aT();


const ax=document.querySelectorAll('.shop_filter-btn[data-filter]');const aK=document.querySelectorAll('.shop-list .w-dyn-item');function ab(cM){const bj=(cM.getAttribute('data-filter')||'').trim().toUpperCase();ax.forEach(b=>b.classList.remove(bR));cM.classList.add(bR);aK.forEach(item=>{const cl=item.querySelector('.shop-card_tag');const cU=cl?cl.textContent.trim().toUpperCase():'';if(bj==='ALL'||cU.includes(bj)){item.classList.remove('is-hidden');item.style.opacity='0';item.style.transform='translateY(10px)';setTimeout(()=>{item.style.opacity='1';item.style.transform='translateY(0)';},30);}else{item.classList.add('is-hidden');}});}ax.forEach(cM=>{cM.style.cursor='pointer';cM.addEventListener(b6,()=>ab(cM));});const bU=Array.from(ax).find(b=>(b.getAttribute('data-filter')||'').toLowerCase()==='all')||ax[0];if(bU)bU.classList.add(bR);});
