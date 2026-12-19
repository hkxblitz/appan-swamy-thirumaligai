let lang = 'en';
let externalLang = '';
let selectedTz = 'Asia/Kolkata';
let verseIdx = 0;
let currentView = 'home';
let currentThaniyanCat = 'all';
let verseTimer = null;
let panchangTimer = null;

const setText = (id, val) => {
  const el = document.getElementById(id);
  if (el) el.textContent = val ?? '';
};

const setHTML = (id, val) => {
  const el = document.getElementById(id);
  if (el) el.innerHTML = val ?? '';
};

const escapeHTML = (str) => String(str ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

const sanitizeUrl = (url) => {
  const trimmed = String(url ?? '').trim();
  if (!trimmed) return '';
  if (/^(https?:\/\/|\/|\.{1,2}\/)/i.test(trimmed)) return escapeHTML(trimmed);
  if (!/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed)) return escapeHTML(trimmed);
  return '';
};

const mod = (n, m) => ((n % m) + m) % m;

/* =========================================================
   TIME ZONES LIST (India First + Major Global Hubs)
   ========================================================= */
const TIMEZONES = [
  { id: 'Asia/Kolkata', label: 'IST • India (Chennai / Sriperumbudur)', region: 'India Standard Time (UTC+5:30)' },
  { id: 'Asia/Singapore', label: 'SGT • Singapore / Kuala Lumpur', region: 'Singapore / Malaysia (UTC+8:00)' },
  { id: 'Asia/Dubai', label: 'GST • Dubai / Abu Dhabi', region: 'Gulf Standard Time (UTC+4:00)' },
  { id: 'Asia/Riyadh', label: 'AST • Riyadh / Doha / Kuwait', region: 'Arabia Standard Time (UTC+3:00)' },
  { id: 'Europe/London', label: 'GMT/BST • London (UK)', region: 'United Kingdom' },
  { id: 'Europe/Paris', label: 'CET/CEST • Paris / Frankfurt / Zurich', region: 'Central Europe' },
  { id: 'America/New_York', label: 'EST/EDT • New York / New Jersey / Toronto', region: 'US & Canada Eastern' },
  { id: 'America/Chicago', label: 'CST/CDT • Chicago / Dallas / Houston', region: 'US Central' },
  { id: 'America/Denver', label: 'MST/MDT • Denver / Phoenix', region: 'US Mountain' },
  { id: 'America/Los_Angeles', label: 'PST/PDT • San Francisco / Seattle / LA', region: 'US Pacific' },
  { id: 'Australia/Sydney', label: 'AEST/AEDT • Sydney / Melbourne', region: 'Australia Eastern' },
  { id: 'Australia/Perth', label: 'AWST • Perth', region: 'Australia Western (UTC+8:00)' },
  { id: 'Pacific/Auckland', label: 'NZST/NZDT • Auckland', region: 'New Zealand' },
  { id: 'Asia/Tokyo', label: 'JST • Tokyo', region: 'Japan Standard Time (UTC+9:00)' },
  { id: 'Asia/Hong_Kong', label: 'HKT • Hong Kong', region: 'Hong Kong Time (UTC+8:00)' }
];

/* =========================================================
   ALL LANGUAGES LIST (Indian Languages First + All World Languages)
   ========================================================= */
const ALL_LANGUAGES = [
  { code: 'te', native: 'తెలుగు', name: 'Telugu' },
  { code: 'kn', native: 'ಕನ್ನಡ', name: 'Kannada' },
  { code: 'ml', native: 'മലയാളം', name: 'Malayalam' },
  { code: 'mr', native: 'मराठी', name: 'Marathi' },
  { code: 'gu', native: 'ગુજરાતી', name: 'Gujarati' },
  { code: 'bn', native: 'বাংলা', name: 'Bengali' },
  { code: 'or', native: 'ଓଡ଼ିଆ', name: 'Odia' },
  { code: 'pa', native: 'ਪੰਜਾਬੀ', name: 'Punjabi' },
  { code: 'sa', native: 'संस्कृतम्', name: 'Sanskrit' },
  { code: 'as', native: 'অসমীয়া', name: 'Assamese' },
  { code: 'ur', native: 'اردو', name: 'Urdu' },
  { code: 'ne', native: 'नेपाली', name: 'Nepali' },
  { code: 'si', native: 'සිංහල', name: 'Sinhala' },
  { code: 'sd', native: 'سنڌي', name: 'Sindhi' },
  { code: 'bho', native: 'भोजपुरी', name: 'Bhojpuri' },
  { code: 'mai', native: 'मैथिली', name: 'Maithili' },
  { code: 'doi', native: 'डोगरी', name: 'Dogri' },
  { code: 'kok', native: 'कोंकणी', name: 'Konkani' },
  { code: 'mni-Mtei', native: 'ꯃꯩꯇꯩꯂꯣꯟ', name: 'Manipuri (Meiteilon)' },
  { code: 'lus', native: 'Mizo ṭawng', name: 'Mizo' },
  { code: 'af', native: 'Afrikaans', name: 'Afrikaans' },
  { code: 'sq', native: 'Shqip', name: 'Albanian' },
  { code: 'am', native: 'አማርኛ', name: 'Amharic' },
  { code: 'ar', native: 'العربية', name: 'Arabic' },
  { code: 'hy', native: 'Հայերեն', name: 'Armenian' },
  { code: 'ay', native: 'Aymar aru', name: 'Aymara' },
  { code: 'az', native: 'Azərbaycan', name: 'Azerbaijani' },
  { code: 'bm', native: 'Bamanankan', name: 'Bambara' },
  { code: 'eu', native: 'Euskara', name: 'Basque' },
  { code: 'be', native: 'Беларуская', name: 'Belarusian' },
  { code: 'bs', native: 'Bosanski', name: 'Bosnian' },
  { code: 'bg', native: 'Български', name: 'Bulgarian' },
  { code: 'ca', native: 'Català', name: 'Catalan' },
  { code: 'ceb', native: 'Binisaya', name: 'Cebuano' },
  { code: 'ny', native: 'Chichewa', name: 'Chichewa' },
  { code: 'zh-CN', native: '简体中文', name: 'Chinese (Simplified)' },
  { code: 'zh-TW', native: '繁體中文', name: 'Chinese (Traditional)' },
  { code: 'co', native: 'Corsu', name: 'Corsican' },
  { code: 'hr', native: 'Hrvatski', name: 'Croatian' },
  { code: 'cs', native: 'Čeština', name: 'Czech' },
  { code: 'da', native: 'Dansk', name: 'Danish' },
  { code: 'dv', native: 'ދިވެހި', name: 'Dhivehi' },
  { code: 'nl', native: 'Nederlands', name: 'Dutch' },
  { code: 'eo', native: 'Esperanto', name: 'Esperanto' },
  { code: 'et', native: 'Eesti', name: 'Estonian' },
  { code: 'ee', native: 'Eʋegbe', name: 'Ewe' },
  { code: 'tl', native: 'Filipino', name: 'Filipino' },
  { code: 'fi', native: 'Suomi', name: 'Finnish' },
  { code: 'fr', native: 'Français', name: 'French' },
  { code: 'fy', native: 'Frysk', name: 'Frisian' },
  { code: 'gl', native: 'Galego', name: 'Galician' },
  { code: 'ka', native: 'ქართული', name: 'Georgian' },
  { code: 'de', native: 'Deutsch', name: 'German' },
  { code: 'el', native: 'Ελληνικά', name: 'Greek' },
  { code: 'gn', native: 'Avañeʼẽ', name: 'Guarani' },
  { code: 'ht', native: 'Kreyòl ayisyen', name: 'Haitian Creole' },
  { code: 'ha', native: 'Hausa', name: 'Hausa' },
  { code: 'haw', native: 'ʻŌlelo Hawaiʻi', name: 'Hawaiian' },
  { code: 'iw', native: 'עברית', name: 'Hebrew' },
  { code: 'hmn', native: 'Hmoob', name: 'Hmong' },
  { code: 'hu', native: 'Magyar', name: 'Hungarian' },
  { code: 'is', native: 'Íslenska', name: 'Icelandic' },
  { code: 'ig', native: 'Igbo', name: 'Igbo' },
  { code: 'ilo', native: 'Ilokano', name: 'Ilocano' },
  { code: 'id', native: 'Bahasa Indonesia', name: 'Indonesian' },
  { code: 'ga', native: 'Gaeilge', name: 'Irish' },
  { code: 'it', native: 'Italiano', name: 'Italian' },
  { code: 'ja', native: '日本語', name: 'Japanese' },
  { code: 'jw', native: 'Basa Jawa', name: 'Javanese' },
  { code: 'kk', native: 'Қазақ тілі', name: 'Kazakh' },
  { code: 'km', native: 'ភាសាខ្មែរ', name: 'Khmer' },
  { code: 'rw', native: 'Kinyarwanda', name: 'Kinyarwanda' },
  { code: 'ko', native: '한국어', name: 'Korean' },
  { code: 'kri', native: 'Krio', name: 'Krio' },
  { code: 'ku', native: 'Kurdî (Kurmancî)', name: 'Kurdish (Kurmanji)' },
  { code: 'ckb', native: 'کوردی (سۆرانی)', name: 'Kurdish (Sorani)' },
  { code: 'ky', native: 'Кыргызча', name: 'Kyrgyz' },
  { code: 'lo', native: 'ລາວ', name: 'Lao' },
  { code: 'la', native: 'Latina', name: 'Latin' },
  { code: 'lv', native: 'Latviešu', name: 'Latvian' },
  { code: 'ln', native: 'Lingála', name: 'Lingala' },
  { code: 'lt', native: 'Lietuvių', name: 'Lithuanian' },
  { code: 'lg', native: 'Luganda', name: 'Luganda' },
  { code: 'lb', native: 'Lëtzebuergesch', name: 'Luxembourgish' },
  { code: 'mk', native: 'Македонски', name: 'Macedonian' },
  { code: 'mg', native: 'Malagasy', name: 'Malagasy' },
  { code: 'ms', native: 'Bahasa Melayu', name: 'Malay' },
  { code: 'mt', native: 'Malti', name: 'Maltese' },
  { code: 'mi', native: 'Māori', name: 'Maori' },
  { code: 'mn', native: 'Монгол', name: 'Mongolian' },
  { code: 'my', native: 'မြန်မာ', name: 'Myanmar (Burmese)' },
  { code: 'no', native: 'Norsk', name: 'Norwegian' },
  { code: 'om', native: 'Afaan Oromoo', name: 'Oromo' },
  { code: 'ps', native: 'پښتو', name: 'Pashto' },
  { code: 'fa', native: 'فارسی', name: 'Persian' },
  { code: 'pl', native: 'Polski', name: 'Polish' },
  { code: 'pt', native: 'Português', name: 'Portuguese' },
  { code: 'qu', native: 'Runasimi', name: 'Quechua' },
  { code: 'ro', native: 'Română', name: 'Romanian' },
  { code: 'ru', native: 'Русский', name: 'Russian' },
  { code: 'sm', native: 'Gagana Sāmoa', name: 'Samoan' },
  { code: 'gd', native: 'Gàidhlig', name: 'Scots Gaelic' },
  { code: 'nso', native: 'Sepedi', name: 'Sepedi' },
  { code: 'sr', native: 'Српски', name: 'Serbian' },
  { code: 'st', native: 'Sesotho', name: 'Sesotho' },
  { code: 'sn', native: 'ChiShona', name: 'Shona' },
  { code: 'sk', native: 'Slovenčina', name: 'Slovak' },
  { code: 'sl', native: 'Slovenščina', name: 'Slovenian' },
  { code: 'so', native: 'Soomaali', name: 'Somali' },
  { code: 'es', native: 'Español', name: 'Spanish' },
  { code: 'su', native: 'Basa Sunda', name: 'Sundanese' },
  { code: 'sw', native: 'Kiswahili', name: 'Swahili' },
  { code: 'sv', native: 'Svenska', name: 'Swedish' },
  { code: 'tg', native: 'Тоҷикӣ', name: 'Tajik' },
  { code: 'tt', native: 'Татар', name: 'Tatar' },
  { code: 'th', native: 'ไทย', name: 'Thai' },
  { code: 'ti', native: 'ትግርኛ', name: 'Tigrinya' },
  { code: 'ts', native: 'Xitsonga', name: 'Tsonga' },
  { code: 'tr', native: 'Türkçe', name: 'Turkish' },
  { code: 'tk', native: 'Türkmençe', name: 'Turkmen' },
  { code: 'ak', native: 'Twi', name: 'Twi' },
  { code: 'uk', native: 'Українська', name: 'Ukrainian' },
  { code: 'ug', native: 'ئۇيغۇرچە', name: 'Uyghur' },
  { code: 'uz', native: 'Oʻzbek', name: 'Uzbek' },
  { code: 'vi', native: 'Tiếng Việt', name: 'Vietnamese' },
  { code: 'cy', native: 'Cymraeg', name: 'Welsh' },
  { code: 'xh', native: 'isiXhosa', name: 'Xhosa' },
  { code: 'yi', native: 'ייִדיש', name: 'Yiddish' },
  { code: 'yo', native: 'Yorùbá', name: 'Yoruba' },
  { code: 'zu', native: 'isiZulu', name: 'Zulu' }
];

/* =========================================================
   TIME ZONE DROPDOWN HANDLERS
   ========================================================= */
function resolveTimeZone(raw) {
  const map = {
    IST: 'Asia/Kolkata',
    SGT: 'Asia/Singapore',
    GST: 'Asia/Dubai',
    GMT: 'Europe/London',
    BST: 'Europe/London',
    EST: 'America/New_York',
    EDT: 'America/New_York',
    CST: 'America/Chicago',
    CDT: 'America/Chicago',
    MST: 'America/Denver',
    MDT: 'America/Denver',
    PST: 'America/Los_Angeles',
    PDT: 'America/Los_Angeles',
    AEST: 'Australia/Sydney',
    AEDT: 'Australia/Sydney'
  };
  const tz = map[raw] || raw || 'Asia/Kolkata';
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz }).format(new Date());
    return tz;
  } catch {
    return 'Asia/Kolkata';
  }
}

function updateTzButtonUI() {
  const found = TIMEZONES.find(t => t.id === selectedTz) || TIMEZONES[0];
  setText('tz-current-label', found.label);
}

function renderTzMenu() {
  const q = (document.getElementById('tz-search')?.value || '').toLowerCase().trim();
  const filtered = TIMEZONES.filter(t =>
    !q ||
    t.label.toLowerCase().includes(q) ||
    t.region.toLowerCase().includes(q) ||
    t.id.toLowerCase().includes(q)
  );

  const html = filtered.length
    ? filtered.map(t => {
        const isActive = selectedTz === t.id;
        return `
          <button type="button" onclick="selectTimeZone('${escapeHTML(t.id)}')"
            class="w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 text-xs transition cursor-pointer ${isActive ? 'bg-[#FAF0DF] text-[#431407] font-bold' : 'hover:bg-[#FFFBEB] text-[#431407]'}">
            <div>
              <span class="font-bold block">${escapeHTML(t.label)}</span>
              <span class="text-[11px] ${isActive ? 'text-[#9A3412]' : 'text-[#7C4A2D]'}">${escapeHTML(t.region)}</span>
            </div>
            ${isActive ? '<span class="text-[#9A3412] font-extrabold shrink-0">✓</span>' : ''}
          </button>`;
      }).join('')
    : `<div class="p-4 text-center text-xs text-stone-500">No matching time zone</div>`;

  setHTML('tz-list', html);
}

