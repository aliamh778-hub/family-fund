const icons = {
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="7" r="4"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>',
  'heart-hand': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1"/><path d="m12 5.7 1.1-1.1a5.5 5.5 0 0 1 7.8 7.8L12 21l-3-2.8"/><path d="M2 18h3l2-3 3 2h4"/></svg>',
  document: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>',
  'arrow-left': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 12-14 0m6 6-6-6 6-6"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  'user-check': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/></svg>',
  card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h2"/></svg>',
  sprout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10M12 20v-8"/><path d="M12 12C7 12 5 9 5 5c4 0 7 2 7 7Z"/><path d="M12 15c0-4 3-7 7-7 0 4-2 7-7 7Z"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M17 11a4 4 0 0 0 0-8M23 21v-2a4 4 0 0 0-3-3.9"/></svg>',
  headphones: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a8 8 0 0 1 16 0"/><path d="M18 19c0 1.1-.9 2-2 2h-1v-7h3a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2ZM6 19a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2h3v7H8a2 2 0 0 1-2-2Z"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></svg>',
  logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M5 21h14"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  bank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-6 9 6M5 10v7M9 10v7M15 10v7M19 10v7M3 21h18M2 17h20"/></svg>',
  receipt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2h12v20l-3-2-3 2-3-2-3 2Z"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>'
};

function hydrateIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach((node) => {
    const name = node.dataset.icon;
    if (icons[name] && !node.querySelector('svg')) node.innerHTML = icons[name];
  });
}

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const landing = $('#landing-view');
const portal = $('#portal-view');
const portalContent = $('#portal-content');
let dialogReturnFocus = null;
let paid = false;
let registered = false;
let paymentMode = 'subscription';

const homeTemplate = () => `
  <div class="quick-actions">
    <button class="button button-primary" data-action="pay"><span data-icon="card"></span> دفع اشتراك</button>
    <button class="button button-secondary" data-action="assistance"><span data-icon="heart-hand"></span> طلب مساعدة</button>
    <button class="button button-secondary" data-action="contribute"><span data-icon="heart-hand"></span> مساهمة</button>
  </div>
  <div class="dashboard-grid">
    <section class="due-panel">
      <div>
        <span class="status status-active">عضوية نشطة</span>
        <h2>${paid ? 'تم سداد الاشتراك' : 'الاشتراك القادم'}</h2>
        <div class="due-amount">${paid ? '0' : '300'} <small>ر.س</small></div>
        <p>${paid ? 'لا توجد عليك مبالغ مستحقة حاليًا' : 'يستحق في 15 سبتمبر 2026'}</p>
        <div class="panel-actions">
          ${paid ? '<button class="button button-primary" data-action="receipt">تحميل الإيصال</button>' : '<button class="button button-primary" data-action="pay">سدد الآن</button>'}
          <button class="button button-secondary" data-portal-section="subscriptions">عرض التفاصيل</button>
        </div>
      </div>
      <div class="due-art" aria-hidden="true"><div class="calendar-art"></div></div>
    </section>
    <div class="stack">
      <section class="dashboard-panel panel-pad subscription-panel">
        <h2>ملخص اشتراكاتي</h2>
        <div class="progress-meta"><span>حالة الاشتراك السنوي</span><span>${paid ? '100%' : '75%'} مكتمل</span></div>
        <span class="progress-track"><span style="width:${paid ? '100' : '75'}%"></span></span>
        <div class="summary-values"><div class="summary-value"><span>تم السداد</span><strong>${paid ? '1,200' : '900'} ر.س</strong></div><div class="summary-value"><span>المتبقي</span><strong>${paid ? '0' : '300'} ر.س</strong></div></div>
      </section>
      <section class="dashboard-panel panel-pad">
        <h2>آخر عملية دفع</h2>
        <div class="payment-row"><div><strong>اشتراك ${paid ? 'سبتمبر' : 'أغسطس'}</strong><small>15 ${paid ? 'سبتمبر' : 'أغسطس'} 2026</small></div><strong>300 ر.س</strong><span class="status status-paid">تم السداد</span><button class="text-link" data-action="receipt">تحميل الإيصال <span data-icon="download"></span></button></div>
      </section>
    </div>
    <div class="stack">
      <section class="dashboard-panel panel-pad">
        <h2>طلبات المساعدة</h2>
        <div class="request-row"><strong>طلب #A-1024</strong><span class="status status-review">قيد الدراسة</span><button class="button button-secondary" data-portal-section="assistance">متابعة الطلب</button></div>
      </section>
      <section class="dashboard-panel event-panel">
        <img src="assets/annual-gathering.png" alt="ملتقى العائلة السنوي" />
        <div class="event-copy"><h2>مبادرات قادمة</h2><h3>ملتقى العائلة السنوي</h3><div class="event-meta"><span><span data-icon="calendar"></span> الجمعة، 25 سبتمبر</span><span><span data-icon="pin"></span> الرياض</span></div><button class="button ${registered ? 'button-ghost' : 'button-primary'}" data-action="register-event">${registered ? 'تم تسجيل حضورك' : 'سجّل حضورك'}</button></div>
      </section>
    </div>
  </div>`;

