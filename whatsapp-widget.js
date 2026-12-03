  (function () {
    var C = {
      /* У филиалов свои аккаунты WhatsApp, поэтому номер выбирается по салону.
         Онлайн-запись у Банг Тао пока ведёт в каталог: своего профиля Fresha
         у него нет, а каталог — рабочий сценарий записи через корзину. */
      phones: {
        rawai:   "66937680980",
        bangtao: "66640588881"
      },
      bookingUrls: {
        rawai:   "https://www.fresha.com/a/nua-thai-massage-tambon-rawai-fisherman-way-5a-5-wiset-rd-rawai-amphoe-mueang-phuket-phuket-83130-bbniwa6a",
        bangtao: "/catalog-bangtao"
      },
      salonEn: { rawai: "Nua Thai Massage \u2014 Rawai", bangtao: "Nua Thai Massage \u2014 Bang Tao" },
      branchKey: "nua_wa_branch",
      showDelay: 2500,
      teaserDelay: 5500,
      schedule: { open: 10, close: 21, tz: "Asia/Bangkok" },
      i18n: {
        en: {
          bookingLabel: "Online Booking", waLabel: "WhatsApp Chat",
          branchAsk: "Which salon are you writing to?",
          branches: { rawai: "Rawai", bangtao: "Bang Tao" },
          placeholder: "Type a message...",
          chips: ["🗓️ I'd like to book a massage", "💆 What treatments do you offer?", "📍 What is your address & working hours?"],
          online: {
            teaser: "👋 Hi! We're online. Book a massage or chat with us!",
            status: "Online • Typically replies instantly",
            greeting: "Hello! It is our pleasure to assist you today 🧡 How can we help you?"
          },
          offline: {
            teaser: "🌙 We're currently closed. Book online 24/7 or leave a message!",
            status: "Offline • Opens at 10:00 AM",
            greeting: "Hello! We are currently closed (working hours: 10:00 AM – 9:00 PM). Feel free to book online 24/7 or leave a WhatsApp message, and we will reply at 10:00 AM!"
          }
        },
        ru: {
          bookingLabel: "Онлайн-запись", waLabel: "WhatsApp Чат",
          branchAsk: "В какой салон пишем?",
          branches: { rawai: "Раваи", bangtao: "Банг Тао" },
          placeholder: "Введите ваше сообщение...",
          chips: ["🗓️ Хочу записаться на массаж", "💆 Какие есть программы и цены?", "📍 Где вы находитесь и какой график?"],
            online: {
            teaser: "👋 Мы на связи. Забронируйте или напишите нам",
            status: "В сети • Обычно отвечаем сразу",
            greeting: "Здравствуйте! Рады помочь вам сегодня 🧡 Чем можем помочь?"
          },
          offline: {
            teaser: "🌙 Сейчас мы закрыты. Онлайн-запись 24/7 или оставьте сообщение!",
            status: "Не в сети • Откроемся в 10:00",
            greeting: "Здравствуйте! Сейчас салон закрыт (работаем ежедневно с 10:00 до 21:00). Вы можете записаться онлайн 24/7 или оставить сообщение в WhatsApp — мы ответим вам утром в 10:00!"
          }
        },
        zh: {
          bookingLabel: "在线预约", waLabel: "WhatsApp 咨询",
          branchAsk: "您想联系哪家门店？",
          branches: { rawai: "拉威", bangtao: "邦涛" },
          placeholder: "输入消息...",
          chips: ["🗓️ 我想预约泰式按摩", "💆 请问有什么按摩项目与价格？", "📍 请问具体地址和营业时间？"],
          online: {
            teaser: "👋 您好！我们在线。在线预约或咨询我们！",
            status: "在线 • 通常立即回复",
            greeting: "您好！很高兴今天为您提供服务 🧡 请问有什么可以帮您？"
          },
          offline: {
            teaser: "🌙 现已打烊。支持全天候在线预约或留言！",
            status: "离线 • 营业时间 10:00 开始",
            greeting: "您好！目前非营业时间（营业时间：每日 10:00 – 21:00）。您可随时在线预约，或在 WhatsApp 留言，我们将在上午 10:00 及时回复您！"
          }
        }
      }
    };

    function getLang() {
      var p = location.pathname.toLowerCase();
      if (p.startsWith('/ru')) return 'ru';
      if (p.startsWith('/zh')) return 'zh';
      return 'en';
    }

    function isOnline() {
      try {
        var h = parseInt(new Intl.DateTimeFormat('en-US', { timeZone: C.schedule.tz, hour: 'numeric', hour12: false }).format(new Date()), 10);
        return h >= C.schedule.open && h < C.schedule.close;
      } catch (e) {
        var d = new Date();
        var utc = d.getTime() + (d.getTimezoneOffset() * 60000);
        var bkkH = new Date(utc + (3600000 * 7)).getHours();
        return bkkH >= C.schedule.open && bkkH < C.schedule.close;
      }
    }

    function track(action, label) {
      if (typeof gtag === 'function') gtag('event', action, { event_category: 'contact_widget', event_label: label || location.pathname });
      if (typeof ym === 'function') try { ym(105247301, 'reachGoal', action); } catch (e) { }
    }

    /* Филиал, в который уходит сообщение. На страницах филиала он задан
       адресом и выбор не предлагается: человек пишет туда, где находится.
       На общих страницах берём прошлый выбор в виджете, затем филиал, по
       которому гость ходил, иначе Раваи. Ключ отдельный: выбор в чате не
       должен перекрашивать сайт. */
    var branch = null;

    function pathBranch() { return /-bangtao(\/|$)/.test(location.pathname) ? 'bangtao' : null; }

    function getBranch() {
      if (branch) return branch;
      branch = pathBranch();
      if (!branch) {
        try { branch = localStorage.getItem(C.branchKey) || localStorage.getItem('nua_branch') || ''; } catch (e) { branch = ''; }
      }
      if (branch !== 'bangtao' && branch !== 'rawai') branch = 'rawai';
      return branch;
    }

    function setBranch(b) {
      branch = b;
      try { localStorage.setItem(C.branchKey, b); } catch (e) { }
    }

    /* Эмодзи нужны на кнопках чата, но не в сообщении: WhatsApp на части
       устройств рисует их чёрным ромбом с вопросом — составные вроде 🗓️
       есть не во всех шрифтах. Поэтому из начала текста срезаем всё, что
       не буква и не цифра. Текст, набранный гостем, не трогаем дальше
       первого символа. */
    function cleanText(t) {
      try { return String(t || '').replace(/^[^\p{L}\p{N}]+/u, '').trim(); }
      catch (e) { return String(t || '').replace(/^[^0-9A-Za-z\u0400-\u04FF\u4e00-\u9fff]+/, '').trim(); }
    }

    function openWA(text) {
      var b = getBranch();
      var msg = cleanText(text);
      track('whatsapp_message_sent', msg);
      window.open('https://wa.me/' + C.phones[b] + '?text=' +
        encodeURIComponent(C.salonEn[b] + '. ' + msg), '_blank', 'noopener,noreferrer');
    }

    function init() {
      var lang = C.i18n[getLang()] || C.i18n.en;
      var online = isOnline();
      var st = online ? lang.online : lang.offline;
      var $ = function (id) { return document.getElementById(id); };

      var root = $('iamnua-hub-widget'), btn = $('iamnua-main-trigger'),
        teaser = $('iamnua-teaser'), teaserClose = $('iamnua-teaser-close'),
        booking = $('iamnua-action-booking'), waBtn = $('iamnua-action-wa'),
        popup = $('iamnua-wa-popup'), waClose = $('iamnua-wa-close'),
        form = $('iamnua-wa-form'), input = $('iamnua-wa-input'),
        chips = $('iamnua-wa-quick-replies'),
        dot = popup ? popup.querySelector('.iamnua-wa-status-dot') : null;

      if (!root || !btn) return;

      /* Тексты и статусы */
      $('iamnua-teaser-text').textContent = st.teaser;
      $('iamnua-booking-label').textContent = lang.bookingLabel;
      $('iamnua-wa-label').textContent = lang.waLabel;
      $('iamnua-wa-status-text').textContent = st.status;
      $('iamnua-wa-greeting-text').textContent = st.greeting;
      input.placeholder = lang.placeholder;
      booking.href = C.bookingUrls[getBranch()];

      if (dot && !online) dot.classList.add('is-offline');

      /* Время */
      var now = new Date();
      $('iamnua-wa-current-time').textContent = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');

      /* Выбор салона. Рисуем кодом, а не в Designer: виджет общий для всех
         страниц, подписи нужны на трёх языках, а на страницах филиала
         выбор вообще не показывается — там салон задан адресом. */
      function buildBranchPicker() {
        if (pathBranch()) return;
        var wrap = document.createElement('div');
        wrap.className = 'iamnua-wa-branch';
        var title = document.createElement('div');
        title.className = 'iamnua-wa-branch-ask';
        title.textContent = lang.branchAsk;
        wrap.appendChild(title);
        var row = document.createElement('div');
        row.className = 'iamnua-wa-branch-row';
        ['rawai', 'bangtao'].forEach(function (b) {
          var t = document.createElement('button');
          t.type = 'button';
          t.className = 'iamnua-wa-branch-btn' + (getBranch() === b ? ' is-active' : '');
          t.textContent = lang.branches[b];
          t.addEventListener('click', function () {
            setBranch(b);
            booking.href = C.bookingUrls[b];
            row.querySelectorAll('.iamnua-wa-branch-btn').forEach(function (x) { x.classList.remove('is-active'); });
            t.classList.add('is-active');
            track('widget_branch_selected', b);
          });
          row.appendChild(t);
        });
        wrap.appendChild(row);
        chips.parentNode.insertBefore(wrap, chips);
      }
      buildBranchPicker();

      /* Быстрые кнопки */
      chips.innerHTML = '';
      lang.chips.forEach(function (txt) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'iamnua-wa-chip'; b.textContent = txt;
        b.addEventListener('click', function () { openWA(txt); });
        chips.appendChild(b);
      });

      function hideTeaser() { teaser.classList.remove('is-visible'); }

      function toggleMenu(open) {
        var on = typeof open === 'boolean' ? open : !root.classList.contains('is-menu-open');
        if (on) { root.classList.add('is-menu-open'); hideTeaser(); popup.classList.remove('is-active'); track('contact_hub_opened'); }
        else root.classList.remove('is-menu-open');
      }

      function togglePopup(open) {
        var on = typeof open === 'boolean' ? open : !popup.classList.contains('is-active');
        if (on) { root.classList.remove('is-menu-open'); hideTeaser(); popup.classList.add('is-active'); popup.setAttribute('aria-hidden', 'false'); track('whatsapp_chat_opened'); setTimeout(function () { input.focus(); }, 300); }
        else { popup.classList.remove('is-active'); popup.setAttribute('aria-hidden', 'true'); }
      }

      btn.addEventListener('click', function (e) { e.stopPropagation(); popup.classList.contains('is-active') ? togglePopup(false) : toggleMenu(); });
      teaser.addEventListener('click', function (e) { if (!e.target.closest('#iamnua-teaser-close')) { e.stopPropagation(); toggleMenu(true); } });
      teaserClose.addEventListener('click', function (e) { e.stopPropagation(); hideTeaser(); sessionStorage.setItem('iamnua_teaser_dismissed', 'true'); });
      booking.addEventListener('click', function () { track('widget_booking_click'); toggleMenu(false); });
      waBtn.addEventListener('click', function (e) { e.stopPropagation(); togglePopup(true); });
      waClose.addEventListener('click', function (e) { e.stopPropagation(); togglePopup(false); });
      document.addEventListener('click', function (e) { if (!root.contains(e.target)) { toggleMenu(false); togglePopup(false); } });
      form.addEventListener('submit', function (e) { e.preventDefault(); var m = input.value.trim(); if (m) { openWA(m); input.value = ''; togglePopup(false); } });

      setTimeout(function () { root.classList.add('is-ready'); }, C.showDelay);

      if (C.teaserDelay > 0 && !sessionStorage.getItem('iamnua_teaser_dismissed')) {
        setTimeout(function () { if (!root.classList.contains('is-menu-open') && !popup.classList.contains('is-active')) teaser.classList.add('is-visible'); }, C.teaserDelay);
      }
    }

    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
  })();
