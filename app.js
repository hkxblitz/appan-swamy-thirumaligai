let lang = 'en';
let verseIdx = 0;

function filterDashboard(section) {
  const sections = ['events', 'thaniyans', 'lineage', 'vaibhavam'];
  sections.forEach(s => {
    const el = document.getElementById('sec-' + s);
    if (el) el.classList.toggle('hidden', section !== 'all' && section !== s);
  });

  document.querySelectorAll('.dash-tab').forEach(btn => {
    btn.classList.remove('ring-2', 'ring-offset-1', 'ring-[#9A3412]');
  });
  const activeBtn = document.getElementById('tab-' + section);
  if (activeBtn) activeBtn.classList.add('ring-2', 'ring-offset-1', 'ring-[#9A3412]');
}

function computePanchangam(dateObj) {
  const jd = (dateObj.getTime() / 86400000) + 2440587.5;
  const d = jd - 2451545.0;

  const g = (357.529 + 0.98560028 * d) * Math.PI / 180;
  const q = 280.459 + 0.98564736 * d;
  const sunTrop = (q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) % 360;

  const lM = 218.316 + 13.176396 * d;
  const mM = (134.963 + 13.064993 * d) * Math.PI / 180;
  const fM = (93.272 + 13.229350 * d) * Math.PI / 180;
  const a1 = (lM - q) * Math.PI / 180;
  const moonTrop = (
    lM +
    6.289 * Math.sin(mM) -
    1.274 * Math.sin(mM - 2 * a1) +
    0.658 * Math.sin(2 * a1) -
    0.186 * Math.sin(g) -
    0.114 * Math.sin(2 * fM)
  ) % 360;

  const ayanamsa = 24.22;
  const sunSid = (sunTrop - ayanamsa + 720) % 360;
  const moonSid = (moonTrop - ayanamsa + 720) % 360;

  const diff = (moonSid - sunSid + 360) % 360;
  const tithiNum = Math.floor(diff / 12) + 1;
  const nakNum = Math.floor(moonSid / (360 / 27));
  const masaNum = Math.floor(sunSid / 30);

  const MASAS_EN = ['Chithirai', 'Vaikasi', 'Aani', 'Aadi', 'Avani', 'Purattasi', 'Aippasi', 'Karthigai', 'Margazhi', 'Thai', 'Maasi', 'Panguni'];
  const MASAS_TA = ['சித்திரை', 'வைகாசி', 'ஆனி', 'ஆடி', 'ஆவணி', 'புரட்டாசி', 'ஐப்பசி', 'கார்த்திகை', 'மார்கழி', 'தை', 'மாசி', 'பங்குனி'];

  const TITHIS_EN = ['Prathamai', 'Dwitiyai', 'Tritiyai', 'Chaturthi', 'Panchami', 'Shashti', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Pournami',
                     'Prathamai', 'Dwitiyai', 'Tritiyai', 'Chaturthi', 'Panchami', 'Shashti', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Amavasya'];
  const TITHIS_TA = ['பிரதமை', 'துவிதியை', 'திருதியை', 'சதுர்த்தி', 'பஞ்சமி', 'சஷ்டி', 'சப்தமி', 'அஷ்டமி', 'நவமி', 'தசமி', 'ஏகாதசி', 'துவாதசி', 'திரயோதசி', 'சதுர்த்தசி', 'பௌர்ணமி',
                     'பிரதமை', 'துவிதியை', 'திருதியை', 'சதுர்த்தி', 'பஞ்சமி', 'சஷ்டி', 'சப்தமி', 'அஷ்டமி', 'நவமி', 'தசமி', 'ஏகாதசி', 'துவாதசி', 'திரயோதசி', 'சதுர்த்தசி', 'அமாவாசை'];

  const NAKS_EN = ['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashirsham', 'Thiruvadirai', 'Punarpoosam', 'Poosam', 'Ayilyam', 'Magam', 'Pooram', 'Uthiram', 'Hastham', 'Chithirai', 'Swathi', 'Visakam', 'Anusham', 'Kettai', 'Moolam', 'Pooradam', 'Uthiradam', 'Thiruvonam', 'Avittam', 'Sathayam', 'Poorattathi', 'Uthirattathi', 'Revathi'];
  const NAKS_TA = ['அஸ்வினி', 'பரணி', 'கார்த்திகை', 'ரோகிணி', 'மிருகசீரிஷம்', 'திருவாதிரை', 'புனர்பூசம்', 'பூசம்', 'ஆயில்யம்', 'மகம்', 'பூரம்', 'உத்திரம்', 'ஹஸ்தம்', 'சித்திரை', 'சுவாதி', 'விசாகம்', 'அனுஷம்', 'கேட்டை', 'மூலம்', 'பூராடம்', 'உத்திராடம்', 'திருவோணம்', 'அவிட்டம்', 'சதயம்', 'பூரட்டாதி', 'உத்திரட்டாதி', 'ரேவதி'];

  const RAHU_TIMES = [
    '4:30 PM – 6:00 PM', '7:30 AM – 9:00 AM', '3:00 PM – 4:30 PM',
    '12:00 PM – 1:30 PM', '1:30 PM – 3:00 PM', '10:30 AM – 12:00 PM', '9:00 AM – 10:30 AM'
  ];

  const isShukla = tithiNum <= 15;
  return {
    masa: lang === 'ta' ? MASAS_TA[masaNum] : MASAS_EN[masaNum],
    paksha: lang === 'ta' ? (isShukla ? 'சுக்ல பக்ஷம்' : 'கிருஷ்ண பக்ஷம்') : (isShukla ? 'Shukla Paksham' : 'Krishna Paksham'),
    tithi: lang === 'ta' ? TITHIS_TA[tithiNum - 1] : TITHIS_EN[tithiNum - 1],
    nakshatra: lang === 'ta' ? NAKS_TA[nakNum] : NAKS_EN[nakNum],
    rahu: RAHU_TIMES[dateObj.getDay()]
  };
}

function renderPanchangam() {
  const now = new Date();
  document.getElementById('panchang-gregorian').textContent = now.toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric'
  });
  const p = computePanchangam(now);
  document.getElementById('val-masa').textContent = p.masa;
  document.getElementById('val-paksha').textContent = p.paksha;
  document.getElementById('val-tithi').textContent = p.tithi;
  document.getElementById('val-nakshatra').textContent = p.nakshatra;
  document.getElementById('val-rahu').textContent = p.rahu;
}