function toggleTzMenu(forceOpen) {
  const menu = document.getElementById('tz-menu');
  const btn = document.getElementById('btn-tz');
  const chevron = document.getElementById('tz-chevron');
  if (!menu) return;

  const willOpen = typeof forceOpen === 'boolean' ? forceOpen : menu.classList.contains('hidden');
  menu.classList.toggle('hidden', !willOpen);
  if (btn) btn.setAttribute('aria-expanded', String(willOpen));
  if (chevron) chevron.style.transform = willOpen ? 'rotate(180deg)' : 'rotate(0deg)';

  if (willOpen) {
    const search = document.getElementById('tz-search');
    if (search) search.value = '';
    renderTzMenu();
    if (search) setTimeout(() => search.focus(), 40);
  }
}

function selectTimeZone(tzId) {
  selectedTz = resolveTimeZone(tzId);
  try {
    localStorage.setItem('preferredTz', selectedTz);
  } catch {}
  updateTzButtonUI();
  toggleTzMenu(false);
  renderPanchangam(true);
}

/* =========================================================
   GOOGLE TRANSLATE & LANGUAGE MENU HANDLERS
   ========================================================= */
function getGoogTransTarget() {
  const match = document.cookie.match(/(?:^|;\s*)googtrans=([^;]+)/);
  if (!match) return '';
  const parts = decodeURIComponent(match[1]).split('/');
  const target = parts[2] || '';
  return target && target !== 'en' ? target : '';
}

function setGoogTransCookie(targetCode) {
  const host = window.location.hostname;
  const parts = host.split('.');
  const rootDomain = parts.length > 2 ? '.' + parts.slice(-2).join('.') : '';

  if (!targetCode) {
    const expired = 'expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    document.cookie = `googtrans=; ${expired}`;
    if (host) document.cookie = `googtrans=; domain=${host}; ${expired}`;
    if (rootDomain) document.cookie = `googtrans=; domain=${rootDomain}; ${expired}`;
    return;
  }

  const val = `/en/${targetCode}`;
  document.cookie = `googtrans=${val}; path=/`;
  if (host && host !== 'localhost') {
    document.cookie = `googtrans=${val}; domain=${host}; path=/`;
  }
  if (rootDomain) {
    document.cookie = `googtrans=${val}; domain=${rootDomain}; path=/`;
  }
}

function updateOtherLangButtonUI() {
  const t = I18N[lang] || I18N.en;
  const labelEl = document.getElementById('btn-other-lang-label');
  const btnEl = document.getElementById('btn-other-lang');
  const resetBtn = document.getElementById('btn-reset-lang');
  const found = ALL_LANGUAGES.find(l => l.code === externalLang);

  if (found && btnEl && labelEl) {
    labelEl.textContent = found.native;
    btnEl.className = 'cursor-pointer inline-flex items-center gap-1.5 text-xs font-bold bg-[#9A3412] text-white border border-transparent px-3 py-2 rounded-xl shadow-sm transition';
    if (resetBtn) resetBtn.classList.remove('hidden');
  } else if (btnEl && labelEl) {
    labelEl.textContent = t.otherLang;
    btnEl.className = 'cursor-pointer inline-flex items-center gap-1.5 text-xs font-semibold bg-white hover:bg-[#FAF0DF] text-[#6E2614] border border-[#E5D5BC] px-3 py-2 rounded-xl transition';
    if (resetBtn) resetBtn.classList.add('hidden');
  }
}

function renderLangMenu() {
  const q = (document.getElementById('lang-search')?.value || '').toLowerCase().trim();
  const filtered = ALL_LANGUAGES.filter(l =>
    !q || l.name.toLowerCase().includes(q) || l.native.toLowerCase().includes(q) || l.code.toLowerCase().includes(q)
  );

  const html = filtered.length
    ? filtered.map(l => {
        const isActive = externalLang === l.code;
        return `
          <button type="button" onclick="selectExternalLanguage('${l.code}')"
            class="w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 text-xs transition cursor-pointer ${isActive ? 'bg-[#FAF0DF] text-[#9A3412] font-bold' : 'hover:bg-[#FAF0DF]/70 text-[#261E1B]'}">
            <span class="font-semibold">${escapeHTML(l.native)}</span>
            <span class="text-[11px] ${isActive ? 'text-[#9A3412]' : 'text-[#7C4A2D]'}">${escapeHTML(l.name)}${isActive ? ' ✓' : ''}</span>
          </button>`;
      }).join('')
    : `<div class="p-4 text-center text-xs text-stone-500">No matching language</div>`;

  setHTML('lang-list', html);
}

function toggleMoreLangs(forceOpen) {
  const menu = document.getElementById('lang-menu');
  const btn = document.getElementById('btn-other-lang');
  const chevron = document.getElementById('lang-chevron');
  if (!menu) return;

  const willOpen = typeof forceOpen === 'boolean' ? forceOpen : menu.classList.contains('hidden');
  menu.classList.toggle('hidden', !willOpen);
  if (btn) btn.setAttribute('aria-expanded', String(willOpen));
  if (chevron) chevron.style.transform = willOpen ? 'rotate(180deg)' : 'rotate(0deg)';

  if (willOpen) {
    const search = document.getElementById('lang-search');
    if (search) search.value = '';
    renderLangMenu();
    if (search) setTimeout(() => search.focus(), 40);
  }
}

function selectExternalLanguage(code) {
  toggleMoreLangs(false);
  if (!code) return;

  if (lang !== 'en') {
    setLang('en', { skipReload: true });
  }

  externalLang = code;
  setGoogTransCookie(code);
  updateOtherLangButtonUI();
  renderLangMenu();

  const fontClasses = { en: '', ta: 'font-tamil', hi: 'font-sanskrit' };
  ['en', 'ta', 'hi'].forEach(c => {
    const b = document.getElementById('btn-' + c);
    if (b) {
      b.className = `px-3 py-1.5 rounded-lg text-[#6E2614] hover:text-[#261E1B] transition cursor-pointer ${fontClasses[c]}`.trim();
    }
  });

  const applyCombo = (attempts = 0) => {
    const combo = document.querySelector('.goog-te-combo');
    if (combo) {
      combo.value = code;
      combo.dispatchEvent(new Event('change'));
    } else if (attempts < 25) {
      setTimeout(() => applyCombo(attempts + 1), 200);
    } else {
      window.location.reload();
    }
  };
  applyCombo();
}

function resetExternalTranslation(targetLang = 'en') {
  externalLang = '';
  setGoogTransCookie('');
  try {
    sessionStorage.setItem('preferredLang', targetLang);
  } catch {}

  const combo = document.querySelector('.goog-te-combo');
  if (combo) {
    combo.value = '';
    combo.dispatchEvent(new Event('change'));
  }
  window.location.reload();
}

