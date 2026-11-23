/* Корзина iamnua.com.
   Это рабочая, сжатая версия — ровно та, что стояла в Footer code
   до выноса. Читаемый исходник лежит в приватном nua-site,
   файл shop-cart-script.html; сжимается скриптом minify-cart.py.
   Править здесь руками не нужно: правка пойдёт в исходник. */
document.addEventListener('DOMContentLoaded',()=>{if(window.__nuaShopInit)return;window.__nuaShopInit=true;const D=0.15;const ai=4;const aO=1000;const ax='nua_cart_v1';const cb=' ฿';const y=true;const J='https://hook.eu1.make.com/gu8q1heohu68pvhdsg38uretbwx75b7w';const aP='66937680980';const bC='is-active';const bP='click';const bc='.cart-counter_btn';const PHYS='physical';const aN='data-duration';const cc='function';const NONE='none';const bi='.cart_item-title';const bQ='div';const bg='.cart_price-old';const bf='.cart_price-new';const bd='.cart-counter_value';const aL='.cart-btn-wrapper';const aM='.cart_date-field';const bb='.cart_item-cat';const be='is-disabled';const bh='.cart_item-tag';const W={morning:'10:00–13:00',day:'13:00–17:00',evening:'17:00–21:00'};





const bB=(document.documentElement.lang||'en').toLowerCase().slice(0,2);const cd={en:{min:' min',gift:'Gift card',promo:'Special offer',datePh:'Select date',digital:'Digital',physical:'Physical',byEmail:'We send a PDF certificate by email.',atSalon:'Printed card, collect at either branch.',recipient:'Who is it for?',recipientPh:'Recipient name',nameNeeded:'Needed to issue the certificate.',termsBefore:'By paying you agree to the ',termsLink:'Booking, Payment & Cancellation Terms',termsAfter:'.'},ru:{min:' мин',gift:'Подарочная карта',promo:'Акция',datePh:'Выберите дату',digital:'Электронный',physical:'Пластиковый',byEmail:'Пришлём сертификат PDF на почту.',atSalon:'Печатная карта, забрать в любом салоне.',recipient:'Кому сертификат',recipientPh:'Имя получателя',nameNeeded:'Нужно, чтобы оформить сертификат.',termsBefore:'Оплачивая, вы соглашаетесь с ',termsLink:'условиями бронирования, оплаты и отмены',termsAfter:'.'},zh:{min:' 分钟',gift:'礼品卡',promo:'特惠',datePh:'选择日期',digital:'电子卡',physical:'实体卡',byEmail:'我们会将 PDF 礼品卡发送到邮箱。',atSalon:'实体卡，可在任一门店领取。',recipient:'送给谁',recipientPh:'收礼人姓名',nameNeeded:'开具礼品卡需要填写姓名。',termsBefore:'付款即表示您同意',termsLink:'预订、付款和取消条款',termsAfter:'。'}};const L=cd[bB]||cd.en;
const aj=(bB==='en'?'':'/' +bB)+ '/terms';function a0(){try{const ch=JSON.parse(localStorage.getItem(ax)||'null');return(ch&&ch.items&&typeof ch.items==='object')?ch.items:{};}catch(e){return{};}}function a2(){try{const ch=JSON.parse(localStorage.getItem(ax)||'null');const w=ch&&ch.when;return(w&&typeof w==='object')?{date:w.date||'',time:w.time||''}:{date:'',time:''};}catch(e){return{date:'',time:''};}}

function a1(){try{const ch=JSON.parse(localStorage.getItem(ax)||'null');const g=ch&&ch.gift;return(g&&typeof g==='object')
?{type:g.type===PHYS?PHYS:'digital',name:g.name||''}:{type:'digital',name:''};}catch(e){return{type:'digital',name:''};}}function aK(items){try{localStorage.setItem(ax,JSON.stringify({items:items,when:when,gift:aS}));}catch(e){}}let cf=a0();let when=a2();let aS=a1();


if(!Object.keys(cf).length){when={date:'',time:''};aS={type:'digital',name:''};}


function bK(cl){return!!cl&&cl.kind==='gift';}

function aD(cl){return!!cl&&cl.kind==='deposit';}
function bn(cl){return!!cl&&cl.fixed===true;}function bq(cl){return bK(cl)?(cl.qty||1):(cl.guests||1);}function br(cl){return bK(cl)?(cl.amount||0)*(cl.qty||1)
:(cl.base||0)*(cl.guests||1);}function r(){return Object.keys(cf).some(k=>!bK(cf[k])&&!aD(cf[k]));}function Q(){return Object.keys(cf).some(k=>bK(cf[k]));}









const i='custom-amount-gift-card';const ah={'gift:custom-amount':i,'gift:golden-resonance':'golden-resonance-therapy-gift-card-special-edition'};
function U(href){const cq=String(href||'').split(/[?#]/)[0].replace(/\/+$/,'');const b0=cq.split('/');return b0.length>1?b0[b0.length-1]:'';}function aE(key,cl){if(key.indexOf('package:')===0){return{kind:'package',slug:key.slice(8),qty:1};}if(bK(cl)){const slug=ah[key]||U(cl.href);const cz={kind:'gift',slug:slug,qty:cl.qty||1};if(slug===i)cz.amount=cl.amount||0;return cz;}if(key.indexOf('deposit:')===0){return{kind:'deposit',slug:key.slice(8),qty:cl.guests||1};}if(key.indexOf('promo:')===0){return{kind:'promo',slug:cl.slug||'',qty:1};}return{kind:'service',slug:U(cl.href),duration:parseInt(cl.duration,10)||0,guests:cl.guests||1};}function ar(){return Object.keys(cf).map(k=>aE(k,cf[k]));}


function R(){const bW=ar();return bW.length>0&&bW.every(l=>
!!l.slug&&(l.kind!=='service'||l.duration>0));}function o(){return{locale:bB,when:{date:when.date||'',time:when.time||''},gift:{type:aS.type||'digital',name:aS.name||''},items:ar()};}


function P(){const ci=document.createElement('form');ci.method='POST';ci.action=J;ci.style.display=NONE;const bT=document.createElement('input');bT.type='hidden';bT.name='payload';bT.value=JSON.stringify(o());ci.appendChild(bT);document.body.appendChild(ci);ci.submit();}
function ap(){return!Q()||!!String(aS.name||'').trim();}
function ag(){return Object.keys(cf).reduce((n,k)=>
n+(bK(cf[k])||aD(cf[k])?0:(cf[k].guests||0)),0);}
function aw(){return Object.keys(cf).reduce((n,k)=>n+bq(cf[k]),0);}


const b9=document.querySelectorAll('.shop_card, .service_info');function by(unit){return unit.querySelector('.txt-headpost, h1')||document.querySelector('h1');}function ba(unit){const t=by(unit);return t?t.textContent.trim():'';}
function bA(unit){return ba(unit).toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');}function bS(unit){return Array.from(unit.querySelectorAll('.select-item_wrapper')).filter(b=>
window.getComputedStyle(b).display!==NONE&&parseFloat(b.getAttribute('data-price'))
);}function ak(unit){return bS(unit).find(b=>b.classList.contains(bC))||null;}function Z(unit){const cn=bS(unit);return cn.find(b=>b.getAttribute(aN)==='60')||cn[0]||null;}function I(unit,cg){unit.querySelectorAll('.select-item_wrapper[data-price]').forEach(b=>b.classList.remove(bC));if(cg)cg.classList.add(bC);}





function aJ(unit){const cx=unit.querySelector('.shop_card-image')||
document.querySelector('.service_gallery-main img, .service_gallery img');return cx?(cx.currentSrc||cx.getAttribute('src')||''):'';}function V(unit){const t=unit.querySelector('.shop-card_tag, .service_tag');return t?t.textContent.trim():'';}function a9(unit){const box=unit.closest('.w-dyn-item')||unit.parentElement;const a=box?box.querySelector('a.card-link-overlay'):null;if(a)return a.getAttribute('href')||'';return location.pathname.indexOf('/services/')===0?location.pathname:'';}function aV(unit,cg){return{name:ba(unit),duration:cg.getAttribute(aN),base:parseFloat(cg.getAttribute('data-price')),guests:1,image:aJ(unit),category:V(unit),href:a9(unit)};}function at(unit){const cl=cf[bA(unit)];const cg=ak(unit);const base=cg?parseFloat(cg.getAttribute('data-price')):0;const guests=cl?cl.guests:1;const bv=unit.querySelector('.price');const bZ=unit.querySelector('.old-price');if(base){if(bv)bv.textContent=bU(base*(1-D)*guests)+cb;if(bZ)bZ.textContent=bU(base*guests)+cb;}
const bH=unit.querySelector('.service_price-full');if(base&&bH)bH.textContent=bU(base*guests)+cb;
const bI=unit.querySelectorAll('[data-guests]');if(bI.length){const bM=ag()-(cl?cl.guests:0);bI.forEach(c=>{const n=parseInt(c.getAttribute('data-guests'),10)||1;c.classList.toggle(bC,n===guests);c.classList.toggle(be,bM+n>ai);});}const cu=unit.querySelector(aL);if(!cu)return;const b7=ag();cu.classList.toggle(bC,!!cl);cu.classList.toggle(be,!cl&&b7>=ai);const ca=cu.querySelector(bd);if(ca)ca.textContent=guests;const ce=cu.querySelectorAll(bc);if(ce[1])ce[1].classList.toggle(be,b7>=ai);}
function T(){const b7=aw();document.querySelectorAll('.cart-stat').forEach(el=>{el.classList.toggle('has-items',b7>0);const v=el.querySelector('.cart-stat_value');if(v)v.textContent=b7;});}


function E(){return Array.from(document.querySelectorAll(aM));}function O(){return Array.from(document.querySelectorAll('[data-time]'));}function av(){E().forEach(cy=>{


if(cy.value!==(when.date||'')){cy.value=when.date||'';cy.dispatchEvent(new Event('input'));}});O().forEach(c=>
c.classList.toggle(bC,c.getAttribute('data-time')===when.time));B();}






const af=[];function u(){document.querySelectorAll('.cart_time-select').forEach(box=>{if(box.dataset.nuaWired)return;box.dataset.nuaWired='1';const value=box.querySelector('.cart_time-value');af.push({box:box,value:value,placeholder:value?value.textContent.trim():''});const bz=box.querySelector('.cart_time-trigger');if(bz){bz.style.cursor='pointer';bz.addEventListener(bP,e=>{e.preventDefault();e.stopPropagation();box.classList.toggle('is-open');});}});if(!document.body.dataset.nuaTimeWired){document.body.dataset.nuaTimeWired='1';document.addEventListener(bP,e=>{af.forEach(t=>{if(!t.box.contains(e.target))t.box.classList.remove('is-open');});});document.addEventListener('keydown',e=>{if(e.key==='Escape')j();});}}function j(){af.forEach(t=>t.box.classList.remove('is-open'));}function B(){if(!af.length)return;const cg=O().find(c=>c.getAttribute('data-time')===when.time);const bV=cg?cg.textContent.trim():null;af.forEach(t=>{if(t.value)t.value.textContent=bV||t.placeholder;

const ck=t.box.querySelector('.cart_time-icon');if(ck)ck.style.display=bV?NONE:'';});}function x(){E().forEach(cy=>{if(cy.dataset.nuaWired)return;cy.dataset.nuaWired='1';
if(cy.type!=='date'){try{cy.type='date';}catch(e){}}cy.setAttribute('min',a8());cy.addEventListener('change',()=>{when.date=cy.value;a4();});


cy.addEventListener(bP,()=>{try{cy.showPicker();}catch(e){}});

const box=cy.closest('.cart_date-form');if(box){box.setAttribute('data-ph',L.datePh);const co=()=>box.classList.toggle('has-date',!!cy.value);cy.addEventListener('change',co);cy.addEventListener('input',co);co();}const ci=cy.closest('form');if(ci)ci.addEventListener('submit',e=>e.preventDefault());});O().forEach(cg=>{if(cg.dataset.nuaWired)return;cg.dataset.nuaWired='1';cg.style.cursor='pointer';cg.addEventListener(bP,e=>{e.preventDefault();e.stopPropagation();when.time=cg.getAttribute('data-time')||'';j();a4();});});}function aH(){b9.forEach(at);T();ab();S();av();aF.forEach(f=>f());}const aF=[];let aU=Object.keys(cf).length>0;

function a4(){aK(cf);av();ae();}function cr(){const cw=Object.keys(cf).length>0;



if(aU&&!cw){when.date='';when.time='';aS.type='digital';aS.name='';}aU=cw;aK(cf);aH();}


window.nuaAddLine=function(key,cl,open){if(!key||!cl)return;cf[key]=cl;cr();if(open&&typeof window.openCartDrawer===cc)window.openCartDrawer();};


b9.forEach(unit=>{const key=bA(unit);const cl=cf[key];
const bN=cl&&bS(unit).find(b=>b.getAttribute(aN)===String(cl.duration));I(unit,bN||Z(unit));unit.querySelectorAll('.select-item_wrapper').forEach(cg=>{cg.addEventListener(bP,e=>{e.preventDefault();const base=parseFloat(cg.getAttribute('data-price'));if(!base)return;I(unit,cg);if(cf[key]){cf[key].duration=cg.getAttribute(aN);cf[key].base=base;cr();}else{at(unit);}});});
unit.querySelectorAll('[data-guests]').forEach(cg=>{cg.style.cursor='pointer';cg.addEventListener(bP,e=>{e.preventDefault();e.stopPropagation();const n=parseInt(cg.getAttribute('data-guests'),10)||1;const bM=ag()-(cf[key]?cf[key].guests:0);if(bM+n>ai)return;if(!cf[key]){const c=ak(unit);if(!c)return;cf[key]=aV(unit,c);}cf[key].guests=n;cr();});});
[unit.querySelector('.service_btn-online'),unit.querySelector('.service_btn-salon')].forEach(cv=>{if(!cv)return;cv.addEventListener(bP,e=>{if(typeof window.openCartDrawer!==cc)return;e.preventDefault();if(!cf[key]&&ag()<ai){const c=ak(unit);if(c){cf[key]=aV(unit,c);cr();}}window.openCartDrawer();});});
const bt=unit.querySelector('.card-shop_main-btn');if(bt)bt.addEventListener(bP,e=>{
if(typeof window.openCartDrawer!==cc)return;e.preventDefault();if(!cf[key]&&ag()<ai){const cg=ak(unit);if(cg){cf[key]=aV(unit,cg);cr();}}window.openCartDrawer();});const cu=unit.querySelector(aL);if(!cu)return;const ce=cu.querySelectorAll(bc);cu.addEventListener(bP,e=>{if(e.target.closest(bc))return;if(cf[key]||ag()>=ai)return;const cg=ak(unit);if(!cg)return;cf[key]=aV(unit,cg);cr();});if(ce[0])ce[0].addEventListener(bP,e=>{e.stopPropagation();if(!cf[key])return;if(cf[key].guests<=1)delete cf[key];else cf[key].guests-=1;cr();});if(ce[1])ce[1].addEventListener(bP,e=>{e.stopPropagation();if(!cf[key]||ag()>=ai)return;cf[key].guests+=1;cr();});});




const aA=Array.prototype.filter.call(
document.querySelectorAll('.gift-card, .gift-detail'),card=>!card.querySelector('.gc-input, .gc-buy')
);const aa={};

const K='.gift-card_qty-btn, .cart_qty-btn';const N='.gift-card_qty-val, .cart_qty-val';function aT(card){const t=card.querySelector('.txt-headpost, h1, h2, h3, h4');return t?t.textContent.trim():L.gift;}function aR(card){const a=card.querySelector('a.card-link-overlay')||card.querySelector('a[href^="/gift-cards-categories"]');if(a)return a.getAttribute('href')||'';
return location.pathname.indexOf('/gift-cards-categories/')===0?location.pathname:'';}function bm(card){const slug=(aR(card).split('/').filter(Boolean).pop()||'')||
aT(card).toLowerCase().replace(/[^a-z0-9]+/g,'-');return'gift:' +slug;}function aC(card){const im=card.querySelector('img');return im?(im.currentSrc||im.getAttribute('src')||''):'';}

function q(card){return card.querySelector('.gift-card_amount');}function G(card){return parseFloat((card.getAttribute('data-gift-price')||'').replace(/[^\d.]/g,''))||0;}function ao(card){const cy=q(card);if(!cy)return G(card);const v=Math.round(parseFloat((cy.value||'').replace(/[^\d.]/g,''))||0);return v>=aO?v:aO;}function ab(){aA.forEach(card=>{const key=bm(card);const cl=cf[key];const qty=cl?(cl.qty||1):(aa[key]||1);bx(card,N,String(qty));const bX=card.querySelectorAll(K)[0];if(bX)bX.classList.toggle(be,!cl&&qty<=1);
const bD=card.querySelector('.gift-card_add');if(bD){bD.classList.toggle(bC,!!cl);bx(bD,bd,String(qty));}const cy=q(card);if(cy&&cl&&document.activeElement!==cy)cy.value=String(cl.amount);});}aA.forEach(card=>{const key=bm(card);const cy=q(card);if(cy){if(cy.type!=='number'){try{cy.type='number';}catch(e){}}cy.setAttribute('min',String(aO));cy.setAttribute('step','100');if(!cy.value)cy.value=String(G(card)||aO);cy.addEventListener('change',()=>{cy.value=String(ao(card));if(cf[key]){cf[key].amount=ao(card);cr();}});
const ci=cy.closest('form');if(ci)ci.addEventListener('submit',e=>e.preventDefault());}const b2=card.querySelectorAll(K);if(b2[0])b2[0].addEventListener(bP,e=>{e.preventDefault();e.stopPropagation();if(cf[key]){if((cf[key].qty||1)<=1)delete cf[key];else cf[key].qty-=1;cr();}else{aa[key]=Math.max(1,(aa[key]||1)-1);ab();}});if(b2[1])b2[1].addEventListener(bP,e=>{e.preventDefault();e.stopPropagation();if(cf[key]){cf[key].qty=(cf[key].qty||1)+1;cr();}else{aa[key]=(aa[key]||1)+1;ab();}});

function bj(openAfter){const aq=!!card.querySelector(N);const qty=cf[key]
?(aq?(cf[key].qty||1):(cf[key].qty||1)+1)
:(aa[key]||1);cf[key]={kind:'gift',name:aT(card),amount:ao(card),qty:qty,image:aC(card),href:aR(card)};cr();if(openAfter&&typeof window.openCartDrawer===cc)window.openCartDrawer();}const bD=card.querySelector('.gift-card_add');if(bD){
bD.addEventListener(bP,e=>{if(e.target.closest(bc))return;e.preventDefault();e.stopPropagation();if(cf[key])return;bj(false);});const bR=bD.querySelectorAll(bc);if(bR[0])bR[0].addEventListener(bP,e=>{e.preventDefault();e.stopPropagation();const l=cf[key];if(!l)return;if((l.qty||1)<=1)delete cf[key];else l.qty-=1;cr();});if(bR[1])bR[1].addEventListener(bP,e=>{e.preventDefault();e.stopPropagation();const l=cf[key];if(!l)return;l.qty=(l.qty||1)+1;cr();});}const bl=card.querySelector('.gift-card_btn')||
card.querySelector('.gift-card_actions a:not(.gift-card_add), .gift-card_actions .w-button:not(.gift-card_add)');if(bl&&bl!==bD)bl.addEventListener(bP,e=>{e.preventDefault();e.stopPropagation();
if(cf[key]){if(typeof window.openCartDrawer===cc)window.openCartDrawer();return;}bj(true);});});






function aG(cC,sel){const el=cC.querySelector(sel);return el?el.textContent.trim():'';}function aZ(v){return parseFloat(String(v||'').replace(/[^\d.]/g,''))||0;}function aY(name){return'promo:' +name.toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-+|-+$/g,'');}document.querySelectorAll('.promo_row').forEach(cC=>{const cv=cC.querySelector('.offer_row, .promo_row-add');if(!cv)return;const name=aG(cC,'.promo_row-name');const duration=aG(cC,'.promo_row-time').replace(/[^\d]/g,'');const b1=aZ(aG(cC,'.promo_row-new'));if(!name||!b1)return;const key=aY(name);const cm=cC.querySelector('a[href]');const cA=cC.querySelector('img:not(.w-dyn-bind-empty)');function aI(){const bJ=!!cf[key];cv.classList.toggle(bC,bJ);ad(cv,!bJ&&ag()>=ai);}cv.addEventListener(bP,e=>{e.preventDefault();e.stopPropagation();if(cf[key]){if(typeof window.openCartDrawer===cc)window.openCartDrawer();return;}if(ag()>=ai)return;cf[key]={name:name,duration:duration,base:b1,guests:1,fixed:true,slug:cC.getAttribute('data-promo-slug')||'',image:cA?cA.getAttribute('src'):'',href:(cm&&cm.getAttribute('href')!=='#')?cm.getAttribute('href'):''};cr();if(typeof window.openCartDrawer===cc)window.openCartDrawer();});aF.push(aI);aI();});


const aQ=document.querySelector('.cart_component');let bo=null,listEl=null,emptyEl=null,filledEl=null,footerEl=null,payBtn=null,bl=null,termsLine=null,dateInput=null,timeChips=[],whenBlock=null,giftBlock=null,bodyEl=null;

function bU(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');}function bY(n){return bU(n)+cb;}function bx(root,sel,text){const el=(root||document).querySelector(sel);if(el)el.textContent=text;}function ad(el,off){if(!el)return;el.style.opacity=off?'0.35':'';el.style.pointerEvents=off?NONE:'';}
function al(){let ac=0,giftTotal=0,fixedTotal=0;Object.keys(cf).forEach(k=>{const l=cf[k];if(bK(l))giftTotal+=br(l);else if(bn(l))fixedTotal+=br(l);else ac+=br(l);});const H=Math.round(ac*(1-D));return{base:ac+giftTotal+fixedTotal,online:H+giftTotal+fixedTotal,saved:ac-H};}function a8(){const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);}






function am(cl){const h=(cl&&cl.href)||'';const s=h.split('?')[0].split('#')[0].replace(/\/+$/,'').split('/').pop();if(!s)return'';return s.split('-').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');}function C(cl,key){const n=cl.name||'';if(!/[\u0400-\u04FF\u3000-\u9FFF]/.test(n))return n;if(cl.kind==='package'){const ct=String(key||'').split(':')[1]||'';return ct?n+ ' / ' +ct.charAt(0).toUpperCase()+ct.slice(1)+ ' Package':n;}const en=am(cl);return en?n+ ' / ' +en:n;}


function as(iso){const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];const p=String(iso||'').split('-');if(p.length!==3)return iso||'';const m=parseInt(p[1],10);return parseInt(p[2],10)+ ' ' +(M[m-1]||p[1])+ ' ' +p[0];}function Y(){const t=al();const a7=[],gifts=[],deposits=[];Object.keys(cf).forEach(k=>{const l=cf[k];if(bK(l)){
gifts.push(C(l,k)+ ' \u0e3f' +
Math.round(l.amount||0).toLocaleString('en-US')+
((l.qty||1)>1?' \u00d7 ' +l.qty:''));}else if(aD(l)){
deposits.push(C(l,k)+(l.note?' (' +l.note+ ')':'')+
((l.guests||1)>1?' \u00d7 ' +l.guests:''));}else if(l.kind==='package'){a7.push(C(l,k)+(l.note?' (' +l.note+ ')':''));}else{a7.push(C(l,k)+ ' (' +l.duration+ ' min) \u00d7 ' +l.guests);}});

const aB=gifts.length>0&&a7.length===0&&deposits.length===0;
const bu=a7.length===0;const b0=[];if(a7.length)b0.push('Treatments: ' +a7.join(', '));
if(deposits.length)b0.push(deposits.join(', '));if(gifts.length){b0.push((gifts.length>1?'Gift cards: ':'Gift card: ')+gifts.join(', '));b0.push('Type: ' +(aS.type===PHYS?'Physical':'Digital'));if(aS.name)b0.push('Recipient: ' +aS.name);}if(bu){
b0.push('Order date: ' +as(a8()));}else{if(when.date)b0.push('Date: ' +as(when.date));if(when.time)b0.push('Preferred time: ' +(W[when.time]||when.time));}b0.push('Total: \u0e3f' +Math.round(t.base).toLocaleString('en-US'));b0.push('Payment: Pay at salon');if(aB){return"Hi! I'd like to buy " +(gifts.length>1?'gift cards':'a gift card')+
'. ' +b0.join(', ')+ '. Thank you!';}if(bu){return"Hi! I'd like to top up my NUA balance. " +b0.join(', ')+ '. Thank you!';}return"Hi! I'd like to book at Nua Thai Massage. " +b0.join(', ')+
'. Please confirm the exact appointment time. Thank you!';}






function z(){if(!footerEl||giftBlock)return;giftBlock=document.createElement(bQ);giftBlock.className='nua-gift';const b5=document.createElement(bQ);b5.className='nua-gift_title';b5.textContent=L.gift;const b8=document.createElement(bQ);b8.className='nua-gift_types';[['digital',L.digital],[PHYS,L.physical]].forEach(pair=>{const b=document.createElement('button');b.type='button';b.className='nua-gift_type';b.setAttribute('data-type',pair[0]);b.textContent=pair[1];b.addEventListener(bP,()=>{aS.type=pair[0];aK(cf);S();});b8.appendChild(b);});const cj=document.createElement(bQ);cj.className='nua-gift_hint';const bV=document.createElement('label');bV.className='nua-gift_label';bV.setAttribute('for','nua-gift-name');bV.textContent=L.recipient;const name=document.createElement('input');name.className='nua-gift_name';name.id='nua-gift-name';name.type='text';name.autocomplete='name';name.placeholder=L.recipientPh;name.value=aS.name;name.setAttribute('aria-required','true');name.addEventListener('input',()=>{aS.name=name.value.replace(/\s+/g,' ').replace(/^\s/,'');aK(cf);
au();ae();});const cp=document.createElement(bQ);cp.className='nua-gift_need';cp.textContent=L.nameNeeded;giftBlock.appendChild(b5);giftBlock.appendChild(b8);giftBlock.appendChild(cj);giftBlock.appendChild(bV);giftBlock.appendChild(name);giftBlock.appendChild(cp);
footerEl.insertBefore(giftBlock,footerEl.firstChild);}

function A(){if(!footerEl||termsLine)return;termsLine=document.createElement(bQ);termsLine.className='nua-terms';const cm=document.createElement('a');cm.href=aj;cm.target='_blank';cm.rel='noopener';cm.textContent=L.termsLink;termsLine.appendChild(document.createTextNode(L.termsBefore));termsLine.appendChild(cm);termsLine.appendChild(document.createTextNode(L.termsAfter));footerEl.appendChild(termsLine);}function au(){if(!giftBlock)return;const cs=Q();giftBlock.style.display=cs?'':NONE;if(!cs)return;Array.prototype.forEach.call(giftBlock.querySelectorAll('.nua-gift_type'),b=>{const on=b.getAttribute('data-type')===aS.type;b.classList.toggle(bC,on);b.setAttribute('aria-pressed',on?'true':'false');});const cj=giftBlock.querySelector('.nua-gift_hint');if(cj)cj.textContent=aS.type===PHYS?L.atSalon:L.byEmail;const name=giftBlock.querySelector('.nua-gift_name');
if(name&&name!==document.activeElement)name.value=aS.name;
const cp=giftBlock.querySelector('.nua-gift_need');if(cp)cp.style.display=ap()?NONE:'';}function S(){if(!aQ||!listEl||!bo)return;const keys=Object.keys(cf);const cw=keys.length>0;


const a5=bodyEl;const bp=a5&&a5.scrollTop;if(emptyEl)emptyEl.style.display=cw?NONE:'';if(filledEl)filledEl.style.display=cw?'':NONE;if(footerEl)footerEl.style.display=cw?'':NONE;listEl.innerHTML='';keys.forEach(key=>{const cl=cf[key];const cC=bo.cloneNode(true);const cx=cC.querySelector('.cart_item-img');if(cx){if(cl.image){cx.setAttribute('src',cl.image);cx.removeAttribute('srcset');cx.removeAttribute('sizes');}else{cx.style.display=NONE;}}bx(cC,bi,cl.name);bx(cC,'.cart_qty-val',String(bq(cl)));if(bK(cl)){
const b4=cC.querySelector(bh);if(b4)b4.style.display=NONE;const bZ=cC.querySelector(bg);if(bZ)bZ.style.display=NONE;bx(cC,bb,L.gift);bx(cC,bf,bY(br(cl)));}else if(cl.kind==='package'||aD(cl)){

const bO=cC.querySelector(bh);if(bO)bO.style.display=NONE;bx(cC,bb,cl.note||cl.category||'');

const bG=cC.querySelector(bb);if(bG){bG.style.textTransform=NONE;bG.style.letterSpacing='0';bG.style.fontSize='13px';bG.style.lineHeight='1.45';bG.style.opacity='0.7';}const bL=cC.querySelector(bg);if(bL)bL.style.display=NONE;bx(cC,bf,bY(br(cl)));}else if(bn(cl)){
bx(cC,bh,cl.duration+L.min);bx(cC,bb,cl.category||L.promo);const aX=cC.querySelector(bg);if(aX)aX.style.display=NONE;bx(cC,bf,bY(br(cl)));}else{bx(cC,bh,cl.duration+L.min);bx(cC,bb,cl.category||'');const bk=br(cl);bx(cC,bf,bY(bk*(1-D)));bx(cC,bg,bY(bk));}
if(cl.href){[cx,cC.querySelector(bi)].forEach(el=>{if(!el)return;el.style.cursor='pointer';el.addEventListener(bP,()=>{location.href=cl.href;});});}const bw=cC.querySelectorAll('.cart_qty-btn');if(bw[0])bw[0].addEventListener(bP,()=>{const l=cf[key];if(!l)return;if(bq(l)<=1)delete cf[key];else if(bK(l))l.qty-=1;else l.guests-=1;cr();});if(bw[1])bw[1].addEventListener(bP,()=>{const l=cf[key];if(!l)return;if(bK(l)){l.qty+=1;}else{if(ag()>=ai)return;l.guests+=1;}cr();});const rm=cC.querySelector('.cart_item-remove');if(rm){rm.style.cursor='pointer';rm.addEventListener(bP,()=>{delete cf[key];cr();});}listEl.appendChild(cC);});const t=al();

const a3=aQ.querySelector('.cart_save-note');if(a3)a3.style.display=t.saved>0?'':NONE;



['.cart_sum-discount','.cart_sum-base'].forEach(sel=>{const el=aQ.querySelector(sel);const cC=el?el.closest('.cart_summary-row'):null;if(cC)cC.style.display=t.saved>0?'':NONE;});bx(aQ,'.cart_sum-base',bY(t.base));bx(aQ,'.cart_sum-discount','−' +bY(t.saved));bx(aQ,'.cart_sum-total',bY(t.online));bx(aQ,'.cart_pay-sum',bY(t.online));


if(bl){let bs=bl.querySelector('.cart_pay-sum');if(!bs){bs=document.createElement(bQ);bs.className='cart_pay-sum';bl.appendChild(bs);}bs.textContent=bY(t.base);}av();au();ae();if(a5)a5.scrollTop=bp;}

function ae(){const cw=Object.keys(cf).length>0;
const aW=r();const b3=cw&&(!aW||(!!when.date&&!!when.time))&&ap();if(whenBlock)whenBlock.style.display=aW?'':NONE;const bF=y&&R();if(payBtn)payBtn.style.display=bF?'':NONE;if(termsLine)termsLine.style.display=bF?'':NONE;ad(payBtn,!b3);ad(bl,!b3);if(bl){bl.setAttribute('href',b3
?'https://wa.me/' +aP+ '?text=' +encodeURIComponent(Y())
:'#');bl.setAttribute('target','_blank');bl.setAttribute('rel','noopener');}}


function az(){if(!aQ)return;const vv=window.visualViewport;const h=vv?vv.height:window.innerHeight;aQ.style.setProperty('height',Math.round(h)+ 'px','important');}
function F(root){if(!root)return;Array.prototype.forEach.call(root.querySelectorAll('form'),function(ci){var b6=ci.querySelector('input[name="cf-turnstile-response"]');if(b6){var box=b6;while(box.parentNode&&box.parentNode!==ci)box=box.parentNode;if(box.parentNode===ci&&!box.querySelector('input:not([type="hidden"]), select, textarea')){ci.removeChild(box);}}ci.addEventListener('submit',function(e){e.preventDefault();});var cu=ci.closest('.w-form');if(cu)cu.classList.remove('w-form-loading','w-form-done','w-form-fail');});}if(aQ){F(aQ);az();window.addEventListener('resize',az);window.addEventListener('orientationchange',az);if(window.visualViewport){window.visualViewport.addEventListener('resize',az);window.visualViewport.addEventListener('scroll',az);}listEl=aQ.querySelector('.cart_list');emptyEl=aQ.querySelector('.cart_empty');filledEl=aQ.querySelector('.cart_filled');footerEl=aQ.querySelector('.cart_footer');z();A();payBtn=aQ.querySelector('.card-shop_main-btn.cart, .cart_btn-pay');bl=aQ.querySelector('.cart_btn-book');dateInput=aQ.querySelector(aM);whenBlock=aQ.querySelector('.cart_when');timeChips=Array.from(aQ.querySelectorAll('.cart_time-row .select-item_wrapper'));
bodyEl=aQ.querySelector('.cart_body');if(bodyEl){if(giftBlock)bodyEl.appendChild(giftBlock);if(whenBlock)bodyEl.appendChild(whenBlock);}
if(listEl){bo=listEl.querySelector('.cart_item');if(bo)bo.remove();}

x();u();if(payBtn)payBtn.addEventListener(bP,e=>{e.preventDefault();if(!y||!R())return;if(r()&&(!when.date||!when.time))return;if(!ap())return;P();});}
window.addEventListener('storage',e=>{if(e.key===ax){cf=a0();when=a2();aS=a1();aH();}});


if(/\/payment-successful\/?$/.test(location.pathname)&&Object.keys(cf).length){cf={};cr();}x();aH();


const an=document.querySelectorAll('.shop_filter-btn[data-filter]');const ay=document.querySelectorAll('.shop-list .w-dyn-item');function X(cv){const a6=(cv.getAttribute('data-filter')||'').trim().toUpperCase();an.forEach(b=>b.classList.remove(bC));cv.classList.add(bC);ay.forEach(item=>{const b4=item.querySelector('.shop-card_tag');const cB=b4?b4.textContent.trim().toUpperCase():'';if(a6==='ALL'||cB.includes(a6)){item.classList.remove('is-hidden');item.style.opacity='0';item.style.transform='translateY(10px)';setTimeout(()=>{item.style.opacity='1';item.style.transform='translateY(0)';},30);}else{item.classList.add('is-hidden');}});}an.forEach(cv=>{cv.style.cursor='pointer';cv.addEventListener(bP,()=>X(cv));});const bE=Array.from(an).find(b=>(b.getAttribute('data-filter')||'').toLowerCase()==='all')||an[0];if(bE)bE.classList.add(bC);});
