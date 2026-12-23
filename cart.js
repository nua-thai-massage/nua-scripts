/* Корзина iamnua.com.
   Это рабочая, сжатая версия — ровно та, что стояла в Footer code
   до выноса. Читаемый исходник лежит в приватном nua-site,
   файл shop-cart-script.html; сжимается скриптом minify-cart.py.
   Править здесь руками не нужно: правка пойдёт в исходник. */

document.addEventListener('DOMContentLoaded',()=>{if(window.__nuaShopInit)return;window.__nuaShopInit=true;const DISCOUNT_RATE=0.15;


const j=['bangtao'];function bR(branch){return j.indexOf(branch)===-1?DISCOUNT_RATE:0;}




function o(){if(bR(D(location.pathname)))return;const b1=document.querySelector('.shop_banner-sale');if(b1)b1.style.display=NONE;const cM=document.querySelector('.side-info-row img[src*="discount"]');const c6=cM?cM.closest('.side-info-row'):null;if(c6)c6.style.display=NONE;}const at=4;const a4=1000;const aM='nua_cart_v1';const cD=' ฿';const B=true;const R='https://hook.eu1.make.com/gu8q1heohu68pvhdsg38uretbwx75b7w';

const aN={rawai:'66937680980',bangtao:'66640588881'};
const a5={rawai:'Nua Thai Massage \u2014 Rawai',bangtao:'Nua Thai Massage \u2014 Bang Tao'};const bX='is-active';const cf='click';const bv='.cart-counter_btn';const PHYS='physical';const a3='data-duration';const cE='function';const NONE='none';const bC='.cart_item-title';const cg='div';const bz='.cart_price-old';const by='.cart_price-new';const bw='.cart-counter_value';const a1='.cart-btn-wrapper';const a2='.cart_date-field';const bu='.cart_item-cat';const bx='is-disabled';const bA='.cart_item-tag';const ac={morning:'10:00–13:00',day:'13:00–17:00',evening:'17:00–21:00'};





const bY=(document.documentElement.lang||'en').toLowerCase().slice(0,2);const cF={en:{min:' min',gift:'Gift card',promo:'Special offer',datePh:'Select date',digital:'Digital',physical:'Physical',byEmail:'We send a PDF certificate by email.',atSalon:'Printed card, collect at either branch.',recipient:'Who is it for?',recipientPh:'Recipient name',nameNeeded:'Needed to issue the certificate.',termsBefore:'By paying you agree to the ',termsLink:'Booking, Payment & Cancellation Terms',termsAfter:'.',brRawai:'Rawai',brBangtao:'Bang Tao',brAddr:' Nua Thai Massage Bang Tao, Si Sunthon ',brTail:'Bang Tao, Si Sunthon',rwTail:'Rawai, Fisherman Way',payOnline:'Pay online',payNote:'Pay now, booking confirmed instantly',brAsk:'Your cart holds treatments from the other spa. Clear it and start a new order for {b}?'},ru:{min:' мин',gift:'Подарочная карта',promo:'Акция',datePh:'Выберите дату',digital:'Электронный',physical:'Пластиковый',byEmail:'Пришлём сертификат PDF на почту.',atSalon:'Печатная карта, забрать в любом салоне.',recipient:'Кому сертификат',recipientPh:'Имя получателя',nameNeeded:'Нужно, чтобы оформить сертификат.',termsBefore:'Оплачивая, вы соглашаетесь с ',termsLink:'условиями бронирования, оплаты и отмены',termsAfter:'.',brRawai:'Раваи',brBangtao:'Банг Тао',brAddr:' салон IAMNUA Bang Tao, Si Sunthon ',brTail:'Bang Tao, Si Sunthon',rwTail:'Rawai, Fisherman Way',payOnline:'Оплата онлайн',payNote:'Оплатите сейчас — бронь подтвердим сразу',brAsk:'В корзине услуги другого салона. Очистить её и начать заказ для филиала «{b}»?'},zh:{min:' 分钟',gift:'礼品卡',promo:'特惠',datePh:'选择日期',digital:'电子卡',physical:'实体卡',byEmail:'我们会将 PDF 礼品卡发送到邮箱。',atSalon:'实体卡，可在任一门店领取。',recipient:'送给谁',recipientPh:'收礼人姓名',nameNeeded:'开具礼品卡需要填写姓名。',termsBefore:'付款即表示您同意',termsLink:'预订、付款和取消条款',termsAfter:'。',brRawai:'拉威',brBangtao:'邦涛',brAddr:' IAMNUA Bang Tao 沙龙，Si Sunthon ',brTail:'Bang Tao, Si Sunthon',rwTail:'Rawai, Fisherman Way',payOnline:'在线支付',payNote:'立即付款，预约即刻确认',brAsk:'购物车中有另一家门店的项目。清空并为「{b}」开始新订单吗？'}};const L=cF[bY]||cF.en;
const au=(bY==='en'?'':'/' +bY)+ '/terms';function bh(){try{const cJ=JSON.parse(localStorage.getItem(aM)||'null');return(cJ&&cJ.items&&typeof cJ.items==='object')?cJ.items:{};}catch(e){return{};}}function bj(){try{const cJ=JSON.parse(localStorage.getItem(aM)||'null');const w=cJ&&cJ.when;return(w&&typeof w==='object')?{date:w.date||'',time:w.time||''}:{date:'',time:''};}catch(e){return{date:'',time:''};}}

function bi(){try{const cJ=JSON.parse(localStorage.getItem(aM)||'null');const g=cJ&&cJ.gift;return(g&&typeof g==='object')
?{type:g.type===PHYS?PHYS:'digital',name:g.name||''}:{type:'digital',name:''};}catch(e){return{type:'digital',name:''};}}function a0(items){try{localStorage.setItem(aM,JSON.stringify({items:items,when:when,gift:a9}));}catch(e){}}let cH=bh();let when=bj();let a9=bi();


if(!Object.keys(cH).length){when={date:'',time:''};a9={type:'digital',name:''};}


function b8(cN){return!!cN&&cN.kind==='gift';}

function aT(cN){return!!cN&&cN.kind==='deposit';}
function bH(cN){return!!cN&&cN.fixed===true;}function bK(cN){return b8(cN)?(cN.qty||1):(cN.guests||1);}function bL(cN){return b8(cN)?(cN.amount||0)*(cN.qty||1)
:(cN.base||0)*(cN.guests||1);}function z(){return Object.keys(cH).some(k=>!b8(cH[k])&&!aT(cH[k]));}function W(){return Object.keys(cH).some(k=>b8(cH[k]));}









const r='custom-amount-gift-card';const as={'gift:custom-amount':r,'gift:golden-resonance':'golden-resonance-therapy-gift-card-special-edition'};
function aa(href){const cS=String(href||'').split(/[?#]/)[0].replace(/\/+$/,'');const cs=cS.split('/');return cs.length>1?cs[cs.length-1]:'';}



















const ar='nua_branch';function D(p){return/-bangtao(\/|$)/.test(String(p||''))?'bangtao':'rawai';}function aE(key,cN){if(cN&&cN.branch)return cN.branch;if(b8(cN)||aT(cN))return null;const href=cN&&cN.href;if(key.indexOf('package:')===0){return D(key.slice(8))==='bangtao'?'bangtao':D(href);}
if(key.indexOf('promo:')===0)return null;return D(aa(href));}
function ax(){const keys=Object.keys(cH);for(let i=0;i<keys.length;i++){const b=aE(keys[i],cH[keys[i]]);if(b)return b;}return null;}function Q(){try{return localStorage.getItem(ar)||'';}catch(e){return'';}}





function q(){if(Q()!=='bangtao')return;const co=document.querySelectorAll('[data-branch-link="catalog"]');for(let i=0;i<co.length;i++){const href=co[i].getAttribute('href')||'';if(/\/catalog\/?$/.test(href)){co[i].setAttribute('href',href.replace(/\/$/,'')+ '-bangtao');}}}function aw(b){return b==='bangtao'?L.brBangtao:L.brRawai;}


function ai(){return ax()||Q()||'rawai';}function bW(){return aN[ai()]||aN.rawai;}


function bP(key,cN){const b=aE(key,cN);const c0=ax();if(b&&c0&&b!==c0){if(!window.confirm(L.brAsk.replace('{b}',aw(b))))return false;Object.keys(cH).forEach(k=>{delete cH[k];});}cH[key]=cN;return true;}function aU(key,cN){if(key.indexOf('package:')===0){return{kind:'package',slug:key.slice(8),qty:1};}if(b8(cN)){const slug=as[key]||aa(cN.href);const c4={kind:'gift',slug:slug,qty:cN.qty||1};if(slug===r)c4.amount=cN.amount||0;return c4;}if(key.indexOf('deposit:')===0){return{kind:'deposit',slug:key.slice(8),qty:cN.guests||1};}if(key.indexOf('promo:')===0){return{kind:'promo',slug:cN.slug||'',qty:1};}return{kind:'service',slug:aa(cN.href),duration:parseInt(cN.duration,10)||0,guests:cN.guests||1};}function aG(){return Object.keys(cH).map(k=>aU(k,cH[k]));}


function X(){const cn=aG();return cn.length>0&&cn.every(l=>
!!l.slug&&(l.kind!=='service'||l.duration>0));}function x(){return{locale:bY,branch:ai(),when:{date:when.date||'',time:when.time||''},gift:{type:a9.type||'digital',name:a9.name||''},items:aG()};}


function V(){const cK=document.createElement('form');cK.method='POST';cK.action=R;cK.style.display=NONE;const cj=document.createElement('input');cj.type='hidden';cj.name='payload';cj.value=JSON.stringify(x());cK.appendChild(cj);document.body.appendChild(cK);cK.submit();}
function aB(){return!W()||!!String(a9.name||'').trim();}
function aq(){return Object.keys(cH).reduce((n,k)=>
n+(b8(cH[k])||aT(cH[k])?0:(cH[k].guests||0)),0);}
function aL(){return Object.keys(cH).reduce((n,k)=>n+bK(cH[k]),0);}


const cC=document.querySelectorAll('.shop_card, .service_info');function bT(unit){return unit.querySelector('.txt-headpost, h1')||document.querySelector('h1');}function bt(unit){const t=bT(unit);return t?t.textContent.trim():'';}





function bV(unit){const slug=bt(unit).toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');return slug+(D(bq(unit))==='bangtao'?'-bangtao':'');}function ci(unit){return Array.from(unit.querySelectorAll('.select-item_wrapper')).filter(b=>
window.getComputedStyle(b).display!==NONE&&parseFloat(b.getAttribute('data-price'))
);}function av(unit){return ci(unit).find(b=>b.classList.contains(bX))||null;}function af(unit){const cP=ci(unit);return cP.find(b=>b.getAttribute(a3)==='60')||cP[0]||null;}function P(unit,cI){unit.querySelectorAll('.select-item_wrapper[data-price]').forEach(b=>b.classList.remove(bX));if(cI)cI.classList.add(bX);}





function aZ(unit){const c2=unit.querySelector('.shop_card-image')||
document.querySelector('.service_gallery-main img, .service_gallery img');return c2?(c2.currentSrc||c2.getAttribute('src')||''):'';}function ab(unit){const t=unit.querySelector('.shop-card_tag, .service_tag');return t?t.textContent.trim():'';}function bq(unit){const box=unit.closest('.w-dyn-item')||unit.parentElement;const a=box?box.querySelector('a.card-link-overlay'):null;if(a)return a.getAttribute('href')||'';


return/\/services\//.test(location.pathname)?location.pathname:'';}function bc(unit,cI){return{name:bt(unit),duration:cI.getAttribute(a3),base:parseFloat(cI.getAttribute('data-price')),guests:1,image:aZ(unit),category:ab(unit),href:bq(unit)};}function aI(unit){const cN=cH[bV(unit)];const cI=av(unit);const base=cI?parseFloat(cI.getAttribute('data-price')):0;const guests=cN?cN.guests:1;const bO=unit.querySelector('.price');const cr=unit.querySelector('.old-price');const cT=bR(D(bq(unit)));if(base){if(bO)bO.textContent=ck(base*(1-cT)*guests)+cD;if(cr){
cr.style.display=cT?'':NONE;cr.textContent=ck(base*guests)+cD;}}
const b4=unit.querySelector('.service_price-full');if(base&&b4)b4.textContent=ck(base*guests)+cD;




const bD=unit.querySelector('.service_pay-badge:not(.pat_at_salon)');if(bD&&!cT){const cl=bD.firstElementChild||bD;if(!bD.hasAttribute('data-nua-txt')){bD.setAttribute('data-nua-txt',cl.textContent);}cl.textContent=L.payOnline;}const b9=unit.querySelector('.service_pay-note');if(b9&&!cT){const cl=b9.firstElementChild||b9;if(!b9.hasAttribute('data-nua-txt')){b9.setAttribute('data-nua-txt',cl.textContent);}cl.textContent=L.payNote;}
const b5=unit.querySelectorAll('[data-guests]');if(b5.length){const cc=aq()-(cN?cN.guests:0);b5.forEach(c=>{const n=parseInt(c.getAttribute('data-guests'),10)||1;c.classList.toggle(bX,n===guests);c.classList.toggle(bx,cc+n>at);});}const cY=unit.querySelector(a1);if(!cY)return;const cz=aq();cY.classList.toggle(bX,!!cN);cY.classList.toggle(bx,!cN&&cz>=at);const cB=cY.querySelector(bw);if(cB)cB.textContent=guests;const cG=cY.querySelectorAll(bv);if(cG[1])cG[1].classList.toggle(bx,cz>=at);}
function Z(){const cz=aL();document.querySelectorAll('.cart-stat').forEach(el=>{el.classList.toggle('has-items',cz>0);const v=el.querySelector('.cart-stat_value');if(v)v.textContent=cz;});}


function I(){return Array.from(document.querySelectorAll(a2));}function U(){return Array.from(document.querySelectorAll('[data-time]'));}function aK(){I().forEach(c3=>{


if(c3.value!==(when.date||'')){c3.value=when.date||'';c3.dispatchEvent(new Event('input'));}});U().forEach(c=>
c.classList.toggle(bX,c.getAttribute('data-time')===when.time));H();}






const ap=[];function A(){document.querySelectorAll('.cart_time-select').forEach(box=>{if(box.dataset.nuaWired)return;box.dataset.nuaWired='1';const value=box.querySelector('.cart_time-value');ap.push({box:box,value:value,placeholder:value?value.textContent.trim():''});const bU=box.querySelector('.cart_time-trigger');if(bU){bU.style.cursor='pointer';bU.addEventListener(cf,e=>{e.preventDefault();e.stopPropagation();box.classList.toggle('is-open');});}});if(!document.body.dataset.nuaTimeWired){document.body.dataset.nuaTimeWired='1';document.addEventListener(cf,e=>{ap.forEach(t=>{if(!t.box.contains(e.target))t.box.classList.remove('is-open');});});document.addEventListener('keydown',e=>{if(e.key==='Escape')u();});}}function u(){ap.forEach(t=>t.box.classList.remove('is-open'));}function H(){if(!ap.length)return;const cI=U().find(c=>c.getAttribute('data-time')===when.time);const cm=cI?cI.textContent.trim():null;ap.forEach(t=>{if(t.value)t.value.textContent=cm||t.placeholder;

const cM=t.box.querySelector('.cart_time-icon');if(cM)cM.style.display=cm?NONE:'';});}function C(){I().forEach(c3=>{if(c3.dataset.nuaWired)return;c3.dataset.nuaWired='1';
if(c3.type!=='date'){try{c3.type='date';}catch(e){}}c3.setAttribute('min',aF());c3.addEventListener('change',()=>{when.date=c3.value;bl();});


c3.addEventListener(cf,()=>{try{c3.showPicker();}catch(e){}});

const box=c3.closest('.cart_date-form');if(box){box.setAttribute('data-ph',L.datePh);const cQ=()=>box.classList.toggle('has-date',!!c3.value);c3.addEventListener('change',cQ);c3.addEventListener('input',cQ);cQ();}const cK=c3.closest('form');if(cK)cK.addEventListener('submit',e=>e.preventDefault());});U().forEach(cI=>{if(cI.dataset.nuaWired)return;cI.dataset.nuaWired='1';cI.style.cursor='pointer';cI.addEventListener(cf,e=>{e.preventDefault();e.stopPropagation();when.time=cI.getAttribute('data-time')||'';u();bl();});});}function aX(){cC.forEach(aI);Z();ak();Y();aK();ao();aV.forEach(f=>f());}const aV=[];let bb=Object.keys(cH).length>0;

function bl(){a0(cH);aK();an();}function cU(){const c1=Object.keys(cH).length>0;



if(bb&&!c1){when.date='';when.time='';a9.type='digital';a9.name='';}bb=c1;a0(cH);aX();}


window.nuaAddLine=function(key,cN,open){if(!key||!cN)return;if(!bP(key,cN))return;cU();if(open&&typeof window.openCartDrawer===cE)window.openCartDrawer();};


cC.forEach(unit=>{const key=bV(unit);const cN=cH[key];
const cd=cN&&ci(unit).find(b=>b.getAttribute(a3)===String(cN.duration));P(unit,cd||af(unit));unit.querySelectorAll('.select-item_wrapper').forEach(cI=>{cI.addEventListener(cf,e=>{e.preventDefault();const base=parseFloat(cI.getAttribute('data-price'));if(!base)return;P(unit,cI);if(cH[key]){cH[key].duration=cI.getAttribute(a3);cH[key].base=base;cU();}else{aI(unit);}});});
unit.querySelectorAll('[data-guests]').forEach(cI=>{cI.style.cursor='pointer';cI.addEventListener(cf,e=>{e.preventDefault();e.stopPropagation();const n=parseInt(cI.getAttribute('data-guests'),10)||1;const cc=aq()-(cH[key]?cH[key].guests:0);if(cc+n>at)return;if(!cH[key]){const c=av(unit);if(!c)return;if(!bP(key,bc(unit,c)))return;}cH[key].guests=n;cU();});});
[unit.querySelector('.service_btn-online'),unit.querySelector('.service_btn-salon')].forEach(cZ=>{if(!cZ)return;cZ.addEventListener(cf,e=>{if(typeof window.openCartDrawer!==cE)return;e.preventDefault();if(!cH[key]&&aq()<at){const c=av(unit);if(c&&bP(key,bc(unit,c)))cU();}window.openCartDrawer();});});
const bM=unit.querySelector('.card-shop_main-btn');if(bM)bM.addEventListener(cf,e=>{
if(typeof window.openCartDrawer!==cE)return;e.preventDefault();if(!cH[key]&&aq()<at){const cI=av(unit);if(cI&&bP(key,bc(unit,cI)))cU();}window.openCartDrawer();});const cY=unit.querySelector(a1);if(!cY)return;const cG=cY.querySelectorAll(bv);cY.addEventListener(cf,e=>{if(e.target.closest(bv))return;if(cH[key]||aq()>=at)return;const cI=av(unit);if(!cI)return;if(!bP(key,bc(unit,cI)))return;cU();});if(cG[0])cG[0].addEventListener(cf,e=>{e.stopPropagation();if(!cH[key])return;if(cH[key].guests<=1)delete cH[key];else cH[key].guests-=1;cU();});if(cG[1])cG[1].addEventListener(cf,e=>{e.stopPropagation();if(!cH[key]||aq()>=at)return;cH[key].guests+=1;cU();});});




const aQ=Array.prototype.filter.call(
document.querySelectorAll('.gift-card, .gift-detail'),card=>!card.querySelector('.gc-input, .gc-buy')
);const ag={};

const S='.gift-card_qty-btn, .cart_qty-btn';const T='.gift-card_qty-val, .cart_qty-val';function ba(card){const t=card.querySelector('.txt-headpost, h1, h2, h3, h4');return t?t.textContent.trim():L.gift;}function a8(card){
const a=card.querySelector('a.card-link-overlay')||card.querySelector('a[href*="/gift-cards-categories"]');if(a)return a.getAttribute('href')||'';
return/\/gift-cards-categories\//.test(location.pathname)?location.pathname:'';}function bG(card){const slug=(a8(card).split('/').filter(Boolean).pop()||'')||
ba(card).toLowerCase().replace(/[^a-z0-9]+/g,'-');return'gift:' +slug;}function aR(card){const im=card.querySelector('img');return im?(im.currentSrc||im.getAttribute('src')||''):'';}

function y(card){return card.querySelector('.gift-card_amount');}function K(card){return parseFloat((card.getAttribute('data-gift-price')||'').replace(/[^\d.]/g,''))||0;}function aC(card){const c3=y(card);if(!c3)return K(card);const v=Math.round(parseFloat((c3.value||'').replace(/[^\d.]/g,''))||0);return v>=a4?v:a4;}function ak(){aQ.forEach(card=>{const key=bG(card);const cN=cH[key];const qty=cN?(cN.qty||1):(ag[key]||1);bS(card,T,String(qty));const cp=card.querySelectorAll(S)[0];if(cp)cp.classList.toggle(bx,!cN&&qty<=1);
const bZ=card.querySelector('.gift-card_add');if(bZ){bZ.classList.toggle(bX,!!cN);bS(bZ,bw,String(qty));}const c3=y(card);if(c3&&cN&&document.activeElement!==c3)c3.value=String(cN.amount);});}aQ.forEach(card=>{const key=bG(card);const c3=y(card);if(c3){if(c3.type!=='number'){try{c3.type='number';}catch(e){}}c3.setAttribute('min',String(a4));c3.setAttribute('step','100');if(!c3.value)c3.value=String(K(card)||a4);c3.addEventListener('change',()=>{c3.value=String(aC(card));if(cH[key]){cH[key].amount=aC(card);cU();}});
const cK=c3.closest('form');if(cK)cK.addEventListener('submit',e=>e.preventDefault());}const cu=card.querySelectorAll(S);if(cu[0])cu[0].addEventListener(cf,e=>{e.preventDefault();e.stopPropagation();if(cH[key]){if((cH[key].qty||1)<=1)delete cH[key];else cH[key].qty-=1;cU();}else{ag[key]=Math.max(1,(ag[key]||1)-1);ak();}});if(cu[1])cu[1].addEventListener(cf,e=>{e.preventDefault();e.stopPropagation();if(cH[key]){cH[key].qty=(cH[key].qty||1)+1;cU();}else{ag[key]=(ag[key]||1)+1;ak();}});

function bB(openAfter){const aD=!!card.querySelector(T);const qty=cH[key]
?(aD?(cH[key].qty||1):(cH[key].qty||1)+1)
:(ag[key]||1);

if(!bP(key,{kind:'gift',name:ba(card),amount:aC(card),qty:qty,image:aR(card),href:a8(card)}))return;cU();if(openAfter&&typeof window.openCartDrawer===cE)window.openCartDrawer();}const bZ=card.querySelector('.gift-card_add');if(bZ){
bZ.addEventListener(cf,e=>{if(e.target.closest(bv))return;e.preventDefault();e.stopPropagation();if(cH[key])return;bB(false);});const ch=bZ.querySelectorAll(bv);if(ch[0])ch[0].addEventListener(cf,e=>{e.preventDefault();e.stopPropagation();const l=cH[key];if(!l)return;if((l.qty||1)<=1)delete cH[key];else l.qty-=1;cU();});if(ch[1])ch[1].addEventListener(cf,e=>{e.preventDefault();e.stopPropagation();const l=cH[key];if(!l)return;l.qty=(l.qty||1)+1;cU();});}const bF=card.querySelector('.gift-card_btn')||
card.querySelector('.gift-card_actions a:not(.gift-card_add), .gift-card_actions .w-button:not(.gift-card_add)');if(bF&&bF!==bZ)bF.addEventListener(cf,e=>{e.preventDefault();e.stopPropagation();
if(cH[key]){if(typeof window.openCartDrawer===cE)window.openCartDrawer();return;}bB(true);});});






function aW(c6,sel){const el=c6.querySelector(sel);return el?el.textContent.trim():'';}function bg(v){return parseFloat(String(v||'').replace(/[^\d.]/g,''))||0;}





function aj(c6){const b6=c6.closest('[data-promo-branch]');const v=b6?(b6.getAttribute('data-promo-branch')||'').trim().toLowerCase():'';if(v==='any')return'';if(v==='rawai'||v==='bangtao')return v;return D(location.pathname);}


function bf(name,branch){const slug=name.toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');return'promo:' +slug+(branch==='bangtao'?'-bangtao':'');}document.querySelectorAll('.promo_row').forEach(c6=>{const cZ=c6.querySelector('.offer_row, .promo_row-add');if(!cZ)return;const name=aW(c6,'.promo_row-name');const duration=aW(c6,'.promo_row-time').replace(/[^\d]/g,'');const ct=bg(aW(c6,'.promo_row-new'));if(!name||!ct)return;const br=aj(c6);const key=bf(name,br);const cO=c6.querySelector('a[href]');const c5=c6.querySelector('img:not(.w-dyn-bind-empty)');function aY(){const b7=!!cH[key];cZ.classList.toggle(bX,b7);am(cZ,!b7&&aq()>=at);}cZ.addEventListener(cf,e=>{e.preventDefault();e.stopPropagation();if(cH[key]){if(typeof window.openCartDrawer===cE)window.openCartDrawer();return;}if(aq()>=at)return;if(!bP(key,{name:name,duration:duration,base:ct,guests:1,fixed:true,branch:br,slug:c6.getAttribute('data-promo-slug')||'',image:c5?c5.getAttribute('src'):'',href:(cO&&cO.getAttribute('href')!=='#')?cO.getAttribute('href'):''}))return;cU();if(typeof window.openCartDrawer===cE)window.openCartDrawer();});aV.push(aY);aY();});


const a7=document.querySelector('.cart_component');let bI=null,listEl=null,emptyEl=null,filledEl=null,footerEl=null,payBtn=null,bF=null,termsLine=null,dateInput=null,timeChips=[],whenBlock=null,giftBlock=null,bodyEl=null;

function ck(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');}function cq(n){return ck(n)+cD;}function bS(root,sel,text){const el=(root||document).querySelector(sel);if(el)el.textContent=text;}function am(el,off){if(!el)return;el.style.opacity=off?'0.35':'';el.style.pointerEvents=off?NONE:'';}
function ay(){let al=0,giftTotal=0,fixedTotal=0;Object.keys(cH).forEach(k=>{const l=cH[k];if(b8(l))giftTotal+=bL(l);else if(bH(l))fixedTotal+=bL(l);else al+=bL(l);});const O=Math.round(al*(1-bR(ai())));return{base:al+giftTotal+fixedTotal,online:O+giftTotal+fixedTotal,saved:al-O};}function bp(){const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);}



function ah(){return(typeof window.NUA_BANGTAO_OPEN==='string'&&window.NUA_BANGTAO_OPEN)||'2026-12-20';}function aF(){const t=bp();



const br=ax()||D(location.pathname);return(br==='bangtao'&&t<ah())?ah():t;}



function ao(){const m=aF();I().forEach(c3=>{c3.setAttribute('min',m);if(when.date&&when.date<m){when.date='';c3.value='';try{a0(cH);}catch(e){}}});}






function az(cN){const h=(cN&&cN.href)||'';const s=h.split('?')[0].split('#')[0].replace(/\/+$/,'').split('/').pop();if(!s)return'';return s.split('-').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');}function G(cN,key){const n=cN.name||'';if(!/[\u0400-\u04FF\u3000-\u9FFF]/.test(n))return n;if(cN.kind==='package'){const cX=String(key||'').split(':')[1]||'';return cX?n+ ' / ' +cX.charAt(0).toUpperCase()+cX.slice(1)+ ' Package':n;}const en=az(cN);return en?n+ ' / ' +en:n;}


function aH(iso){const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];const p=String(iso||'').split('-');if(p.length!==3)return iso||'';const m=parseInt(p[1],10);return parseInt(p[2],10)+ ' ' +(M[m-1]||p[1])+ ' ' +p[0];}function ae(){const t=ay();const bo=[],gifts=[],deposits=[];Object.keys(cH).forEach(k=>{const l=cH[k];if(b8(l)){
gifts.push(G(l,k)+ ' \u0e3f' +
Math.round(l.amount||0).toLocaleString('en-US')+
((l.qty||1)>1?' \u00d7 ' +l.qty:''));}else if(aT(l)){
deposits.push(G(l,k)+(l.note?' (' +l.note+ ')':'')+
((l.guests||1)>1?' \u00d7 ' +l.guests:''));}else if(l.kind==='package'){bo.push(G(l,k)+(l.note?' (' +l.note+ ')':''));}else{bo.push(G(l,k)+ ' (' +l.duration+ ' min) \u00d7 ' +l.guests);}});

const aS=gifts.length>0&&bo.length===0&&deposits.length===0;
const bN=bo.length===0;const cs=[];if(bo.length)cs.push('Treatments: ' +bo.join(', '));
if(deposits.length)cs.push(deposits.join(', '));if(gifts.length){cs.push((gifts.length>1?'Gift cards: ':'Gift card: ')+gifts.join(', '));cs.push('Type: ' +(a9.type===PHYS?'Physical':'Digital'));if(a9.name)cs.push('Recipient: ' +a9.name);}if(bN){
cs.push('Order date: ' +aH(bp()));}else{if(when.date)cs.push('Date: ' +aH(when.date));if(when.time)cs.push('Preferred time: ' +(ac[when.time]||when.time));}cs.push('Total: \u0e3f' +Math.round(t.base).toLocaleString('en-US'));cs.push('Payment: Pay at salon');if(aS){return"Hi! I'd like to buy " +(gifts.length>1?'gift cards':'a gift card')+
'. ' +cs.join(', ')+ '. Thank you!';}if(bN){return"Hi! I'd like to top up my NUA balance. " +cs.join(', ')+ '. Thank you!';}return"Hi! I'd like to book at " +a5[ai()]+ '. ' +cs.join(', ')+
'. Please confirm the exact appointment time. Thank you!';}






function E(){if(!footerEl||giftBlock)return;giftBlock=document.createElement(cg);giftBlock.className='nua-gift';const cx=document.createElement(cg);cx.className='nua-gift_title';cx.textContent=L.gift;const cA=document.createElement(cg);cA.className='nua-gift_types';[['digital',L.digital],[PHYS,L.physical]].forEach(pair=>{const b=document.createElement('button');b.type='button';b.className='nua-gift_type';b.setAttribute('data-type',pair[0]);b.textContent=pair[1];b.addEventListener(cf,()=>{a9.type=pair[0];a0(cH);Y();});cA.appendChild(b);});const cL=document.createElement(cg);cL.className='nua-gift_hint';const cm=document.createElement('label');cm.className='nua-gift_label';cm.setAttribute('for','nua-gift-name');cm.textContent=L.recipient;const name=document.createElement('input');name.className='nua-gift_name';name.id='nua-gift-name';name.type='text';name.autocomplete='name';name.placeholder=L.recipientPh;name.value=a9.name;name.setAttribute('aria-required','true');name.addEventListener('input',()=>{a9.name=name.value.replace(/\s+/g,' ').replace(/^\s/,'');a0(cH);
aJ();an();});const cR=document.createElement(cg);cR.className='nua-gift_need';cR.textContent=L.nameNeeded;giftBlock.appendChild(cx);giftBlock.appendChild(cA);giftBlock.appendChild(cL);giftBlock.appendChild(cm);giftBlock.appendChild(name);giftBlock.appendChild(cR);
footerEl.insertBefore(giftBlock,footerEl.firstChild);}

function F(){if(!footerEl||termsLine)return;termsLine=document.createElement(cg);termsLine.className='nua-terms';const cO=document.createElement('a');cO.href=au;cO.target='_blank';cO.rel='noopener';cO.textContent=L.termsLink;termsLine.appendChild(document.createTextNode(L.termsBefore));termsLine.appendChild(cO);termsLine.appendChild(document.createTextNode(L.termsAfter));footerEl.appendChild(termsLine);}function aJ(){if(!giftBlock)return;const cV=W();giftBlock.style.display=cV?'':NONE;if(!cV)return;Array.prototype.forEach.call(giftBlock.querySelectorAll('.nua-gift_type'),b=>{const on=b.getAttribute('data-type')===a9.type;b.classList.toggle(bX,on);b.setAttribute('aria-pressed',on?'true':'false');});const cL=giftBlock.querySelector('.nua-gift_hint');if(cL)cL.textContent=a9.type===PHYS?L.atSalon:L.byEmail;const name=giftBlock.querySelector('.nua-gift_name');
if(name&&name!==document.activeElement)name.value=a9.name;
const cR=giftBlock.querySelector('.nua-gift_need');if(cR)cR.style.display=aB()?NONE:'';}







let a6=null,addrHome='',addrTail=false;function N(branch){if(!a6){const cW=document.querySelector('.cart_salon-addr');if(cW){a6=cW;addrTail=true;}else{const box=document.querySelector('.cart_info-text');if(!box)return;a6=Array.from(box.childNodes).find(n=>n.nodeType===3&&n.textContent.trim());if(!a6)return;}addrHome=a6.textContent;}if(!branch){a6.textContent=addrHome;return;}if(addrTail){a6.textContent=branch==='bangtao'?L.brTail:L.rwTail;return;}a6.textContent=(branch==='bangtao'&&L.brAddr)?L.brAddr:addrHome;}function Y(){if(!a7||!listEl||!bI)return;const keys=Object.keys(cH);const c1=keys.length>0;


const bm=bodyEl;const bJ=bm&&bm.scrollTop;if(emptyEl)emptyEl.style.display=c1?NONE:'';if(filledEl)filledEl.style.display=c1?'':NONE;if(footerEl)footerEl.style.display=c1?'':NONE;



N(c1?ai():null);listEl.innerHTML='';keys.forEach(key=>{const cN=cH[key];const c6=bI.cloneNode(true);const c2=c6.querySelector('.cart_item-img');if(c2){if(cN.image){c2.setAttribute('src',cN.image);c2.removeAttribute('srcset');c2.removeAttribute('sizes');}else{c2.style.display=NONE;}}bS(c6,bC,cN.name);bS(c6,'.cart_qty-val',String(bK(cN)));if(b8(cN)){
const cw=c6.querySelector(bA);if(cw)cw.style.display=NONE;const cr=c6.querySelector(bz);if(cr)cr.style.display=NONE;bS(c6,bu,L.gift);bS(c6,by,cq(bL(cN)));}else if(cN.kind==='package'||aT(cN)){

const ce=c6.querySelector(bA);if(ce)ce.style.display=NONE;bS(c6,bu,cN.note||cN.category||'');

const b3=c6.querySelector(bu);if(b3){b3.style.textTransform=NONE;b3.style.letterSpacing='0';b3.style.fontSize='13px';b3.style.lineHeight='1.45';b3.style.opacity='0.7';}const ca=c6.querySelector(bz);if(ca)ca.style.display=NONE;bS(c6,by,cq(bL(cN)));}else if(bH(cN)){
bS(c6,bA,cN.duration+L.min);bS(c6,bu,cN.category||L.promo);const be=c6.querySelector(bz);if(be)be.style.display=NONE;bS(c6,by,cq(bL(cN)));}else{bS(c6,bA,cN.duration+L.min);bS(c6,bu,cN.category||'');const bE=bL(cN);const cT=bR(aE(key,cN)||ai());bS(c6,by,cq(bE*(1-cT)));const cb=c6.querySelector(bz);if(cb)cb.style.display=cT?'':NONE;bS(c6,bz,cq(bE));}
if(cN.href){[c2,c6.querySelector(bC)].forEach(el=>{if(!el)return;el.style.cursor='pointer';el.addEventListener(cf,()=>{location.href=cN.href;});});}const bQ=c6.querySelectorAll('.cart_qty-btn');if(bQ[0])bQ[0].addEventListener(cf,()=>{const l=cH[key];if(!l)return;if(bK(l)<=1)delete cH[key];else if(b8(l))l.qty-=1;else l.guests-=1;cU();});if(bQ[1])bQ[1].addEventListener(cf,()=>{const l=cH[key];if(!l)return;if(b8(l)){l.qty+=1;}else{if(aq()>=at)return;l.guests+=1;}cU();});const rm=c6.querySelector('.cart_item-remove');if(rm){rm.style.cursor='pointer';rm.addEventListener(cf,()=>{delete cH[key];cU();});}listEl.appendChild(c6);});const t=ay();

const bk=a7.querySelector('.cart_save-note');if(bk)bk.style.display=t.saved>0?'':NONE;



['.cart_sum-discount','.cart_sum-base'].forEach(sel=>{const el=a7.querySelector(sel);const c6=el?el.closest('.cart_summary-row'):null;if(c6)c6.style.display=t.saved>0?'':NONE;});bS(a7,'.cart_sum-base',cq(t.base));bS(a7,'.cart_sum-discount','−' +cq(t.saved));bS(a7,'.cart_sum-total',cq(t.online));bS(a7,'.cart_pay-sum',cq(t.online));


if(bF){let bs=bF.querySelector('.cart_pay-sum');if(!bs){bs=document.createElement(cg);bs.className='cart_pay-sum';bF.appendChild(bs);}bs.textContent=cq(t.base);}aK();aJ();an();if(bm)bm.scrollTop=bJ;}

function an(){const c1=Object.keys(cH).length>0;
const bd=z();const cv=c1&&(!bd||(!!when.date&&!!when.time))&&aB();if(whenBlock)whenBlock.style.display=bd?'':NONE;const b2=B&&X();if(payBtn)payBtn.style.display=b2?'':NONE;if(termsLine)termsLine.style.display=b2?'':NONE;am(payBtn,!cv);am(bF,!cv);if(bF){bF.setAttribute('href',cv
?'https://wa.me/' +bW()+ '?text=' +encodeURIComponent(ae())
:'#');bF.setAttribute('target','_blank');bF.setAttribute('rel','noopener');}}


function aP(){if(!a7)return;const vv=window.visualViewport;const h=vv?vv.height:window.innerHeight;a7.style.setProperty('height',Math.round(h)+ 'px','important');}
function J(root){if(!root)return;Array.prototype.forEach.call(root.querySelectorAll('form'),function(cK){var cy=cK.querySelector('input[name="cf-turnstile-response"]');if(cy){var box=cy;while(box.parentNode&&box.parentNode!==cK)box=box.parentNode;if(box.parentNode===cK&&!box.querySelector('input:not([type="hidden"]), select, textarea')){cK.removeChild(box);}}cK.addEventListener('submit',function(e){e.preventDefault();});var cY=cK.closest('.w-form');if(cY)cY.classList.remove('w-form-loading','w-form-done','w-form-fail');});}if(a7){J(a7);aP();window.addEventListener('resize',aP);window.addEventListener('orientationchange',aP);if(window.visualViewport){window.visualViewport.addEventListener('resize',aP);window.visualViewport.addEventListener('scroll',aP);}listEl=a7.querySelector('.cart_list');emptyEl=a7.querySelector('.cart_empty');filledEl=a7.querySelector('.cart_filled');footerEl=a7.querySelector('.cart_footer');E();F();payBtn=a7.querySelector('.card-shop_main-btn.cart, .cart_btn-pay');bF=a7.querySelector('.cart_btn-book');dateInput=a7.querySelector(a2);whenBlock=a7.querySelector('.cart_when');timeChips=Array.from(a7.querySelectorAll('.cart_time-row .select-item_wrapper'));
bodyEl=a7.querySelector('.cart_body');if(bodyEl){if(giftBlock)bodyEl.appendChild(giftBlock);if(whenBlock)bodyEl.appendChild(whenBlock);}
if(listEl){bI=listEl.querySelector('.cart_item');if(bI)bI.remove();}

C();A();if(payBtn)payBtn.addEventListener(cf,e=>{e.preventDefault();if(!B||!X())return;if(z()&&(!when.date||!when.time))return;if(!aB())return;V();});}
window.addEventListener('storage',e=>{if(e.key===aM){cH=bh();when=bj();a9=bi();aX();}});


if(/\/payment-successful\/?$/.test(location.pathname)&&Object.keys(cH).length){cH={};cU();}C();o();q();aX();


const aA=document.querySelectorAll('.shop_filter-btn[data-filter]');const aO=document.querySelectorAll('.shop-list .w-dyn-item');function ad(cZ){const bn=(cZ.getAttribute('data-filter')||'').trim().toUpperCase();aA.forEach(b=>b.classList.remove(bX));cZ.classList.add(bX);aO.forEach(item=>{const cw=item.querySelector('.shop-card_tag');const c7=cw?cw.textContent.trim().toUpperCase():'';if(bn==='ALL'||c7.includes(bn)){item.classList.remove('is-hidden');item.style.opacity='0';item.style.transform='translateY(10px)';setTimeout(()=>{item.style.opacity='1';item.style.transform='translateY(0)';},30);}else{item.classList.add('is-hidden');}});}aA.forEach(cZ=>{cZ.style.cursor='pointer';cZ.addEventListener(cf,()=>ad(cZ));});const b0=Array.from(aA).find(b=>(b.getAttribute('data-filter')||'').toLowerCase()==='all')||aA[0];if(b0)b0.classList.add(bX);});