const DEFAULT_THANIYANS = [
  {
    title: 'Kovil Kandhadai Appan Thaniyan',
    sanskrit_text: 'वरदगुरु चरणं वरवरमुनिवर्य घनकृपा पात्रम् ।\nप्रवरगुण रत्न जलधिं प्रणमामि श्रीनिवास गुरुवर्यम् ॥',
    tamil_text: 'வரதகுரு சரணம் வரவரமுநிவர்ய கநக்ருபா பாத்ரம் |\nப்ரவரகுண ரத்ந ஜலதிம் ப்ரணமாமி ஸ்ரீநிவாஸ குருவர்யம் ||',
    english_iast: 'Varadhaguru charaṇaṁ varavaramunivarya ghanakṛpā pātram |\nPravaraguṇa ratna jaladhiṁ praṇamāmi śrīnivāsa guruvaryam ||',
    meaning: 'I prostrate before Sri Srinivasa Guru (Kovil Kandhadai Appan), who takes refuge at the feet of Varadaguru, is the recipient of Sri Manavala Mamunigal’s abundant grace, and is an ocean of noble virtues.'
  },
  {
    title: 'Sri Manavala Mamunigal Thaniyan',
    sanskrit_text: 'श्रीशैलॆश दयापात्रं धीभक्त्यादि गुणार्णवम् ।\nयतीन्द्र प्रवणं वन्दे रम्यजामातरं मुनिम् ॥',
    tamil_text: 'ஸ்ரீசைலேச தயாபாத்ரம் தீபக்த்யாதி குணார்ணவம் |\nயதீந்த்ர ப்ரவணம் வந்தே ரம்யஜாமாதரம் முநிம் ||',
    english_iast: 'Śrīśaileśa dayāpātraṁ dhībhaktyādi guṇārṇavam |\nYatīndra pravaṇaṁ vande ramyajāmātaraṁ munim ||',
    meaning: 'I salute Sri Manavala Mamunigal, the ocean of knowledge and devotion, blessed by Thiruvaymozhi Pillai and deeply devoted to Bhagavad Ramanuja.'
  },
  {
    title: 'Mudaliandan (Yatiraja Paduka) Thaniyan',
    sanskrit_text: 'पादुके यतिराजस्य कथयन्ति यदाख्यया ।\nतस्य दाशरथेः पादौ शिरसा धारयाम्यहम् ॥',
    tamil_text: 'பாதுகே யதிராஜஸ்ய கதயந்தி யதாக்யயா |\nதஸ்ய தாசரதே: பாதௌ சிரஸா தாரயாம்யஹம் ||',
    english_iast: 'Pāduke yatirājasya kathayanti yadākhyayā |\nTasya dāśaratheḥ pādau śirasā dhārayāmyaham ||',
    meaning: 'I bear on my head the sacred feet of Mudaliandan (Dasarathi), whose very name signifies the sacred Padukas of Sri Ramanuja.'
  }
];