const pageTemplates = {
  subscriptions: () => `<section class="section-panel"><div class="section-panel-header"><div><h2>اشتراكاتي والتزاماتي</h2><p>تابع حالة اشتراكك السنوي والمبالغ المستحقة.</p></div>${paid ? '' : '<button class="button button-primary" data-action="pay">سداد المستحق</button>'}</div><div class="table-scroll"><table class="data-table"><thead><tr><th>الاشتراك</th><th>تاريخ الاستحقاق</th><th>المبلغ</th><th>الحالة</th><th></th></tr></thead><tbody><tr><td>اشتراك سبتمبر 2026</td><td>15 سبتمبر 2026</td><td>300 ر.س</td><td><span class="status ${paid ? 'status-paid' : 'status-review'}">${paid ? 'تم السداد' : 'مستحق'}</span></td><td>${paid ? '<button class="text-link" data-action="receipt">الإيصال</button>' : '<button class="text-link" data-action="pay">سدد الآن</button>'}</td></tr><tr><td>اشتراك أغسطس 2026</td><td>15 أغسطس 2026</td><td>300 ر.س</td><td><span class="status status-paid">تم السداد</span></td><td><button class="text-link" data-action="receipt">الإيصال</button></td></tr><tr><td>اشتراك يوليو 2026</td><td>15 يوليو 2026</td><td>300 ر.س</td><td><span class="status status-paid">تم السداد</span></td><td><button class="text-link" data-action="receipt">الإيصال</button></td></tr></tbody></table></div></section>`,
  payments: () => `<section class="section-panel"><div class="section-panel-header"><div><h2>المدفوعات والإيصالات</h2><p>سجل عملياتك المالية الموثقة داخل الصندوق.</p></div></div><div class="table-scroll"><table class="data-table"><thead><tr><th>العملية</th><th>المرجع</th><th>التاريخ</th><th>المبلغ</th><th>الحالة</th><th></th></tr></thead><tbody>${paid ? '<tr><td>اشتراك سبتمبر</td><td>PAY-0926-314</td><td>اليوم</td><td>300 ر.س</td><td><span class="status status-paid">تم السداد</span></td><td><button class="text-link" data-action="receipt">تحميل</button></td></tr>' : ''}<tr><td>اشتراك أغسطس</td><td>PAY-0826-271</td><td>15 أغسطس 2026</td><td>300 ر.س</td><td><span class="status status-paid">تم السداد</span></td><td><button class="text-link" data-action="receipt">تحميل</button></td></tr><tr><td>اشتراك يوليو</td><td>PAY-0726-245</td><td>15 يوليو 2026</td><td>300 ر.س</td><td><span class="status status-paid">تم السداد</span></td><td><button class="text-link" data-action="receipt">تحميل</button></td></tr></tbody></table></div></section>`,
  assistance: () => `<section class="section-panel"><div class="section-panel-header"><div><h2>طلبات المساعدة</h2><p>تابع طلباتك بسرية أو ابدأ طلبًا جديدًا.</p></div><button class="button button-primary" data-action="assistance">طلب مساعدة جديد</button></div><div class="request-row"><div><strong>طلب #A-1024</strong><small>مساعدة تعليمية — قُدم في 10 أغسطس</small></div><span class="status status-review">قيد الدراسة</span><button class="button button-secondary" data-action="track-request">عرض التفاصيل</button></div><div class="empty-state"><span data-icon="shield"></span><h3>طلبك محمي بالخصوصية</h3><p>لا تظهر تفاصيله إلا للجنة المساعدة المخوّلة، وتُسجل جميع عمليات الوصول.</p></div></section>`,
  initiatives: () => `<div class="section-panel-header"><div><h2>المبادرات والمناسبات</h2><p>شارك في أثر العائلة وسجّل حضورك في المناسبات القادمة.</p></div></div><div class="portal-cards"><article class="portal-card initiative-portal-card"><img src="assets/annual-gathering.png" alt="ملتقى العائلة السنوي"><div><span class="initiative-date">25 سبتمبر 2026</span><h3>ملتقى العائلة السنوي</h3><p>لقاء يجمع أفراد العائلة في الرياض.</p><button class="button ${registered ? 'button-ghost' : 'button-primary'} full-width" data-action="register-event">${registered ? 'تم تسجيل حضورك' : 'سجّل حضورك'}</button></div></article><article class="portal-card initiative-portal-card"><img src="assets/winter-initiative.png" alt="مبادرة كسوة الشتاء"><div><span class="initiative-date">1 نوفمبر 2026</span><h3>كسوة الشتاء</h3><p>مبادرة لدعم الأسر قبل حلول موسم البرد.</p><button class="button button-secondary full-width" data-action="contribute">ساهم الآن</button></div></article></div>`,
  messages: () => `<section class="section-panel"><div class="section-panel-header"><div><h2>الرسائل والإشعارات</h2><p>آخر التحديثات المتعلقة بحسابك ومبادرات العائلة.</p></div></div><div class="request-row"><span class="notice-icon success"><span data-icon="check"></span></span><div><strong>تم تأكيد سداد اشتراك أغسطس</strong><small>تمت مطابقة الدفعة وإصدار الإيصال — منذ 5 دقائق</small></div></div><div class="request-row"><span class="notice-icon coral"><span data-icon="calendar"></span></span><div><strong>موعد ملتقى العائلة اقترب</strong><small>لا تنس تسجيل حضورك — منذ ساعة</small></div></div></section>`,
  support: () => `<section class="section-panel"><div class="empty-state"><span data-icon="headphones"></span><h3>كيف نستطيع مساعدتك؟</h3><p>فريق الدعم متاح من الأحد إلى الخميس، من 9:00 صباحًا حتى 5:00 مساءً.</p><button class="button button-primary" data-action="support">فتح تذكرة دعم</button></div></section>`,
  settings: () => `<div class="portal-cards"><article class="portal-card"><span data-icon="user"></span><h3>البيانات الشخصية</h3><p>حدّث بيانات التواصل والملف العائلي.</p><button class="text-link" data-action="settings-saved">إدارة البيانات</button></article><article class="portal-card"><span data-icon="bell"></span><h3>تفضيلات الإشعارات</h3><p>اختر القنوات المناسبة للرسائل غير الإلزامية.</p><button class="text-link" data-action="settings-saved">إدارة التفضيلات</button></article><article class="portal-card"><span data-icon="shield"></span><h3>الأمان والخصوصية</h3><p>إدارة كلمة المرور والجلسات وإعدادات الخصوصية.</p><button class="text-link" data-action="settings-saved">إعدادات الأمان</button></article></div>`
};

