  (function () {
    var C = {
      phone: "66937680980",
      bookingUrl: "https://www.fresha.com/a/nua-thai-massage-tambon-rawai-fisherman-way-5a-5-wiset-rd-rawai-amphoe-mueang-phuket-phuket-83130-bbniwa6a",
      showDelay: 2500,
      teaserDelay: 5500,
      schedule: { open: 10, close: 21, tz: "Asia/Bangkok" },
      i18n: {
        en: {
          bookingLabel: "Online Booking", waLabel: "WhatsApp Chat",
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

    function openWA(text) {
      track('whatsapp_message_sent', text);
      window.open('https://wa.me/' + C.phone + '?text=' + encodeURIComponent(text || ''), '_blank', 'noopener,noreferrer');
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
      booking.href = C.bookingUrl;

      if (dot && !online) dot.classList.add('is-offline');

      /* Время */
      var now = new Date();
      $('iamnua-wa-current-time').textContent = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');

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