const DEFAULT_LINEAGE = [
  { id: '1', name_en: 'Sri Bhagavad Ramanuja', name_ta: 'ஸ்ரீ பகவத் ராமாநுஜர்', era_or_star: '1017–1137 CE • Chithirai Thiruvadirai', bio_en: 'Foundational Acharya of Vishishtadvaita Sri Vaishnavism.' },
  { id: '2', name_en: 'Mudaliandan (Dasarathi)', name_ta: 'முதலியாண்டான் (தாசரதி)', era_or_star: 'Chithirai Punarpoosam • Vadhula Gothram', bio_en: 'Nephew and foremost disciple of Sri Ramanuja, revered as Yatiraja Paduka; ancestral progenitor of the Kandhadai lineage.' },
  { id: '3', name_en: 'Kovil Kandhadai Andan', name_ta: 'கோவில் கந்தாடை ஆண்டான்', era_or_star: 'Srirangam', bio_en: 'Son of Mudaliandan, entrusted by Ramanuja with Srirangam temple administration ("Kovil").' },
  { id: '4', name_en: 'Kovil Kandhadai Annan', name_ta: 'கோவில் கந்தாடை அண்ணன்', era_or_star: 'Purattasi Pooradam', bio_en: 'Elder brother of Appan Swamy and foremost among the Ashtadiggajas of Sri Manavala Mamunigal.' },
  { id: '5', name_en: 'Kovil Kandhadai Appan (Srinivasa Guru)', name_ta: 'கோவில் கந்தாடை அப்பன்', era_or_star: 'Purattasi Magam • Avatharam: Srirangam', bio_en: 'Cherished disciple of Sri Manavala Mamunigal, established in charama parva nishthai, author of Varavaramuni Vaibhava Vijayam, and founder of the Kanchipuram Appan Swamy Thirumaligai.' }
];

let cache = { events: [], thaniyans: DEFAULT_THANIYANS, lineage: DEFAULT_LINEAGE, content: [] };

