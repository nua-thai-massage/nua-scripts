/* Корзина iamnua.com.
   Это рабочая, сжатая версия — ровно та, что стояла в Footer code
   до выноса. Читаемый исходник лежит в приватном nua-site,
   файл shop-cart-script.html; сжимается скриптом minify-cart.py.
   Править здесь руками не нужно: правка пойдёт в исходник. */

document.addEventListener('DOMContentLoaded',()=>{if(window.__nuaShopInit)return;window.__nuaShopInit=true;const F=0.15;const ao=4;const aX=1000;const aG='nua_cart_v1';const cn=' ฿';const z=true;const O='https://hook.eu1.make.com/gu8q1heohu68pvhdsg38uretbwx75b7w';const aY='66937680980';const bM='is-active';const b1='click';const bl='.cart-counter_btn';const PHYS='physical';const aW='data-duration';const co='function';const NONE='none';const bt='.cart_item-title';const b2='div';const bp='.cart_price-old';const bo='.cart_price-new';const bm='.cart-counter_value';const aU='.cart-btn-wrapper';const aV='.cart_date-field';const bk='.cart_item-cat';const bn='is-disabled';const bq='.cart_item-tag';const Z={morning:'10:00–13:00',day:'13:00–17:00',evening:'17:00–21:00'};





const bN=(document.documentElement.lang||'en').toLowerCase().slice(0,2);const cp={en:{min:' min',gift:'Gift card',promo:'Special offer',datePh:'Select date',digital:'Digital',physical:'Physical',byEmail:'We send a PDF certificate by email.',atSalon:'Printed card, collect at either branch.',recipient:'Who is it for?',recipientPh:'Recipient name',nameNeeded:'Needed to issue the certificate.',termsBefore:'By paying you agree to the ',termsLink:'Booking, Payment & Cancellation Terms',termsAfter:'.',brNote:'Booking at: ',brRawai:'Rawai',brBangtao:'Bang Tao',brAsk:'Your cart holds treatments from the other spa. Clear it and start a new order for {b}?'},ru:{min:' мин',gift:'Подарочная карта',promo:'Акция',datePh:'Выберите дату',digital:'Электронный',physical:'Пластиковый',byEmail:'Пришлём сертификат PDF на почту.',atSalon:'Печатная карта, забрать в любом салоне.',recipient:'Кому сертификат',recipientPh:'Имя получателя',nameNeeded:'Нужно, чтобы оформить сертификат.',termsBefore:'Оплачивая, вы соглашаетесь с ',termsLink:'условиями бронирования, оплаты и отмены',termsAfter:'.',brNote:'Запись в салон: ',brRawai:'Раваи',brBangtao:'Банг Тао',brAsk:'В корзине услуги другого салона. Очистить её и начать заказ для филиала «{b}»?'},zh:{min:' 分钟',gift:'礼品卡',promo:'特惠',datePh:'选择日期',digital:'电子卡',physical:'实体卡',byEmail:'我们会将 PDF 礼品卡发送到邮箱。',atSalon:'实体卡，可在任一门店领取。',recipient:'送给谁',recipientPh:'收礼人姓名',nameNeeded:'开具礼品卡需要填写姓名。',termsBefore:'付款即表示您同意',termsLink:'预订、付款和取消条款',termsAfter:'。',brNote:'预约门店：',brRawai:'拉威',brBangtao:'邦涛',brAsk:'购物车中有另一家门店的项目。清空并为「{b}」开始新订单吗？'}};const L=cp[bN]||cp.en;
const ap=(bN==='en'?'':'/' +bN)+ '/terms';function a9(){try{const ct=JSON.parse(localStorage.getItem(aG)||'null');return(ct&&ct.items&&typeof ct.items==='object')?ct.items:{};}catch(e){return{};}}function bb(){try{const ct=JSON.parse(localStorage.getItem(aG)||'null');const w=ct&&ct.when;return(w&&typeof w==='object')?{date:w.date||'',time:w.time||''}:{date:'',time:''};}catch(e){return{date:'',time:''};}}

function ba(){try{const ct=JSON.parse(localStorage.getItem(aG)||'null');const g=ct&&ct.gift;return(g&&typeof g==='object')
?{type:g.type===PHYS?PHYS:'digital',name:g.name||''}:{type:'digital',name:''};}catch(e){return{type:'digital',name:''};}}function aT(items){try{localStorage.setItem(aG,JSON.stringify({items:items,when:when,gift:a1}));}catch(e){}}let cr=a9();let when=bb();let a1=ba();


if(!Object.keys(cr).length){when={date:'',time:''};a1={type:'digital',name:''};}


function bW(cx){return!!cx&&cx.kind==='gift';}

function aM(cx){return!!cx&&cx.kind==='deposit';}
function by(cx){return!!cx&&cx.fixed===true;}function bC(cx){return bW(cx)?(cx.qty||1):(cx.guests||1);}function bB(cx){return bW(cx)?(cx.amount||0)*(cx.qty||1)
:(cx.base||0)*(cx.guests||1);}function u(){return Object.keys(cr).some(k=>!bW(cr[k])&&!aM(cr[k]));}function T(){return Object.keys(cr).some(k=>bW(cr[k]));}









const j='custom-amount-gift-card';const an={'gift:custom-amount':j,'gift:golden-resonance':'golden-resonance-therapy-gift-card-special-edition'};
function X(href){const cB=String(href||'').split(/[?#]/)[0].replace(/\/+$/,'');const cc=cB.split('/');return cc.length>1?cc[cc.length-1]:'';}



















const am='nua_branch';function A(p){return/-bangtao(\/|$)/.test(String(p||''))?'bangtao':'rawai';}function az(key,cx){if(cx&&cx.branch)return cx.branch;if(bW(cx)||aM(cx))return null;const href=cx&&cx.href;if(key.indexOf('package:')===0){return A(key.slice(8))==='bangtao'?'bangtao':A(href);}
if(key.indexOf('promo:')===0)return null;return A(X(href));}
function as(){const keys=Object.keys(cr);for(let i=0;i<keys.length;i++){const b=az(keys[i],cr[keys[i]]);if(b)return b;}return null;}function N(){try{return localStorage.getItem(am)||'';}catch(e){return'';}}function ar(b){return b==='bangtao'?L.brBangtao:L.brRawai;}


function bG(key,cx){const b=az(key,cx);const cI=as();if(b&&cI&&b!==cI){if(!window.confirm(L.brAsk.replace('{b}',ar(b))))return false;Object.keys(cr).forEach(k=>{delete cr[k];});}cr[key]=cx;return true;}function aN(key,cx){if(key.indexOf('package:')===0){return{kind:'package',slug:key.slice(8),qty:1};}if(bW(cx)){const slug=an[key]||X(cx.href);const cM={kind:'gift',slug:slug,qty:cx.qty||1};if(slug===j)cM.amount=cx.amount||0;return cM;}if(key.indexOf('deposit:')===0){return{kind:'deposit',slug:key.slice(8),qty:cx.guests||1};}if(key.indexOf('promo:')===0){return{kind:'promo',slug:cx.slug||'',qty:1};}return{kind:'service',slug:X(cx.href),duration:parseInt(cx.duration,10)||0,guests:cx.guests||1};}function aA(){return Object.keys(cr).map(k=>aN(k,cr[k]));}


function U(){const b8=aA();return b8.length>0&&b8.every(l=>
!!l.slug&&(l.kind!=='service'||l.duration>0));}function q(){return{locale:bN,branch:as()||N()||'rawai',when:{date:when.date||'',time:when.time||''},gift:{type:a1.type||'digital',name:a1.name||''},items:aA()};}


function S(){const cu=document.createElement('form');cu.method='POST';cu.action=O;cu.style.display=NONE;const b5=document.createElement('input');b5.type='hidden';b5.name='payload';b5.value=JSON.stringify(q());cu.appendChild(b5);document.body.appendChild(cu);cu.submit();}
function ax(){return!T()||!!String(a1.name||'').trim();}
function al(){return Object.keys(cr).reduce((n,k)=>
n+(bW(cr[k])||aM(cr[k])?0:(cr[k].guests||0)),0);}
function aF(){return Object.keys(cr).reduce((n,k)=>n+bC(cr[k]),0);}


const cl=document.querySelectorAll('.shop_card, .service_info');function bJ(unit){return unit.querySelector('.txt-headpost, h1')||document.querySelector('h1');}function bj(unit){const t=bJ(unit);return t?t.textContent.trim():'';}





function bL(unit){const slug=bj(unit).toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');return slug+(A(bi(unit))==='bangtao'?'-bangtao':'');}function b4(unit){return Array.from(unit.querySelectorAll('.select-item_wrapper')).filter(b=>
window.getComputedStyle(b).display!==NONE&&parseFloat(b.getAttribute('data-price'))
);}function aq(unit){return b4(unit).find(b=>b.classList.contains(bM))||null;}function ac(unit){const cz=b4(unit);return cz.find(b=>b.getAttribute(aW)==='60')||cz[0]||null;}function K(unit,cs){unit.querySelectorAll('.select-item_wrapper[data-price]').forEach(b=>b.classList.remove(bM));if(cs)cs.classList.add(bM);}





function aS(unit){const cK=unit.querySelector('.shop_card-image')||
document.querySelector('.service_gallery-main img, .service_gallery img');return cK?(cK.currentSrc||cK.getAttribute('src')||''):'';}function Y(unit){const t=unit.querySelector('.shop-card_tag, .service_tag');return t?t.textContent.trim():'';}function bi(unit){const box=unit.closest('.w-dyn-item')||unit.parentElement;const a=box?box.querySelector('a.card-link-overlay'):null;if(a)return a.getAttribute('href')||'';


return/\/services\//.test(location.pathname)?location.pathname:'';}function a4(unit,cs){return{name:bj(unit),duration:cs.getAttribute(aW),base:parseFloat(cs.getAttribute('data-price')),guests:1,image:aS(unit),category:Y(unit),href:bi(unit)};}function aB(unit){const cx=cr[bL(unit)];const cs=aq(unit);const base=cs?parseFloat(cs.getAttribute('data-price')):0;const guests=cx?cx.guests:1;const bF=unit.querySelector('.price');const cb=unit.querySelector('.old-price');if(base){if(bF)bF.textContent=b6(base*(1-F)*guests)+cn;if(cb)cb.textContent=b6(base*guests)+cn;}
const bS=unit.querySelector('.service_price-full');if(base&&bS)bS.textContent=b6(base*guests)+cn;
const bT=unit.querySelectorAll('[data-guests]');if(bT.length){const bY=al()-(cx?cx.guests:0);bT.forEach(c=>{const n=parseInt(c.getAttribute('data-guests'),10)||1;c.classList.toggle(bM,n===guests);c.classList.toggle(bn,bY+n>ao);});}const cG=unit.querySelector(aU);if(!cG)return;const cj=al();cG.classList.toggle(bM,!!cx);cG.classList.toggle(bn,!cx&&cj>=ao);const cm=cG.querySelector(bm);if(cm)cm.textContent=guests;const cq=cG.querySelectorAll(bl);if(cq[1])cq[1].classList.toggle(bn,cj>=ao);}
function W(){const cj=aF();document.querySelectorAll('.cart-stat').forEach(el=>{el.classList.toggle('has-items',cj>0);const v=el.querySelector('.cart-stat_value');if(v)v.textContent=cj;});}


function G(){return Array.from(document.querySelectorAll(aV));}function R(){return Array.from(document.querySelectorAll('[data-time]'));}function aE(){G().forEach(cL=>{


if(cL.value!==(when.date||'')){cL.value=when.date||'';cL.dispatchEvent(new Event('input'));}});R().forEach(c=>
c.classList.toggle(bM,c.getAttribute('data-time')===when.time));E();}






const ak=[];function x(){document.querySelectorAll('.cart_time-select').forEach(box=>{if(box.dataset.nuaWired)return;box.dataset.nuaWired='1';const value=box.querySelector('.cart_time-value');ak.push({box:box,value:value,placeholder:value?value.textContent.trim():''});const bK=box.querySelector('.cart_time-trigger');if(bK){bK.style.cursor='pointer';bK.addEventListener(b1,e=>{e.preventDefault();e.stopPropagation();box.classList.toggle('is-open');});}});if(!document.body.dataset.nuaTimeWired){document.body.dataset.nuaTimeWired='1';document.addEventListener(b1,e=>{ak.forEach(t=>{if(!t.box.contains(e.target))t.box.classList.remove('is-open');});});document.addEventListener('keydown',e=>{if(e.key==='Escape')o();});}}function o(){ak.forEach(t=>t.box.classList.remove('is-open'));}function E(){if(!ak.length)return;const cs=R().find(c=>c.getAttribute('data-time')===when.time);const b7=cs?cs.textContent.trim():null;ak.forEach(t=>{if(t.value)t.value.textContent=b7||t.placeholder;

const cw=t.box.querySelector('.cart_time-icon');if(cw)cw.style.display=b7?NONE:'';});}function y(){G().forEach(cL=>{if(cL.dataset.nuaWired)return;cL.dataset.nuaWired='1';
if(cL.type!=='date'){try{cL.type='date';}catch(e){}}cL.setAttribute('min',bh());cL.addEventListener('change',()=>{when.date=cL.value;bd();});


cL.addEventListener(b1,()=>{try{cL.showPicker();}catch(e){}});

const box=cL.closest('.cart_date-form');if(box){box.setAttribute('data-ph',L.datePh);const cA=()=>box.classList.toggle('has-date',!!cL.value);cL.addEventListener('change',cA);cL.addEventListener('input',cA);cA();}const cu=cL.closest('form');if(cu)cu.addEventListener('submit',e=>e.preventDefault());});R().forEach(cs=>{if(cs.dataset.nuaWired)return;cs.dataset.nuaWired='1';cs.style.cursor='pointer';cs.addEventListener(b1,e=>{e.preventDefault();e.stopPropagation();when.time=cs.getAttribute('data-time')||'';o();bd();});});}function aQ(){cl.forEach(aB);W();af();V();aE();aO.forEach(f=>f());}const aO=[];let a3=Object.keys(cr).length>0;

function bd(){aT(cr);aE();aj();}function cD(){const cJ=Object.keys(cr).length>0;



if(a3&&!cJ){when.date='';when.time='';a1.type='digital';a1.name='';}a3=cJ;aT(cr);aQ();}


window.nuaAddLine=function(key,cx,open){if(!key||!cx)return;if(!bG(key,cx))return;cD();if(open&&typeof window.openCartDrawer===co)window.openCartDrawer();};


cl.forEach(unit=>{const key=bL(unit);const cx=cr[key];
const bZ=cx&&b4(unit).find(b=>b.getAttribute(aW)===String(cx.duration));K(unit,bZ||ac(unit));unit.querySelectorAll('.select-item_wrapper').forEach(cs=>{cs.addEventListener(b1,e=>{e.preventDefault();const base=parseFloat(cs.getAttribute('data-price'));if(!base)return;K(unit,cs);if(cr[key]){cr[key].duration=cs.getAttribute(aW);cr[key].base=base;cD();}else{aB(unit);}});});
unit.querySelectorAll('[data-guests]').forEach(cs=>{cs.style.cursor='pointer';cs.addEventListener(b1,e=>{e.preventDefault();e.stopPropagation();const n=parseInt(cs.getAttribute('data-guests'),10)||1;const bY=al()-(cr[key]?cr[key].guests:0);if(bY+n>ao)return;if(!cr[key]){const c=aq(unit);if(!c)return;if(!bG(key,a4(unit,c)))return;}cr[key].guests=n;cD();});});
[unit.querySelector('.service_btn-online'),unit.querySelector('.service_btn-salon')].forEach(cH=>{if(!cH)return;cH.addEventListener(b1,e=>{if(typeof window.openCartDrawer!==co)return;e.preventDefault();if(!cr[key]&&al()<ao){const c=aq(unit);if(c&&bG(key,a4(unit,c)))cD();}window.openCartDrawer();});});
const bD=unit.querySelector('.card-shop_main-btn');if(bD)bD.addEventListener(b1,e=>{
if(typeof window.openCartDrawer!==co)return;e.preventDefault();if(!cr[key]&&al()<ao){const cs=aq(unit);if(cs&&bG(key,a4(unit,cs)))cD();}window.openCartDrawer();});const cG=unit.querySelector(aU);if(!cG)return;const cq=cG.querySelectorAll(bl);cG.addEventListener(b1,e=>{if(e.target.closest(bl))return;if(cr[key]||al()>=ao)return;const cs=aq(unit);if(!cs)return;if(!bG(key,a4(unit,cs)))return;cD();});if(cq[0])cq[0].addEventListener(b1,e=>{e.stopPropagation();if(!cr[key])return;if(cr[key].guests<=1)delete cr[key];else cr[key].guests-=1;cD();});if(cq[1])cq[1].addEventListener(b1,e=>{e.stopPropagation();if(!cr[key]||al()>=ao)return;cr[key].guests+=1;cD();});});




const aJ=Array.prototype.filter.call(
document.querySelectorAll('.gift-card, .gift-detail'),card=>!card.querySelector('.gc-input, .gc-buy')
);const ad={};

const P='.gift-card_qty-btn, .cart_qty-btn';const Q='.gift-card_qty-val, .cart_qty-val';function a2(card){const t=card.querySelector('.txt-headpost, h1, h2, h3, h4');return t?t.textContent.trim():L.gift;}function a0(card){
const a=card.querySelector('a.card-link-overlay')||card.querySelector('a[href*="/gift-cards-categories"]');if(a)return a.getAttribute('href')||'';
return/\/gift-cards-categories\//.test(location.pathname)?location.pathname:'';}function bx(card){const slug=(a0(card).split('/').filter(Boolean).pop()||'')||
a2(card).toLowerCase().replace(/[^a-z0-9]+/g,'-');return'gift:' +slug;}function aK(card){const im=card.querySelector('img');return im?(im.currentSrc||im.getAttribute('src')||''):'';}

function r(card){return card.querySelector('.gift-card_amount');}function I(card){return parseFloat((card.getAttribute('data-gift-price')||'').replace(/[^\d.]/g,''))||0;}function aw(card){const cL=r(card);if(!cL)return I(card);const v=Math.round(parseFloat((cL.value||'').replace(/[^\d.]/g,''))||0);return v>=aX?v:aX;}function af(){aJ.forEach(card=>{const key=bx(card);const cx=cr[key];const qty=cx?(cx.qty||1):(ad[key]||1);bI(card,Q,String(qty));const b9=card.querySelectorAll(P)[0];if(b9)b9.classList.toggle(bn,!cx&&qty<=1);
const bO=card.querySelector('.gift-card_add');if(bO){bO.classList.toggle(bM,!!cx);bI(bO,bm,String(qty));}const cL=r(card);if(cL&&cx&&document.activeElement!==cL)cL.value=String(cx.amount);});}aJ.forEach(card=>{const key=bx(card);const cL=r(card);if(cL){if(cL.type!=='number'){try{cL.type='number';}catch(e){}}cL.setAttribute('min',String(aX));cL.setAttribute('step','100');if(!cL.value)cL.value=String(I(card)||aX);cL.addEventListener('change',()=>{cL.value=String(aw(card));if(cr[key]){cr[key].amount=aw(card);cD();}});
const cu=cL.closest('form');if(cu)cu.addEventListener('submit',e=>e.preventDefault());}const ce=card.querySelectorAll(P);if(ce[0])ce[0].addEventListener(b1,e=>{e.preventDefault();e.stopPropagation();if(cr[key]){if((cr[key].qty||1)<=1)delete cr[key];else cr[key].qty-=1;cD();}else{ad[key]=Math.max(1,(ad[key]||1)-1);af();}});if(ce[1])ce[1].addEventListener(b1,e=>{e.preventDefault();e.stopPropagation();if(cr[key]){cr[key].qty=(cr[key].qty||1)+1;cD();}else{ad[key]=(ad[key]||1)+1;af();}});

function bu(openAfter){const ay=!!card.querySelector(Q);const qty=cr[key]
?(ay?(cr[key].qty||1):(cr[key].qty||1)+1)
:(ad[key]||1);

if(!bG(key,{kind:'gift',name:a2(card),amount:aw(card),qty:qty,image:aK(card),href:a0(card)}))return;cD();if(openAfter&&typeof window.openCartDrawer===co)window.openCartDrawer();}const bO=card.querySelector('.gift-card_add');if(bO){
bO.addEventListener(b1,e=>{if(e.target.closest(bl))return;e.preventDefault();e.stopPropagation();if(cr[key])return;bu(false);});const b3=bO.querySelectorAll(bl);if(b3[0])b3[0].addEventListener(b1,e=>{e.preventDefault();e.stopPropagation();const l=cr[key];if(!l)return;if((l.qty||1)<=1)delete cr[key];else l.qty-=1;cD();});if(b3[1])b3[1].addEventListener(b1,e=>{e.preventDefault();e.stopPropagation();const l=cr[key];if(!l)return;l.qty=(l.qty||1)+1;cD();});}const bw=card.querySelector('.gift-card_btn')||
card.querySelector('.gift-card_actions a:not(.gift-card_add), .gift-card_actions .w-button:not(.gift-card_add)');if(bw&&bw!==bO)bw.addEventListener(b1,e=>{e.preventDefault();e.stopPropagation();
if(cr[key]){if(typeof window.openCartDrawer===co)window.openCartDrawer();return;}bu(true);});});






function aP(cO,sel){const el=cO.querySelector(sel);return el?el.textContent.trim():'';}function a8(v){return parseFloat(String(v||'').replace(/[^\d.]/g,''))||0;}





function ae(cO){const bU=cO.closest('[data-promo-branch]');const v=bU?(bU.getAttribute('data-promo-branch')||'').trim().toLowerCase():'';if(v==='any')return'';if(v==='rawai'||v==='bangtao')return v;return A(location.pathname);}


function a7(name,branch){const slug=name.toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');return'promo:' +slug+(branch==='bangtao'?'-bangtao':'');}document.querySelectorAll('.promo_row').forEach(cO=>{const cH=cO.querySelector('.offer_row, .promo_row-add');if(!cH)return;const name=aP(cO,'.promo_row-name');const duration=aP(cO,'.promo_row-time').replace(/[^\d]/g,'');const cd=a8(aP(cO,'.promo_row-new'));if(!name||!cd)return;const br=ae(cO);const key=a7(name,br);const cy=cO.querySelector('a[href]');const cN=cO.querySelector('img:not(.w-dyn-bind-empty)');function aR(){const bV=!!cr[key];cH.classList.toggle(bM,bV);ah(cH,!bV&&al()>=ao);}cH.addEventListener(b1,e=>{e.preventDefault();e.stopPropagation();if(cr[key]){if(typeof window.openCartDrawer===co)window.openCartDrawer();return;}if(al()>=ao)return;if(!bG(key,{name:name,duration:duration,base:cd,guests:1,fixed:true,branch:br,slug:cO.getAttribute('data-promo-slug')||'',image:cN?cN.getAttribute('src'):'',href:(cy&&cy.getAttribute('href')!=='#')?cy.getAttribute('href'):''}))return;cD();if(typeof window.openCartDrawer===co)window.openCartDrawer();});aO.push(aR);aR();});


const aZ=document.querySelector('.cart_component');let bz=null,listEl=null,emptyEl=null,filledEl=null,footerEl=null,payBtn=null,bw=null,termsLine=null,dateInput=null,timeChips=[],whenBlock=null,giftBlock=null,bodyEl=null,branchRow=null;

function b6(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');}function ca(n){return b6(n)+cn;}function bI(root,sel,text){const el=(root||document).querySelector(sel);if(el)el.textContent=text;}function ah(el,off){if(!el)return;el.style.opacity=off?'0.35':'';el.style.pointerEvents=off?NONE:'';}
function at(){let ag=0,giftTotal=0,fixedTotal=0;Object.keys(cr).forEach(k=>{const l=cr[k];if(bW(l))giftTotal+=bB(l);else if(by(l))fixedTotal+=bB(l);else ag+=bB(l);});const J=Math.round(ag*(1-F));return{base:ag+giftTotal+fixedTotal,online:J+giftTotal+fixedTotal,saved:ag-J};}function bh(){const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);}






function au(cx){const h=(cx&&cx.href)||'';const s=h.split('?')[0].split('#')[0].replace(/\/+$/,'').split('/').pop();if(!s)return'';return s.split('-').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');}function D(cx,key){const n=cx.name||'';if(!/[\u0400-\u04FF\u3000-\u9FFF]/.test(n))return n;if(cx.kind==='package'){const cF=String(key||'').split(':')[1]||'';return cF?n+ ' / ' +cF.charAt(0).toUpperCase()+cF.slice(1)+ ' Package':n;}const en=au(cx);return en?n+ ' / ' +en:n;}


function aC(iso){const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];const p=String(iso||'').split('-');if(p.length!==3)return iso||'';const m=parseInt(p[1],10);return parseInt(p[2],10)+ ' ' +(M[m-1]||p[1])+ ' ' +p[0];}function ab(){const t=at();const bg=[],gifts=[],deposits=[];Object.keys(cr).forEach(k=>{const l=cr[k];if(bW(l)){
gifts.push(D(l,k)+ ' \u0e3f' +
Math.round(l.amount||0).toLocaleString('en-US')+
((l.qty||1)>1?' \u00d7 ' +l.qty:''));}else if(aM(l)){
deposits.push(D(l,k)+(l.note?' (' +l.note+ ')':'')+
((l.guests||1)>1?' \u00d7 ' +l.guests:''));}else if(l.kind==='package'){bg.push(D(l,k)+(l.note?' (' +l.note+ ')':''));}else{bg.push(D(l,k)+ ' (' +l.duration+ ' min) \u00d7 ' +l.guests);}});

const aL=gifts.length>0&&bg.length===0&&deposits.length===0;
const bE=bg.length===0;const cc=[];if(bg.length)cc.push('Treatments: ' +bg.join(', '));
if(deposits.length)cc.push(deposits.join(', '));if(gifts.length){cc.push((gifts.length>1?'Gift cards: ':'Gift card: ')+gifts.join(', '));cc.push('Type: ' +(a1.type===PHYS?'Physical':'Digital'));if(a1.name)cc.push('Recipient: ' +a1.name);}if(bE){
cc.push('Order date: ' +aC(bh()));}else{if(when.date)cc.push('Date: ' +aC(when.date));if(when.time)cc.push('Preferred time: ' +(Z[when.time]||when.time));}cc.push('Total: \u0e3f' +Math.round(t.base).toLocaleString('en-US'));cc.push('Payment: Pay at salon');if(aL){return"Hi! I'd like to buy " +(gifts.length>1?'gift cards':'a gift card')+
'. ' +cc.join(', ')+ '. Thank you!';}if(bE){return"Hi! I'd like to top up my NUA balance. " +cc.join(', ')+ '. Thank you!';}return"Hi! I'd like to book at Nua Thai Massage. " +cc.join(', ')+
'. Please confirm the exact appointment time. Thank you!';}






function C(){if(!footerEl||giftBlock)return;giftBlock=document.createElement(b2);giftBlock.className='nua-gift';const ch=document.createElement(b2);ch.className='nua-gift_title';ch.textContent=L.gift;const ck=document.createElement(b2);ck.className='nua-gift_types';[['digital',L.digital],[PHYS,L.physical]].forEach(pair=>{const b=document.createElement('button');b.type='button';b.className='nua-gift_type';b.setAttribute('data-type',pair[0]);b.textContent=pair[1];b.addEventListener(b1,()=>{a1.type=pair[0];aT(cr);V();});ck.appendChild(b);});const cv=document.createElement(b2);cv.className='nua-gift_hint';const b7=document.createElement('label');b7.className='nua-gift_label';b7.setAttribute('for','nua-gift-name');b7.textContent=L.recipient;const name=document.createElement('input');name.className='nua-gift_name';name.id='nua-gift-name';name.type='text';name.autocomplete='name';name.placeholder=L.recipientPh;name.value=a1.name;name.setAttribute('aria-required','true');name.addEventListener('input',()=>{a1.name=name.value.replace(/\s+/g,' ').replace(/^\s/,'');aT(cr);
aD();aj();});const cC=document.createElement(b2);cC.className='nua-gift_need';cC.textContent=L.nameNeeded;giftBlock.appendChild(ch);giftBlock.appendChild(ck);giftBlock.appendChild(cv);giftBlock.appendChild(b7);giftBlock.appendChild(name);giftBlock.appendChild(cC);
footerEl.insertBefore(giftBlock,footerEl.firstChild);}

function B(){if(!footerEl||termsLine)return;termsLine=document.createElement(b2);termsLine.className='nua-terms';const cy=document.createElement('a');cy.href=ap;cy.target='_blank';cy.rel='noopener';cy.textContent=L.termsLink;termsLine.appendChild(document.createTextNode(L.termsBefore));termsLine.appendChild(cy);termsLine.appendChild(document.createTextNode(L.termsAfter));footerEl.appendChild(termsLine);}function aD(){if(!giftBlock)return;const cE=T();giftBlock.style.display=cE?'':NONE;if(!cE)return;Array.prototype.forEach.call(giftBlock.querySelectorAll('.nua-gift_type'),b=>{const on=b.getAttribute('data-type')===a1.type;b.classList.toggle(bM,on);b.setAttribute('aria-pressed',on?'true':'false');});const cv=giftBlock.querySelector('.nua-gift_hint');if(cv)cv.textContent=a1.type===PHYS?L.atSalon:L.byEmail;const name=giftBlock.querySelector('.nua-gift_name');
if(name&&name!==document.activeElement)name.value=a1.name;
const cC=giftBlock.querySelector('.nua-gift_need');if(cC)cC.style.display=ax()?NONE:'';}function V(){if(!aZ||!listEl||!bz)return;const keys=Object.keys(cr);const cJ=keys.length>0;


const be=bodyEl;const bA=be&&be.scrollTop;if(emptyEl)emptyEl.style.display=cJ?NONE:'';if(filledEl)filledEl.style.display=cJ?'':NONE;if(footerEl)footerEl.style.display=cJ?'':NONE;



const ai=cJ?as():null;if(ai&&listEl.parentNode){if(!branchRow){branchRow=document.createElement(b2);branchRow.className='nua-branch';listEl.parentNode.insertBefore(branchRow,listEl);}branchRow.textContent=L.brNote+ar(ai);branchRow.style.display='';}else if(branchRow){branchRow.style.display=NONE;}listEl.innerHTML='';keys.forEach(key=>{const cx=cr[key];const cO=bz.cloneNode(true);const cK=cO.querySelector('.cart_item-img');if(cK){if(cx.image){cK.setAttribute('src',cx.image);cK.removeAttribute('srcset');cK.removeAttribute('sizes');}else{cK.style.display=NONE;}}bI(cO,bt,cx.name);bI(cO,'.cart_qty-val',String(bC(cx)));if(bW(cx)){
const cg=cO.querySelector(bq);if(cg)cg.style.display=NONE;const cb=cO.querySelector(bp);if(cb)cb.style.display=NONE;bI(cO,bk,L.gift);bI(cO,bo,ca(bB(cx)));}else if(cx.kind==='package'||aM(cx)){

const b0=cO.querySelector(bq);if(b0)b0.style.display=NONE;bI(cO,bk,cx.note||cx.category||'');

const bR=cO.querySelector(bk);if(bR){bR.style.textTransform=NONE;bR.style.letterSpacing='0';bR.style.fontSize='13px';bR.style.lineHeight='1.45';bR.style.opacity='0.7';}const bX=cO.querySelector(bp);if(bX)bX.style.display=NONE;bI(cO,bo,ca(bB(cx)));}else if(by(cx)){
bI(cO,bq,cx.duration+L.min);bI(cO,bk,cx.category||L.promo);const a6=cO.querySelector(bp);if(a6)a6.style.display=NONE;bI(cO,bo,ca(bB(cx)));}else{bI(cO,bq,cx.duration+L.min);bI(cO,bk,cx.category||'');const bv=bB(cx);bI(cO,bo,ca(bv*(1-F)));bI(cO,bp,ca(bv));}
if(cx.href){[cK,cO.querySelector(bt)].forEach(el=>{if(!el)return;el.style.cursor='pointer';el.addEventListener(b1,()=>{location.href=cx.href;});});}const bH=cO.querySelectorAll('.cart_qty-btn');if(bH[0])bH[0].addEventListener(b1,()=>{const l=cr[key];if(!l)return;if(bC(l)<=1)delete cr[key];else if(bW(l))l.qty-=1;else l.guests-=1;cD();});if(bH[1])bH[1].addEventListener(b1,()=>{const l=cr[key];if(!l)return;if(bW(l)){l.qty+=1;}else{if(al()>=ao)return;l.guests+=1;}cD();});const rm=cO.querySelector('.cart_item-remove');if(rm){rm.style.cursor='pointer';rm.addEventListener(b1,()=>{delete cr[key];cD();});}listEl.appendChild(cO);});const t=at();

const bc=aZ.querySelector('.cart_save-note');if(bc)bc.style.display=t.saved>0?'':NONE;



['.cart_sum-discount','.cart_sum-base'].forEach(sel=>{const el=aZ.querySelector(sel);const cO=el?el.closest('.cart_summary-row'):null;if(cO)cO.style.display=t.saved>0?'':NONE;});bI(aZ,'.cart_sum-base',ca(t.base));bI(aZ,'.cart_sum-discount','−' +ca(t.saved));bI(aZ,'.cart_sum-total',ca(t.online));bI(aZ,'.cart_pay-sum',ca(t.online));


if(bw){let bs=bw.querySelector('.cart_pay-sum');if(!bs){bs=document.createElement(b2);bs.className='cart_pay-sum';bw.appendChild(bs);}bs.textContent=ca(t.base);}aE();aD();aj();if(be)be.scrollTop=bA;}

function aj(){const cJ=Object.keys(cr).length>0;
const a5=u();const cf=cJ&&(!a5||(!!when.date&&!!when.time))&&ax();if(whenBlock)whenBlock.style.display=a5?'':NONE;const bQ=z&&U();if(payBtn)payBtn.style.display=bQ?'':NONE;if(termsLine)termsLine.style.display=bQ?'':NONE;ah(payBtn,!cf);ah(bw,!cf);if(bw){bw.setAttribute('href',cf
?'https://wa.me/' +aY+ '?text=' +encodeURIComponent(ab())
:'#');bw.setAttribute('target','_blank');bw.setAttribute('rel','noopener');}}


function aI(){if(!aZ)return;const vv=window.visualViewport;const h=vv?vv.height:window.innerHeight;aZ.style.setProperty('height',Math.round(h)+ 'px','important');}
function H(root){if(!root)return;Array.prototype.forEach.call(root.querySelectorAll('form'),function(cu){var ci=cu.querySelector('input[name="cf-turnstile-response"]');if(ci){var box=ci;while(box.parentNode&&box.parentNode!==cu)box=box.parentNode;if(box.parentNode===cu&&!box.querySelector('input:not([type="hidden"]), select, textarea')){cu.removeChild(box);}}cu.addEventListener('submit',function(e){e.preventDefault();});var cG=cu.closest('.w-form');if(cG)cG.classList.remove('w-form-loading','w-form-done','w-form-fail');});}if(aZ){H(aZ);aI();window.addEventListener('resize',aI);window.addEventListener('orientationchange',aI);if(window.visualViewport){window.visualViewport.addEventListener('resize',aI);window.visualViewport.addEventListener('scroll',aI);}listEl=aZ.querySelector('.cart_list');emptyEl=aZ.querySelector('.cart_empty');filledEl=aZ.querySelector('.cart_filled');footerEl=aZ.querySelector('.cart_footer');C();B();payBtn=aZ.querySelector('.card-shop_main-btn.cart, .cart_btn-pay');bw=aZ.querySelector('.cart_btn-book');dateInput=aZ.querySelector(aV);whenBlock=aZ.querySelector('.cart_when');timeChips=Array.from(aZ.querySelectorAll('.cart_time-row .select-item_wrapper'));
bodyEl=aZ.querySelector('.cart_body');if(bodyEl){if(giftBlock)bodyEl.appendChild(giftBlock);if(whenBlock)bodyEl.appendChild(whenBlock);}
if(listEl){bz=listEl.querySelector('.cart_item');if(bz)bz.remove();}

y();x();if(payBtn)payBtn.addEventListener(b1,e=>{e.preventDefault();if(!z||!U())return;if(u()&&(!when.date||!when.time))return;if(!ax())return;S();});}
window.addEventListener('storage',e=>{if(e.key===aG){cr=a9();when=bb();a1=ba();aQ();}});


if(/\/payment-successful\/?$/.test(location.pathname)&&Object.keys(cr).length){cr={};cD();}y();aQ();


const av=document.querySelectorAll('.shop_filter-btn[data-filter]');const aH=document.querySelectorAll('.shop-list .w-dyn-item');function aa(cH){const bf=(cH.getAttribute('data-filter')||'').trim().toUpperCase();av.forEach(b=>b.classList.remove(bM));cH.classList.add(bM);aH.forEach(item=>{const cg=item.querySelector('.shop-card_tag');const cP=cg?cg.textContent.trim().toUpperCase():'';if(bf==='ALL'||cP.includes(bf)){item.classList.remove('is-hidden');item.style.opacity='0';item.style.transform='translateY(10px)';setTimeout(()=>{item.style.opacity='1';item.style.transform='translateY(0)';},30);}else{item.classList.add('is-hidden');}});}av.forEach(cH=>{cH.style.cursor='pointer';cH.addEventListener(b1,()=>aa(cH));});const bP=Array.from(av).find(b=>(b.getAttribute('data-filter')||'').toLowerCase()==='all')||av[0];if(bP)bP.classList.add(bM);});