const pageMeta = {
  home: ['حياك الله، فيصل', 'هذه نظرة سريعة على حسابك في صندوق العائلة.'],
  subscriptions: ['اشتراكاتي', 'كل التزاماتك وحالة السداد في مكان واحد.'],
  payments: ['المدفوعات', 'راجع عملياتك ونزّل الإيصالات الموثقة.'],
  assistance: ['طلبات المساعدة', 'مسار خاص وآمن لتقديم الطلب ومتابعته.'],
  initiatives: ['المبادرات', 'شارك في الأثر والتقِ بأفراد العائلة.'],
  messages: ['الرسائل', 'تنبيهات حسابك وأخبار الصندوق.'],
  support: ['الدعم', 'نحن هنا لمساعدتك.'],
  settings: ['الإعدادات', 'تحكم في بياناتك وتفضيلاتك وأمان حسابك.']
};

function showPortal(section = 'home') {
  closeDialog();
  landing.hidden = true;
  portal.hidden = false;
  document.body.classList.remove('dialog-open');
  window.scrollTo({ top: 0, behavior: 'instant' });
  renderPortal(section);
}

function showLanding() {
  portal.hidden = true;
  landing.hidden = false;
  closePortalSidebar();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderPortal(section = 'home') {
  const meta = pageMeta[section] || pageMeta.home;
  $('#portal-page-title').textContent = meta[0];
  $('#portal-page-subtitle').textContent = meta[1];
  portalContent.innerHTML = section === 'home' ? homeTemplate() : pageTemplates[section]?.() || homeTemplate();
  $$('.portal-nav button').forEach((item) => item.classList.toggle('active', item.dataset.portalSection === section));
  hydrateIcons(portalContent);
  closePortalSidebar();
}

function openDialog(id, trigger = document.activeElement) {
  closeDialog();
  const dialog = $(`#${id}`);
  if (!dialog) return;
  dialogReturnFocus = trigger;
  $('#dialog-backdrop').hidden = false;
  dialog.hidden = false;
  document.body.classList.add('dialog-open');
  setTimeout(() => $('input, select, textarea, button', dialog)?.focus(), 20);
}

function configurePayment(mode) {
  paymentMode = mode;
  const contribution = mode === 'contribution';
  $('#payment-title').textContent = contribution ? 'مساهمة في المبادرة' : 'سداد الاشتراك';
  $('#payment-title').nextElementSibling.textContent = contribution ? 'كسوة الشتاء' : 'اشتراك سبتمبر 2026';
  $('.payment-amount strong').innerHTML = `${contribution ? '100' : '300'} <small>ر.س</small>`;
  $('#payment-form button[type="submit"]').textContent = contribution ? 'تأكيد مساهمة 100 ر.س' : 'تأكيد سداد 300 ر.س';
}

function closeDialog() {
  $$('.dialog').forEach((dialog) => { dialog.hidden = true; });
  const backdrop = $('#dialog-backdrop');
  if (backdrop) backdrop.hidden = true;
  document.body.classList.remove('dialog-open');
  if (dialogReturnFocus?.isConnected) dialogReturnFocus.focus();
  dialogReturnFocus = null;
}

function toast(title, detail = '') {
  const item = document.createElement('div');
  item.className = 'toast';
  item.innerHTML = `<span>${icons.check}</span><div><strong>${title}</strong>${detail ? `<small>${detail}</small>` : ''}</div>`;
  $('#toast-region').append(item);
  setTimeout(() => item.remove(), 4200);
}

function createReceipt() {
  const content = `صندوق العائلة\nإيصال سداد\n\nالعضو: فيصل السالم\nالمبلغ: 300 ر.س\nالبيان: اشتراك ${paid ? 'سبتمبر' : 'أغسطس'} 2026\nالحالة: تم السداد\nالمرجع: PAY-0926-314\n\nشكرًا لمساهمتك في أثر العائلة.`;
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'family-fund-receipt.txt';
  a.click();
  URL.revokeObjectURL(url);
  toast('تم تنزيل الإيصال', 'حُفظت نسخة مبسطة على جهازك.');
}

function closePortalSidebar() {
  $('.portal-sidebar')?.classList.remove('open');
  $('#sidebar-backdrop').hidden = true;
}

document.addEventListener('click', (event) => {
  const actionNode = event.target.closest('[data-action]');
  const portalNode = event.target.closest('[data-portal-section]');
  const closeNode = event.target.closest('[data-close-dialog]');
  if (closeNode) { closeDialog(); return; }
  if (portalNode) {
    event.preventDefault();
    renderPortal(portalNode.dataset.portalSection);
    $('#notification-popover').hidden = true;
    return;
  }
  if (!actionNode) return;
  const action = actionNode.dataset.action;
  if (action === 'login') openDialog('login-dialog', actionNode);
  if (action === 'join') openDialog('join-dialog', actionNode);
  if (action === 'pay') { configurePayment('subscription'); openDialog('payment-dialog', actionNode); }
  if (action === 'assistance') openDialog('assistance-dialog', actionNode);
  if (action === 'logout') { showLanding(); toast('تم تسجيل الخروج بأمان'); }
  if (action === 'receipt') createReceipt();
  if (action === 'contribute') {
    if (portal.hidden) openDialog('login-dialog', actionNode);
    else { configurePayment('contribution'); openDialog('payment-dialog', actionNode); }
    toast('اخترنا لك مسار الدفع الآمن', 'يمكنك إكمال المساهمة من هنا.');
  }
  if (action === 'register-event') { registered = !registered; renderPortal('initiatives'); toast(registered ? 'تم تسجيل حضورك' : 'تم إلغاء التسجيل', 'يمكنك تعديل اختيارك حتى موعد المناسبة.'); }
  if (action === 'track-request') toast('طلبك قيد الدراسة', 'آخر تحديث: أُسند إلى المراجع المختص.');
  if (action === 'support') toast('تم إنشاء مسودة تذكرة', 'سيتواصل معك فريق الدعم قريبًا.');
  if (action === 'settings-saved') toast('الإعداد متاح في النسخة التجريبية', 'حُفظت تفضيلاتك محليًا.');
});

$('#login-form').addEventListener('submit', (event) => { event.preventDefault(); showPortal('home'); toast('مرحبًا بعودتك يا فيصل', 'تم تسجيل الدخول بنجاح.'); });
$('#join-form').addEventListener('submit', (event) => { event.preventDefault(); closeDialog(); toast('استلمنا طلب عضويتك', 'سيتواصل معك فريق العضوية بعد المراجعة.'); event.target.reset(); });
$('#payment-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const contribution = paymentMode === 'contribution';
  if (!contribution) paid = true;
  closeDialog();
  if (!portal.hidden) renderPortal(contribution ? 'initiatives' : 'home');
  toast(contribution ? 'تمت المساهمة بنجاح' : 'تم سداد الاشتراك بنجاح', contribution ? 'شكرًا لمشاركتك في مبادرة كسوة الشتاء.' : 'صدر إيصال العملية ويمكنك تنزيله الآن.');
});
$('#assistance-form').addEventListener('submit', (event) => { event.preventDefault(); closeDialog(); renderPortal('assistance'); toast('تم تقديم الطلب بأمان', 'رقم طلبك السري: A-1088'); event.target.reset(); });
$('#dialog-backdrop').addEventListener('click', closeDialog);
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') { closeDialog(); $('#notification-popover').hidden = true; closePortalSidebar(); } });

