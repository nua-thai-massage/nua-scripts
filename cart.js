/* Корзина iamnua.com.
   Это рабочая, сжатая версия — ровно та, что стояла в Footer code
   до выноса. Читаемый исходник лежит в приватном nua-site,
   файл shop-cart-script.html; сжимается скриптом minify-cart.py.
   Править здесь руками не нужно: правка пойдёт в исходник. */

document.addEventListener('DOMContentLoaded',()=>{if(window.__nuaShopInit)return;window.__nuaShopInit=true;const DISCOUNT_RATE=0.15;


const j=['bangtao'];function bR(branch){return j.indexOf(branch)===-1?DISCOUNT_RATE:0;}




function o(){if(bR(B(location.pathname)))return;const b1=document.querySelector('.shop_banner-sale');if(b1)b1.style.display=NONE;const cL=document.querySelector('.side-info-row img[src*="discount"]');const c4=cL?cL.closest('.side-info-row'):null;if(c4)c4.style.display=NONE;}const at=4;const a4=1000;const aM='nua_cart_v1';const cB=' ฿';const C=true;const Q='https://hook.eu1.make.com/gu8q1heohu68pvhdsg38uretbwx75b7w';

const aN={rawai:'66937680980',bangtao:'66640588881'};
const a5={rawai:'Nua Thai Massage \u2014 Rawai',bangtao:'Nua Thai Massage \u2014 Bang Tao'};const bX='is-active';const cf='click';const bv='.cart-counter_btn';const PHYS='physical';const a3='data-duration';const cD='function';const NONE='none';const bC='.cart_item-title';const cg='div';const bz='.cart_price-old';const by='.cart_price-new';const bw='.cart-counter_value';const a1='.cart-btn-wrapper';const a2='.cart_date-field';const bu='.cart_item-cat';const bx='is-disabled';const bA='.cart_item-tag';const ab={morning:'10:00–13:00',day:'13:00–17:00',evening:'17:00–21:00'};





const bY=(document.documentElement.lang||'en').toLowerCase().slice(0,2);const cE={en:{min:' min',gift:'Gift card',promo:'Special offer',datePh:'Select date',digital:'Digital',physical:'Physical',byEmail:'We send a PDF certificate by email.',atSalon:'Printed card, collect at either branch.',recipient:'Who is it for?',recipientPh:'Recipient name',nameNeeded:'Needed to issue the certificate.',termsBefore:'By paying you agree to the ',termsLink:'Booking, Payment & Cancellation Terms',termsAfter:'.',brNote:'Booking at: ',brRawai:'Rawai',brBangtao:'Bang Tao',brAddr:' Nua Thai Massage Bang Tao, Si Sunthon ',payOnline:'Pay online',payNote:'Pay now, booking confirmed instantly',brAsk:'Your cart holds treatments from the other spa. Clear it and start a new order for {b}?'},ru:{min:' мин',gift:'Подарочная карта',promo:'Акция',datePh:'Выберите дату',digital:'Электронный',physical:'Пластиковый',byEmail:'Пришлём сертификат PDF на почту.',atSalon:'Печатная карта, забрать в любом салоне.',recipient:'Кому сертификат',recipientPh:'Имя получателя',nameNeeded:'Нужно, чтобы оформить сертификат.',termsBefore:'Оплачивая, вы соглашаетесь с ',termsLink:'условиями бронирования, оплаты и отмены',termsAfter:'.',brNote:'Запись в салон: ',brRawai:'Раваи',brBangtao:'Банг Тао',brAddr:' салон IAMNUA Bang Tao, Si Sunthon ',payOnline:'Оплата онлайн',payNote:'Оплатите сейчас — бронь подтвердим сразу',brAsk:'В корзине услуги другого салона. Очистить её и начать заказ для филиала «{b}»?'},zh:{min:' 分钟',gift:'礼品卡',promo:'特惠',datePh:'选择日期',digital:'电子卡',physical:'实体卡',byEmail:'我们会将 PDF 礼品卡发送到邮箱。',atSalon:'实体卡，可在任一门店领取。',recipient:'送给谁',recipientPh:'收礼人姓名',nameNeeded:'开具礼品卡需要填写姓名。',termsBefore:'付款即表示您同意',termsLink:'预订、付款和取消条款',termsAfter:'。',brNote:'预约门店：',brRawai:'拉威',brBangtao:'邦涛',brAddr:' IAMNUA Bang Tao 沙龙，Si Sunthon ',payOnline:'在线支付',payNote:'立即付款，预约即刻确认',brAsk:'购物车中有另一家门店的项目。清空并为「{b}」开始新订单吗？'}};const L=cE[bY]||cE.en;
const au=(bY==='en'?'':'/' +bY)+ '/terms';function bh(){try{const cI=JSON.parse(localStorage.getItem(aM)||'null');return(cI&&cI.items&&typeof cI.items==='object')?cI.items:{};}catch(e){return{};}}function bj(){try{const cI=JSON.parse(localStorage.getItem(aM)||'null');const w=cI&&cI.when;return(w&&typeof w==='object')?{date:w.date||'',time:w.time||''}:{date:'',time:''};}catch(e){return{date:'',time:''};}}

function bi(){try{const cI=JSON.parse(localStorage.getItem(aM)||'null');const g=cI&&cI.gift;return(g&&typeof g==='object')
?{type:g.type===PHYS?PHYS:'digital',name:g.name||''}:{type:'digital',name:''};}catch(e){return{type:'digital',name:''};}}function a0(items){try{localStorage.setItem(aM,JSON.stringify({items:items,when:when,gift:a9}));}catch(e){}}let cG=bh();let when=bj();let a9=bi();


if(!Object.keys(cG).length){when={date:'',time:''};a9={type:'digital',name:''};}


function b8(cM){return!!cM&&cM.kind==='gift';}

function aT(cM){return!!cM&&cM.kind==='deposit';}
function bH(cM){return!!cM&&cM.fixed===true;}function bK(cM){return b8(cM)?(cM.qty||1):(cM.guests||1);}function bL(cM){return b8(cM)?(cM.amount||0)*(cM.qty||1)
:(cM.base||0)*(cM.guests||1);}function y(){return Object.keys(cG).some(k=>!b8(cG[k])&&!aT(cG[k]));}function V(){return Object.keys(cG).some(k=>b8(cG[k]));}









const q='custom-amount-gift-card';const as={'gift:custom-amount':q,'gift:golden-resonance':'golden-resonance-therapy-gift-card-special-edition'};
function Z(href){const cR=String(href||'').split(/[?#]/)[0].replace(/\/+$/,'');const cr=cR.split('/');return cr.length>1?cr[cr.length-1]:'';}



















const ar='nua_branch';function B(p){return/-bangtao(\/|$)/.test(String(p||''))?'bangtao':'rawai';}function aE(key,cM){if(cM&&cM.branch)return cM.branch;if(b8(cM)||aT(cM))return null;const href=cM&&cM.href;if(key.indexOf('package:')===0){return B(key.slice(8))==='bangtao'?'bangtao':B(href);}
if(key.indexOf('promo:')===0)return null;return B(Z(href));}
function ax(){const keys=Object.keys(cG);for(let i=0;i<keys.length;i++){const b=aE(keys[i],cG[keys[i]]);if(b)return b;}return null;}function P(){try{return localStorage.getItem(ar)||'';}catch(e){return'';}}function aw(b){return b==='bangtao'?L.brBangtao:L.brRawai;}


function ah(){return ax()||P()||'rawai';}function bW(){return aN[ah()]||aN.rawai;}


function bP(key,cM){const b=aE(key,cM);const cY=ax();if(b&&cY&&b!==cY){if(!window.confirm(L.brAsk.replace('{b}',aw(b))))return false;Object.keys(cG).forEach(k=>{delete cG[k];});}cG[key]=cM;return true;}function aU(key,cM){if(key.indexOf('package:')===0){return{kind:'package',slug:key.slice(8),qty:1};}if(b8(cM)){const slug=as[key]||Z(cM.href);const c2={kind:'gift',slug:slug,qty:cM.qty||1};if(slug===q)c2.amount=cM.amount||0;return c2;}if(key.indexOf('deposit:')===0){return{kind:'deposit',slug:key.slice(8),qty:cM.guests||1};}if(key.indexOf('promo:')===0){return{kind:'promo',slug:cM.slug||'',qty:1};}return{kind:'service',slug:Z(cM.href),duration:parseInt(cM.duration,10)||0,guests:cM.guests||1};}function aG(){return Object.keys(cG).map(k=>aU(k,cG[k]));}


function W(){const cn=aG();return cn.length>0&&cn.every(l=>
!!l.slug&&(l.kind!=='service'||l.duration>0));}function u(){return{locale:bY,branch:ah(),when:{date:when.date||'',time:when.time||''},gift:{type:a9.type||'digital',name:a9.name||''},items:aG()};}


function U(){const cJ=document.createElement('form');cJ.method='POST';cJ.action=Q;cJ.style.display=NONE;const cj=document.createElement('input');cj.type='hidden';cj.name='payload';cj.value=JSON.stringify(u());cJ.appendChild(cj);document.body.appendChild(cJ);cJ.submit();}
function aB(){return!V()||!!String(a9.name||'').trim();}
function aq(){return Object.keys(cG).reduce((n,k)=>
n+(b8(cG[k])||aT(cG[k])?0:(cG[k].guests||0)),0);}
function aL(){return Object.keys(cG).reduce((n,k)=>n+bK(cG[k]),0);}


const cA=document.querySelectorAll('.shop_card, .service_info');function bT(unit){return unit.querySelector('.txt-headpost, h1')||document.querySelector('h1');}function bt(unit){const t=bT(unit);return t?t.textContent.trim():'';}





function bV(unit){const slug=bt(unit).toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');return slug+(B(bq(unit))==='bangtao'?'-bangtao':'');}function ci(unit){return Array.from(unit.querySelectorAll('.select-item_wrapper')).filter(b=>
window.getComputedStyle(b).display!==NONE&&parseFloat(b.getAttribute('data-price'))
);}function av(unit){return ci(unit).find(b=>b.classList.contains(bX))||null;}function ae(unit){const cO=ci(unit);return cO.find(b=>b.getAttribute(a3)==='60')||cO[0]||null;}function O(unit,cH){unit.querySelectorAll('.select-item_wrapper[data-price]').forEach(b=>b.classList.remove(bX));if(cH)cH.classList.add(bX);}





function aZ(unit){const c0=unit.querySelector('.shop_card-image')||
document.querySelector('.service_gallery-main img, .service_gallery img');return c0?(c0.currentSrc||c0.getAttribute('src')||''):'';}function aa(unit){const t=unit.querySelector('.shop-card_tag, .service_tag');return t?t.textContent.trim():'';}function bq(unit){const box=unit.closest('.w-dyn-item')||unit.parentElement;const a=box?box.querySelector('a.card-link-overlay'):null;if(a)return a.getAttribute('href')||'';


return/\/services\//.test(location.pathname)?location.pathname:'';}function bc(unit,cH){return{name:bt(unit),duration:cH.getAttribute(a3),base:parseFloat(cH.getAttribute('data-price')),guests:1,image:aZ(unit),category:aa(unit),href:bq(unit)};}function aI(unit){const cM=cG[bV(unit)];const cH=av(unit);const base=cH?parseFloat(cH.getAttribute('data-price')):0;const guests=cM?cM.guests:1;const bO=unit.querySelector('.price');const cq=unit.querySelector('.old-price');const cS=bR(B(bq(unit)));if(base){if(bO)bO.textContent=ck(base*(1-cS)*guests)+cB;if(cq){
cq.style.display=cS?'':NONE;cq.textContent=ck(base*guests)+cB;}}
const b4=unit.querySelector('.service_price-full');if(base&&b4)b4.textContent=ck(base*guests)+cB;




const bD=unit.querySelector('.service_pay-badge:not(.pat_at_salon)');if(bD&&!cS){const cl=bD.firstElementChild||bD;if(!bD.hasAttribute('data-nua-txt')){bD.setAttribute('data-nua-txt',cl.textContent);}cl.textContent=L.payOnline;}const b9=unit.querySelector('.service_pay-note');if(b9&&!cS){const cl=b9.firstElementChild||b9;if(!b9.hasAttribute('data-nua-txt')){b9.setAttribute('data-nua-txt',cl.textContent);}cl.textContent=L.payNote;}
const b5=unit.querySelectorAll('[data-guests]');if(b5.length){const cc=aq()-(cM?cM.guests:0);b5.forEach(c=>{const n=parseInt(c.getAttribute('data-guests'),10)||1;c.classList.toggle(bX,n===guests);c.classList.toggle(bx,cc+n>at);});}const cW=unit.querySelector(a1);if(!cW)return;const cy=aq();cW.classList.toggle(bX,!!cM);cW.classList.toggle(bx,!cM&&cy>=at);const cC=cW.querySelector(bw);if(cC)cC.textContent=guests;const cF=cW.querySelectorAll(bv);if(cF[1])cF[1].classList.toggle(bx,cy>=at);}
function Y(){const cy=aL();document.querySelectorAll('.cart-stat').forEach(el=>{el.classList.toggle('has-items',cy>0);const v=el.querySelector('.cart-stat_value');if(v)v.textContent=cy;});}


function H(){return Array.from(document.querySelectorAll(a2));}function T(){return Array.from(document.querySelectorAll('[data-time]'));}function aK(){H().forEach(c1=>{


if(c1.value!==(when.date||'')){c1.value=when.date||'';c1.dispatchEvent(new Event('input'));}});T().forEach(c=>
c.classList.toggle(bX,c.getAttribute('data-time')===when.time));G();}






const ap=[];function z(){document.querySelectorAll('.cart_time-select').forEach(box=>{if(box.dataset.nuaWired)return;box.dataset.nuaWired='1';const value=box.querySelector('.cart_time-value');ap.push({box:box,value:value,placeholder:value?value.textContent.trim():''});const bU=box.querySelector('.cart_time-trigger');if(bU){bU.style.cursor='pointer';bU.addEventListener(cf,e=>{e.preventDefault();e.stopPropagation();box.classList.toggle('is-open');});}});if(!document.body.dataset.nuaTimeWired){document.body.dataset.nuaTimeWired='1';document.addEventListener(cf,e=>{ap.forEach(t=>{if(!t.box.contains(e.target))t.box.classList.remove('is-open');});});document.addEventListener('keydown',e=>{if(e.key==='Escape')r();});}}function r(){ap.forEach(t=>t.box.classList.remove('is-open'));}function G(){if(!ap.length)return;const cH=T().find(c=>c.getAttribute('data-time')===when.time);const cm=cH?cH.textContent.trim():null;ap.forEach(t=>{if(t.value)t.value.textContent=cm||t.placeholder;

const cL=t.box.querySelector('.cart_time-icon');if(cL)cL.style.display=cm?NONE:'';});}function A(){H().forEach(c1=>{if(c1.dataset.nuaWired)return;c1.dataset.nuaWired='1';
if(c1.type!=='date'){try{c1.type='date';}catch(e){}}c1.setAttribute('min',aF());c1.addEventListener('change',()=>{when.date=c1.value;bl();});


c1.addEventListener(cf,()=>{try{c1.showPicker();}catch(e){}});

const box=c1.closest('.cart_date-form');if(box){box.setAttribute('data-ph',L.datePh);const cP=()=>box.classList.toggle('has-date',!!c1.value);c1.addEventListener('change',cP);c1.addEventListener('input',cP);cP();}const cJ=c1.closest('form');if(cJ)cJ.addEventListener('submit',e=>e.preventDefault());});T().forEach(cH=>{if(cH.dataset.nuaWired)return;cH.dataset.nuaWired='1';cH.style.cursor='pointer';cH.addEventListener(cf,e=>{e.preventDefault();e.stopPropagation();when.time=cH.getAttribute('data-time')||'';r();bl();});});}function aX(){cA.forEach(aI);Y();aj();X();aK();ao();aV.forEach(f=>f());}const aV=[];let bb=Object.keys(cG).length>0;

function bl(){a0(cG);aK();an();}function cT(){const cZ=Object.keys(cG).length>0;



if(bb&&!cZ){when.date='';when.time='';a9.type='digital';a9.name='';}bb=cZ;a0(cG);aX();}


window.nuaAddLine=function(key,cM,open){if(!key||!cM)return;if(!bP(key,cM))return;cT();if(open&&typeof window.openCartDrawer===cD)window.openCartDrawer();};


cA.forEach(unit=>{const key=bV(unit);const cM=cG[key];
const cd=cM&&ci(unit).find(b=>b.getAttribute(a3)===String(cM.duration));O(unit,cd||ae(unit));unit.querySelectorAll('.select-item_wrapper').forEach(cH=>{cH.addEventListener(cf,e=>{e.preventDefault();const base=parseFloat(cH.getAttribute('data-price'));if(!base)return;O(unit,cH);if(cG[key]){cG[key].duration=cH.getAttribute(a3);cG[key].base=base;cT();}else{aI(unit);}});});
unit.querySelectorAll('[data-guests]').forEach(cH=>{cH.style.cursor='pointer';cH.addEventListener(cf,e=>{e.preventDefault();e.stopPropagation();const n=parseInt(cH.getAttribute('data-guests'),10)||1;const cc=aq()-(cG[key]?cG[key].guests:0);if(cc+n>at)return;if(!cG[key]){const c=av(unit);if(!c)return;if(!bP(key,bc(unit,c)))return;}cG[key].guests=n;cT();});});
[unit.querySelector('.service_btn-online'),unit.querySelector('.service_btn-salon')].forEach(cX=>{if(!cX)return;cX.addEventListener(cf,e=>{if(typeof window.openCartDrawer!==cD)return;e.preventDefault();if(!cG[key]&&aq()<at){const c=av(unit);if(c&&bP(key,bc(unit,c)))cT();}window.openCartDrawer();});});
const bM=unit.querySelector('.card-shop_main-btn');if(bM)bM.addEventListener(cf,e=>{
if(typeof window.openCartDrawer!==cD)return;e.preventDefault();if(!cG[key]&&aq()<at){const cH=av(unit);if(cH&&bP(key,bc(unit,cH)))cT();}window.openCartDrawer();});const cW=unit.querySelector(a1);if(!cW)return;const cF=cW.querySelectorAll(bv);cW.addEventListener(cf,e=>{if(e.target.closest(bv))return;if(cG[key]||aq()>=at)return;const cH=av(unit);if(!cH)return;if(!bP(key,bc(unit,cH)))return;cT();});if(cF[0])cF[0].addEventListener(cf,e=>{e.stopPropagation();if(!cG[key])return;if(cG[key].guests<=1)delete cG[key];else cG[key].guests-=1;cT();});if(cF[1])cF[1].addEventListener(cf,e=>{e.stopPropagation();if(!cG[key]||aq()>=at)return;cG[key].guests+=1;cT();});});




const aQ=Array.prototype.filter.call(
document.querySelectorAll('.gift-card, .gift-detail'),card=>!card.querySelector('.gc-input, .gc-buy')
);const af={};

const R='.gift-card_qty-btn, .cart_qty-btn';const S='.gift-card_qty-val, .cart_qty-val';function ba(card){const t=card.querySelector('.txt-headpost, h1, h2, h3, h4');return t?t.textContent.trim():L.gift;}function a8(card){
const a=card.querySelector('a.card-link-overlay')||card.querySelector('a[href*="/gift-cards-categories"]');if(a)return a.getAttribute('href')||'';
return/\/gift-cards-categories\//.test(location.pathname)?location.pathname:'';}function bG(card){const slug=(a8(card).split('/').filter(Boolean).pop()||'')||
ba(card).toLowerCase().replace(/[^a-z0-9]+/g,'-');return'gift:' +slug;}function aR(card){const im=card.querySelector('img');return im?(im.currentSrc||im.getAttribute('src')||''):'';}

function x(card){return card.querySelector('.gift-card_amount');}function J(card){return parseFloat((card.getAttribute('data-gift-price')||'').replace(/[^\d.]/g,''))||0;}function aC(card){const c1=x(card);if(!c1)return J(card);const v=Math.round(parseFloat((c1.value||'').replace(/[^\d.]/g,''))||0);return v>=a4?v:a4;}function aj(){aQ.forEach(card=>{const key=bG(card);const cM=cG[key];const qty=cM?(cM.qty||1):(af[key]||1);bS(card,S,String(qty));const co=card.querySelectorAll(R)[0];if(co)co.classList.toggle(bx,!cM&&qty<=1);
const bZ=card.querySelector('.gift-card_add');if(bZ){bZ.classList.toggle(bX,!!cM);bS(bZ,bw,String(qty));}const c1=x(card);if(c1&&cM&&document.activeElement!==c1)c1.value=String(cM.amount);});}aQ.forEach(card=>{const key=bG(card);const c1=x(card);if(c1){if(c1.type!=='number'){try{c1.type='number';}catch(e){}}c1.setAttribute('min',String(a4));c1.setAttribute('step','100');if(!c1.value)c1.value=String(J(card)||a4);c1.addEventListener('change',()=>{c1.value=String(aC(card));if(cG[key]){cG[key].amount=aC(card);cT();}});
const cJ=c1.closest('form');if(cJ)cJ.addEventListener('submit',e=>e.preventDefault());}const ct=card.querySelectorAll(R);if(ct[0])ct[0].addEventListener(cf,e=>{e.preventDefault();e.stopPropagation();if(cG[key]){if((cG[key].qty||1)<=1)delete cG[key];else cG[key].qty-=1;cT();}else{af[key]=Math.max(1,(af[key]||1)-1);aj();}});if(ct[1])ct[1].addEventListener(cf,e=>{e.preventDefault();e.stopPropagation();if(cG[key]){cG[key].qty=(cG[key].qty||1)+1;cT();}else{af[key]=(af[key]||1)+1;aj();}});

function bB(openAfter){const aD=!!card.querySelector(S);const qty=cG[key]
?(aD?(cG[key].qty||1):(cG[key].qty||1)+1)
:(af[key]||1);

if(!bP(key,{kind:'gift',name:ba(card),amount:aC(card),qty:qty,image:aR(card),href:a8(card)}))return;cT();if(openAfter&&typeof window.openCartDrawer===cD)window.openCartDrawer();}const bZ=card.querySelector('.gift-card_add');if(bZ){
bZ.addEventListener(cf,e=>{if(e.target.closest(bv))return;e.preventDefault();e.stopPropagation();if(cG[key])return;bB(false);});const ch=bZ.querySelectorAll(bv);if(ch[0])ch[0].addEventListener(cf,e=>{e.preventDefault();e.stopPropagation();const l=cG[key];if(!l)return;if((l.qty||1)<=1)delete cG[key];else l.qty-=1;cT();});if(ch[1])ch[1].addEventListener(cf,e=>{e.preventDefault();e.stopPropagation();const l=cG[key];if(!l)return;l.qty=(l.qty||1)+1;cT();});}const bF=card.querySelector('.gift-card_btn')||
card.querySelector('.gift-card_actions a:not(.gift-card_add), .gift-card_actions .w-button:not(.gift-card_add)');if(bF&&bF!==bZ)bF.addEventListener(cf,e=>{e.preventDefault();e.stopPropagation();
if(cG[key]){if(typeof window.openCartDrawer===cD)window.openCartDrawer();return;}bB(true);});});






function aW(c4,sel){const el=c4.querySelector(sel);return el?el.textContent.trim():'';}function bg(v){return parseFloat(String(v||'').replace(/[^\d.]/g,''))||0;}





function ai(c4){const b6=c4.closest('[data-promo-branch]');const v=b6?(b6.getAttribute('data-promo-branch')||'').trim().toLowerCase():'';if(v==='any')return'';if(v==='rawai'||v==='bangtao')return v;return B(location.pathname);}


function bf(name,branch){const slug=name.toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');return'promo:' +slug+(branch==='bangtao'?'-bangtao':'');}document.querySelectorAll('.promo_row').forEach(c4=>{const cX=c4.querySelector('.offer_row, .promo_row-add');if(!cX)return;const name=aW(c4,'.promo_row-name');const duration=aW(c4,'.promo_row-time').replace(/[^\d]/g,'');const cs=bg(aW(c4,'.promo_row-new'));if(!name||!cs)return;const br=ai(c4);const key=bf(name,br);const cN=c4.querySelector('a[href]');const c3=c4.querySelector('img:not(.w-dyn-bind-empty)');function aY(){const b7=!!cG[key];cX.classList.toggle(bX,b7);al(cX,!b7&&aq()>=at);}cX.addEventListener(cf,e=>{e.preventDefault();e.stopPropagation();if(cG[key]){if(typeof window.openCartDrawer===cD)window.openCartDrawer();return;}if(aq()>=at)return;if(!bP(key,{name:name,duration:duration,base:cs,guests:1,fixed:true,branch:br,slug:c4.getAttribute('data-promo-slug')||'',image:c3?c3.getAttribute('src'):'',href:(cN&&cN.getAttribute('href')!=='#')?cN.getAttribute('href'):''}))return;cT();if(typeof window.openCartDrawer===cD)window.openCartDrawer();});aV.push(aY);aY();});


const a7=document.querySelector('.cart_component');let bI=null,listEl=null,emptyEl=null,filledEl=null,footerEl=null,payBtn=null,bF=null,termsLine=null,dateInput=null,timeChips=[],whenBlock=null,giftBlock=null,bodyEl=null,branchRow=null;

function ck(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');}function cp(n){return ck(n)+cB;}function bS(root,sel,text){const el=(root||document).querySelector(sel);if(el)el.textContent=text;}function al(el,off){if(!el)return;el.style.opacity=off?'0.35':'';el.style.pointerEvents=off?NONE:'';}
function ay(){let ak=0,giftTotal=0,fixedTotal=0;Object.keys(cG).forEach(k=>{const l=cG[k];if(b8(l))giftTotal+=bL(l);else if(bH(l))fixedTotal+=bL(l);else ak+=bL(l);});const N=Math.round(ak*(1-bR(ah())));return{base:ak+giftTotal+fixedTotal,online:N+giftTotal+fixedTotal,saved:ak-N};}function bp(){const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);}



function ag(){return(typeof window.NUA_BANGTAO_OPEN==='string'&&window.NUA_BANGTAO_OPEN)||'2026-12-19';}function aF(){const t=bp();



const br=ax()||B(location.pathname);return(br==='bangtao'&&t<ag())?ag():t;}



function ao(){const m=aF();H().forEach(c1=>{c1.setAttribute('min',m);if(when.date&&when.date<m){when.date='';c1.value='';try{a0(cG);}catch(e){}}});}






function az(cM){const h=(cM&&cM.href)||'';const s=h.split('?')[0].split('#')[0].replace(/\/+$/,'').split('/').pop();if(!s)return'';return s.split('-').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');}function F(cM,key){const n=cM.name||'';if(!/[\u0400-\u04FF\u3000-\u9FFF]/.test(n))return n;if(cM.kind==='package'){const cV=String(key||'').split(':')[1]||'';return cV?n+ ' / ' +cV.charAt(0).toUpperCase()+cV.slice(1)+ ' Package':n;}const en=az(cM);return en?n+ ' / ' +en:n;}


function aH(iso){const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];const p=String(iso||'').split('-');if(p.length!==3)return iso||'';const m=parseInt(p[1],10);return parseInt(p[2],10)+ ' ' +(M[m-1]||p[1])+ ' ' +p[0];}function ad(){const t=ay();const bo=[],gifts=[],deposits=[];Object.keys(cG).forEach(k=>{const l=cG[k];if(b8(l)){
gifts.push(F(l,k)+ ' \u0e3f' +
Math.round(l.amount||0).toLocaleString('en-US')+
((l.qty||1)>1?' \u00d7 ' +l.qty:''));}else if(aT(l)){
deposits.push(F(l,k)+(l.note?' (' +l.note+ ')':'')+
((l.guests||1)>1?' \u00d7 ' +l.guests:''));}else if(l.kind==='package'){bo.push(F(l,k)+(l.note?' (' +l.note+ ')':''));}else{bo.push(F(l,k)+ ' (' +l.duration+ ' min) \u00d7 ' +l.guests);}});

const aS=gifts.length>0&&bo.length===0&&deposits.length===0;
const bN=bo.length===0;const cr=[];if(bo.length)cr.push('Treatments: ' +bo.join(', '));
if(deposits.length)cr.push(deposits.join(', '));if(gifts.length){cr.push((gifts.length>1?'Gift cards: ':'Gift card: ')+gifts.join(', '));cr.push('Type: ' +(a9.type===PHYS?'Physical':'Digital'));if(a9.name)cr.push('Recipient: ' +a9.name);}if(bN){
cr.push('Order date: ' +aH(bp()));}else{if(when.date)cr.push('Date: ' +aH(when.date));if(when.time)cr.push('Preferred time: ' +(ab[when.time]||when.time));}cr.push('Total: \u0e3f' +Math.round(t.base).toLocaleString('en-US'));cr.push('Payment: Pay at salon');if(aS){return"Hi! I'd like to buy " +(gifts.length>1?'gift cards':'a gift card')+
'. ' +cr.join(', ')+ '. Thank you!';}if(bN){return"Hi! I'd like to top up my NUA balance. " +cr.join(', ')+ '. Thank you!';}return"Hi! I'd like to book at " +a5[ah()]+ '. ' +cr.join(', ')+
'. Please confirm the exact appointment time. Thank you!';}






function D(){if(!footerEl||giftBlock)return;giftBlock=document.createElement(cg);giftBlock.className='nua-gift';const cw=document.createElement(cg);cw.className='nua-gift_title';cw.textContent=L.gift;const cz=document.createElement(cg);cz.className='nua-gift_types';[['digital',L.digital],[PHYS,L.physical]].forEach(pair=>{const b=document.createElement('button');b.type='button';b.className='nua-gift_type';b.setAttribute('data-type',pair[0]);b.textContent=pair[1];b.addEventListener(cf,()=>{a9.type=pair[0];a0(cG);X();});cz.appendChild(b);});const cK=document.createElement(cg);cK.className='nua-gift_hint';const cm=document.createElement('label');cm.className='nua-gift_label';cm.setAttribute('for','nua-gift-name');cm.textContent=L.recipient;const name=document.createElement('input');name.className='nua-gift_name';name.id='nua-gift-name';name.type='text';name.autocomplete='name';name.placeholder=L.recipientPh;name.value=a9.name;name.setAttribute('aria-required','true');name.addEventListener('input',()=>{a9.name=name.value.replace(/\s+/g,' ').replace(/^\s/,'');a0(cG);
aJ();an();});const cQ=document.createElement(cg);cQ.className='nua-gift_need';cQ.textContent=L.nameNeeded;giftBlock.appendChild(cw);giftBlock.appendChild(cz);giftBlock.appendChild(cK);giftBlock.appendChild(cm);giftBlock.appendChild(name);giftBlock.appendChild(cQ);
footerEl.insertBefore(giftBlock,footerEl.firstChild);}

function E(){if(!footerEl||termsLine)return;termsLine=document.createElement(cg);termsLine.className='nua-terms';const cN=document.createElement('a');cN.href=au;cN.target='_blank';cN.rel='noopener';cN.textContent=L.termsLink;termsLine.appendChild(document.createTextNode(L.termsBefore));termsLine.appendChild(cN);termsLine.appendChild(document.createTextNode(L.termsAfter));footerEl.appendChild(termsLine);}function aJ(){if(!giftBlock)return;const cU=V();giftBlock.style.display=cU?'':NONE;if(!cU)return;Array.prototype.forEach.call(giftBlock.querySelectorAll('.nua-gift_type'),b=>{const on=b.getAttribute('data-type')===a9.type;b.classList.toggle(bX,on);b.setAttribute('aria-pressed',on?'true':'false');});const cK=giftBlock.querySelector('.nua-gift_hint');if(cK)cK.textContent=a9.type===PHYS?L.atSalon:L.byEmail;const name=giftBlock.querySelector('.nua-gift_name');
if(name&&name!==document.activeElement)name.value=a9.name;
const cQ=giftBlock.querySelector('.nua-gift_need');if(cQ)cQ.style.display=aB()?NONE:'';}



let a6=null,addrHome='';function K(branch){if(!a6){const box=document.querySelector('.cart_info-text');if(!box)return;a6=Array.from(box.childNodes).find(n=>n.nodeType===3&&n.textContent.trim());if(!a6)return;addrHome=a6.textContent;}a6.textContent=(branch==='bangtao'&&L.brAddr)?L.brAddr:addrHome;}function X(){if(!a7||!listEl||!bI)return;const keys=Object.keys(cG);const cZ=keys.length>0;


const bm=bodyEl;const bJ=bm&&bm.scrollTop;if(emptyEl)emptyEl.style.display=cZ?NONE:'';if(filledEl)filledEl.style.display=cZ?'':NONE;if(footerEl)footerEl.style.display=cZ?'':NONE;



const am=cZ?ax():null;if(am&&listEl.parentNode){if(!branchRow){branchRow=document.createElement(cg);branchRow.className='nua-branch';listEl.parentNode.insertBefore(branchRow,listEl);}branchRow.textContent=L.brNote+aw(am);branchRow.style.display='';}else if(branchRow){branchRow.style.display=NONE;}K(am);listEl.innerHTML='';keys.forEach(key=>{const cM=cG[key];const c4=bI.cloneNode(true);const c0=c4.querySelector('.cart_item-img');if(c0){if(cM.image){c0.setAttribute('src',cM.image);c0.removeAttribute('srcset');c0.removeAttribute('sizes');}else{c0.style.display=NONE;}}bS(c4,bC,cM.name);bS(c4,'.cart_qty-val',String(bK(cM)));if(b8(cM)){
const cv=c4.querySelector(bA);if(cv)cv.style.display=NONE;const cq=c4.querySelector(bz);if(cq)cq.style.display=NONE;bS(c4,bu,L.gift);bS(c4,by,cp(bL(cM)));}else if(cM.kind==='package'||aT(cM)){

const ce=c4.querySelector(bA);if(ce)ce.style.display=NONE;bS(c4,bu,cM.note||cM.category||'');

const b3=c4.querySelector(bu);if(b3){b3.style.textTransform=NONE;b3.style.letterSpacing='0';b3.style.fontSize='13px';b3.style.lineHeight='1.45';b3.style.opacity='0.7';}const ca=c4.querySelector(bz);if(ca)ca.style.display=NONE;bS(c4,by,cp(bL(cM)));}else if(bH(cM)){
bS(c4,bA,cM.duration+L.min);bS(c4,bu,cM.category||L.promo);const be=c4.querySelector(bz);if(be)be.style.display=NONE;bS(c4,by,cp(bL(cM)));}else{bS(c4,bA,cM.duration+L.min);bS(c4,bu,cM.category||'');const bE=bL(cM);const cS=bR(aE(key,cM)||ah());bS(c4,by,cp(bE*(1-cS)));const cb=c4.querySelector(bz);if(cb)cb.style.display=cS?'':NONE;bS(c4,bz,cp(bE));}
if(cM.href){[c0,c4.querySelector(bC)].forEach(el=>{if(!el)return;el.style.cursor='pointer';el.addEventListener(cf,()=>{location.href=cM.href;});});}const bQ=c4.querySelectorAll('.cart_qty-btn');if(bQ[0])bQ[0].addEventListener(cf,()=>{const l=cG[key];if(!l)return;if(bK(l)<=1)delete cG[key];else if(b8(l))l.qty-=1;else l.guests-=1;cT();});if(bQ[1])bQ[1].addEventListener(cf,()=>{const l=cG[key];if(!l)return;if(b8(l)){l.qty+=1;}else{if(aq()>=at)return;l.guests+=1;}cT();});const rm=c4.querySelector('.cart_item-remove');if(rm){rm.style.cursor='pointer';rm.addEventListener(cf,()=>{delete cG[key];cT();});}listEl.appendChild(c4);});const t=ay();

const bk=a7.querySelector('.cart_save-note');if(bk)bk.style.display=t.saved>0?'':NONE;



['.cart_sum-discount','.cart_sum-base'].forEach(sel=>{const el=a7.querySelector(sel);const c4=el?el.closest('.cart_summary-row'):null;if(c4)c4.style.display=t.saved>0?'':NONE;});bS(a7,'.cart_sum-base',cp(t.base));bS(a7,'.cart_sum-discount','−' +cp(t.saved));bS(a7,'.cart_sum-total',cp(t.online));bS(a7,'.cart_pay-sum',cp(t.online));


if(bF){let bs=bF.querySelector('.cart_pay-sum');if(!bs){bs=document.createElement(cg);bs.className='cart_pay-sum';bF.appendChild(bs);}bs.textContent=cp(t.base);}aK();aJ();an();if(bm)bm.scrollTop=bJ;}

function an(){const cZ=Object.keys(cG).length>0;
const bd=y();const cu=cZ&&(!bd||(!!when.date&&!!when.time))&&aB();if(whenBlock)whenBlock.style.display=bd?'':NONE;const b2=C&&W();if(payBtn)payBtn.style.display=b2?'':NONE;if(termsLine)termsLine.style.display=b2?'':NONE;al(payBtn,!cu);al(bF,!cu);if(bF){bF.setAttribute('href',cu
?'https://wa.me/' +bW()+ '?text=' +encodeURIComponent(ad())
:'#');bF.setAttribute('target','_blank');bF.setAttribute('rel','noopener');}}


function aP(){if(!a7)return;const vv=window.visualViewport;const h=vv?vv.height:window.innerHeight;a7.style.setProperty('height',Math.round(h)+ 'px','important');}
function I(root){if(!root)return;Array.prototype.forEach.call(root.querySelectorAll('form'),function(cJ){var cx=cJ.querySelector('input[name="cf-turnstile-response"]');if(cx){var box=cx;while(box.parentNode&&box.parentNode!==cJ)box=box.parentNode;if(box.parentNode===cJ&&!box.querySelector('input:not([type="hidden"]), select, textarea')){cJ.removeChild(box);}}cJ.addEventListener('submit',function(e){e.preventDefault();});var cW=cJ.closest('.w-form');if(cW)cW.classList.remove('w-form-loading','w-form-done','w-form-fail');});}if(a7){I(a7);aP();window.addEventListener('resize',aP);window.addEventListener('orientationchange',aP);if(window.visualViewport){window.visualViewport.addEventListener('resize',aP);window.visualViewport.addEventListener('scroll',aP);}listEl=a7.querySelector('.cart_list');emptyEl=a7.querySelector('.cart_empty');filledEl=a7.querySelector('.cart_filled');footerEl=a7.querySelector('.cart_footer');D();E();payBtn=a7.querySelector('.card-shop_main-btn.cart, .cart_btn-pay');bF=a7.querySelector('.cart_btn-book');dateInput=a7.querySelector(a2);whenBlock=a7.querySelector('.cart_when');timeChips=Array.from(a7.querySelectorAll('.cart_time-row .select-item_wrapper'));
bodyEl=a7.querySelector('.cart_body');if(bodyEl){if(giftBlock)bodyEl.appendChild(giftBlock);if(whenBlock)bodyEl.appendChild(whenBlock);}
if(listEl){bI=listEl.querySelector('.cart_item');if(bI)bI.remove();}

A();z();if(payBtn)payBtn.addEventListener(cf,e=>{e.preventDefault();if(!C||!W())return;if(y()&&(!when.date||!when.time))return;if(!aB())return;U();});}
window.addEventListener('storage',e=>{if(e.key===aM){cG=bh();when=bj();a9=bi();aX();}});


if(/\/payment-successful\/?$/.test(location.pathname)&&Object.keys(cG).length){cG={};cT();}A();o();aX();


const aA=document.querySelectorAll('.shop_filter-btn[data-filter]');const aO=document.querySelectorAll('.shop-list .w-dyn-item');function ac(cX){const bn=(cX.getAttribute('data-filter')||'').trim().toUpperCase();aA.forEach(b=>b.classList.remove(bX));cX.classList.add(bX);aO.forEach(item=>{const cv=item.querySelector('.shop-card_tag');const c5=cv?cv.textContent.trim().toUpperCase():'';if(bn==='ALL'||c5.includes(bn)){item.classList.remove('is-hidden');item.style.opacity='0';item.style.transform='translateY(10px)';setTimeout(()=>{item.style.opacity='1';item.style.transform='translateY(0)';},30);}else{item.classList.add('is-hidden');}});}aA.forEach(cX=>{cX.style.cursor='pointer';cX.addEventListener(cf,()=>ac(cX));});const b0=Array.from(aA).find(b=>(b.getAttribute('data-filter')||'').toLowerCase()==='all')||aA[0];if(b0)b0.classList.add(bX);});
