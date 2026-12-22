(() => {
  'use strict';
  const button = document.getElementById('installAppButton');
  const dialog = document.getElementById('installAppDialog');
  const dismiss = document.getElementById('installAppDismiss');
  const close = document.getElementById('installAppClose');
  const note = document.getElementById('appOfflineNote');
  if (!button || !dialog) return;
  let promptEvent = null;
  const standaloneMode = window.matchMedia('(display-mode: standalone)');
  const isStandalone = () => standaloneMode.matches || navigator.standalone === true;
  const isAppleMobile = () => /iPad|iPhone|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = () => /Android/i.test(navigator.userAgent);
  const ar = () => document.documentElement.lang === 'ar';
  const copy = {
    en: {
      button: 'Install the Double M app', title: 'Double M', subtitle: 'Install on your device',
      intro: 'Keep Double M on your home screen and open the design tools like an app.',
      ios: ['Open this website in Safari.', 'Tap Share, then Add to Home Screen.', 'Enable Open as Web App if shown, then tap Add.'],
      android: ['Open this website in Chrome.', 'Open the ⋮ menu and select Install app or Add to Home screen.', 'Confirm Install.'],
      desktop: ['Open the website in Chrome or Microsoft Edge.', 'Look for the install icon in the address bar, or the browser menu’s install app option.', 'Confirm to install Double M.'],
      note: 'No app store or account required. Previously loaded content may be available offline; new images and contacting us require internet.',
      close: 'Close', done: 'Got it',
      offline: 'You’re offline. Previously loaded content may still be available.'
    },
    ar: {
      button: 'تثبيت تطبيق دبل إم', title: 'دبل إم', subtitle: 'ثبّت التطبيق على جهازك',
      intro: 'أضف دبل إم إلى شاشتك الرئيسية واستخدم أدوات التصميم كتطبيق.',
      ios: ['افتح هذا الموقع في سفاري.', 'اضغط على مشاركة، ثم إضافة إلى الشاشة الرئيسية.', 'فعّل الفتح كتطبيق ويب إن ظهر الخيار، ثم اضغط إضافة.'],
      android: ['افتح هذا الموقع في كروم.', 'افتح قائمة ⋮ واختر تثبيت التطبيق أو الإضافة إلى الشاشة الرئيسية.', 'أكّد التثبيت.'],
      desktop: ['افتح الموقع في كروم أو مايكروسوفت إيدج.', 'ابحث عن رمز التثبيت في شريط العنوان أو خيار تثبيت التطبيق في قائمة المتصفح.', 'أكّد تثبيت دبل إم.'],
      note: 'لا تحتاج إلى متجر تطبيقات أو حساب. قد يتوفر المحتوى المحمّل سابقاً دون اتصال؛ تحتاج الصور الجديدة والتواصل معنا إلى الإنترنت.',
      close: 'إغلاق', done: 'حسناً',
      offline: 'أنت غير متصل بالإنترنت. قد يظل المحتوى المحمّل سابقاً متاحاً.'
    }
  };
  function refresh() {
    const c = copy[ar() ? 'ar' : 'en'];
    button.querySelector('span').textContent = c.button;
    document.getElementById('installAppTitle').textContent = c.title;
    document.getElementById('installAppSubtitle').textContent = c.subtitle;
    document.getElementById('installAppIntro').textContent = c.intro;
    document.getElementById('installAppNote').textContent = c.note;
    document.getElementById('installAppSteps').replaceChildren(...c[isAppleMobile() ? 'ios' : isAndroid() ? 'android' : 'desktop'].map(text => {
      const li = document.createElement('li'); li.textContent = text; return li;
    }));
    dismiss.textContent = c.done;
    close.setAttribute('aria-label', c.close);
    note.textContent = c.offline;
    note.hidden = navigator.onLine !== false;
    button.hidden = isStandalone();
  }
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    promptEvent = event;
    refresh();
  });
  window.addEventListener('appinstalled', () => {
    promptEvent = null;
    button.hidden = true;
    if (dialog.open) dialog.close();
  });
  if (standaloneMode.addEventListener) standaloneMode.addEventListener('change', refresh);
  new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  window.addEventListener('online', refresh);
  window.addEventListener('offline', refresh);
  button.addEventListener('click', async () => {
    if (promptEvent) {
      const event = promptEvent;
      promptEvent = null;
      try {
        await event.prompt();
        const choice = await event.userChoice;
        if (choice.outcome === 'accepted') button.hidden = true;
        return;
      } catch (_) { /* Manual instructions are available when the browser declines. */ }
    }
    refresh();
    if (!dialog.open) dialog.showModal();
  });
  dismiss.addEventListener('click', () => dialog.close());
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  } });
  refresh();
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('./service-worker.js').catch(error => console.warn('Double M app offline setup:', error));
  }
})();