const SACRED_VERSES = [
  {
    sanskrit: 'पार्श्वतः पाणिपद्माभ्यां परिगृह्य भवत्प्रियौ । विन्यस्यन्तं शनैरङ्घ्री मृदुलौ मेदिनीतले ॥',
    tamil: 'பார்ச்வத: பாணிபத்மாப்யாம் பரிக்ருஹ்ய பவத்ப்ரியௌ | விந்யஸ்யந்தம் சநைர் அங்க்ரீ ம்ருதுலௌ மேதிநீதலே ||',
    meaning_en: 'From Varavaramuni Dinacharyai — describing Kovil Kandhadai Appan gently holding and guiding Sri Manavala Mamunigal’s tender lotus feet.',
    meaning_ta: 'வரவரமுனி தினசர்யை — ஸ்ரீ மணவாள மாமுனிகளின் திருவடிகளை கோவில் கந்தாடை அப்பன் தன் திருக்கரங்களால் தாங்கி நடத்திச் செல்லும் வைபவம்.'
  },
  {
    sanskrit: 'वरदगुरु चरणं वरवरमुनिवर्य घनकृपा पात्रम् । प्रवरगुण रत्न जलधिं प्रणमामि श्रीनिवास गुरुवर्यम् ॥',
    tamil: 'வரதகுரு சரணம் வரவரமுநிவர்ய கநக்ருபா பாத்ரம் | ப்ரவரகுண ரத்ந ஜலதிம் ப்ரணமாமி ஸ்ரீநிவாஸ குருவர்யம் ||',
    meaning_en: 'Thaniyan of Sri Kovil Kandhadai Appan (Srinivasa Guru), recipient of Sri Manavala Mamunigal’s abundant grace.',
    meaning_ta: 'ஸ்ரீ மணவாள மாமுனிகளின் கிருபைக்குப் பாத்திரமான கோவில் கந்தாடை அப்பன் தனியன்.'
  },
  {
    sanskrit: 'श्रीशैलॆश दयापात्रं धीभक्त्यादि गुणार्णवम् । यतीन्द्र प्रवणं वन्दे रम्यजामातरं मुनिम् ॥',
    tamil: 'ஸ்ரீசைலேச தயாபாத்ரம் தீபக்த்யாதி குணார்ணவம் | யதீந்த்ர ப்ரவணம் வந்தே ரம்யஜாமாதரம் முநிம் ||',
    meaning_en: 'Thaniyan of Sri Manavala Mamunigal, Acharya of the Ashtadiggajas.',
    meaning_ta: 'அஷ்டதிக்கஜங்களின் ஆசார்யரான ஸ்ரீ மணவாள மாமுனிகள் தனியன்.'
  }
];

const UI_TEXT = {
  en: {
    topDisclaimer: 'Shishya Community Archive • Not an Official Thirumaligai Website',
    navTitle: 'Kovil Kandhadai Appan Thirumaligai',
    lblMasa: 'Tamil Month',
    lblTithi: "Today's Tithi",
    lblNakshatra: 'Nakshatram',
    lblLineageKpi: 'Guru Parampara',
    lblRahu: 'Rahu Kalam',
    tabAll: 'Dashboard Overview',
    tabEvents: 'Sancharam & Notices',
    tabThaniyans: 'Thaniyans',
    tabLineage: 'Guru Parampara',
    tabVaibhavam: 'Thirumaligai Vaibhavam',
    secEvents: 'Sancharam & Announcements',
    secThaniyan: 'Acharya Thaniyans & Stotras',
    secLineage: 'Guru Parampara',
    secHistory: 'Kovil Kandhadai Appan & Thirumaligai Vaibhavam',
    noEvents: 'No upcoming sancharam announcements posted yet.',
    copy: 'Copy',
    copied: 'Copied',
    share: 'Share ↗',
    footerDisclaimer: 'Disclaimer: This is a community-maintained shishya archive and information portal created to organize publicly shared announcements and Thaniyans. It is not an official website of the Thirumaligai.'
  },
  ta: {
    topDisclaimer: 'சிஷ்யர்களின் தகவல் தளம் • அதிகாரப்பூர்வ இணையதளம் அல்ல',
    navTitle: 'கோவில் கந்தாடை அப்பன் திருமாளிகை',
    lblMasa: 'தமிழ் மாதம்',
    lblTithi: 'இன்றைய திதி',
    lblNakshatra: 'நட்சத்திரம்',
    lblLineageKpi: 'குரு பரம்பரை',
    lblRahu: 'ராகு காலம்',
    tabAll: 'அனைத்துப் பிரிவுகள்',
    tabEvents: 'சஞ்சாரம் & அறிவிப்புகள்',
    tabThaniyans: 'தனியன்கள்',
    tabLineage: 'குரு பரம்பரை',
    tabVaibhavam: 'திருமாளிகை வைபவம்',
    secEvents: 'சஞ்சாரம் & முக்கிய அறிவிப்புகள்',
    secThaniyan: 'ஆசார்ய தனியன்கள் & ஸ்தோத்திரங்கள்',
    secLineage: 'குரு பரம்பரை',
    secHistory: 'கோவில் கந்தாடை அப்பன் & திருமாளிகை வைபவம்',
    noEvents: 'தற்போது புதிய சஞ்சார அறிவிப்புகள் எதுவும் பதிவிடப்படவில்லை.',
    copy: 'நகலெடு',
    copied: 'நகலெடுக்கப்பட்டது',
    share: 'பகிர் ↗',
    footerDisclaimer: 'குறிப்பு: இது சிஷ்யர்களின் பயன்பாட்டிற்காக உருவாக்கப்பட்ட தகவல் மற்றும் தனியன் தொகுப்புத் தளமாகும். திருமாளிகையின் அதிகாரப்பூர்வ இணையதளம் அல்ல.'
  }
};

