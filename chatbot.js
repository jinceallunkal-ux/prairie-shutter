(function () {
  'use strict';

  /* ─── KNOWLEDGE BASE ─────────────────────────────────────────────── */
  const KB = [
    {
      patterns: [/\bhours?\b/, /\bopen\b/, /\bclose[sd]?\b/, /\bwhen.*available\b/, /\bopening\s*time/i, /\bschedule\b/],
      answer: 'We\'re open <strong>Monday – Friday, 8 am – 6 pm</strong> and <strong>Saturday by appointment</strong>. Give us a call at <a href="tel:2046940940">204-694-0940</a> to book a Saturday visit!'
    },
    {
      patterns: [/\bphone\b/, /\bcall\b/, /\bnumber\b/, /\bcontact.*number\b/, /\breach\s*you\b/],
      answer: 'You can reach us by phone at <a href="tel:2046940940"><strong>204-694-0940</strong></a>. We\'re happy to chat Monday–Friday 8 am–6 pm, or Saturday by appointment.'
    },
    {
      patterns: [/\bemail\b/, /\bmail\b/, /\bwrite\b/],
      answer: 'Drop us an email at <a href="mailto:info@prairieshutter.ca"><strong>info@prairieshutter.ca</strong></a> and we\'ll get back to you promptly!'
    },
    {
      patterns: [/\bquote\b/, /\bprice[sd]?\b/, /\bcost\b/, /\bhow\s*much\b/, /\baffordable\b/, /\bbudget\b/, /\bexpensive\b/],
      answer: 'Every home is different, so we provide <strong>free, no-obligation in-home estimates</strong>. One of our specialists will measure your windows, walk you through options, and give you an exact price. <a href="contact.html">Request a quote →</a>'
    },
    {
      patterns: [/\bshutter[s]?\b/, /\bplantation\b/],
      answer: 'Our <strong>plantation shutters</strong> are a timeless choice — they offer excellent light control, insulation, and a clean look that adds real value to your home. We offer wood, faux-wood, and PVC options in dozens of finishes. Want to know more? <a href="solutions.html">View all shutter styles →</a>'
    },
    {
      patterns: [/\bblind[s]?\b/],
      answer: 'We carry a wide range of <strong>blinds</strong> — wood blinds, faux-wood blinds, mini blinds, and vertical blinds — in countless colours and stain options. Perfect for bedrooms, kitchens, and offices. <a href="solutions.html">Explore blinds →</a>'
    },
    {
      patterns: [/\broller\b/, /\broller\s*shade[s]?\b/],
      answer: 'Our <strong>roller shades</strong> are sleek and modern, available in light-filtering and blackout fabrics. Great for living rooms, home offices, and bedrooms where you want clean lines and easy operation.'
    },
    {
      patterns: [/\bshade[s]?\b/, /\bcellular\b/, /\bhoneycomb\b/],
      answer: 'We offer <strong>cellular / honeycomb shades</strong> (great for energy efficiency), <strong>Roman shades</strong> (for a fabric-rich, layered look), and <strong>roller shades</strong>. Each can be motorised. <a href="solutions.html">See all shade options →</a>'
    },
    {
      patterns: [/\bdrapery\b/, /\bcurtain[s]?\b/, /\bdrape[s]?\b/],
      answer: 'We design and install <strong>custom drapery and curtains</strong> to complement any window covering. Whether you want soft flowing panels or structured pinch-pleat drapes, we\'ve got you covered. <a href="contact.html">Book a consultation →</a>'
    },
    {
      patterns: [/\bmotori[sz]e[d]?\b/, /\bautomati[c]?\b/, /\bremote\b/, /\bsmart.*home\b/, /\bautomation\b/, /\bvoice\s*control\b/],
      answer: 'Yes! We offer <strong>motorised window coverings</strong> compatible with smart-home systems including Alexa, Google Home, and Apple HomeKit. Control your blinds and shades with a tap, voice command, or schedule. <a href="contact.html">Ask about smart home integration →</a>'
    },
    {
      patterns: [/\binstall\b/, /\bfit\b/, /\bmeasure\b/, /\bdo.*yourself\b/, /\bdiy\b/],
      answer: 'Our team handles <strong>professional measuring and installation</strong> — we come to you! We measure every window precisely to ensure a perfect fit, then install everything cleanly and efficiently. No DIY hassle required.'
    },
    {
      patterns: [/\bwarranty\b/, /\bguarantee\b/, /\bdefect\b/],
      answer: 'All our products come with <strong>manufacturer warranties</strong>, and we stand behind our installation work. If something isn\'t right, we\'ll come back and make it right — that\'s our promise. <a href="contact.html">Contact us with any concern →</a>'
    },
    {
      patterns: [/\bservice\s*area\b/, /\bwhere.*operate\b/, /\bdo.*deliver\b/, /\bout\s*of\s*town\b/, /\bsurrounding\b/],
      answer: 'We serve <strong>Winnipeg and the surrounding areas</strong> of Manitoba. Not sure if we cover your neighbourhood? Give us a call at <a href="tel:2046940940">204-694-0940</a> and we\'ll let you know!'
    },
    {
      patterns: [/\bwinnipeg\b/],
      answer: 'We\'re proud to be Winnipeg\'s local window covering specialists! We serve the city and surrounding communities across Manitoba.'
    },
    {
      patterns: [/\bsample[s]?\b/, /\bfabric\b/, /\bcolou?r[s]?\b/, /\bswatch\b/],
      answer: 'We bring <strong>samples and swatches</strong> right to your home during your free in-home consultation — so you can see exactly how colours, textures, and opacity look in your own lighting before you order. <a href="contact.html">Book a consultation →</a>'
    },
    {
      patterns: [/\bclean\b/, /\bmaintain\b/, /\bcare\b/, /\bdust\b/],
      answer: 'Most of our products are <strong>easy to clean</strong> — a soft cloth or light vacuum is all you need for shutters and blinds. We include care instructions with every installation, and our team is happy to answer maintenance questions anytime.'
    },
    {
      patterns: [/\bchild.*safe\b/, /\bkid[s]?\b/, /\bpet[s]?\b/, /\bcordless\b/],
      answer: 'Child and pet safety is important to us. We offer <strong>cordless and motorised options</strong> that eliminate dangling cords entirely — the safest choice for families with young children or pets. Just ask and we\'ll recommend the right solution.'
    },
    {
      patterns: [/\benergy\b/, /\binsulat\b/, /\bheat\b/, /\bcold\b/, /\bwindow\s*film\b/],
      answer: 'Window coverings can make a <strong>real difference in your energy bills</strong>. Cellular/honeycomb shades provide excellent insulation; plantation shutters also add a thermal barrier. We\'d love to help you choose the most energy-efficient option.'
    },
    {
      patterns: [/\bproject[s]?\b/, /\bgallery\b/, /\bexample[s]?\b/, /\bwork\b/, /\bportfolio\b/],
      answer: 'Take a look at our <strong>project gallery</strong> to see real installations across Winnipeg homes! <a href="gallery.html">View the gallery →</a>'
    },
    {
      patterns: [/\btestimonial[s]?\b/, /\breview[s]?\b/, /\bfeedback\b/, /\bwhat.*customer[s]?\b/],
      answer: 'Don\'t just take our word for it — hear from our happy customers! <a href="testimonials.html">Read testimonials →</a>'
    },
    {
      patterns: [/\bblog\b/, /\btip[s]?\b/, /\badvice\b/, /\bguide[s]?\b/, /\barticle[s]?\b/],
      answer: 'Check out our <strong>blog</strong> for decorating tips, product guides, and project inspiration! <a href="blog.html">Visit the blog →</a>'
    },
    {
      patterns: [/\babout\b/, /\bwho.*are\s*you\b/, /\bcompany\b/, /\bhistory\b/, /\bteam\b/],
      answer: 'Prairie Shutter & Shade is Winnipeg\'s trusted local window covering specialist. We\'re passionate about helping homeowners find the perfect fit for their style and budget. <a href="about.html">Learn about us →</a>'
    },
    {
      patterns: [/\bhello\b/, /\bhi\b/, /\bhey\b/, /\bgreet\b/, /\bgood\s*(morning|afternoon|evening|day)\b/],
      answer: 'Hi there! 👋 Welcome to Prairie Shutter & Shade. I\'m here to help with questions about our products, pricing, service area, hours, and more. What can I help you with today?'
    },
    {
      patterns: [/\bthank[s]?\b/, /\bthank\s*you\b/],
      answer: 'You\'re very welcome! Is there anything else I can help you with? Feel free to <a href="contact.html">reach out to our team</a> any time.'
    },
    {
      patterns: [/\bbye\b/, /\bgoodbye\b/, /\bsee\s*you\b/],
      answer: 'Thanks for stopping by! Don\'t hesitate to come back if you have more questions. Have a great day! 😊'
    }
  ];

  const FALLBACK = 'Great question! That\'s something our team can answer best. You can <a href="contact.html">fill out our contact form</a>, call us at <a href="tel:2046940940">204-694-0940</a>, or email <a href="mailto:info@prairieshutter.ca">info@prairieshutter.ca</a> — we\'d love to help!';

  const QUICK_REPLIES = [
    { label: 'Get a free quote', msg: 'How do I get a quote?' },
    { label: 'Our hours', msg: 'What are your hours?' },
    { label: 'Products we offer', msg: 'What products do you sell?' },
    { label: 'Service area', msg: 'What areas do you serve?' }
  ];

  /* ─── INJECT CSS ─────────────────────────────────────────────────── */
  const style = document.createElement('style');
  style.textContent = `
    #ps-chat-btn {
      position: fixed; bottom: 28px; right: 28px; z-index: 9998;
      width: 60px; height: 60px; border-radius: 50%;
      background: linear-gradient(135deg, #2d5a3d, #3d7a54);
      color: #fff; border: none; cursor: pointer;
      box-shadow: 0 4px 18px rgba(0,0,0,0.28);
      display: flex; align-items: center; justify-content: center;
      transition: transform .2s, box-shadow .2s;
    }
    #ps-chat-btn:hover { transform: scale(1.08); box-shadow: 0 6px 24px rgba(0,0,0,0.35); }
    #ps-chat-btn svg { width: 28px; height: 28px; }
    #ps-chat-badge {
      position: absolute; top: 0; right: 0;
      width: 18px; height: 18px; border-radius: 50%;
      background: #c9a84c; color: #fff; font-size: 11px; font-weight: 700;
      display: flex; align-items: center; justify-content: center;
      border: 2px solid #fff;
    }

    #ps-chat-window {
      position: fixed; bottom: 100px; right: 28px; z-index: 9999;
      width: 360px; max-width: calc(100vw - 40px);
      background: #fff; border-radius: 16px;
      box-shadow: 0 8px 40px rgba(0,0,0,0.22);
      display: flex; flex-direction: column;
      overflow: hidden; font-family: 'Open Sans', sans-serif;
      font-size: 14px; line-height: 1.55;
      opacity: 0; pointer-events: none;
      transform: translateY(12px) scale(.97);
      transition: opacity .25s, transform .25s;
      max-height: 560px;
    }
    #ps-chat-window.ps-open {
      opacity: 1; pointer-events: all; transform: none;
    }

    #ps-chat-header {
      background: linear-gradient(135deg, #1e3d2a, #2d5a3d);
      color: #fff; padding: 14px 16px;
      display: flex; align-items: center; gap: 10px;
    }
    #ps-chat-header .ps-avatar {
      width: 40px; height: 40px; border-radius: 50%;
      background: rgba(201,168,76,.25);
      border: 2px solid #c9a84c;
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
    }
    #ps-chat-header .ps-avatar svg { width: 22px; height: 22px; }
    #ps-chat-header .ps-info { flex: 1; }
    #ps-chat-header .ps-name { font-weight: 700; font-size: 14px; }
    #ps-chat-header .ps-status {
      font-size: 11px; color: #a8d5b8; display: flex; align-items: center; gap: 5px;
    }
    #ps-chat-header .ps-status::before {
      content: ''; width: 7px; height: 7px; border-radius: 50%; background: #5cc87a;
    }
    #ps-chat-close {
      background: none; border: none; color: rgba(255,255,255,.7);
      cursor: pointer; padding: 4px; border-radius: 6px;
      display: flex; align-items: center; transition: color .2s;
    }
    #ps-chat-close:hover { color: #fff; }

    #ps-chat-messages {
      flex: 1; overflow-y: auto; padding: 14px;
      display: flex; flex-direction: column; gap: 10px;
      min-height: 200px;
    }
    #ps-chat-messages::-webkit-scrollbar { width: 5px; }
    #ps-chat-messages::-webkit-scrollbar-track { background: #f0f0f0; }
    #ps-chat-messages::-webkit-scrollbar-thumb { background: #c0d6c8; border-radius: 3px; }

    .ps-msg { max-width: 86%; display: flex; flex-direction: column; }
    .ps-msg.ps-bot { align-self: flex-start; }
    .ps-msg.ps-user { align-self: flex-end; }
    .ps-bubble {
      padding: 9px 13px; border-radius: 14px; word-wrap: break-word;
    }
    .ps-bot .ps-bubble {
      background: #f2f7f4; color: #1e3d2a; border-bottom-left-radius: 3px;
    }
    .ps-user .ps-bubble {
      background: linear-gradient(135deg, #2d5a3d, #3d7a54); color: #fff;
      border-bottom-right-radius: 3px;
    }
    .ps-bubble a { color: #c9a84c; font-weight: 600; }
    .ps-user .ps-bubble a { color: #e0c06a; }

    .ps-typing {
      display: flex; align-items: center; gap: 5px;
      padding: 10px 13px; background: #f2f7f4; border-radius: 14px;
      border-bottom-left-radius: 3px; align-self: flex-start;
    }
    .ps-typing span {
      width: 7px; height: 7px; border-radius: 50%; background: #3d7a54;
      animation: ps-bounce .9s infinite ease-in-out;
    }
    .ps-typing span:nth-child(2) { animation-delay: .15s; }
    .ps-typing span:nth-child(3) { animation-delay: .3s; }
    @keyframes ps-bounce {
      0%, 60%, 100% { transform: translateY(0); }
      30% { transform: translateY(-5px); }
    }

    #ps-quick-replies {
      padding: 4px 14px 10px; display: flex; flex-wrap: wrap; gap: 6px;
    }
    .ps-qr-btn {
      background: #fff; border: 1.5px solid #c9a84c; color: #2d5a3d;
      border-radius: 20px; padding: 5px 12px; font-size: 12px; font-weight: 600;
      cursor: pointer; transition: background .18s, color .18s;
      font-family: 'Open Sans', sans-serif;
    }
    .ps-qr-btn:hover { background: #c9a84c; color: #fff; }

    #ps-chat-form {
      display: flex; border-top: 1px solid #e8ede9; padding: 10px 12px; gap: 8px;
    }
    #ps-chat-input {
      flex: 1; border: 1.5px solid #dde8e0; border-radius: 22px;
      padding: 8px 14px; font-size: 13px; font-family: 'Open Sans', sans-serif;
      outline: none; transition: border-color .2s; color: #1e3d2a;
    }
    #ps-chat-input:focus { border-color: #3d7a54; }
    #ps-chat-send {
      width: 38px; height: 38px; border-radius: 50%; flex-shrink: 0;
      background: linear-gradient(135deg, #2d5a3d, #3d7a54);
      color: #fff; border: none; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      transition: transform .18s, box-shadow .18s;
    }
    #ps-chat-send:hover { transform: scale(1.08); box-shadow: 0 3px 10px rgba(0,0,0,0.22); }
    #ps-chat-send svg { width: 17px; height: 17px; }

    @media (max-width: 420px) {
      #ps-chat-window { right: 12px; width: calc(100vw - 24px); bottom: 90px; }
      #ps-chat-btn { bottom: 18px; right: 18px; }
    }
  `;
  document.head.appendChild(style);

  /* ─── BUILD DOM ──────────────────────────────────────────────────── */
  // Floating button
  const btn = document.createElement('button');
  btn.id = 'ps-chat-btn';
  btn.setAttribute('aria-label', 'Open chat');
  btn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
    <span id="ps-chat-badge">1</span>`;

  // Chat window
  const win = document.createElement('div');
  win.id = 'ps-chat-window';
  win.setAttribute('role', 'dialog');
  win.setAttribute('aria-label', 'Chat with Prairie Shutter & Shade');
  win.innerHTML = `
    <div id="ps-chat-header">
      <div class="ps-avatar">
        <svg viewBox="0 0 24 24" fill="none" stroke="#c9a84c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
      </div>
      <div class="ps-info">
        <div class="ps-name">Prairie Shutter & Shade</div>
        <div class="ps-status">Typically replies instantly</div>
      </div>
      <button id="ps-chat-close" aria-label="Close chat">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    </div>
    <div id="ps-chat-messages"></div>
    <div id="ps-quick-replies"></div>
    <form id="ps-chat-form" autocomplete="off">
      <input id="ps-chat-input" type="text" placeholder="Ask a question…" maxlength="300" aria-label="Type your message"/>
      <button id="ps-chat-send" type="submit" aria-label="Send">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
        </svg>
      </button>
    </form>`;

  document.body.appendChild(btn);
  document.body.appendChild(win);

  /* ─── REFS ───────────────────────────────────────────────────────── */
  const msgs = win.querySelector('#ps-chat-messages');
  const qrBar = win.querySelector('#ps-quick-replies');
  const form = win.querySelector('#ps-chat-form');
  const input = win.querySelector('#ps-chat-input');
  const badge = btn.querySelector('#ps-chat-badge');

  let isOpen = false;

  /* ─── HELPERS ────────────────────────────────────────────────────── */
  function addMsg(html, role) {
    const wrap = document.createElement('div');
    wrap.className = 'ps-msg ' + (role === 'user' ? 'ps-user' : 'ps-bot');
    const bubble = document.createElement('div');
    bubble.className = 'ps-bubble';
    bubble.innerHTML = html;
    wrap.appendChild(bubble);
    msgs.appendChild(wrap);
    msgs.scrollTop = msgs.scrollHeight;
    return wrap;
  }

  function showTyping() {
    const t = document.createElement('div');
    t.className = 'ps-typing ps-bot';
    t.innerHTML = '<span></span><span></span><span></span>';
    msgs.appendChild(t);
    msgs.scrollTop = msgs.scrollHeight;
    return t;
  }

  function respond(userText) {
    const lower = userText.toLowerCase();
    let reply = null;
    for (const entry of KB) {
      if (entry.patterns.some(p => p.test(lower))) {
        reply = entry.answer;
        break;
      }
    }
    if (!reply) reply = FALLBACK;

    const typing = showTyping();
    const delay = 700 + Math.random() * 600;
    setTimeout(() => {
      typing.remove();
      addMsg(reply, 'bot');
      showQuickReplies();
    }, delay);
  }

  function showQuickReplies() {
    qrBar.innerHTML = '';
    QUICK_REPLIES.forEach(qr => {
      const b = document.createElement('button');
      b.className = 'ps-qr-btn';
      b.type = 'button';
      b.textContent = qr.label;
      b.addEventListener('click', () => {
        qrBar.innerHTML = '';
        addMsg(qr.msg, 'user');
        respond(qr.msg);
      });
      qrBar.appendChild(b);
    });
  }

  function openChat() {
    isOpen = true;
    win.classList.add('ps-open');
    btn.setAttribute('aria-label', 'Close chat');
    badge.style.display = 'none';
    input.focus();
    if (!msgs.children.length) {
      addMsg('👋 Hi! I\'m the Prairie Shutter & Shade virtual assistant. I can help with questions about our products, pricing, service area, and more.<br><br>What can I help you with today?', 'bot');
      showQuickReplies();
    }
  }

  function closeChat() {
    isOpen = false;
    win.classList.remove('ps-open');
    btn.setAttribute('aria-label', 'Open chat');
  }

  /* ─── EVENTS ─────────────────────────────────────────────────────── */
  btn.addEventListener('click', () => isOpen ? closeChat() : openChat());
  win.querySelector('#ps-chat-close').addEventListener('click', closeChat);

  form.addEventListener('submit', e => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    qrBar.innerHTML = '';
    addMsg(text, 'user');
    respond(text);
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen) closeChat();
  });
})();
