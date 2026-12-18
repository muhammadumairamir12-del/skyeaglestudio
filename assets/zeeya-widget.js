/* ═══════════════════════════════════════════════════════════════════
   DOORSKILL — ZEEYA AI LEARNING ASSISTANT WIDGET (Students Only)
   Calls POST /api/zeeya with verified Firebase ID Token.
   All AI output is rendered via DOM nodes (never raw innerHTML).
   ═══════════════════════════════════════════════════════════════════ */
(function initZeeyaWidget() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const path = window.location.pathname || '';
  if (/\/(admin|admin-login|auth\/)/i.test(path)) return;

  const role = localStorage.getItem('ds_role');
  const uid = localStorage.getItem('ds_uid');
  if (!uid || role !== 'student') return;

  const scriptEl = document.currentScript;
  const firebaseClientUrl = scriptEl && scriptEl.src
    ? scriptEl.src.replace(/zeeya-widget\.js(\?.*)?$/, 'services/firebase-client.js')
    : '/assets/services/firebase-client.js';

  let fbModulePromise = null;
  function getFirebaseClient() {
    if (!fbModulePromise) {
      fbModulePromise = import(firebaseClientUrl);
    }
    return fbModulePromise;
  }

  async function getFreshIdToken() {
    const mod = await getFirebaseClient();
    const auth = mod.auth;
    if (auth.currentUser) {
      return auth.currentUser.getIdToken();
    }
    const { onAuthStateChanged } = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js');
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Please sign in again to chat with Zeeya.')), 5000);
      const unsub = onAuthStateChanged(auth, async user => {
        clearTimeout(timer);
        unsub();
        if (!user) return reject(new Error('Please sign in first.'));
        try { resolve(await user.getIdToken()); } catch (e) { reject(e); }
      });
    });
  }

  function appendSafeFormattedText(parent, text) {
    const lines = String(text || '').split('\n');
    lines.forEach((line, idx) => {
      if (idx > 0) parent.appendChild(document.createElement('br'));
      // Tokenize safe markdown links [label](/relative) and **bold** and `code`
      const tokenRx = /(\[([^\]]+)\]\((\/[a-zA-Z0-9\-_./#?=&%]*)\)|\*\*([^*]+)\*\*|`([^`]+)`)/g;
      let lastIndex = 0;
      let match;
      while ((match = tokenRx.exec(line)) !== null) {
        if (match.index > lastIndex) {
          parent.appendChild(document.createTextNode(line.slice(lastIndex, match.index)));
        }
        if (match[2] && match[3]) {
          const a = document.createElement('a');
          a.href = match[3];
          a.textContent = match[2];
          a.style.cssText = 'color:#e11d48;text-decoration:underline;font-weight:600;';
          parent.appendChild(a);
        } else if (match[4]) {
          const strong = document.createElement('strong');
          strong.textContent = match[4];
          parent.appendChild(strong);
        } else if (match[5]) {
          const code = document.createElement('code');
          code.textContent = match[5];
          code.style.cssText = 'background:rgba(0,0,0,0.06);padding:1px 5px;border-radius:4px;font-size:12px;';
          parent.appendChild(code);
        }
        lastIndex = tokenRx.lastIndex;
      }
      if (lastIndex < line.length) {
        parent.appendChild(document.createTextNode(line.slice(lastIndex)));
      }
    });
  }

  function injectStyles() {
    if (document.getElementById('zeeyaWidgetStyles')) return;
    const style = document.createElement('style');
    style.id = 'zeeyaWidgetStyles';
    style.textContent = `
      .zeeya-fab{position:fixed;right:20px;bottom:20px;z-index:1500;background:#e11d48;color:#fff;border:none;border-radius:999px;padding:12px 18px;font-weight:700;font-size:14px;cursor:pointer;box-shadow:0 10px 28px rgba(225,29,72,.35);display:flex;align-items:center;gap:8px;font-family:inherit;}
      .zeeya-fab:hover{background:#be123c;transform:translateY(-1px);}
      .zeeya-panel{position:fixed;right:20px;bottom:76px;width:360px;max-width:calc(100vw - 24px);height:480px;max-height:calc(100vh - 100px);background:#fff;border:1.5px solid #f1d5df;border-radius:18px;box-shadow:0 20px 60px rgba(26,10,20,.22);z-index:1501;display:none;flex-direction:column;overflow:hidden;font-family:inherit;}
      .zeeya-panel.open{display:flex;}
      .zeeya-head{background:#1a0a14;color:#fff;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;}
      .zeeya-note{background:#fff7ed;color:#9a3412;font-size:11px;padding:6px 12px;border-bottom:1px solid #fed7aa;text-align:center;}
      .zeeya-msgs{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:10px;background:#fdf7f9;}
      .zeeya-msg{max-width:86%;padding:10px 12px;border-radius:12px;font-size:13px;line-height:1.45;word-break:break-word;}
      .zeeya-msg.user{align-self:flex-end;background:#e11d48;color:#fff;border-bottom-right-radius:4px;}
      .zeeya-msg.bot{align-self:flex-start;background:#fff;color:#1f2937;border:1px solid #f1d5df;border-bottom-left-radius:4px;}
      .zeeya-fb{display:flex;gap:6px;margin-top:6px;align-items:center;}
      .zeeya-fb button{background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:2px 7px;font-size:11px;cursor:pointer;}
      .zeeya-fb button.picked{background:#ffe4e6;border-color:#e11d48;}
      .zeeya-form{display:flex;gap:8px;padding:10px;border-top:1px solid #f1d5df;background:#fff;}
      .zeeya-form input{flex:1;border:1.5px solid #e5e7eb;border-radius:10px;padding:8px 10px;font-size:13px;font-family:inherit;}
      .zeeya-form button{background:#e11d48;color:#fff;border:none;border-radius:10px;padding:8px 14px;font-weight:700;cursor:pointer;font-size:13px;}
      .zeeya-form button:disabled{opacity:.6;cursor:not-allowed;}
    `;
    document.head.appendChild(style);
  }

  function mountWidget() {
    if (document.getElementById('zeeyaFab')) return;
    injectStyles();

    const fab = document.createElement('button');
    fab.id = 'zeeyaFab';
    fab.type = 'button';
    fab.className = 'zeeya-fab';
    fab.setAttribute('aria-label', 'Open Zeeya AI Assistant');
    fab.textContent = '✨ Ask Zeeya';

    const panel = document.createElement('section');
    panel.id = 'zeeyaPanel';
    panel.className = 'zeeya-panel';
    panel.setAttribute('aria-label', 'Zeeya AI Learning Assistant');

    const head = document.createElement('div');
    head.className = 'zeeya-head';
    const title = document.createElement('div');
    title.textContent = 'Zeeya — DoorSkill AI Tutor';
    title.style.fontWeight = '700';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = '✕';
    closeBtn.setAttribute('aria-label', 'Close Zeeya');
    closeBtn.style.cssText = 'background:none;border:none;color:#fff;font-size:16px;cursor:pointer;';
    head.append(title, closeBtn);

    const note = document.createElement('div');
    note.className = 'zeeya-note';
    note.textContent = 'AI can make mistakes. Verify important details on course pages.';

    const msgs = document.createElement('div');
    msgs.className = 'zeeya-msgs';

    const welcome = document.createElement('div');
    welcome.className = 'zeeya-msg bot';
    welcome.textContent = 'Hi! I am Zeeya. Ask me about DoorSkill courses, lessons, your progress, or study concepts (English / Urdu / Roman Urdu).';
    msgs.appendChild(welcome);

    const form = document.createElement('form');
    form.className = 'zeeya-form';
    const input = document.createElement('input');
    input.type = 'text';
    input.maxLength = 1000;
    input.placeholder = 'Ask Zeeya a study question...';
    input.required = true;
    const sendBtn = document.createElement('button');
    sendBtn.type = 'submit';
    sendBtn.textContent = 'Send';
    form.append(input, sendBtn);

    panel.append(head, note, msgs, form);
    document.body.append(fab, panel);

    fab.addEventListener('click', () => panel.classList.toggle('open'));
    closeBtn.addEventListener('click', () => panel.classList.remove('open'));

    async function sendFeedback(rating, upBtn, downBtn) {
      try {
        const token = await getFreshIdToken();
        await fetch('/api/zeeya', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify({ action: 'feedback', rating })
        });
        upBtn.classList.toggle('picked', rating === 'up');
        downBtn.classList.toggle('picked', rating === 'down');
        upBtn.disabled = true;
        downBtn.disabled = true;
      } catch {}
    }

    function addBotMessage(text) {
      const box = document.createElement('div');
      box.className = 'zeeya-msg bot';
      const bodyEl = document.createElement('div');
      appendSafeFormattedText(bodyEl, text);
      box.appendChild(bodyEl);

      const fb = document.createElement('div');
      fb.className = 'zeeya-fb';
      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.textContent = '👍';
      upBtn.setAttribute('aria-label', 'Helpful');
      const downBtn = document.createElement('button');
      downBtn.type = 'button';
      downBtn.textContent = '👎';
      downBtn.setAttribute('aria-label', 'Not helpful');
      upBtn.addEventListener('click', () => sendFeedback('up', upBtn, downBtn));
      downBtn.addEventListener('click', () => sendFeedback('down', upBtn, downBtn));
      fb.append(upBtn, downBtn);
      box.appendChild(fb);

      msgs.appendChild(box);
      msgs.scrollTop = msgs.scrollHeight;
    }

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;

      const userBubble = document.createElement('div');
      userBubble.className = 'zeeya-msg user';
      userBubble.textContent = q;
      msgs.appendChild(userBubble);
      msgs.scrollTop = msgs.scrollHeight;

      input.value = '';
      sendBtn.disabled = true;
      sendBtn.textContent = '...';

      try {
        const token = await getFreshIdToken();
        const activeTestId = window.DS_ACTIVE_TEST_ID || document.body?.dataset?.activeTestId || null;
        const res = await fetch('/api/zeeya', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            message: q,
            pageUrl: window.location.pathname,
            activeTestId
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          addBotMessage(data?.error?.message || 'Zeeya could not answer right now. Please try again.');
        } else {
          addBotMessage(data.reply || 'I am not sure. Please check our courses or contact support at /pages/contact.html.');
        }
      } catch (err) {
        addBotMessage(err.message || 'Unable to reach Zeeya. Please try again.');
      } finally {
        sendBtn.disabled = false;
        sendBtn.textContent = 'Send';
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountWidget);
  } else {
    mountWidget();
  }
})();