function renderVerse() {
  const box = document.getElementById('verse-box');
  if (!box) return;
  box.style.opacity = '0.25';
  setTimeout(() => {
    const v = SACRED_VERSES[verseIdx];
    document.getElementById('daily-sanskrit').textContent = v.sanskrit;
    document.getElementById('daily-tamil').textContent = v.tamil;
    document.getElementById('daily-meaning').textContent = lang === 'ta' ? v.meaning_ta : v.meaning_en;
    box.style.opacity = '1';
  }, 150);
}

function nextVerse() {
  verseIdx = (verseIdx + 1) % SACRED_VERSES.length;
  renderVerse();
}

function setLang(newLang) {
  lang = newLang;
  document.getElementById('btn-en').className = lang === 'en'
    ? 'px-3 py-1.5 rounded-lg bg-[#9A3412] text-white shadow-sm transition cursor-pointer'
    : 'px-3 py-1.5 rounded-lg text-[#6E2614] hover:text-[#261E1B] transition cursor-pointer';
  document.getElementById('btn-ta').className = lang === 'ta'
    ? 'px-3 py-1.5 rounded-lg bg-[#9A3412] text-white shadow-sm transition font-tamil cursor-pointer'
    : 'px-3 py-1.5 rounded-lg text-[#6E2614] hover:text-[#261E1B] transition font-tamil cursor-pointer';

  const t = UI_TEXT[lang];
  document.getElementById('top-disclaimer').textContent = t.topDisclaimer;
  document.getElementById('nav-title').textContent = t.navTitle;
  document.getElementById('lbl-masa').textContent = t.lblMasa;
  document.getElementById('lbl-tithi').textContent = t.lblTithi;
  document.getElementById('lbl-nakshatra').textContent = t.lblNakshatra;
  document.getElementById('lbl-lineage-kpi').textContent = t.lblLineageKpi;
  document.getElementById('lbl-rahu').textContent = t.lblRahu;
  document.getElementById('tab-all').textContent = t.tabAll;
  document.getElementById('tab-events').textContent = t.tabEvents;
  document.getElementById('tab-thaniyans').textContent = t.tabThaniyans;
  document.getElementById('tab-lineage').textContent = t.tabLineage;
  document.getElementById('tab-vaibhavam').textContent = t.tabVaibhavam;
  document.getElementById('sec-events-title').textContent = t.secEvents;
  document.getElementById('sec-thaniyan-title').textContent = t.secThaniyan;
  document.getElementById('sec-lineage-title').textContent = t.secLineage;
  document.getElementById('sec-vaibhavam-title').textContent = t.secHistory;
  document.getElementById('footer-disclaimer').textContent = t.footerDisclaimer;

  renderPanchangam();
  renderVerse();
  renderAll();
}

function copyText(text, btn) {
  navigator.clipboard.writeText(text);
  const t = UI_TEXT[lang];
  btn.textContent = t.copied;
  setTimeout(() => btn.textContent = t.copy, 1400);
}