$('#mobile-menu-button').addEventListener('click', () => {
  const nav = $('#mobile-nav');
  const isOpen = !nav.hidden;
  nav.hidden = isOpen;
  $('#mobile-menu-button').setAttribute('aria-expanded', String(!isOpen));
});
$$('#mobile-nav a, #mobile-nav button').forEach((item) => item.addEventListener('click', () => { $('#mobile-nav').hidden = true; $('#mobile-menu-button').setAttribute('aria-expanded', 'false'); }));

$('#portal-menu').addEventListener('click', () => { $('.portal-sidebar').classList.add('open'); $('#sidebar-backdrop').hidden = false; });
$('#sidebar-close').addEventListener('click', closePortalSidebar);
$('#sidebar-backdrop').addEventListener('click', closePortalSidebar);
$('#notification-button').addEventListener('click', (event) => {
  event.stopPropagation();
  const popover = $('#notification-popover');
  popover.hidden = !popover.hidden;
  event.currentTarget.setAttribute('aria-expanded', String(!popover.hidden));
});
$('#notification-popover').addEventListener('click', (event) => event.stopPropagation());
document.addEventListener('click', () => { if (!$('#notification-popover').hidden) { $('#notification-popover').hidden = true; $('#notification-button').setAttribute('aria-expanded', 'false'); } });
$('#mark-read').addEventListener('click', () => { $('.notification-dot').hidden = true; $('.nav-count').hidden = true; toast('تم تحديد الإشعارات كمقروءة'); });

const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); } });
}, { threshold: .12 }) : null;
$$('.reveal').forEach((element) => revealObserver ? revealObserver.observe(element) : element.classList.add('is-visible'));

hydrateIcons();
renderPortal('home');