function switchView(viewName) {
  currentView = viewName;
  ['home', 'events', 'thaniyans', 'lineage', 'vaibhavam'].forEach(v => {
    const el = document.getElementById('view-' + v);
    if (el) el.classList.toggle('hidden', v !== viewName);
  });

  document.querySelectorAll('.nav-pill').forEach(btn => {
    btn.classList.remove('bg-[#9A3412]', 'text-white', 'shadow-md', 'border-transparent');
    btn.classList.add('bg-white/85', 'hover:bg-white', 'text-[#431407]', 'border-[#E5D5BC]', 'shadow-sm');
  });

  const activePill = document.getElementById('nav-' + viewName);
  if (activePill) {
    activePill.classList.remove('bg-white/85', 'hover:bg-white', 'text-[#431407]', 'border-[#E5D5BC]', 'shadow-sm');
    activePill.classList.add('bg-[#9A3412]', 'text-white', 'border-transparent', 'shadow-md');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setThaniyanCat(cat) {
  currentThaniyanCat = cat;
  document.querySelectorAll('.th-pill').forEach(btn => {
    btn.classList.remove('bg-[#9A3412]', 'text-white', 'shadow-sm', 'border-[#9A3412]');
    btn.classList.add('bg-white', 'hover:bg-[#FAF0DF]', 'text-[#6E2614]', 'border-[#E5D5BC]');
  });

  const active = document.getElementById('th-pill-' + cat);
  if (active) {
    active.classList.remove('bg-white', 'hover:bg-[#FAF0DF]', 'text-[#6E2614]', 'border-[#E5D5BC]');
    active.classList.add('bg-[#9A3412]', 'text-white', 'shadow-sm', 'border-[#9A3412]');
  }

  renderFullThaniyans();
}

function renderPanchangam(animate = false) {
  const tz = resolveTimeZone(selectedTz);
  const now = new Date();

  const localStr = now.toLocaleTimeString('en-US', {
    timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: true
  });
  const dateStr = now.toLocaleDateString('en-IN', {
    timeZone: tz, day: '2-digit', month: 'short', year: 'numeric'
  });
  const weekdayEn = now.toLocaleDateString('en-US', { timeZone: tz, weekday: 'long' });
  const dayIndex = Math.max(0, ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].indexOf(weekdayEn));

  // Sidereal Sun & Moon longitudes (Lahiri Ayanamsa)
  const jd = (now.getTime() / 86400000) + 2440587.5;
  const d = jd - 2451545.0;
  const g = (357.529 + 0.98560028 * d) * Math.PI / 180;
  const q = 280.459 + 0.98564736 * d;
  const sunTrop = mod(q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g), 360);

  const lM = 218.316 + 13.176396 * d;
  const mM = (134.963 + 13.064993 * d) * Math.PI / 180;
  const fM = (93.272 + 13.229350 * d) * Math.PI / 180;
  const a1 = (lM - q) * Math.PI / 180;
  const moonTrop = mod(
    lM +
    6.289 * Math.sin(mM) -
    1.274 * Math.sin(mM - 2 * a1) +
    0.658 * Math.sin(2 * a1) -
    0.186 * Math.sin(g) -
    0.114 * Math.sin(2 * fM),
    360
  );

  const ayanamsa = 24.22;
  const sunSid = mod(sunTrop - ayanamsa, 360);
  const moonSid = mod(moonTrop - ayanamsa, 360);

  const tithiNum = Math.min(30, Math.floor(mod(moonSid - sunSid, 360) / 12) + 1);
  const nakNum = Math.floor(moonSid / (360 / 27)) % 27;
  const masaNum = Math.floor(sunSid / 30) % 12;

  const MASAS = {
    en: ['Chithirai', 'Vaikasi', 'Aani', 'Aadi', 'Avani', 'Purattasi', 'Aippasi', 'Karthigai', 'Margazhi', 'Thai', 'Maasi', 'Panguni'],
    ta: ['சித்திரை', 'வைகாசி', 'ஆனி', 'ஆடி', 'ஆவணி', 'புரட்டாசி', 'ஐப்பசி', 'கார்த்திகை', 'மார்கழி', 'தை', 'மாசி', 'பங்குனி'],
    hi: ['चैत्र (चित्तिरै)', 'वैशाख (वैकासि)', 'ज्येष्ठ (आनि)', 'आषाढ़ (आडि)', 'श्रावण (आवणि)', 'भाद्रपद (पुरट्टासि)', 'आश्विन (ऐप्पसि)', 'कार्तिक (कार्तिगै)', 'मार्गशीर्ष (मार्गळि)', 'पौष (तै)', 'माघ (मासि)', 'फाल्गुन (पंगुनि)']
  };

  const TITHIS = {
    en: ['Prathamai', 'Dwitiyai', 'Tritiyai', 'Chaturthi', 'Panchami', 'Shashti', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Pournami',
         'Prathamai', 'Dwitiyai', 'Tritiyai', 'Chaturthi', 'Panchami', 'Shashti', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Amavasya'],
    ta: ['பிரதமை', 'துவிதியை', 'திருதியை', 'சதுர்த்தி', 'பஞ்சமி', 'சஷ்டி', 'சப்தமி', 'அஷ்டமி', 'நவமி', 'தசமி', 'ஏகாதசி', 'துவாதசி', 'திரயோதசி', 'சதுர்த்தசி', 'பௌர்ணமி',
         'பிரதமை', 'துவிதியை', 'திருதியை', 'சதுர்த்தி', 'பஞ்சமி', 'சஷ்டி', 'சப்தமி', 'அஷ்டமி', 'நவமி', 'தசமி', 'ஏகாதசி', 'துவாதசி', 'திரயோதசி', 'சதுர்த்தசி', 'அமாவாசை'],
    hi: ['प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पंचमी', 'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी', 'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी', 'पूर्णिमा',
         'प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पंचमी', 'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी', 'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी', 'अमावस्या']
  };

  const NAKS = {
    en: ['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashirsham', 'Thiruvadirai', 'Punarpoosam', 'Poosam', 'Ayilyam', 'Magam', 'Pooram', 'Uthiram', 'Hastham', 'Chithirai', 'Swathi', 'Visakam', 'Anusham', 'Kettai', 'Moolam', 'Pooradam', 'Uthiradam', 'Thiruvonam', 'Avittam', 'Sathayam', 'Poorattathi', 'Uthirattathi', 'Revathi'],
    ta: ['அஸ்வினி', 'பரணி', 'கார்த்திகை', 'ரோகிணி', 'மிருகசீரிஷம்', 'திருவாதிரை', 'புனர்பூசம்', 'பூசம்', 'ஆயில்யம்', 'மகம்', 'பூரம்', 'உத்திரம்', 'ஹஸ்தம்', 'சித்திரை', 'சுவாதி', 'விசாகம்', 'அனுஷம்', 'கேட்டை', 'மூலம்', 'பூராடம்', 'உத்திராடம்', 'திருவோணம்', 'அவிட்டம்', 'சதயம்', 'பூரட்டாதி', 'உத்திரட்டாதி', 'ரேவதி'],
    hi: ['अश्विनी', 'भरणी', 'कृत्तिका', 'रोहिणी', 'मृगशिरा', 'आर्द्रा', 'पुनर्वसु', 'पुष्य', 'आश्लेषा', 'मघा', 'पूर्वाफाल्गुनी', 'उत्तराफाल्गुनी', 'हस्त', 'चित्रा', 'स्वाति', 'विशाखा', 'अनुराधा', 'ज्येष्ठा', 'मूल', 'पूर्वाषाढ़ा', 'उत्तराषाढ़ा', 'श्रवण', 'धनिष्ठा', 'शतभिषा', 'पूर्वभाद्रपद', 'उत्तरभाद्रपद', 'रेवती']
  };

  const DAYS = {
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    ta: ['ஞாயிறு', 'திங்கள்', 'செவ்வாய்', 'புதன்', 'வியாழன்', 'வெள்ளி', 'சனி'],
    hi: ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार']
  };

  const RAHU = ['4:30 PM – 6:00 PM', '7:30 AM – 9:00 AM', '3:00 PM – 4:30 PM', '12:00 PM – 1:30 PM', '1:30 PM – 3:00 PM', '10:30 AM – 12:00 PM', '9:00 AM – 10:30 AM'];
  const YAMA = ['12:00 PM – 1:30 PM', '10:30 AM – 12:00 PM', '9:00 AM – 10:30 AM', '7:30 AM – 9:00 AM', '6:00 AM – 7:30 AM', '3:00 PM – 4:30 PM', '1:30 PM – 3:00 PM'];
  const KULI = ['3:00 PM – 4:30 PM', '1:30 PM – 3:00 PM', '12:00 PM – 1:30 PM', '10:30 AM – 12:00 PM', '9:00 AM – 10:30 AM', '7:30 AM – 9:00 AM', '6:00 AM – 7:30 AM'];

  const L = MASAS[lang] ? lang : 'en';
  const isShukla = tithiNum <= 15;
  const paksha = L === 'ta'
    ? (isShukla ? 'சுக்ல பக்ஷம்' : 'கிருஷ்ண பக்ஷம்')
    : L === 'hi'
      ? (isShukla ? 'शुक्ल पक्ष' : 'कृष्ण पक्ष')
      : (isShukla ? 'Shukla Paksham' : 'Krishna Paksham');

  setText('panchang-gregorian', dateStr);
  setText('panchang-date', dateStr);
  setText('val-masa', MASAS[L][masaNum]);
  setText('val-paksha', paksha);
  setText('val-tithi', TITHIS[L][tithiNum - 1]);
  setText('val-local-time', localStr);
  setText('val-nakshatra', NAKS[L][nakNum]);
  setText('val-weekday', DAYS[L][dayIndex]);
  setText('val-rahu', RAHU[dayIndex]);
  setText('val-yama', YAMA[dayIndex]);
  setText('val-kuligai', KULI[dayIndex]);

  if (animate) {
    const grid = document.getElementById('panchang-cards-grid');
    if (grid) {
      grid.classList.remove('panchang-refresh');
      void grid.offsetWidth;
      grid.classList.add('panchang-refresh');
    }
  }
}

const DEFAULT_THANIYANS = [
  {
    category: 'thaniyan',
    title_en: 'Sri Kovil Kandadai Appan Swami Thaniyan',
    title_ta: 'ஸ்ரீ கோயில் கந்தாடை அப்பன் ஸ்வாமி தனியன்',
    title_hi: 'श्री कोविल कंधाडै अप्पन स्वामी तनियन',
    sanskrit_text: 'वरदगुरु चरणं वरवरमुनिवर्य घनकृपा पात्रम् ।\nप्रवरगुण रत्न जलधिं प्रणमामि श्रीनिवास गुरुवर्यम् ॥\nदेशिकं श्रीनिवासाख्यं देवराज गुरोस्सुतम् ।\nभूषितं सद्गुणैर्वन्दे जीवितं मम सर्वदा ॥',
    tamil_text: 'வரதகுரு சரணம் வரவரமுநிவர்ய கநக்ருபா பாத்ரம் |\nப்ரவரகுண ரத்ந ஜலதிம் ப்ரணமாமி ஸ்ரீநிவாஸ குருவர்யம் ||\nதேசிகம் ஸ்ரீநிவாஸாக்யம் தேவராஜ குரோஸ்ஸுதம் |\nபூஷிதம் ஸத்குணைர்வந்தே ஜீவிதம் மம ஸர்வதா ||',
    english_iast: 'Varadaguru charaṇaṁ varavaramunivarya ghanakṛpā pātram | Pravaraguṇa ratna jaladhiṁ praṇamāmi śrīnivāsa guruvaryam ||\nDeśikaṁ śrīnivāsākhyaṁ devarāja gurossutam | Bhūṣitaṁ sadguṇairvande jīvitaṁ mama sarvadā ||',
    meaning_en: 'Dual Thaniyan saluting Sri Kovil Kandadai Appan Swami (Srinivasa Desikan), revered son of Sri Devaraja Thozhappar Swami and cherished disciple of Sri Manavala Mamunigal.',
    meaning_ta: 'ஸ்ரீ தேவராஜ தோழப்பர் ஸ்வாமியின் திருக்குமாரரும் ஸ்ரீ மணவாள மாமுனிகளின் அபிமான சிஷ்யருமான ஸ்ரீ கோயில் கந்தாடை அப்பன் ஸ்வாமியின் தனியன்.',
    meaning_hi: 'श्री देवराज तोळप्पर स्वामी के सुपुत्र एवं श्री मणवाळ मामुनिगल के प्रिय शिष्य श्री कोविल कंधाडै अप्पन स्वामी का तनियन।'
  },
  {
    category: 'thaniyan',
    title_en: 'Varthamana Acharya — Sri U.Ve. Pranatharthiharacharya Swami Thaniyan',
    title_ta: 'வர்த்தமான ஆசார்யர் — ஸ்ரீ உ.வே. ப்ரணதார்த்திஹராசார்ய ஸ்வாமி தனியன்',
    title_hi: 'वर्तमान आचार्य — श्री उ.वे. प्रणतार्तिहराचार्य स्वामी तनियन',
    sanskrit_text: 'वाधूलान्वय वार्धीन्दुं रामानुजगुरोः सुतम् ।\nतत्प्राप्तोभयवेदान्तं प्रणतार्ति हरं भजे ॥',
    tamil_text: 'வாதூலான்வய வார்தீந்தும் ராமானுஜகுரோ: ஸுதம் |\nதத்ப்ராப் தோபயவேதாந்தம் ப்ரணதார்த்தி ஹரம் பஜே ||',
    english_iast: 'Vādhūlānvaya vārdhīnduṁ rāmānujaguroḥ sutam | Tatprāptobhayavedāntaṁ praṇatārti haraṁ bhaje ||',
    meaning_en: 'Thaniyan of the Varthamana Acharya, Sri U.Ve. Sriperumbudur Kovil Kandadai Appan Pranatharthiharacharya Swami, preceptor of Ubhaya Vedanta.',
    meaning_ta: 'தற்போதைய வர்த்தமான ஆசார்யரான ஸ்ரீ உ.வே. ஸ்ரீபெரும்பூதூர் கோயில் கந்தாடை அப்பன் ப்ரணதார்த்திஹராசார்ய ஸ்வாமியின் தனியன்.',
    meaning_hi: 'वर्तमान आचार्य श्री उ.वे. श्रीपेरुम्बुदूर कोविल कंधाडै अप्पन प्रणतार्तिहराचार्य स्वामी का तनियन।'
  },
  {
    category: 'thaniyan',
    title_en: 'Sri U.Ve. Appan Ramanujacharya Swami Thaniyan & Avathara Sloka',
    title_ta: 'ஸ்ரீ உ.வே. அப்பன் ராமானுஜாசாரியார் ஸ்வாமி தனியன் & அவதார ஸ்லோகம்',
    title_hi: 'श्री उ.वे. अप्पन रामानुजाचार्य स्वामी तनियन एवं अवतार श्लोक',
    sanskrit_text: 'श्रीमद्वाधूलवरदार्यगुरोस्तनूजं श्रीवाससूरि पदपङ्कज राजहंसम् ।\nश्रीमन्नतार्तिहरदेशिक पौत्ररत्नं रामानुजं गुरुवरं शरणं प्रपद्ये ॥',
    tamil_text: 'ஸ்ரீமத் வதூலவர தார்யகுரோஸ் தனூஜம் ஸ்ரீவாஸஸூரி பதபங்கஜ ராஜ ஹம்ஸம் |\nஸ்ரீமந் நதார்த்தி ஹரதேசிக பௌத்ர ரத்னம் ராமானுஜம் குருவரம் சரணம் ப்ரபத்யே ||',
    english_iast: 'Śrīmadvādhūlavaradāryagurostanūjaṁ śrīvāsasūri padapaṅkaja rājahaṁsam | Śrīmannatārtiharadeśika pautraratnaṁ rāmānujam guruvaraṁ śaraṇaṁ prapadye ||',
    meaning_en: 'Born at Thiruvallikeni (Kairavini) in Yuva Varusham, Margazhi Moolam; revered father of the Varthamana Acharya.',
    meaning_ta: 'யுவ வருஷம் மார்கழி மாதம் மூல நட்சத்திரத்தில் திருவல்லிக்கேணியில் அவதரித்த ஆசார்யரின் தனியன்.',
    meaning_hi: 'युव संवत्सर मार्गशीर्ष मूल नक्षत्र में तिरुवल्लिकेणी में अवतरित आचार्य का तनियन।'
  },
  {
    category: 'vazhi',
    title_en: 'Sri Kovil Kandadai Appan Swami Vazhi Thirunamam & Venba',
    title_ta: 'ஸ்ரீ கோவில் கந்தாடை அப்பன் ஸ்வாமி வாழித் திருநாமம் & வெண்பா',
    title_hi: 'श्री कोविल कंधाडै अप्पन स्वामी वाळि तिरुनामम एवं वेण्बा',
    tamil_text: 'எதிராசன் நேராக இங்குதித்தோன் வாழியே\nஎழில் கந்தாடை அண்ணனுக்கு இளையவனார் வாழியே\nமதித்தபுகழ் கன்னி தன்னில் மகத்துதித்தோன் வாழியே\nமணவாளமாமுனிகள் மலரடியோன் வாழியே\nபதிபாரும் நூற்றெட்டும் பணியுமவன் வாழியே\nபதின்மர்கலை அனுதினமும் பகருமவன் வாழியே\nஎதிராசன் பாடியத்திற் கீடுரைப்போன் வாழியே\nஎழிலமர் கந்தாடையப்பன் இணையடிகள் வாழியே.\n\nமந்திரங்கள் வாழ மணவாளமுனி வாழவுயர்\nஎந்தை எதிராசனெழில் வாழ - சந்ததமும்\nமன்னுபுகழ்க் கந்தாடை மன்னனெனுமப்பனே\nஇன்னமொரு நூற்றாண்டிரும்.',
    meaning_en: 'Vazhi Thirunamam and Venba celebrating Sri Kovil Kandadai Appan Swami’s birth in Purattasi (Kanni) Magam and devotion to Sri Manavala Mamunigal.',
    meaning_ta: 'புரட்டாசி மகத்தில் அவதரித்து ஸ்ரீபாஷ்யத்திற்கும் அருளிச்செயலுக்கும் வியாக்கியானம் அருளிய ஸ்ரீ கோவில் கந்தாடை அப்பன் ஸ்வாமியின் வாழித் திருநாமம்.',
    meaning_hi: 'पुरट्टासि मघम में अवतरित श्री कोविल कंधाडै अप्पन स्वामी का वाळि तिरुनामम।'
  },
  {
    category: 'thaniyan',
    title_en: 'Sri Kovil Kandadai Annan Swami Thaniyan',
    title_ta: 'ஸ்ரீ கோவில் கந்தாடையண்ணன் ஸ்வாமி தனியன்',
    title_hi: 'श्री कोविल कंधाडै अण्णन स्वामी तनियन',
    sanskrit_text: 'सकलवेदान्त सारार्थ पूर्णाशयं विपुल वाधूल गोत्रोद्भवानां वरम् ।\nरुचिरजामातृयोगीन्द्र पादाश्रयं वरदनारायणं मद्गुरुं संश्रये ॥',
    tamil_text: 'ஸகலவேதாந்த ஸாரார்த்த பூர்ணாசயம் விபுல வாதூல கோத்ரோத்பவானாம் வரம் |\nருசிரஜாமாத்ருயோகீந்த்ர பாதாச்ரயம் வரதநாராயணம் மத்குரும் ஸம்ச்ரயே ||',
    english_iast: 'Sakalavedānta sārārtha pūrṇāśayaṁ vipula vādhūla gotrodbhavānāṁ varam | Rucirajāmātṛyogīndra pādāśrayaṁ varadanārāyaṇaṁ madguruṁ saṁśraye ||',
    meaning_en: 'Thaniyan of elder brother Sri Kovil Kandadai Annan Swami (Sri Varadanarayanacharya), born in Purattasi Poorattathi.',
    meaning_ta: 'புரட்டாசி பூரட்டாதியில் அவதரித்த தமையனார் ஸ்ரீ கோவில் கந்தாடை அண்ணன் ஸ்வாமியின் தனியன்.',
    meaning_hi: 'पुरट्टासि पूर्वभाद्रपद में अवतरित अग्रज श्री कोविल कंधाडै अण्णन स्वामी का तनियन।'
  },
  {
    category: 'purvacharya',
    title_en: 'Sri Manavala Mamunigal & Sri Mudaliyaandan Thaniyans',
    title_ta: 'ஸ்ரீ மணவாள மாமுனிகள் & ஸ்ரீ முதலியாண்டான் தனியன்கள்',
    title_hi: 'श्री मणवाळ मामुनिगल एवं श्री मुदलियांडान तनियन',
    sanskrit_text: 'श्रीशैलेश दयापात्रं धीभक्त्यादि गुणार्णवम् । यतीन्द्र प्रवणं वन्दे रम्यजामातरं मुनिम् ॥\nपादुके यतिराजस्य कथयन्ति यदाख्यया । तस्य दाशरथेः पादौ शिरसा धारयाम्यहम् ॥',
    tamil_text: 'ஸ்ரீசைலேச தயாபாத்ரம் தீபக்த்யாதி குணார்ணவம் | யதீந்த்ர ப்ரவணம் வந்தே ரம்யஜாமாதரம் முநிம் ||\nபாதுகே யதிராஜஸ்ய கதயந்தி யதாக்யயா | தஸ்ய தாசரதே: பாதௌ சிரஸா தாரயாம்யஹம் ||',
    english_iast: 'Śrīśaileśa dayāpātraṁ dhībhaktyādi guṇārṇavam | Yatīndra pravaṇaṁ vande ramyajāmātaraṁ munim ||\nPāduke yatirājasya kathayanti yadākhyayā | Tasya dāśaratheḥ pādau śirasā dhārayāmyaham ||',
    meaning_en: 'Purvacharya Thaniyans of Sri Manavala Mamunigal (Aippasi Moolam) and Sri Mudaliyaandan (Chithirai Punarpoosam).',
    meaning_ta: 'பூர்வாசார்யர்களான ஸ்ரீ மணவாள மாமுனிகள் மற்றும் ஸ்ரீ முதலியாண்டான் தனியன்கள்.',
    meaning_hi: 'पूर्वाचार्य श्री मणवाळ मामुनिगल एवं श्री मुदलियांडान के तनियन।'
  },
  {
    category: 'purvacharya',
    title_en: 'Emperumanar (Sri Bhagavad Ramanujacharya) Thaniyan',
    title_ta: 'எம்பெருமானார் (ஸ்ரீ பகவத் ராமாநுஜர்) தனியன்',
    title_hi: 'एम्पेरुमानार (श्री भगवद् रामानुजाचार्य) तनियन',
    sanskrit_text: 'यो नित्यमच्युतपदाम्बुजयुग्मरुक्म व्यामोहतस्तदितराणि तृणाय मेने ।\nअस्मद्गुरोर्भगवतोऽस्य दयैकसिन्धोः रामानुजस्य चरणौ शरणं प्रपद्ये ॥',
    tamil_text: 'யோநித்ய மச்யுதபதாம்புஜயுக்மருக்ம வ்யாமோஹத: ததிதராணி த்ருணாய மேனே |\nஅஸ்மத்குரோ: பகவதோஸ்ய தயைகஸிந்தோ: ராமானுஜஸ்ய சரணௌ சரணம் ப்ரபத்யே ||',
    english_iast: 'Yo nityam acyuta-padāmbuja-yugma-rukma vyāmohataḥ tad-itarāṇi tṛṇāya mene | Asmad-guroḥ bhagavato’sya dayaika-sindhoḥ rāmānujasya caraṇau śaraṇaṁ prapadye ||',
    meaning_en: 'Composed by Sri Koorathazhwar, taking refuge at the lotus feet of Sri Bhagavad Ramanujacharya (Chithirai Thiruvadirai).',
    meaning_ta: 'ஸ்ரீ கூரத்தாழ்வார் அருளிய எம்பெருமானார் தனியன் (சித்திரை திருவாதிரை).',
    meaning_hi: 'श्री कूरत्ताळ्वार द्वारा रचित श्री भगवद् रामानुजाचार्य का तनियन।'
  }
];

const DEFAULT_LINEAGE = [
  { gen: 1, eraGroup: 'era1', name_en: 'Emperumanar (Sri Bhagavad Ramanujacharya)', name_iast: 'Emperumānār (Śrī Bhagavad Rāmānujācārya)', name_ta: 'எம்பெருமானார் (ஸ்ரீ பகவத் ராமாநுஜர்)', name_hi: 'एम्पेरुमानार (श्री भगवद् रामानुजाचार्य)', era_or_star: '1017–1137 CE • Chithirai Thiruvadirai (Tiruvādirai)', sthalam: 'Sriperumbudur & Srirangam', bio_en: 'Foundational Acharya of Vishishtadvaita Sri Vaishnavism who established the 74 Simhasanadhipathis and entrusted Srirangam temple kainkaryam to Sri Mudaliyaandan and Sri Kandadai Aandan.', bio_ta: 'விசிஷ்டாத்வைத ஸ்ரீவைஷ்ணவ தரிசனத்தை நிலைநாட்டி, 74 சிம்மாசனாதிபதிகளை நியமித்து ஸ்ரீரங்கம் கைங்கர்யத்தை ஸ்ரீ முதலியாண்டான் மற்றும் ஸ்ரீ கந்தாடையாண்டானிடம் ஒப்படைத்த எம்பெருமானார்.', bio_hi: 'विशिष्टाद्वैत श्रीवैष्णव दर्शन के प्रवर्तक आचार्य, जिन्होंने 74 सिंहासनाधिपतियों की स्थापना की और श्रीरंगम मंदिर कैङ्कर्य श्री मुदलियांडान एवं श्री कंधाडै आंडान को सौंपा।' },
  { gen: 2, eraGroup: 'era1', name_en: 'Sri Mudaliyaandan (Sri Dasarathi Swami)', name_iast: 'Śrī Mudaliyāṇḍān (Śrī Dāśarathi Svāmī)', name_ta: 'ஸ்ரீ முதலியாண்டான் (ஸ்ரீ தாசரதி ஸ்வாமி)', name_hi: 'श्री मुदलियांडान (श्री दाशरथि स्वामी)', era_or_star: 'Chithirai Punarpoosam (Punarvasu) • Vadhula Gothram', sthalam: 'Pachai Varanam (Nazharpettai)', bio_en: 'Nephew and foremost disciple of Sri Bhagavad Ramanujacharya, revered as Yatiraja Paduka and Tridandam; progenitor of all Kandadai Acharya Purusha families.', bio_ta: 'எம்பெருமானாரின் மருமகனும் முதன்மை சீடருமான ஸ்ரீ முதலியாண்டான்; யதிராஜ பாதுகா எனப் போற்றப்படுபவர்.', bio_hi: 'श्री भगवद् रामानुजाचार्य के भांजे एवं प्रमुख शिष्य, जिन्हें यतिराज पादुका कहा जाता है।' },
  { gen: 3, eraGroup: 'era1', name_en: 'Sri Kandadai Aandan Swami', name_iast: 'Śrī Kandādai Āṇḍān Svāmī', name_ta: 'ஸ்ரீ கந்தாடையாண்டான் ஸ்வாமி', name_hi: 'श्री कंधाडै आंडान स्वामी', era_or_star: 'Maasi Punarpoosam (Punarvasu)', sthalam: 'Srirangam', bio_en: 'Illustrious son of Sri Mudaliyaandan, appointed by Sri Bhagavad Ramanujacharya to oversee Srirangam ("Kovil") administration, earning the sacred title "Kovil Kandadai".', bio_ta: 'ஸ்ரீ முதலியாண்டானின் திருக்குமாரர்; ஸ்ரீரங்கம் திருக்கோயில் நிர்வாகப் பொறுப்பேற்றதால் கோவில் கந்தாடை எனப் பெயர் பெற்றவர்.', bio_hi: 'श्री मुदलियांडान के सुपुत्र, जिन्हें श्रीरंगम मंदिर प्रशासन का दायित्व प्राप्त होने पर "कोविल कंधाडै" की उपाधि मिली।' },
  { gen: 4, eraGroup: 'era1', name_en: 'Sri Thunnupugazh Kandadai Thozhappar Swami', name_iast: 'Śrī Tunnupugaḻ Kandādai Tōḻappar Svāmī', name_ta: 'ஸ்ரீ துன்னுபுகழ் கந்தாடைத் தோழப்பர் ஸ்வாமி', name_hi: 'श्री तुन्नुपुगळ कंधाडै तोळप्पर स्वामी', era_or_star: 'Aadi Poorattathi (Pūraṭṭādi)', sthalam: 'Srirangam' },
  { gen: 5, eraGroup: 'era1', name_en: 'Sri Eeyan Ramanujacharya Swami', name_iast: 'Śrī Īyan Rāmānujācārya Svāmī', name_ta: 'ஸ்ரீ ஈயான் ராமாநுஜாசாரியர் ஸ்வாமி', name_hi: 'श्री ईयान रामानुजाचार्य स्वामी', era_or_star: 'Purattasi Thiruvonam (Tiruvōṇam)', sthalam: 'Srirangam' },
  { gen: 6, eraGroup: 'era1', name_en: 'Sri Thirukkopurathu Nayinar Swami', name_iast: 'Śrī Tirukkōpurattu Nāyinār Svāmī', name_ta: 'ஸ்ரீ திருக்கோபுரத்து நயினார் ஸ்வாமி', name_hi: 'श्री तिरुक्कोपुरत्तु नयिनार स्वामी', era_or_star: 'Maasi Kettai (Kēṭṭai)', sthalam: 'Srirangam' },
  { gen: 7, eraGroup: 'era1', name_en: 'Sri Deivangal Perumal Swami', name_iast: 'Śrī Deyvaṅgaḷ Perumāḷ Svāmī', name_ta: 'ஸ்ரீ தெய்வங்கள் பெருமாள் ஸ்வாமி', name_hi: 'श्री दैवंगल पेरुमाळ स्वामी', era_or_star: 'Avani Thiruvonam (Tiruvōṇam)', sthalam: 'Srirangam' },
  { gen: 8, eraGroup: 'era1', name_en: 'Sri Devaraja Thozhappar Swami', name_iast: 'Śrī Devarāja Tōḻappar Svāmī', name_ta: 'ஸ்ரீ தேவராஜ தோழப்பர் ஸ்வாமி', name_hi: 'श्री देवराज तोळप्पर स्वामी', era_or_star: 'Chithirai Hastham', sthalam: 'Srirangam', bio_en: 'Revered father of Sri Kovil Kandadai Annan Swami and Sri Kovil Kandadai Appan Swami.', bio_ta: 'ஸ்ரீ கோவில் கந்தாடை அண்ணன் மற்றும் ஸ்ரீ கோவில் கந்தாடை அப்பன் ஸ்வாமிகளின் திருத்தகப்பனார்.', bio_hi: 'श्री कोविल कंधाडै अण्णन एवं श्री कोविल कंधाडै अप्पन स्वामी के पूज्य पिता।' },
  { gen: 9, eraGroup: 'era2', name_en: 'Sri Kovil Kandadai Annan Swami', name_iast: 'Śrī Kōyil Kandādai Aṇṇan (Śrī Varadanārāyaṇa Guru)', name_ta: 'ஸ்ரீ கோயில் கந்தாடை அண்ணன் ஸ்வாமி', name_hi: 'श्री कोविल कंधाडै अण्णन स्वामी', era_or_star: 'Purattasi Poorattathi (Pūraṭṭādi)', sthalam: 'Srirangam', bio_en: 'Elder brother of Sri Kovil Kandadai Appan Swami and foremost among the Ashtadiggajas of Sri Manavala Mamunigal.', bio_ta: 'ஸ்ரீ மணவாள மாமுனிகளின் அஷ்டதிக்கஜங்களில் முதன்மையானவர்.', bio_hi: 'श्री मणवाळ मामुनिगल के अष्टदिग्गजों में प्रमुख।' },
  { gen: 10, eraGroup: 'era2', name_en: 'Sri Periya Kovil Kandadai Appan Swami (Sri Srinivasa Desikan)', name_iast: 'Śrī Periya Kōyil Kandādai Appan (Śrī Śrīnivāsa Deśikan)', name_ta: 'ஸ்ரீ பெரியகோயில் கந்தாடையப்பன் ஸ்வாமி', name_hi: 'श्री पेरिय कोविल कंधाडै अप्पन स्वामी', era_or_star: 'Purattasi Magam • Theertham: Karthigai Shukla Panchami', sthalam: 'Srirangam & Kanchipuram', bio_en: 'Cherished disciple of Sri Manavala Mamunigal, renowned for charama parva nishthai, author of Varavaramuni Vaibhava Vijayam, and founder of the Kanchipuram Appan Swami Thirumaligai.', bio_ta: 'ஸ்ரீ மணவாள மாமுனிகளின் அபிமான சிஷ்யர்; வரவரமுனி வைபவ விஜயம் இயற்றியவரும் காஞ்சிபுரம் அப்பன் ஸ்வாமி திருமாளிகையை நிறுவியவரும் ஆவார்.', bio_hi: 'श्री मणवाळ मामुनिगल के प्रिय शिष्य, वरवरमुनि वैभव विजयम के रचयिता एवं कांचीपुरम अप्पन स्वामी तिरुमालिगै के संस्थापक।' },
  { gen: 11, eraGroup: 'era2', name_en: 'Sri Appu Iyengar Swami', name_iast: 'Śrī Appu Ayyaṅgār Svāmī', name_ta: 'ஸ்ரீ அப்புவய்யங்கார் ஸ்வாமி', name_hi: 'श्री अप्पु अय्यंगार स्वामी', era_or_star: 'Vaikasi Thiruvonam • Theertham: Margazhi Krishnashtami', sthalam: 'Kanchipuram' },
  { gen: 12, eraGroup: 'era2', name_en: 'Sri Appuvinannan Varadacharya Swami', name_iast: 'Śrī Appuvinaṇṇan Varadācārya Svāmī', name_ta: 'ஸ்ரீ அப்பூவினண்ணன் வரதாசாரியர் ஸ்வாமி', name_hi: 'श्री अप्पूविनण्णन वरदाचार्य स्वामी', era_or_star: 'Chithirai Moolam • Theertham: Maasi Krishna Dwitiyai', sthalam: 'Kanchipuram' },
  { gen: 13, eraGroup: 'era2', name_en: 'Sri Appuvinannan Venkatacharya Swami', name_iast: 'Śrī Appuvinaṇṇan Veṅkaṭācārya Svāmī', name_ta: 'ஸ்ரீ அப்பூவினண்ணன் வேங்கடாசாரியர் ஸ்வாமி', name_hi: 'श्री अप्पूविनण्णन वेंकटाचार्य स्वामी', era_or_star: 'Chithirai Visakam (Viśākham)', sthalam: 'Kanchipuram' },
  { gen: 14, eraGroup: 'era2', name_en: 'Sri Shariraka Darpanam Annan Varadacharya Swami', name_iast: 'Śrī Śārīraka Darpaṇam Aṇṇan Varadācārya Svāmī', name_ta: 'ஸ்ரீ சாரீரக தர்ப்பணம் அண்ணன் வரதாசாரியர் ஸ்வாமி', name_hi: 'श्री शारीरक दर्पणम अण्णन वरदाचार्य स्वामी', era_or_star: 'Aani Swathi', sthalam: 'Kanchipuram', bio_en: 'Celebrated Vedantic preceptor and expounder of Shariraka Darpanam.', bio_ta: 'சாரீரக தர்ப்பணம் அருளிய வேதாந்த ஆசார்யர்.', bio_hi: 'शारीरक दर्पणम के प्रसिद्ध वेदांत आचार्य।' },
  { gen: 15, eraGroup: 'era3', name_en: 'Sri Pranatharthiharacharya Swami', name_iast: 'Śrī Praṇatārtiharācārya Svāmī', name_ta: 'ஸ்ரீ பிரணதார்த்தி ஹராசாரியர் ஸ்வாமி', name_hi: 'श्री प्रणतार्तिहराचार्य स्वामी', era_or_star: '15th Acharya', sthalam: 'Kanchipuram' },
  { gen: 16, eraGroup: 'era3', name_en: 'Sri Venkatacharya Swami', name_iast: 'Śrī Veṅkaṭācārya Svāmī', name_ta: 'ஸ்ரீ வேங்கடாசாரியர் ஸ்வாமி', name_hi: 'श्री वेंकटाचार्य स्वामी', era_or_star: '16th Acharya', sthalam: 'Kanchipuram' },
  { gen: 17, eraGroup: 'era3', name_en: 'Sri Apurna Appangar Venkatacharya Swami', name_iast: 'Śrī Apūrṇa Appaṅgār Veṅkaṭācārya Svāmī', name_ta: 'ஸ்ரீ அப்பூர்ண அப்பங்கார் வேங்கடாசாரியர் ஸ்வாமி', name_hi: 'श्री अपूर्ण अप्पंगार वेंकटाचार्य स्वामी', era_or_star: 'Aani Anusham (Anuṣam)', sthalam: 'Kanchipuram' },
  { gen: 18, eraGroup: 'era3', name_en: 'Sri Apurna Appangar Varadacharya Swami', name_iast: 'Śrī Apūrṇa Appaṅgār Varadācārya Svāmī', name_ta: 'ஸ்ரீ அப்பூர்ண அப்பங்கார் வரதாசாரியர் ஸ்வாமி', name_hi: 'श्री अपूर्ण अप्पंगार वरदाचार्य स्वामी', era_or_star: '18th Acharya', sthalam: 'Kanchipuram' },
  { gen: 19, eraGroup: 'era3', name_en: 'Sri Pranatharthiharacharya Swami', name_iast: 'Śrī Praṇatārtiharācārya Svāmī', name_ta: 'ஸ்ரீ பிரணதார்த்தி ஹராசாரியர் ஸ்வாமி', name_hi: 'श्री प्रणतार्तिहराचार्य स्वामी', era_or_star: 'Maasi Swathi', sthalam: 'Kanchipuram' },
  { gen: 20, eraGroup: 'era3', name_en: 'Sri Varadacharya Swami', name_iast: 'Śrī Varadācārya Svāmī', name_ta: 'ஸ்ரீ வரதாசாரியர் ஸ்வாமி', name_hi: 'श्री वरदाचार्य स्वामी', era_or_star: '20th Acharya', sthalam: 'Kanchipuram' },
  { gen: 21, eraGroup: 'era3', name_en: 'Sri Venkatacharya Swami', name_iast: 'Śrī Veṅkaṭācārya Svāmī', name_ta: 'ஸ்ரீ வேங்கடாசாரியர் ஸ்வாமி', name_hi: 'श्री वेंकटाचार्य स्वामी', era_or_star: '21st Acharya', sthalam: 'Kanchipuram' },
  { gen: 22, eraGroup: 'era3', name_en: 'Sri Varadacharya Swami', name_iast: 'Śrī Varadācārya Svāmī', name_ta: 'ஸ்ரீ வரதாசாரியர் ஸ்வாமி', name_hi: 'श्री वरदाचार्य स्वामी', era_or_star: '22nd Acharya', sthalam: 'Kanchipuram' },
  { gen: 23, eraGroup: 'era3', name_en: 'Sri Pranatharthiharacharya Swami', name_iast: 'Śrī Praṇatārtiharācārya Svāmī', name_ta: 'ஸ்ரீ பிரணதார்த்தி ஹராசாரியர் ஸ்வாமி', name_hi: 'श्री प्रणतार्तिहराचार्य स्वामी', era_or_star: '23rd Acharya', sthalam: 'Kanchipuram' },
  { gen: 24, eraGroup: 'era3', name_en: 'Sri Periyappan Venkatacharya Swami', name_iast: 'Śrī Periyappan Veṅkaṭācārya Svāmī', name_ta: 'ஸ்ரீ பெரியப்பன் வேங்கடாசாரியர் ஸ்வாமி', name_hi: 'श्री पेरियप्पन वेंकटाचार्य स्वामी', era_or_star: 'Chithirai Karthigai', sthalam: 'Kanchipuram' },
  { gen: 25, eraGroup: 'era3', name_en: 'Sri Periyapurna Appangar Varadacharya Swami', name_iast: 'Śrī Periyapūrṇa Appaṅgār Varadācārya Svāmī', name_ta: 'ஸ்ரீ பெரியப்பூர்ண அப்பங்கார் வரதாசாரியர் ஸ்வாமி', name_hi: 'श्री पेरियप्पूर्ण अप्पंगार वरदाचार्य स्वामी', era_or_star: 'Aadi Visakam (Viśākham)', sthalam: 'Kanchipuram' },
  { gen: 26, eraGroup: 'era3', name_en: 'Sri Venkatacharya Swami', name_iast: 'Śrī Veṅkaṭācārya Svāmī', name_ta: 'ஸ்ரீ வேங்கடாசாரியர் ஸ்வாமி', name_hi: 'श्री वेंकटाचार्य स्वामी', era_or_star: '26th Acharya', sthalam: 'Kanchipuram' },
  { gen: 27, eraGroup: 'era4', name_en: 'Sri Pranatharthiharacharya Swami', name_iast: 'Śrī Praṇatārtiharācārya Svāmī', name_ta: 'ஸ்ரீ பிரணதார்த்தி ஹராசாரியர் ஸ்வாமி', name_hi: 'श्री प्रणतार्तिहराचार्य स्वामी', era_or_star: 'Panguni Magam', sthalam: 'Sriperumbudur' },
  { gen: 28, eraGroup: 'era4', name_en: 'Sri Periyaswami Venkatacharya Swami', name_iast: 'Śrī Periyasvāmi Veṅkaṭācārya Svāmī', name_ta: 'ஸ்ரீ பெரியஸ்வாமி வேங்கடாசாரியர் ஸ்வாமி', name_hi: 'श्री पेरियस्वामी वेंकटाचार्य स्वामी', era_or_star: 'Aani Rohini', sthalam: 'Sriperumbudur' },
  { gen: 29, eraGroup: 'era4', name_en: 'Sri Pranatharthiharacharya Swami', name_iast: 'Śrī Praṇatārtiharācārya Svāmī', name_ta: 'ஸ்ரீ பிரணதார்த்தி ஹராசாரியர் ஸ்வாமி', name_hi: 'श्री प्रणतार्तिहराचार्य स्वामी', era_or_star: 'Avani Uthirattathi (Uttiraṭṭādi) • Theertham: Margazhi Shukla Prathamai', sthalam: 'Sriperumbudur' },
  { gen: 30, eraGroup: 'era4', name_en: 'Sri U.Ve. Varadacharya Swami', name_iast: 'Śrī U.Ve. Varadācārya Svāmī', name_ta: 'ஸ்ரீ உ.வே. வரதாசாரியர் ஸ்வாமி', name_hi: 'श्री उ.वे. वरदाचार्य स्वामी', era_or_star: 'Maasi Moolam • Theertham: Purattasi Shukla Dashami', sthalam: 'Sriperumbudur', bio_en: 'Revered grandfather of the Varthamana Acharya.', bio_ta: 'வர்த்தமான ஸ்வாமியின் பிதாமஹர்.', bio_hi: 'वर्तमान स्वामी के पूज्य पितामह।' },
  { gen: 31, eraGroup: 'era4', name_en: 'Sri U.Ve. Appan Ramanujacharya Swami', name_iast: 'Śrī U.Ve. Appan Rāmānujācārya Svāmī', name_ta: 'ஸ்ரீ உ.வே. அப்பன் ராமானுஜாசாரியர் ஸ்வாமி', name_hi: 'श्री उ.वे. अप्पन रामानुजाचार्य स्वामी', era_or_star: 'Margazhi Moolam • Avatharam: Thiruvallikeni', sthalam: 'Sriperumbudur', bio_en: 'Born at Kairavini (Thiruvallikeni) in Yuva Varusham; Ubhaya Vedanta scholar and revered father of the Varthamana Acharya.', bio_ta: 'திருவல்லிக்கேணியில் அவதரித்த உபய வேதாந்த வித்வான்; வர்த்தமான ஸ்வாமியின் திருத்தகப்பனார்.', bio_hi: 'तिरुवल्लिकेणी में अवतरित उभय वेदांत विद्वान; वर्तमान स्वामी के पूज्य पिता।' },
  { gen: 32, eraGroup: 'era4', name_en: 'Sri U.Ve. Sriperumbudur Kovil Kandadai Appan Pranatharthiharacharya Swami', name_iast: 'Śrī U.Ve. Śrīperumbūdūr Kōyil Kandādai Appan Praṇatārtiharācārya Svāmī', name_ta: 'ஸ்ரீ உ.வே. ஸ்ரீபெரும்பூதூர் கோயில் கந்தாடை அப்பன் ப்ரணதார்த்திஹராசார்ய ஸ்வாமி', name_hi: 'श्री उ.वे. श्रीपेरुम्बुदूर कोविल कंधाडै अप्पन प्रणतार्तिहराचार्य स्वामी', era_or_star: 'Margazhi Visakam (Viśākham) • Varthamana Acharya', sthalam: 'Lakshmi Bhavanam, Sriperumbudur', bio_en: '32nd & Varthamana Acharya presiding at Lakshmi Bhavanam, 18 North Mada Street, Sriperumbudur, guiding shishyas in Samashrayanam and Nithya Thiruvaradhanam.', bio_ta: 'லக்ஷ்மி பவனம், 18 வடக்குமாட வீதி, ஸ்ரீபெரும்பூதூரில் எழுந்தருளியுள்ள தற்போதைய வர்த்தமான ஆசார்யர்.', bio_hi: 'लक्ष्मी भवनम, 18 उत्तर माड वीथी, श्रीपेरुम्बुदूर में विराजमान वर्तमान आचार्य।' }
];

let cache = { events: [], thaniyans: DEFAULT_THANIYANS, lineage: DEFAULT_LINEAGE, content: [] };

const SACRED_VERSES = [
  {
    sanskrit: 'वरदगुरु चरणं वरवरमुनिवर्य घनकृपा पात्रम् । प्रवरगुण रत्न जलधिं प्रणमामि श्रीनिवास गुरुवर्यम् ॥',
    tamil: 'வரதகுரு சரணம் வரவரமுநிவர்ய கநக்ருபா பாத்ரம் | ப்ரவரகுண ரத்ந ஜலதிம் ப்ரணமாமி ஸ்ரீநிவாஸ குருவர்யம் ||',
    meaning_en: 'Thaniyan of Sri Kovil Kandadai Appan Swami (Sri Srinivasa Guru), recipient of Sri Manavala Mamunigal’s grace.',
    meaning_ta: 'ஸ்ரீ மணவாள மாமுனிகளின் கிருபைக்குப் பாத்திரமான ஸ்ரீ கோவில் கந்தாடை அப்பன் ஸ்வாமியின் தனியன்.',
    meaning_hi: 'श्री मणवाळ मामुनिगल की कृपा के पात्र श्री कोविल कंधाडै अप्पन स्वामी का तनियन।'
  },
  {
    sanskrit: 'वाधूलान्वय वार्धीन्दुं रामानुजगुरोः सुतम् । तत्प्राप्तोभयवेदान्तं प्रणतार्ति हरं भजे ॥',
    tamil: 'வாதூலான்வய வார்தீந்தும் ராமானுஜகுரோ: ஸுதம் | தத்ப்ராப் தோபயவேதாந்தம் ப்ரணதார்த்தி ஹரம் பஜே ||',
    meaning_en: 'Thaniyan of Varthamana Acharya Sri U.Ve. Pranatharthiharacharya Swami.',
    meaning_ta: 'வர்த்தமான ஸ்வாமி ஸ்ரீ உ.வே. ப்ரணதார்த்திஹராசார்ய ஸ்வாமி தனியன்.',
    meaning_hi: 'वर्तमान स्वामी श्री उ.वे. प्रणतार्तिहराचार्य स्वामी का तनियन।'
  },
  {
    sanskrit: 'पार्श्वतः पाणिपद्माभ्यां परिगृह्य भवत्प्रियौ । विन्यस्यन्तं शनैरङ्घ्री मृदुलौ मेदिनीतले ॥',
    tamil: 'பார்ச்வத: பாணிபத்மாப்யாம் பரிக்ருஹ்ய பவத்ப்ரியௌ | விந்யஸ்யந்தம் சநைர் அங்க்ரீ ம்ருதுலௌ மேதிநீதலே ||',
    meaning_en: 'From Varavaramuni Dinacharyai — Sri Kovil Kandadai Appan Swami gently guiding Sri Manavala Mamunigal’s lotus feet.',
    meaning_ta: 'வரவரமுனி தினசர்யை — ஸ்ரீ மணவாள மாமுனிகளின் திருவடிகளை ஸ்ரீ கோவில் கந்தாடை அப்பன் ஸ்வாமி தாங்கி நடத்திச் செல்லும் வைபவம்.',
    meaning_hi: 'वरवरमुनि दिनचर्या — श्री मणवाळ मामुनिगल के चरणकमलों को संभालते हुए श्री कोविल कंधाडै अप्पन स्वामी।'
  }
];

const I18N = {
  en: {
    topDisclaimer: 'Shishya Community Archive • Not an Official Thirumaligai Website',
    navSub: 'Sriperumbudur • Kanchipuram • Vadhula Gothram',
    navTitle: 'Kovil Kandadai Appan Thirumaligai',
    heroKicker: 'Sriperumbudur • Kanchipuram • Vadhula Gothram',
    heroTitle: 'Kovil Kandadai Appan Thirumaligai',
    heroSub: 'A quiet digital archive preserving Sancharam schedules, Samashrayana Thaniyans, and the 32-generation Vadhula Gothra Thirumudi Vargam.',
    otherLang: 'Other Languages',
    langMenuTitle: 'Translate Page',
    langSearchPlaceholder: 'Search any language...',
    resetLang: '↺ Back to Original',
    navHome: 'Home',
    navEvents: 'Sancharam & Notices',
    navThaniyans: 'Thaniyans',
    navLineage: 'Guru Parampara',
    navVaibhavam: 'Thirumaligai Vaibhavam',
    panchangTitle: 'Daily Panchangam & Sacred Timings',
    lblTz: 'Time Zone:',
    lblMasa: 'Tamil Month',
    lblTithi: 'Tithi',
    lblNakshatra: 'Nakshatram',
    lblRahu: 'Rahu Kalam',
    lblYama: 'Yamagandam',
    lblKuligai: 'Kuligai Kalam',
    lblAvoid: 'Avoid Auspicious Starts',
    lblDailySlot: 'Daily Window',
    lblShubha: 'Shubha Window',
    homeEventsTitle: 'Sancharam & Announcements',
    btnMoreEvents: 'View All →',
    homeThaniyanTitle: 'Samashrayana & Acharya Thaniyans',
    btnMoreThaniyans: 'All Thaniyans →',
    homeVaibhavamTitle: 'Thirumaligai Heritage & Varthamana Acharya',
    btnMoreVaibhavam: 'Read Full History →',
    verseTag: 'Nithya Anusandhanam',
    nextVerse: 'Next ↻',
    homeLineageTitle: 'Thirumudi Vargam Highlights',
    btnAll32: 'All 32 →',
    fullEventsTitle: 'Sancharam, Utsavams & Announcements',
    fullEventsSub: 'Schedules, Purattasi Magam & Margazhi Visakam observances',
    fullThaniyanTitle: 'Samashrayana Sampradaya Thaniyans & Vazhi Thirunamams',
    fullThaniyanSub: 'Acharya invocations, Avathara Slokas & Vazhi Thirunamams for daily Anusandhanam',
    pillAll: 'All Verses',
    pillThaniyan: 'Acharya Thaniyans',
    pillVazhi: 'Vazhi Thirunamam',
    pillPurva: 'Purvacharyas',
    lineageKicker: 'Sri Vadhula Gothra Acharya Parampara',
    fullLineageTitle: 'Thirumudi Vargam (32 Generations)',
    fullLineageSub: 'The spiritual and hereditary Acharya succession descending from Emperumanar (Sri Bhagavad Ramanujacharya) and Sri Mudaliyaandan (Yatiraja Paduka), through Sri Periya Kovil Kandadai Appan Swami, down to the Varthamana Acharya.',
    searchPlaceholder: 'Search Acharya or Nakshatram...',
    fullVaibhavamTitle: 'Sri Kovil Kandadai Appan Swami & Thirumaligai Vaibhavam',
    fullVaibhavamSub: 'Historical Chronicles, Sacred Deities & Sampradaya Traditions',
    backHome: '← Back to Home',
    noEvents: 'No upcoming sancharam announcements posted yet.',
    noThaniyans: 'No verses available in this category yet.',
    noLineageMatch: 'No matching Acharya or Nakshatram found.',
    copy: 'Copy',
    copied: 'Copied',
    share: 'Share ↗',
    footerDisclaimer: 'Disclaimer: This is a community-maintained shishya archive and information portal created to organize publicly shared announcements, Thaniyans, and Guru Parampara records. It is not an official website of the Thirumaligai.'
  },
  ta: {
    topDisclaimer: 'சிஷ்யர்களின் தகவல் தளம் • அதிகாரப்பூர்வ இணையதளம் அல்ல',
    navSub: 'ஸ்ரீபெரும்பூதூர் • காஞ்சிபுரம் • வாதூல கோத்ரம்',
    navTitle: 'கோவில் கந்தாடை அப்பன் திருமாளிகை',
    heroKicker: 'ஸ்ரீபெரும்பூதூர் • காஞ்சிபுரம் • வாதூல கோத்ரம்',
    heroTitle: 'கோவில் கந்தாடை அப்பன் திருமாளிகை',
    heroSub: 'சஞ்சார அறிவிப்புகள், சமாச்ரயண தனியன்கள் மற்றும் 32 தலைமுறை வாதூல கோத்ர திருமுடிவர்க்கம் ஆகியவற்றைப் பாதுகாக்கும் தகவல் தளம்.',
    otherLang: 'பிற மொழிகள்',
    langMenuTitle: 'பக்கத்தை மொழிபெயர்க்க',
    langSearchPlaceholder: 'மொழியைத் தேடுக...',
    resetLang: '↺ மூல மொழிக்குத் திரும்பு',
    navHome: 'முகப்பு',
    navEvents: 'சஞ்சாரம் & அறிவிப்புகள்',
    navThaniyans: 'தனியன்கள்',
    navLineage: 'குரு பரம்பரை',
    navVaibhavam: 'திருமாளிகை வைபவம்',
    panchangTitle: 'இன்றைய பஞ்சாங்கம் & கால விவரங்கள்',
    lblTz: 'நேர மண்டலம்:',
    lblMasa: 'தமிழ் மாதம்',
    lblTithi: 'திதி',
    lblNakshatra: 'நட்சத்திரம்',
    lblRahu: 'ராகு காலம்',
    lblYama: 'எமகண்டம்',
    lblKuligai: 'குளிகை',
    lblAvoid: 'சுப காரியங்கள் தவிர்க்க',
    lblDailySlot: 'தினசரி நேரம்',
    lblShubha: 'சுப நேரம்',
    homeEventsTitle: 'சஞ்சாரம் & முக்கிய அறிவிப்புகள்',
    btnMoreEvents: 'அனைத்தும் →',
    homeThaniyanTitle: 'சமாச்ரயண & ஆசார்ய தனியன்கள்',
    btnMoreThaniyans: 'அனைத்து தனியன்கள் →',
    homeVaibhavamTitle: 'திருமாளிகை வரலாறு & வர்த்தமான ஸ்வாமி',
    btnMoreVaibhavam: 'முழு விவரம் →',
    verseTag: 'நித்ய அனுசந்தானம்',
    nextVerse: 'அடுத்தது ↻',
    homeLineageTitle: 'திருமுடிவர்க்கம் முக்கிய ஆசார்யர்கள்',
    btnAll32: '32 ஆசார்யர்கள் →',
    fullEventsTitle: 'சஞ்சாரம், உற்சவங்கள் & அறிவிப்புகள்',
    fullEventsSub: 'புரட்டாசி மகம், மார்கழி விசாகம் மற்றும் சஞ்சார விவரங்கள்',
    fullThaniyanTitle: 'சமாச்ரயண ஸம்ப்ரதாய தனியன்கள் & வாழித் திருநாமங்கள்',
    fullThaniyanSub: 'நித்ய அனுசந்தானத்திற்கான ஆசார்ய தனியன்கள் மற்றும் வாழித் திருநாமங்கள்',
    pillAll: 'அனைத்துப் பாடல்கள்',
    pillThaniyan: 'ஆசார்ய தனியன்கள்',
    pillVazhi: 'வாழித் திருநாமம்',
    pillPurva: 'பூர்வாசார்யர்கள்',
    lineageKicker: 'ஸ்ரீ வாதூல கோத்ர ஆசார்ய பரம்பரை',
    fullLineageTitle: 'திருமுடிவர்க்கம் (32 தலைமுறைகள்)',
    fullLineageSub: 'எம்பெருமானார் (ஸ்ரீ பகவத் ராமாநுஜர்) மற்றும் ஸ்ரீ முதலியாண்டான் தொடங்கி, ஸ்ரீ பெரிய கோவில் கந்தாடை அப்பன் ஸ்வாமி வழியாக வர்த்தமான ஆசார்யர் வரை தொடரும் குரு பரம்பரை.',
    searchPlaceholder: 'ஆசார்யர் அல்லது நட்சத்திரம் தேடுக...',
    fullVaibhavamTitle: 'ஸ்ரீ கோவில் கந்தாடை அப்பன் ஸ்வாமி & திருமாளிகை வைபவம்',
    fullVaibhavamSub: 'வரலாற்றுச் சிறப்புகள், திருவாராதன மூர்த்திகள் & ஸம்ப்ரதாயம்',
    backHome: '← முகப்புக்குத் திரும்பு',
    noEvents: 'தற்போது புதிய சஞ்சார அறிவிப்புகள் எதுவும் பதிவிடப்படவில்லை.',
    noThaniyans: 'இந்தப் பிரிவில் தற்போது பாடல்கள் எதுவும் இல்லை.',
    noLineageMatch: 'பொருத்தமான ஆசார்யர் அல்லது நட்சத்திரம் எதுவும் கிடைக்கவில்லை.',
    copy: 'நகலெடு',
    copied: 'நகலெடுக்கப்பட்டது',
    share: 'பகிர் ↗',
    footerDisclaimer: 'குறிப்பு: இது சிஷ்யர்களின் பயன்பாட்டிற்காக உருவாக்கப்பட்ட தகவல், தனியன் மற்றும் குரு பரம்பரை தொகுப்புத் தளமாகும். திருமாளிகையின் அதிகாரப்பூர்வ இணையதளம் அல்ல.'
  },
  hi: {
    topDisclaimer: 'शिष्य समुदाय संग्रह • यह तिरुमालिगै की आधिकारिक वेबसाइट नहीं है',
    navSub: 'श्रीपेरुम्बुदूर • कांचीपुरम • वाधूल गोत्र',
    navTitle: 'कोविल कंधाडै अप्पन तिरुमालिगै',
    heroKicker: 'श्रीपेरुम्बुदूर • कांचीपुरम • वाधूल गोत्र',
    heroTitle: 'कोविल कंधाडै अप्पन तिरुमालिगै',
    heroSub: 'संचारम कार्यक्रम, समाश्रयण तनियन और 32 पीढ़ियों की वाधूल गोत्र तिरुमुडिवर्गम परंपरा को संरक्षित करने वाला डिजिटल संग्रह।',
    otherLang: 'अन्य भाषाएं',
    langMenuTitle: 'पृष्ठ का अनुवाद करें',
    langSearchPlaceholder: 'भाषा खोजें...',
    resetLang: '↺ मूल भाषा पर लौटें',
    navHome: 'मुख्य पृष्ठ',
    navEvents: 'संचारम एवं सूचनाएं',
    navThaniyans: 'तनियन',
    navLineage: 'गुरु परंपरा',
    navVaibhavam: 'तिरुमालिगै वैभव',
    panchangTitle: 'आज का पंचांग एवं दैनिक मुहूर्त',
    lblTz: 'समय क्षेत्र:',
    lblMasa: 'तमिल मास',
    lblTithi: 'तिथि',
    lblNakshatra: 'नक्षत्र',
    lblRahu: 'राहु काल',
    lblYama: 'यमगण्डम',
    lblKuligai: 'कुलिक काल',
    lblAvoid: 'शुभ कार्य वर्जित',
    lblDailySlot: 'दैनिक समय',
    lblShubha: 'शुभ समय',
    homeEventsTitle: 'संचारम एवं प्रमुख सूचनाएं',
    btnMoreEvents: 'सभी देखें →',
    homeThaniyanTitle: 'समाश्रयण एवं आचार्य तनियन',
    btnMoreThaniyans: 'सभी तनियन →',
    homeVaibhavamTitle: 'तिरुमालिगै वैभव एवं वर्तमान स्वामी',
    btnMoreVaibhavam: 'विस्तार से पढ़ें →',
    verseTag: 'नित्य अनुसंधानम',
    nextVerse: 'अगला श्लोक ↻',
    homeLineageTitle: 'तिरुमुडिवर्गम प्रमुख आचार्य',
    btnAll32: 'सभी 32 आचार्य →',
    fullEventsTitle: 'संचारम, उत्सव एवं सूचनाएं',
    fullEventsSub: 'पुरट्टासि मघम, मार्गशीर्ष विशाखा एवं यात्रा विवरण',
    fullThaniyanTitle: 'समाश्रयण संप्रदाय तनियन एवं वाळि तिरुनामम',
    fullThaniyanSub: 'नित्य अनुसंधानम हेतु आचार्य तनियन एवं अवतार श्लोक',
    pillAll: 'सभी श्लोक',
    pillThaniyan: 'आचार्य तनियन',
    pillVazhi: 'वाळि तिरुनामम',
    pillPurva: 'पूर्वाचार्य',
    lineageKicker: 'श्री वाधूल गोत्र आचार्य परंपरा',
    fullLineageTitle: 'तिरुमुडिवर्गम (32 पीढ़ियां)',
    fullLineageSub: 'एम्पेरुमानार (श्री भगवद् रामानुजाचार्य) एवं श्री मुदलियांडान (यतिराज पादुका) से आरंभ होकर श्री पेरिय कोविल कंधाडै अप्पन स्वामी से वर्तमान आचार्य तक की गुरु परंपरा।',
    searchPlaceholder: 'आचार्य या नक्षत्र खोजें...',
    fullVaibhavamTitle: 'श्री कोविल कंधाडै अप्पन स्वामी एवं तिरुमालिगै वैभव',
    fullVaibhavamSub: 'ऐतिहासिक विवरण, तिरुवाराधन पेरुमाळ एवं संप्रदाय परंपरा',
    backHome: '← मुख्य पृष्ठ',
    noEvents: 'अभी कोई नई संचारम सूचना उपलब्ध नहीं है।',
    noThaniyans: 'इस श्रेणी में अभी कोई श्लोक उपलब्ध नहीं है।',
    noLineageMatch: 'कोई मिलान करने वाले आचार्य या नक्षत्र नहीं मिले।',
    copy: 'कॉपी करें',
    copied: 'कॉपी हो गया',
    share: 'साझा करें ↗',
    footerDisclaimer: 'सूचना: यह शिष्यों की सुविधा हेतु बनाया गया सामुदायिक सूचना एवं तनियन संग्रह पोर्टल है। यह तिरुमालिगै की आधिकारिक वेबसाइट नहीं है।'
  }
};

function renderVerse() {
  const box = document.getElementById('verse-box');
  if (!box) return;
  clearTimeout(verseTimer);
  box.style.opacity = '0.25';
  verseTimer = setTimeout(() => {
    const v = SACRED_VERSES[verseIdx] || SACRED_VERSES[0];
    setText('daily-sanskrit', v.sanskrit);
    setText('daily-tamil', v.tamil);
    setText('daily-meaning', v['meaning_' + lang] || v.meaning_en);
    box.style.opacity = '1';
  }, 150);
}

function nextVerse() {
  verseIdx = (verseIdx + 1) % SACRED_VERSES.length;
  renderVerse();
}

function setLang(newLang, opts = {}) {
  const target = I18N[newLang] ? newLang : 'en';

  if (!opts.skipReload && (externalLang || getGoogTransTarget())) {
    resetExternalTranslation(target);
    return;
  }

  lang = target;
  document.documentElement.lang = lang;

  const fontClasses = { en: '', ta: 'font-tamil', hi: 'font-sanskrit' };
  ['en', 'ta', 'hi'].forEach(code => {
    const btn = document.getElementById('btn-' + code);
    if (!btn) return;
    const base = code === lang
      ? 'px-3 py-1.5 rounded-lg bg-[#9A3412] text-white shadow-sm transition cursor-pointer'
      : 'px-3 py-1.5 rounded-lg text-[#6E2614] hover:text-[#261E1B] transition cursor-pointer';
    btn.className = fontClasses[code] ? `${base} ${fontClasses[code]}` : base;
  });

  const t = I18N[lang];
  Object.entries({
    'top-disclaimer': t.topDisclaimer,
    'nav-sub': t.navSub,
    'nav-title': t.navTitle,
    'hero-kicker': t.heroKicker,
    'hero-title': t.heroTitle,
    'hero-sub': t.heroSub,
    'lang-menu-title': t.langMenuTitle,
    'btn-reset-lang': t.resetLang,
    'nav-home': t.navHome,
    'nav-events': t.navEvents,
    'nav-thaniyans': t.navThaniyans,
    'nav-lineage': t.navLineage,
    'nav-vaibhavam': t.navVaibhavam,
    'panchang-section-title': t.panchangTitle,
    'lbl-tz': t.lblTz,
    'lbl-masa': t.lblMasa,
    'lbl-tithi': t.lblTithi,
    'lbl-nakshatra': t.lblNakshatra,
    'lbl-rahu': t.lblRahu,
    'lbl-yama': t.lblYama,
    'lbl-kuligai': t.lblKuligai,
    'lbl-avoid': t.lblAvoid,
    'lbl-daily-slot': t.lblDailySlot,
    'lbl-shubha': t.lblShubha,
    'home-events-title': t.homeEventsTitle,
    'btn-more-events': t.btnMoreEvents,
    'home-thaniyan-title': t.homeThaniyanTitle,
    'btn-more-thaniyans': t.btnMoreThaniyans,
    'home-vaibhavam-title': t.homeVaibhavamTitle,
    'btn-more-vaibhavam': t.btnMoreVaibhavam,
    'verse-tag': t.verseTag,
    'next-verse-btn': t.nextVerse,
    'home-lineage-title': t.homeLineageTitle,
    'btn-all-32': t.btnAll32,
    'full-events-title': t.fullEventsTitle,
    'full-events-sub': t.fullEventsSub,
    'full-thaniyan-title': t.fullThaniyanTitle,
    'full-thaniyan-sub': t.fullThaniyanSub,
    'th-pill-all': t.pillAll,
    'th-pill-thaniyan': t.pillThaniyan,
    'th-pill-vazhi': t.pillVazhi,
    'th-pill-purvacharya': t.pillPurva,
    'lineage-kicker': t.lineageKicker,
    'full-lineage-title': t.fullLineageTitle,
    'full-lineage-sub': t.fullLineageSub,
    'full-vaibhavam-title': t.fullVaibhavamTitle,
    'full-vaibhavam-sub': t.fullVaibhavamSub,
    'back-home-1': t.backHome,
    'back-home-2': t.backHome,
    'back-home-3': t.backHome,
    'back-home-4': t.backHome,
    'footer-disclaimer': t.footerDisclaimer
  }).forEach(([id, val]) => setText(id, val));

  const searchInput = document.getElementById('lineage-search');
  if (searchInput) searchInput.placeholder = t.searchPlaceholder;

  const langSearchInput = document.getElementById('lang-search');
  if (langSearchInput) langSearchInput.placeholder = t.langSearchPlaceholder;

  updateOtherLangButtonUI();
  renderPanchangam(false);
  renderVerse();
  renderAll();
}

async function copyThaniyan(index, btn) {
  const item = cache.thaniyans[index];
  if (!item) return;
  const parts = [
    item.sanskrit_text || item.devanagari_text || '',
    item.tamil_text || '',
    item.english_iast || ''
  ].filter(Boolean);
  const text = parts.join('\n\n');
  if (!text) return;

  let copied = false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      copied = true;
    }
  } catch {
    copied = false;
  }

  if (!copied) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      copied = document.execCommand('copy');
      document.body.removeChild(ta);
    } catch {
      copied = false;
    }
  }

  if (copied && btn) {
    const t = I18N[lang] || I18N.en;
    btn.textContent = t.copied;
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      btn.textContent = (I18N[lang] || I18N.en).copy;
    }, 1400);
  }
}