function shareWhatsApp(title, meta) {
  const msg = `*${title}*\n${meta}\n\n${window.location.origin}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
}

function toggleNode(idx) {
  const el = document.getElementById('bio-' + idx);
  if (el) el.classList.toggle('hidden');
}

function renderAll() {
  const t = UI_TEXT[lang];

  const evBox = document.getElementById('events-list');
  document.getElementById('event-count').textContent = `${cache.events.length} Updates`;
  if (!cache.events.length) {
    evBox.innerHTML = `<div class="p-7 text-center text-xs font-medium text-stone-500">${t.noEvents}</div>`;
  } else {
    evBox.innerHTML = cache.events.map(e => {
      const title = (lang === 'ta' && e.title_ta) ? e.title_ta : e.title_en;
      const desc = (lang === 'ta' && e.description_ta) ? e.description_ta : (e.description_en || '');
      return `
      <article class="p-5 hover:bg-[#FFFDF9] transition ${e.is_pinned ? 'bg-[#FFF7ED]/70 border-l-4 border-l-[#EA580C]' : ''}">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <div class="flex items-center gap-2 text-xs">
            ${e.event_date ? `<span class="bg-[#FFEDD5] text-[#9A3412] font-bold px-2.5 py-0.5 rounded-md">${e.event_date}</span>` : ''}
            ${e.location ? `<span class="text-[#C2410C] font-semibold">• ${e.location}</span>` : ''}
            ${e.is_pinned ? `<span class="bg-[#EA580C] text-white text-[10px] px-2 py-0.5 rounded-full font-bold">Featured</span>` : ''}
          </div>
          <button type="button" onclick="shareWhatsApp(\`${title.replace(/`/g, '')}\`, \`${(e.event_date || '') + ' ' + (e.location || '')}\`)"
            class="cursor-pointer text-xs font-bold text-emerald-700 hover:underline">
            ${t.share}
          </button>
        </div>
        <h3 class="font-editorial text-lg font-semibold text-[#431407] leading-snug">${title}</h3>
        ${e.poster_url ? `<img src="${e.poster_url}" alt="Patrika" loading="lazy" class="mt-3 rounded-xl border border-[#FED7AA] max-h-80 object-contain bg-stone-50" />` : ''}
        ${desc ? `<p class="text-xs sm:text-sm text-stone-700 mt-2 whitespace-pre-line leading-relaxed">${desc}</p>` : ''}
      </article>`;
    }).join('');
  }

  document.getElementById('thaniyan-count').textContent = `${cache.thaniyans.length} Thaniyans`;
  document.getElementById('thaniyans-list').innerHTML = cache.thaniyans.map(item => {
    const skt = item.sanskrit_text || item.devanagari_text || '';
    return `
    <div class="p-5 hover:bg-[#FFFDF9] transition space-y-2.5">
      <div class="flex items-center justify-between gap-2">
        <h3 class="font-heritage text-sm font-bold text-[#881337]">${item.title}</h3>
        <button type="button" onclick="copyText(\`${(item.tamil_text + (item.english_iast ? '\n' + item.english_iast : '')).replace(/`/g, '')}\`, this)"
          class="cursor-pointer text-xs font-bold bg-[#FFE4E6] hover:bg-[#E11D48] hover:text-white text-[#9F1239] px-3 py-1 rounded-lg transition">
          ${t.copy}
        </button>
      </div>
      ${skt ? `<p class="font-sanskrit text-xs sm:text-sm text-[#9F1239] font-medium whitespace-pre-line leading-relaxed bg-[#FFF1F2] px-3.5 py-2.5 rounded-xl border-l-2 border-[#F43F5E]">${skt}</p>` : ''}
      <p class="font-tamil text-sm font-semibold text-stone-900 whitespace-pre-line leading-loose">${item.tamil_text}</p>
      ${lang === 'en' && item.english_iast ? `<p class="text-xs italic text-stone-600 whitespace-pre-line">${item.english_iast}</p>` : ''}
      ${item.meaning ? `<p class="text-xs text-stone-600 pt-1">${item.meaning}</p>` : ''}
    </div>`;
  }).join('');

  document.getElementById('lineage-count').textContent = `${cache.lineage.length} Acharyas`;
  document.getElementById('kpi-acharyas').textContent = `${cache.lineage.length} Acharyas`;
  document.getElementById('lineage-list').innerHTML = cache.lineage.map((n, idx) => `
    <div onclick="toggleNode(${idx})" class="cursor-pointer p-4 hover:bg-[#F0FDFA]/60 transition">
      <div class="flex items-start justify-between gap-2">
        <div>
          <h3 class="font-bold text-xs sm:text-sm text-[#115E59]">
            <span class="inline-block bg-[#CCFBF1] text-[#0F766E] px-1.5 py-0.5 rounded text-[11px] mr-1.5">${idx + 1}</span>
            ${(lang === 'ta' && n.name_ta) ? n.name_ta : n.name_en}
          </h3>
          ${n.era_or_star ? `<p class="text-[11px] text-stone-500 mt-0.5 pl-7">${n.era_or_star}</p>` : ''}
        </div>
        <span class="text-xs text-[#0D9488] font-bold">▾</span>
      </div>
      <p id="bio-${idx}" class="text-xs text-stone-600 mt-2 pl-7 leading-relaxed border-t border-[#CCFBF1] pt-2">
        ${(lang === 'ta' && n.bio_ta) ? n.bio_ta : (n.bio_en || '')}
      </p>
    </div>
  `).join('');

  const hist = cache.content.find(c => c.section_key === 'history');
  const customText = hist ? ((lang === 'ta' && hist.body_ta) ? hist.body_ta : hist.body_en) : '';
  const defaultVaibhavam = lang === 'ta'
    ? `• அவதார ஸ்தலம்: ஸ்ரீரங்கம் | திருநட்சத்திரம்: புரட்டாசி (கன்னி) மகம் | ஆசார்யன்: ஸ்ரீ மணவாள மாமுனிகள்.\n• முதலியாண்டான் திருவம்சத்தில் (வாதூல கோத்ரம்) அவதரித்த கோவில் கந்தாடை அப்பன், ஸ்ரீ மணவாள மாமுனிகளின் அஷ்டதிக்கஜங்களில் முக்கியமானவராகவும், சரம பர்வ நிஷ்டையில் நிலைபெற்றவராகவும் போற்றப்படுகிறார்.\n• காஞ்சிபுரம் அப்பன் ஸ்வாமி திருமாளிகையில் எறும்பியப்பா ஆராதித்த ஸ்ரீ கல்யாண ராமர், சீதா பிராட்டி, லக்ஷ்மணன் மற்றும் திருவடி ஆகிய திருவாராதன மூர்த்திகள் எழுந்தருளியுள்ளனர். ஒவ்வொரு புரட்டாசி மகத்திலும் ஸ்ரீ சக்ரவர்த்தி திருமகனுக்கு திருக்கல்யாண உற்சவம் சிறப்பாக நடைபெறுகிறது.`
    : `• Avathara Sthalam: Srirangam | Thirunakshatram: Purattasi (Kanni) Magam | Acharyan: Sri Manavala Mamunigal.\n• Born in the sacred Vadhula Gothra lineage of Mudaliandan, Sri Kovil Kandhadai Appan (Srinivasa Guru) was deeply cherished by Sri Manavala Mamunigal for his steadfast charama parva nishthai and authored Varavaramuni Vaibhava Vijayam.\n• At the Kanchipuram Appan Swamy Thirumaligai, the presiding Thiruvaradhana deities originally worshipped by Swami Erumbiyappa—Sri Kalyana Ramar with Thayar, Sri Lakshmanan, and Sri Thiruvadi—are worshipped daily, with Sri Chakravarthi Thirumagan’s Thirukalyanam celebrated every Purattasi Magam.`;

  document.getElementById('vaibhavam-body').innerHTML = `
    <p class="whitespace-pre-line">${defaultVaibhavam}</p>
    ${customText ? `<div class="pt-3 border-t border-[#E0E7FF] whitespace-pre-line font-editorial text-base text-stone-800">${customText}</div>` : ''}
  `;
}

async function loadData() {
  renderPanchangam();
  renderVerse();
  renderAll();

  if (typeof sb === 'undefined' || !sb) return;

  try {
    const [ev, th, ln, ct] = await Promise.all([
      sb.from('events').select('*').order('is_pinned', { ascending: false }).order('event_date', { ascending: false }),
      sb.from('thaniyans').select('*').order('sort_order', { ascending: true }),
      sb.from('parampara_nodes').select('*').order('sort_order', { ascending: true }),
      sb.from('site_content').select('*')
    ]);

    if (ev.data) cache.events = ev.data;
    if (th.data && th.data.length) cache.thaniyans = th.data;
    if (ln.data && ln.data.length) cache.lineage = ln.data;
    if (ct.data) cache.content = ct.data;

    renderAll();
  } catch (err) {
    console.warn('Supabase sync pending:', err);
  }
}

loadData();