function shareEvent(index) {
  const e = cache.events[index];
  if (!e) return;
  const title = e['title_' + lang] || e.title_en || '';
  const meta = [e.event_date, e.location].filter(Boolean).join(' • ');
  const msg = `*${title}*\n${meta}\n\n${window.location.origin}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
}

function renderEventCard(e, idx) {
  const t = I18N[lang] || I18N.en;
  const title = escapeHTML(e['title_' + lang] || e.title_en || '');
  const desc = escapeHTML(e['description_' + lang] || e.description_en || '');
  const eventDate = escapeHTML(e.event_date);
  const location = escapeHTML(e.location);
  const posterUrl = sanitizeUrl(e.poster_url);

  return `
    <article class="p-5 hover:bg-[#FFFDF9] transition ${e.is_pinned ? 'bg-[#FAF0DF]/60 border-l-4 border-l-[#9A3412]' : ''}">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
        <div class="flex items-center gap-2 text-xs">
          ${eventDate ? `<span class="bg-[#F4E8D4] text-[#6E2614] font-bold px-2.5 py-0.5 rounded-md">${eventDate}</span>` : ''}
          ${location ? `<span class="text-[#9A3412] font-semibold">• ${location}</span>` : ''}
        </div>
        <button type="button" onclick="shareEvent(${idx})" class="cursor-pointer text-xs font-bold text-[#14532D] hover:underline">${escapeHTML(t.share)}</button>
      </div>
      <h3 class="font-editorial text-lg font-semibold text-[#431407] leading-snug">${title}</h3>
      ${posterUrl ? `<img src="${posterUrl}" alt="Patrika" loading="lazy" class="mt-3 rounded-xl border border-[#E5D5BC] max-h-80 object-contain bg-stone-50" />` : ''}
      ${desc ? `<p class="text-xs sm:text-sm text-stone-700 mt-2 whitespace-pre-line leading-relaxed">${desc}</p>` : ''}
    </article>`;
}

function renderThaniyanCard(item, idx) {
  const t = I18N[lang] || I18N.en;
  const title = escapeHTML(item['title_' + lang] || item.title_en || item.title || '');
  const meaning = escapeHTML(item['meaning_' + lang] || item.meaning_en || item.meaning || '');
  const skt = escapeHTML(item.sanskrit_text || item.devanagari_text || '');
  const tamil = escapeHTML(item.tamil_text || '');
  const iast = escapeHTML(item.english_iast || '');

  return `
    <div class="p-5 sm:p-6 hover:bg-[#FFFDF9] transition space-y-2.5">
      <div class="flex items-center justify-between gap-2">
        <h3 class="font-heritage text-sm sm:text-base font-bold text-[#431407]">${title}</h3>
        <button type="button" onclick="copyThaniyan(${idx}, this)"
          class="cursor-pointer text-xs font-bold bg-[#F4E8D4] hover:bg-[#9A3412] hover:text-white text-[#6E2614] px-3 py-1 rounded-lg transition shrink-0 notranslate">
          ${escapeHTML(t.copy)}
        </button>
      </div>
      ${skt ? `<p class="font-sanskrit text-xs sm:text-sm text-[#5C2A1D] font-medium whitespace-pre-line leading-relaxed bg-[#FAF0DF]/70 px-3.5 py-2.5 rounded-xl border-l-2 border-[#B45309] notranslate">${skt}</p>` : ''}
      ${tamil ? `<p class="font-tamil text-sm sm:text-base font-semibold text-stone-900 whitespace-pre-line leading-loose notranslate">${tamil}</p>` : ''}
      ${lang === 'en' && iast ? `<p class="text-xs italic text-stone-600 whitespace-pre-line notranslate">${iast}</p>` : ''}
      ${meaning ? `<p class="text-xs text-stone-600 pt-1">${meaning}</p>` : ''}
    </div>`;
}

function renderFullThaniyans() {
  const t = I18N[lang] || I18N.en;
  const items = cache.thaniyans
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => currentThaniyanCat === 'all' || (item.category || 'thaniyan') === currentThaniyanCat);

  const html = items.length
    ? items.map(({ item, idx }) => renderThaniyanCard(item, idx)).join('')
    : `<div class="p-7 text-center text-xs font-medium text-stone-500">${escapeHTML(t.noThaniyans)}</div>`;

  setHTML('full-thaniyans-list', html);
}

function renderFullLineageTree() {
  const t = I18N[lang] || I18N.en;
  const query = (document.getElementById('lineage-search')?.value || '').toLowerCase().trim();
  const eras = [
    {
      id: 'era1',
      badge: lang === 'ta' ? 'தலைமுறைகள் 01 – 08' : lang === 'hi' ? 'पीढ़ी 01 – 08' : 'Generations 01 – 08',
      title: lang === 'ta' ? 'எம்பெருமானார் & ஸ்ரீ முதலியாண்டான் காலம் (ஸ்ரீரங்கம்)' : lang === 'hi' ? 'श्री भगवद् रामानुजाचार्य एवं श्री मुदलियांडान काल (श्रीरंगम)' : 'Emperumanar & Sri Mudaliyaandan Era (Srirangam)',
      desc: lang === 'ta'
        ? 'ஸ்ரீ பகவத் ராமாநுஜரின் திருவடி சம்பந்தம் பெற்ற ஸ்ரீ முதலியாண்டான் (வாதூல கோத்ரம்) மற்றும் ஸ்ரீரங்கம் திருக்கோயில் நிர்வாகப் பொறுப்பேற்ற ஸ்ரீ கந்தாடையாண்டான் பரம்பரை.'
        : lang === 'hi'
          ? 'श्री भगवद् रामानुजाचार्य से संबंधित श्री मुदलियांडान (वाधूल गोत्र) एवं श्रीरंगम मंदिर प्रशासन संभालने वाले श्री कंधाडै आंडान की परंपरा।'
          : 'Foundational Vadhula Gothra lineage descending from Sri Mudaliyaandan (Yatiraja Paduka) and Sri Kandadai Aandan Swami in Srirangam.'
    },
    {
      id: 'era2',
      badge: lang === 'ta' ? 'தலைமுறைகள் 09 – 14' : lang === 'hi' ? 'पीढ़ी 09 – 14' : 'Generations 09 – 14',
      title: lang === 'ta' ? 'ஸ்ரீ மணவாள மாமுனிகள் & ஸ்ரீ பெரிய கோயில் கந்தாடையப்பன் காலம்' : lang === 'hi' ? 'श्री मणवाळ मामुनिगल एवं श्री कोविल कंधाडै अप्पन स्वामी काल' : 'Sri Manavala Mamunigal & Ashtadiggaja Era (Kanchipuram)',
      desc: lang === 'ta'
        ? 'ஸ்ரீ மணவாள மாமுனிகளின் அஷ்டதிக்கஜங்களான ஸ்ரீ கோவில் கந்தாடை அண்ணன் மற்றும் ஸ்ரீ பெரிய கோவில் கந்தாடை அப்பன் ஸ்வாமி (புரட்டாசி மகம்) காஞ்சிபுரத்தில் திருமாளிகை நிறுவிய காலம்.'
        : lang === 'hi'
          ? 'श्री मणवाळ मामुनिगल के अष्टदिग्गज श्री कोविल कंधाडै अण्णन एवं श्री पेरिय कोविल कंधाडै अप्पन स्वामी द्वारा कांचीपुरम तिरुमालिगै की स्थापना।'
          : 'Era of Sri Kovil Kandadai Annan Swami and Sri Periya Kovil Kandadai Appan Swami (Purattasi Magam), establishment of the Kanchipuram Thirumaligai, and Sri Shariraka Darpanam Annan Varadacharya Swami.'
    },
    {
      id: 'era3',
      badge: lang === 'ta' ? 'தலைமுறைகள் 15 – 26' : lang === 'hi' ? 'पीढ़ी 15 – 26' : 'Generations 15 – 26',
      title: lang === 'ta' ? 'காஞ்சிபுரம் ஆசார்ய பரம்பரை' : lang === 'hi' ? 'कांचीपुरम आचार्य परंपरा' : 'Kanchipuram Acharya Succession',
      desc: lang === 'ta'
        ? 'காஞ்சிபுரம் அப்பன் ஸ்வாமி திருமாளிகையில் நித்ய திருவாராதனத்தையும் சமாச்ரயண ஸம்ப்ரதாயத்தையும் வளர்த்த ஆசார்யர்கள்.'
        : lang === 'hi'
          ? 'कांचीपुरम अप्पन स्वामी तिरुमालिगै में नित्य तिरुवाराधनम एवं समाश्रयण संप्रदाय को आगे बढ़ाने वाले आचार्य।'
          : 'Successive Acharyas who preserved daily Thiruvaradhanam of Sri Kalyana Ramar and Samashrayana traditions in Kanchipuram.'
    },
    {
      id: 'era4',
      badge: lang === 'ta' ? 'தலைமுறைகள் 27 – 32' : lang === 'hi' ? 'पीढ़ी 27 – 32' : 'Generations 27 – 32',
      title: lang === 'ta' ? 'ஸ்ரீபெரும்பூதூர் திருமாளிகை & வர்த்தமான ஸ்வாமி' : lang === 'hi' ? 'श्रीपेरुम्बुदूर तिरुमालिगै एवं वर्तमान स्वामी' : 'Sriperumbudur Seat & Varthamana Acharya',
      desc: lang === 'ta'
        ? 'ஸ்ரீபெரும்பூதூர் லக்ஷ்மி பவனத்தில் எழுந்தருளியுள்ள ஆசார்யர்கள் மற்றும் தற்போதைய வர்த்தமான ஸ்வாமி ஸ்ரீ உ.வே. ப்ரணதார்த்திஹராசார்ய ஸ்வாமி.'
        : lang === 'hi'
          ? 'श्रीपेरुम्बुदूर लक्ष्मी भवनम में विराजमान आचार्य एवं वर्तमान स्वामी श्री उ.वे. प्रणतार्तिहराचार्य स्वामी।'
          : 'Modern Acharya lineage centered at Lakshmi Bhavanam, 18 North Mada Street, Sriperumbudur, down to Varthamana Acharya Sri U.Ve. Pranatharthiharacharya Swami.'
    }
  ];

  const html = eras.map(era => {
    const nodes = cache.lineage.filter(n => {
      if ((n.eraGroup || 'era3') !== era.id) return false;
      if (!query) return true;
      return `${n.name_en || ''} ${n.name_iast || ''} ${n.name_ta || ''} ${n.name_hi || ''} ${n.era_or_star || ''} ${n.sthalam || ''}`.toLowerCase().includes(query);
    });
    if (!nodes.length) return '';

    return `
      <section class="glass-panel overflow-hidden">
        <div class="heritage-header px-6 py-4">
          <span class="inline-block text-[10px] uppercase tracking-wider font-extrabold bg-[#9A3412] text-white px-2.5 py-0.5 rounded-full">${escapeHTML(era.badge)}</span>
          <h3 class="font-heritage text-base sm:text-lg font-extrabold text-[#431407] mt-1.5">${escapeHTML(era.title)}</h3>
          <p class="text-xs text-[#5C2A1D] mt-1">${escapeHTML(era.desc)}</p>
        </div>
        <div class="p-5 sm:p-6">
          <div class="relative border-l-2 border-[#D97706] ml-3.5 pl-6 space-y-4">
            ${nodes.map((n, i) => {
              const num = Number(n.gen) || (i + 1);
              const isHl = [1, 2, 10, 31, 32].includes(num);
              const name = escapeHTML(n['name_' + lang] || n.name_en || '');
              const nameIast = escapeHTML(n.name_iast || '');
              const nameTa = escapeHTML(n.name_ta || '');
              const eraOrStar = escapeHTML(n.era_or_star || '');
              const sthalam = escapeHTML(n.sthalam || '');
              const bio = escapeHTML(n['bio_' + lang] || n.bio_en || '');
              return `
                <div class="relative rounded-2xl p-4 sm:p-5 border ${isHl ? 'bg-gradient-to-br from-[#FAF0DF]/70 to-white border-[#D97706]/60 shadow-sm' : 'bg-white border-[#E5D5BC]'} transition hover:border-[#B45309]">
                  <span class="w-4 h-4 rounded-full ${isHl ? 'bg-[#9A3412] ring-4 ring-[#F4E8D4]' : 'bg-[#D97706] ring-4 ring-[#FAF0DF]'} absolute -left-[33px] top-5"></span>
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2.5">
                      <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#F4E8D4] text-[#6E2614] text-xs font-extrabold shrink-0">${String(num).padStart(2, '0')}</span>
                      <div>
                        <h4 class="font-bold text-sm sm:text-base text-[#431407]">${name}</h4>
                        ${lang === 'en' && nameIast ? `<span class="text-xs italic text-stone-500 block notranslate">${nameIast}</span>` : ''}
                        ${lang === 'en' && nameTa ? `<span class="font-tamil text-xs text-[#9A3412] block notranslate">${nameTa}</span>` : ''}
                      </div>
                    </div>
                    <div class="flex flex-wrap gap-1.5">
                      ${eraOrStar ? `<span class="text-[11px] font-bold bg-[#FAF0DF] text-[#6E2614] border border-[#E5D5BC] px-2.5 py-0.5 rounded-full">${eraOrStar}</span>` : ''}
                      ${sthalam ? `<span class="text-[11px] font-semibold bg-amber-50 text-amber-900 border border-amber-200 px-2.5 py-0.5 rounded-full">${sthalam}</span>` : ''}
                    </div>
                  </div>
                  ${bio ? `<p class="text-xs sm:text-sm text-stone-600 mt-2.5 leading-relaxed border-t border-[#F4E8D4] pt-2">${bio}</p>` : ''}
                </div>`;
            }).join('')}
          </div>
        </div>
      </section>`;
  }).join('');

  setHTML(
    'full-lineage-tree',
    html || `<div class="glass-panel p-8 text-center text-xs sm:text-sm font-medium text-stone-500">${escapeHTML(t.noLineageMatch)}</div>`
  );
}

function renderVaibhavam(customText) {
  const vaibhavamData = {
    en: {
      home: `
        <p><strong>Varthamana Acharya:</strong> Sri U.Ve. Sriperumbudur Kovil Kandadai Appan Pranatharthiharacharya Swami (Margazhi Visakam).</p>
        <p class="mt-2"><strong>Thirumaligai Seats:</strong> Lakshmi Bhavanam, 18 North Mada Street, Sriperumbudur &amp; Appan Swami Thirumaligai, Kanchipuram.</p>`,
      cards: [
        { k: 'Foundational Acharya', h: 'Sri Kovil Kandadai Appan Swami (Sri Srinivasa Desikan)', bg: 'bg-[#FFFDF9] border-[#E5D5BC]', kc: 'text-[#9A3412]', hc: 'text-[#431407]', p: 'Born in Srirangam in the Vadhula Gothra lineage of Sri Mudaliyaandan as the younger brother of Sri Kovil Kandadai Annan Swami, <strong>Sri Kovil Kandadai Appan Swami</strong> (<strong>Purattasi Magam</strong>) was cherished by <strong>Sri Manavala Mamunigal</strong> for his exemplary <em>charama parva nishthai</em> and composed <em>Varavaramuni Vaibhava Vijayam</em>.' },
        { k: 'Thiruvaradhana Perumal', h: 'Sri Kalyana Ramar & Nithya Thiruvaradhanam', bg: 'bg-[#FFFDF9] border-[#E5D5BC]', kc: 'text-[#B45309]', hc: 'text-[#431407]', p: 'At the Kanchipuram Appan Swami Thirumaligai, the <em>Thiruvaradhana</em> deities originally worshipped by Sri Erumbiyappa Swami—<strong>Sri Kalyana Ramar</strong> with Thayar, Sri Lakshmanan, and Sri Thiruvadi—are worshipped daily, with <em>Thirukalyanam</em> celebrated every Purattasi Magam.' },
        { k: 'Present Acharya & Seat', h: 'Sriperumbudur Thirumaligai (Lakshmi Bhavanam)', bg: 'bg-[#FAF0DF]/60 border-[#E5D5BC]', kc: 'text-[#14532D]', hc: 'text-[#431407]', p: 'Presided over by the 32nd Acharya in the Thirumudi Vargam, <strong>Sri U.Ve. Sriperumbudur Kovil Kandadai Appan Pranatharthiharacharya Swami</strong> (Margazhi Visakam), at <strong>Lakshmi Bhavanam, 18 North Mada Street, Sriperumbudur</strong>.' },
        { k: 'Sampradaya Observances', h: 'Key Annual Thirunakshatrams', bg: 'bg-[#FFFDF9] border-[#E5D5BC]', kc: 'text-[#7F1D1D]', hc: 'text-[#431407]', p: '• <strong>Purattasi Magam:</strong> Sri Periya Kovil Kandadai Appan Swami<br/>• <strong>Aippasi Moolam:</strong> Sri Manavala Mamunigal<br/>• <strong>Margazhi Moolam:</strong> Sri U.Ve. Appan Ramanujacharya Swami<br/>• <strong>Margazhi Visakam:</strong> Varthamana Acharya<br/>• <strong>Chithirai Punarpoosam &amp; Thiruvadirai:</strong> Sri Mudaliyaandan &amp; Emperumanar' }
      ]
    },
    ta: {
      home: `
        <p><strong>வர்த்தமான ஸ்வாமி:</strong> ஸ்ரீ உ.வே. ஸ்ரீபெரும்பூதூர் கோயில் கந்தாடை அப்பன் ப்ரணதார்த்திஹராசார்ய ஸ்வாமி (திருநட்சத்திரம்: மார்கழி விசாகம்).</p>
        <p class="mt-2"><strong>திருமாளிகை இருப்பிடம்:</strong> லக்ஷ்மி பவனம், 18 வடக்குமாட வீதி, ஸ்ரீபெரும்பூதூர் &amp; காஞ்சிபுரம் அப்பன் ஸ்வாமி திருமாளிகை.</p>`,
      cards: [
        { k: 'மூல ஆசார்யர்', h: 'ஸ்ரீ கோயில் கந்தாடை அப்பன் ஸ்வாமி', bg: 'bg-[#FFFDF9] border-[#E5D5BC]', kc: 'text-[#9A3412]', hc: 'text-[#431407]', p: 'ஸ்ரீ முதலியாண்டான் திருவம்சத்தில் (வாதூல கோத்ரம்) ஸ்ரீரங்கத்தில் அவதரித்த <strong>ஸ்ரீ கோயில் கந்தாடை அப்பன் ஸ்வாமி</strong> (<strong>புரட்டாசி மகம்</strong>), ஸ்ரீ மணவாள மாமுனிகளின் அபிமான சிஷ்யராகவும், <em>வரவரமுனி வைபவ விஜயம்</em> அருளிய ஆசார்யராகவும் போற்றப்படுகிறார்.' },
        { k: 'திருவாராதனப் பெருமாள்', h: 'ஸ்ரீ கல்யாண ராமர் & நித்ய திருவாராதனம்', bg: 'bg-[#FFFDF9] border-[#E5D5BC]', kc: 'text-[#B45309]', hc: 'text-[#431407]', p: 'காஞ்சிபுரம் அப்பன் ஸ்வாமி திருமாளிகையில் ஸ்ரீ எறும்பியப்பா ஸ்வாமி ஆராதித்த <strong>ஸ்ரீ கல்யாண ராமர்</strong>, சீதா பிராட்டி, லக்ஷ்மணன் மற்றும் திருவடி ஆகிய திருவாராதன மூர்த்திகளுக்கு நித்ய ஆராதனையும், ஒவ்வொரு புரட்டாசி மகத்திலும் திருக்கல்யாண உற்சவமும் நடைபெறுகிறது.' },
        { k: 'வர்த்தமான ஸ்வாமி & இருப்பிடம்', h: 'ஸ்ரீபெரும்பூதூர் திருமாளிகை (லக்ஷ்மி பவனம்)', bg: 'bg-[#FAF0DF]/60 border-[#E5D5BC]', kc: 'text-[#14532D]', hc: 'text-[#431407]', p: 'திருமுடிவர்க்கத்தின் 32-வது ஆசார்யரான <strong>ஸ்ரீ உ.வே. ஸ்ரீபெரும்பூதூர் கோயில் கந்தாடை அப்பன் ப்ரணதார்த்திஹராசார்ய ஸ்வாமி</strong> (மார்கழி விசாகம்) <strong>லக்ஷ்மி பவனம், 18 வடக்குமாட வீதி, ஸ்ரீபெரும்பூதூரில்</strong> எழுந்தருளியுள்ளார்.' },
        { k: 'முக்கிய திருநட்சத்திரங்கள்', h: 'வருடாந்திர திருநட்சத்திர உற்சவங்கள்', bg: 'bg-[#FFFDF9] border-[#E5D5BC]', kc: 'text-[#7F1D1D]', hc: 'text-[#431407]', p: '• <strong>புரட்டாசி மகம்:</strong> ஸ்ரீ பெரிய கோயில் கந்தாடை அப்பன் ஸ்வாமி<br/>• <strong>ஐப்பசி மூலம்:</strong> ஸ்ரீ மணவாள மாமுனிகள்<br/>• <strong>மார்கழி மூலம்:</strong> ஸ்ரீ உ.வே. அப்பன் ராமானுஜாசாரியர் ஸ்வாமி<br/>• <strong>மார்கழி விசாகம்:</strong> வர்த்தமான ஸ்வாமி<br/>• <strong>சித்திரை புனர்பூசம் &amp; திருவாதிரை:</strong> ஸ்ரீ முதலியாண்டான் &amp; எம்பெருமானார்' }
      ]
    },
    hi: {
      home: `
        <p><strong>वर्तमान स्वामी:</strong> श्री उ.वे. श्रीपेरुम्बुदूर कोविल कंधाडै अप्पन प्रणतार्तिहराचार्य स्वामी (मार्गशीर्ष विशाखा)।</p>
        <p class="mt-2"><strong>तिरुमालिगै स्थान:</strong> लक्ष्मी भवनम, 18 उत्तर माड वीथी, श्रीपेरुम्बुदूर एवं कांचीपुरम।</p>`,
      cards: [
        { k: 'मूल आचार्य', h: 'श्री कोविल कंधाडै अप्पन स्वामी', bg: 'bg-[#FFFDF9] border-[#E5D5BC]', kc: 'text-[#9A3412]', hc: 'text-[#431407]', p: 'श्री मुदलियांडान की वाधूल गोत्र परंपरा में श्रीरंगम में अवतरित <strong>श्री कोविल कंधाडै अप्पन स्वामी</strong> (<strong>पुरट्टासि मघम</strong>) श्री मणवाळ मामुनिगल के प्रिय शिष्य तथा <em>वरवरमुनि वैभव विजयम</em> के रचयिता हैं।' },
        { k: 'तिरुवाराधन पेरुमाळ', h: 'श्री कल्याण रामर एवं नित्य तिरुवाराधनम', bg: 'bg-[#FFFDF9] border-[#E5D5BC]', kc: 'text-[#B45309]', hc: 'text-[#431407]', p: 'कांचीपुरम अप्पन स्वामी तिरुमालिगै में श्री एरुम्बियप्पा स्वामी द्वारा आराधित <strong>श्री कल्याण रामर</strong>, सीता देवी, लक्ष्मण एवं हनुमान जी की नित्य पूजा होती है तथा प्रतिवर्ष पुरट्टासि मघम में तिरुकल्याण उत्सव मनाया जाता है।' },
        { k: 'वर्तमान आचार्य एवं स्थान', h: 'श्रीपेरुम्बुदूर तिरुमालिगै (लक्ष्मी भवनम)', bg: 'bg-[#FAF0DF]/60 border-[#E5D5BC]', kc: 'text-[#14532D]', hc: 'text-[#431407]', p: 'तिरुमुडिवर्गम के 32वें एवं वर्तमान आचार्य <strong>श्री उ.वे. श्रीपेरुम्बुदूर कोविल कंधाडै अप्पन प्रणतार्तिहराचार्य स्वामी</strong> (मार्गशीर्ष विशाखा) <strong>लक्ष्मी भवनम, 18 उत्तर माड वीथी, श्रीपेरुम्बुदूर</strong> में विराजमान हैं।' },
        { k: 'प्रमुख तिरुनक्षत्र', h: 'वार्षिक आचार्य उत्सव', bg: 'bg-[#FFFDF9] border-[#E5D5BC]', kc: 'text-[#7F1D1D]', hc: 'text-[#431407]', p: '• <strong>पुरट्टासि मघम:</strong> श्री पेरिय कोविल कंधाडै अप्पन स्वामी<br/>• <strong>ऐप्पसि मूलम:</strong> श्री मणवाळ मामुनिगल<br/>• <strong>मार्गशीर्ष मूलम:</strong> श्री उ.वे. अप्पन रामानुजाचार्य स्वामी<br/>• <strong>मार्गशीर्ष विशाखा:</strong> वर्तमान स्वामी<br/>• <strong>चित्तिरै पुनर्वसु एवं आर्द्रा:</strong> श्री मुदलियांडान एवं एम्पेरुमानार' }
      ]
    }
  };

  const data = vaibhavamData[lang] || vaibhavamData.en;
  const safeCustom = escapeHTML(customText || '');
  setHTML('home-vaibhavam-body', data.home);
  setHTML('full-vaibhavam-content', `
    <div class="grid sm:grid-cols-2 gap-5">
      ${data.cards.map(c => `
        <div class="${c.bg} border rounded-2xl p-5 space-y-2">
          <span class="text-[10px] uppercase tracking-wider font-extrabold ${c.kc}">${c.k}</span>
          <h3 class="font-heritage text-base font-bold ${c.hc}">${c.h}</h3>
          <p class="text-xs sm:text-sm text-stone-700 leading-relaxed">${c.p}</p>
        </div>`).join('')}
    </div>
    ${safeCustom ? `<div class="pt-5 border-t border-[#E5D5BC] whitespace-pre-line font-editorial text-base text-stone-800">${safeCustom}</div>` : ''}
  `);
}

function renderAll() {
  const t = I18N[lang] || I18N.en;

  const evHtml = cache.events.length
    ? cache.events.map((e, i) => renderEventCard(e, i)).join('')
    : `<div class="p-7 text-center text-xs font-medium text-stone-500">${escapeHTML(t.noEvents)}</div>`;

  setHTML('home-events-list', cache.events.length
    ? cache.events.slice(0, 3).map((e, i) => renderEventCard(e, i)).join('')
    : evHtml);
  setHTML('full-events-list', evHtml);

  setHTML('home-thaniyans-list', cache.thaniyans.slice(0, 3).map((item, i) => renderThaniyanCard(item, i)).join(''));
  renderFullThaniyans();

  const highlights = cache.lineage.filter(n => [1, 2, 10, 31, 32].includes(Number(n.gen)));
  setHTML('home-lineage-preview', highlights.map(n => `
    <div onclick="switchView('lineage')" class="cursor-pointer p-4 hover:bg-[#FAF0DF]/60 transition">
      <div class="flex items-start justify-between gap-2">
        <div>
          <h3 class="font-bold text-xs sm:text-sm text-[#431407]">
            <span class="inline-block bg-[#F4E8D4] text-[#6E2614] px-1.5 py-0.5 rounded text-[10px] mr-1.5">${String(n.gen).padStart(2, '0')}</span>
            ${escapeHTML(n['name_' + lang] || n.name_en || '')}
          </h3>
          ${lang === 'en' && n.name_iast ? `<p class="text-[11px] italic text-stone-500 mt-0.5 pl-7 notranslate">${escapeHTML(n.name_iast)}</p>` : ''}
          <p class="text-[11px] text-stone-500 mt-0.5 pl-7">${escapeHTML(n.era_or_star || '')}</p>
        </div>
        <span class="text-xs text-[#9A3412] font-bold">→</span>
      </div>
    </div>`).join(''));

  renderFullLineageTree();

  const hist = cache.content.find(c => c.section_key === 'history');
  const customText = hist ? (hist['body_' + lang] || hist.body_en || '') : '';
  renderVaibhavam(customText);
}

function normalizeLineageRow(n, idx) {
  const gen = Number(n.gen ?? n.sort_order ?? (idx + 1)) || (idx + 1);
  const eraGroup = n.eraGroup || n.era_group || (
    gen <= 8 ? 'era1' : gen <= 14 ? 'era2' : gen <= 26 ? 'era3' : 'era4'
  );
  const fallback = DEFAULT_LINEAGE.find(d => d.gen === gen);
  return {
    ...n,
    gen,
    eraGroup,
    name_iast: n.name_iast || (fallback ? fallback.name_iast : '')
  };
}

async function initApp() {
  try {
    const savedTz = localStorage.getItem('preferredTz');
    if (savedTz) selectedTz = resolveTimeZone(savedTz);
  } catch {}
  updateTzButtonUI();
  renderTzMenu();

  const activeGoog = getGoogTransTarget();
  let preferred = 'en';
  try {
    preferred = sessionStorage.getItem('preferredLang') || 'en';
    sessionStorage.removeItem('preferredLang');
  } catch {}

  if (activeGoog) {
    externalLang = activeGoog;
    setLang('en', { skipReload: true });
    const fontClasses = { en: '', ta: 'font-tamil', hi: 'font-sanskrit' };
    ['en', 'ta', 'hi'].forEach(c => {
      const b = document.getElementById('btn-' + c);
      if (b) {
        b.className = `px-3 py-1.5 rounded-lg text-[#6E2614] hover:text-[#261E1B] transition cursor-pointer ${fontClasses[c]}`.trim();
      }
    });
  } else {
    setLang(preferred, { skipReload: true });
  }

  renderLangMenu();

  if (!panchangTimer) {
    panchangTimer = setInterval(() => renderPanchangam(false), 60000);
  }

  document.addEventListener('click', (e) => {
    const langWrap = document.getElementById('lang-dropdown-wrap');
    if (langWrap && !langWrap.contains(e.target)) {
      toggleMoreLangs(false);
    }
    const tzWrap = document.getElementById('tz-dropdown-wrap');
    if (tzWrap && !tzWrap.contains(e.target)) {
      toggleTzMenu(false);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleMoreLangs(false);
      toggleTzMenu(false);
    }
  });

  const client = (typeof sb !== 'undefined' && sb) ? sb : window.sb;
  if (!client) return;

  try {
    const [ev, th, ln, ct] = await Promise.all([
      client.from('events').select('*').order('is_pinned', { ascending: false }).order('event_date', { ascending: false }),
      client.from('thaniyans').select('*').order('sort_order', { ascending: true }),
      client.from('parampara_nodes').select('*').order('sort_order', { ascending: true }),
      client.from('site_content').select('*')
    ]);

    [
      ['events', ev.error],
      ['thaniyans', th.error],
      ['parampara_nodes', ln.error],
      ['site_content', ct.error]
    ].forEach(([table, err]) => {
      if (err) console.error(`Supabase ${table} query error:`, err);
    });

    if (Array.isArray(ev.data)) cache.events = ev.data;
    if (Array.isArray(th.data) && th.data.length) cache.thaniyans = th.data;
    if (Array.isArray(ln.data) && ln.data.length > 5) {
      cache.lineage = ln.data.map(normalizeLineageRow);
    }
    if (Array.isArray(ct.data)) cache.content = ct.data;

    renderAll();
  } catch (err) {
    console.warn('Supabase sync pending:', err);
  }
}

window.switchView = switchView;
window.setLang = setLang;
window.nextVerse = nextVerse;
window.toggleMoreLangs = toggleMoreLangs;
window.toggleTranslate = toggleMoreLangs;
window.renderLangMenu = renderLangMenu;
window.selectExternalLanguage = selectExternalLanguage;
window.resetExternalTranslation = resetExternalTranslation;
window.toggleTzMenu = toggleTzMenu;
window.renderTzMenu = renderTzMenu;
window.selectTimeZone = selectTimeZone;
window.setThaniyanCat = setThaniyanCat;
window.filterThaniyans = setThaniyanCat;
window.renderPanchangam = renderPanchangam;
window.computePanchangam = renderPanchangam;
window.updatePanchangam = renderPanchangam;
window.renderFullLineageTree = renderFullLineageTree;
window.copyThaniyan = copyThaniyan;
window.shareEvent = shareEvent;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
