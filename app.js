let lang = 'en';
let verseIdx = 0;
let currentView = 'home';
let thaniyanFilter = 'all';
let googleTranslateLoaded = false;

function toggleMoreLanguages() {
  const drawer = document.getElementById('more-lang-drawer');
  drawer.classList.toggle('hidden');
  if (!googleTranslateLoaded) {
    googleTranslateLoaded = true;
    window.googleTranslateElementInit = function () {
      new google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'google_translate_element');
    };
    const s = document.createElement('script');
    s.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.body.appendChild(s);
  }
}

function switchView(viewName) {
  currentView = viewName;
  ['home', 'events', 'thaniyans', 'lineage', 'vaibhavam'].forEach(v => {
    const el = document.getElementById('view-' + v);
    if (el) el.classList.toggle('hidden', v !== viewName);
  });

  document.querySelectorAll('.nav-pill').forEach(btn => {
    btn.classList.remove('bg-[#9A3412]', 'text-white', 'shadow-md');
    btn.classList.add('bg-white/85', 'text-stone-800');
  });

  const activePill = document.getElementById('nav-' + viewName);
  if (activePill) {
    activePill.classList.remove('bg-white/85', 'text-stone-800');
    activePill.classList.add('bg-[#9A3412]', 'text-white', 'shadow-md');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setThaniyanFilter(cat) {
  thaniyanFilter = cat;
  ['all', 'thaniyan', 'vazhi', 'purvacharya'].forEach(c => {
    const btn = document.getElementById('th-pill-' + c);
    if (!btn) return;
    btn.className = c === cat
      ? 'th-pill cursor-pointer text-xs font-bold px-3.5 py-1.5 rounded-full bg-[#9F1239] text-white shadow-sm transition'
      : 'th-pill cursor-pointer text-xs font-bold px-3.5 py-1.5 rounded-full bg-white text-[#9F1239] border border-[#FECDD3] hover:bg-[#FFF1F2] transition';
  });
  renderFullThaniyans();
}

function getDatePartsInZone(dateObj, timeZone) {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric', month: 'numeric', day: 'numeric', weekday: 'short'
  });
  const parts = {};
  fmt.formatToParts(dateObj).forEach(p => { parts[p.type] = p.value; });
  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return {
    year: parseInt(parts.year, 10),
    month: parseInt(parts.month, 10),
    day: parseInt(parts.day, 10),
    weekdayIdx: dayMap[parts.weekday] ?? dateObj.getDay()
  };
}

function computePanchangam(dateObj, timeZone) {
  const zp = getDatePartsInZone(dateObj, timeZone);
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
    hi: ['प्रथमा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पञ्चमी', 'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी', 'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी', 'पूर्णिमा',
         'प्रथमा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पञ्चमी', 'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी', 'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी', 'अमावस्या']
  };

  const NAKS = {
    en: ['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashirsham', 'Thiruvadirai', 'Punarpoosam', 'Poosam', 'Ayilyam', 'Magam', 'Pooram', 'Uthiram', 'Hastham', 'Chithirai', 'Swathi', 'Visakam', 'Anusham', 'Kettai', 'Moolam', 'Pooradam', 'Uthiradam', 'Thiruvonam', 'Avittam', 'Sathayam', 'Poorattathi', 'Uthirattathi', 'Revathi'],
    ta: ['அஸ்வினி', 'பரணி', 'கார்த்திகை', 'ரோகிணி', 'மிருகசீரிஷம்', 'திருவாதிரை', 'புனர்பூசம்', 'பூசம்', 'ஆயில்யம்', 'மகம்', 'பூரம்', 'உத்திரம்', 'ஹஸ்தம்', 'சித்திரை', 'சுவாதி', 'விசாகம்', 'அனுஷம்', 'கேட்டை', 'மூலம்', 'பூராடம்', 'உத்திராடம்', 'திருவோணம்', 'அவிட்டம்', 'சதயம்', 'பூரட்டாதி', 'உத்திரட்டாதி', 'ரேவதி'],
    hi: ['अश्विनी', 'भरणी', 'कृत्तिका', 'रोहिणी', 'मृगशीर्ष', 'आर्द्रा', 'पुनर्वसु', 'पुष्य', 'आश्लेषा', 'मघा', 'पूर्वाफाल्गुनी', 'उत्तराफाल्गुनी', 'हस्त', 'चित्रा', 'स्वाति', 'विशाखा', 'अनुराधा', 'ज्येष्ठा', 'मूल', 'पूर्वाषाढ़ा', 'उत्तराषाढ़ा', 'श्रवण', 'धनिष्ठा', 'शतभिषा', 'पूर्वाभाद्रपद', 'उत्तराभाद्रपद', 'रेवती']
  };

  const DAYS = {
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    ta: ['ஞாயிறு', 'திங்கள்', 'செவ்வாய்', 'புதன்', 'வியாழன்', 'வெள்ளி', 'சனி'],
    hi: ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार']
  };

  const RAHU = ['4:30 PM – 6:00 PM', '7:30 AM – 9:00 AM', '3:00 PM – 4:30 PM', '12:00 PM – 1:30 PM', '1:30 PM – 3:00 PM', '10:30 AM – 12:00 PM', '9:00 AM – 10:30 AM'];
  const YAMA = ['12:00 PM – 1:30 PM', '10:30 AM – 12:00 PM', '9:00 AM – 10:30 AM', '7:30 AM – 9:00 AM', '6:00 AM – 7:30 AM', '3:00 PM – 4:30 PM', '1:30 PM – 3:00 PM'];
  const KULI = ['3:00 PM – 4:30 PM', '1:30 PM – 3:00 PM', '12:00 PM – 1:30 PM', '10:30 AM – 12:00 PM', '9:00 AM – 10:30 AM', '7:30 AM – 9:00 AM', '6:00 AM – 7:30 AM'];

  const isShukla = tithiNum <= 15;
  const pakshaText = lang === 'ta'
    ? (isShukla ? 'சுக்ல பக்ஷம்' : 'கிருஷ்ண பக்ஷம்')
    : lang === 'hi'
      ? (isShukla ? 'शुक्ल पक्ष' : 'कृष्ण पक्ष')
      : (isShukla ? 'Shukla Paksham' : 'Krishna Paksham');

  return {
    masa: MASAS[lang][masaNum],
    paksha: pakshaText,
    tithi: TITHIS[lang][tithiNum - 1],
    nakshatra: NAKS[lang][nakNum],
    dayName: DAYS[lang][zp.weekdayIdx],
    rahu: RAHU[zp.weekdayIdx],
    yama: YAMA[zp.weekdayIdx],
    kuligai: KULI[zp.weekdayIdx]
  };
}

function renderPanchangam() {
  const now = new Date();
  const tzSelect = document.getElementById('tz-select');
  const tz = tzSelect ? tzSelect.value : 'Asia/Kolkata';

  document.getElementById('panchang-gregorian').textContent = now.toLocaleDateString('en-IN', {
    timeZone: tz, day: '2-digit', month: 'short', year: 'numeric'
  });

  const shortMap = {
    'Asia/Kolkata': 'IST', 'America/New_York': 'US-ET', 'America/Chicago': 'US-CT',
    'America/Los_Angeles': 'US-PT', 'Europe/London': 'UK', 'Asia/Dubai': 'UAE',
    'Asia/Singapore': 'SGT', 'Australia/Sydney': 'AEST'
  };
  document.getElementById('val-tz-short').textContent = shortMap[tz] || 'IST';

  const p = computePanchangam(now, tz);
  document.getElementById('val-masa').textContent = p.masa;
  document.getElementById('val-paksha').textContent = p.paksha;
  document.getElementById('val-tithi').textContent = p.tithi;
  document.getElementById('val-day').textContent = p.dayName;
  document.getElementById('val-nakshatra').textContent = p.nakshatra;
  document.getElementById('val-rahu').textContent = p.rahu;
  document.getElementById('val-yama').textContent = p.yama;
  document.getElementById('val-kuligai').textContent = p.kuligai;
}

const DEFAULT_THANIYANS = [
  {
    category: 'thaniyan',
    title_en: 'Kovil Kandhadai Appan Swami Thaniyan',
    title_ta: 'கோயில் கந்தாடை அப்பன் ஸ்வாமி தனியன்',
    title_hi: 'कोविल कंधाडै अप्पन स्वामी तनियन',
    sanskrit_text: 'वरदगुरु चरणं वरवरमुनिवर्य घनकृपा पात्रम् ।\nप्रवरगुण रत्न जलधिं प्रणमामि श्रीनिवास गुरुवर्यम् ॥\nदेशिकं श्रीनिवासाख्यं देवराज गुरोस्सुतम् ।\nभूषितं सद्गुणैर्वन्दे जीवितं मम सर्वदा ॥',
    tamil_text: 'வரதகுரு சரணம் வரவரமுநிவர்ய கநக்ருபா பாத்ரம் |\nப்ரவரகுண ரத்ந ஜலதிம் ப்ரணமாமி ஸ்ரீநிவாஸ குருவர்யம் ||\nதேசிகம் ஸ்ரீநிவாஸாக்யம் தேவராஜ குரோஸ்ஸுதம் |\nபூஷிதம் ஸத்குணைர்வந்தே ஜீவிதம் மம ஸர்வதா ||',
    english_iast: 'Varadhaguru charaṇaṁ varavaramunivarya ghanakṛpā pātram | Pravaraguṇa ratna jaladhiṁ praṇamāmi śrīnivāsa guruvaryam ||\nDeśikaṁ śrīnivāsākhyaṁ devarāja gurossutam | Bhūṣitaṁ sadguṇairvande jīvitaṁ mama sarvadā ||',
    meaning_en: 'Dual Thaniyan saluting Sri Kovil Kandhadai Appan (Srinivasa Desikan), son of Devaraja Thozhappar and beloved disciple of Sri Manavala Mamunigal.',
    meaning_ta: 'தேவராஜ தோழப்பரின் திருக்குமாரரும் ஸ்ரீ மணவாள மாமுனிகளின் அபிமான சிஷ்யருமான கோயில் கந்தாடை அப்பன் ஸ்வாமி தனியன்.',
    meaning_hi: 'देवराज तोळप्पर के सुपुत्र तथा श्री मणवाळ मामुनिगल के प्रिय शिष्य श्री कोविल कंधाडै अप्पन स्वामी का तनियन।'
  },
  {
    category: 'thaniyan',
    title_en: 'Varthamana Swami — Sri Pranatharthiharacharya Swami Thaniyan',
    title_ta: 'வர்த்தமான ஸ்வாமி — ஸ்ரீ ப்ரணதார்த்திஹராசார்ய ஸ்வாமி தனியன்',
    title_hi: 'वर्तमान स्वामी — श्री प्रणतार्तिहराचार्य स्वामी तनियन',
    sanskrit_text: 'वाधूलान्वय वार्धीन्दुं रामानुजगुरोः सुतम् ।\nतत्प्राप्तोभयवेदान्तं प्रणतार्ति हरं भजे ॥',
    tamil_text: 'வாதூலான்வய வார்தீந்தும் ராமானுஜகுரோ: ஸுதம் |\nதத்ப்ராப் தோபயவேதாந்தம் ப்ரணதார்த்தி ஹரம் பஜே ||',
    english_iast: 'Vādhūlānvaya vārdhīnduṁ rāmānujaguroḥ sutam | Tatprāptobhayavedāntaṁ praṇatārti haraṁ bhaje ||',
    meaning_en: 'Thaniyan of the Varthamana Acharya, Sri U.Ve. Sriperumbudur Kovil Kandhadai Appan Pranatharthiharacharya Swami, master of Ubhaya Vedanta.',
    meaning_ta: 'உபய வேதாந்த வித்வானான வர்த்தமான ஸ்வாமி ஸ்ரீ உ.வே. ஸ்ரீபெரும்பூதூர் கோயில் கந்தாடை அப்பன் ப்ரணதார்த்திஹராசார்ய ஸ்வாமி தனியன்.',
    meaning_hi: 'उभय वेदांत विद्वान वर्तमान आचार्य श्री उ.वे. श्रीपेरुम्बुदूर कोविल कंधाडै अप्पन प्रणतार्तिहराचार्य स्वामी का तनियन।'
  },
  {
    category: 'thaniyan',
    title_en: 'Sri Appan Ramanujachariar Swami Avathara Sloka & Thaniyan',
    title_ta: 'ஸ்ரீ அப்பன் ராமாநுஜாசாரியார் ஸ்வாமி அவதார ச்லோகம் & தனியன்',
    title_hi: 'श्री अप्पन रामानुजाचार्य स्वामी अवतार श्लोक एवं तनियन',
    sanskrit_text: 'श्रीमद्वाधूलवरदार्यगुरोस्तनूजं श्रीवाससूरि पदपङ्कज राजहंसम् ।\nश्रीमन्नतार्तिहरदेशिक पौत्ररत्नं रामानुजं गुरुवरं शरणं प्रपद्ये ॥',
    tamil_text: 'ஸ்ரீமத் வதூலவர தார்யகுரோஸ் தனூஜம் ஸ்ரீவாஸஸூரி பதபங்கஜ ராஜ ஹம்ஸம் |\nஸ்ரீமந் நதார்த்தி ஹரதேசிக பௌத்ர ரத்னம் ராமானுஜம் குருவரம் சரணம் ப்ரபத்யே ||',
    english_iast: 'Śrīmadvādhūlavaradāryagurostanūjaṁ śrīvāsasūri padapaṅkaja rājahaṁsam | Śrīmannatārtiharadeśika pautraratnaṁ rāmānujam guruvaraṁ śaraṇaṁ prapadye ||',
    meaning_en: 'Born at Thiruvallikeni (Kairavani) on the banks of Pushkarini in Yuva Varusham, Margazhi Moolam.',
    meaning_ta: 'யுவ வருஷம் மார்கழி மாதம் மூல நட்சத்திரத்தில் திருவல்லிக்கேணி கைரவிணி புஷ்கரிணி கரையில் அவதரித்த ஆசார்யர் தனியன்.',
    meaning_hi: 'युव वर्ष, मार्गशीर्ष मूल नक्षत्र में तिरुवल्लिकेणी (कैरविणी) में अवतरित आचार्य का तनियन।'
  },
  {
    category: 'vazhi',
    title_en: 'Kovil Kandhadai Appan Vazhi Thirunamam & Naal Paattu',
    title_ta: 'கோவில் கந்தாடை அப்பன் வாழித் திருநாமம் & நாள் பாட்டு',
    title_hi: 'कोविल कंधाडै अप्पन वाळि तिरुनामम एवं नाळ पाट्टु',
    tamil_text: 'எதிராசன் நேராக இங்குதித்தோன் வாழியே\nஎழில் கந்தாடை அண்ணனுக்கு இளையவனார் வாழியே\nமதித்தபுகழ் கன்னி தன்னில் மகத்துதித்தோன் வாழியே\nமணவாளமாமுனிகள் மலரடியோன் வாழியே\nபதிபாரும் நூற்றெட்டும் பணியுமவன் வாழியே\nபதின்மர்கலை அனுதினமும் பகருமவன் வாழியே\nஎதிராசன் பாடியத்திற் கீடுரைப்போன் வாழியே\nஎழிலமர் கந்தாடையப்பன் இணையடிகள் வாழியே.',
    meaning_en: 'Vazhi Thirunamam celebrating Kovil Kandhadai Appan’s avatharam in Purattasi (Kanni) Magam, his exposition of Sri Bhashyam, and his service to Sri Manavala Mamunigal.',
    meaning_ta: 'புரட்டாசி (கன்னி) மகத்தில் அவதரித்து ஸ்ரீபாஷ்யத்திற்கும் அருளிச்செயலுக்கும் விளக்கமளித்த கந்தாடையப்பன் வாழித் திருநாமம்.',
    meaning_hi: 'पुरट्टासि (कन्या) मघा नक्षत्र में अवतरित श्री कोविल कंधाडै अप्पन की महिमा का वाळि तिरुनामम।'
  },
  {
    category: 'thaniyan',
    title_en: 'Kovil Kandhadai Annan Thaniyan',
    title_ta: 'கோவில் கந்தாடை அண்ணன் தனியன்',
    title_hi: 'कोविल कंधाडै अण्णन तनियन',
    sanskrit_text: 'सकलवेदान्त सारार्थ पूर्णाशयं विपुल वाधूल गोत्रोद्भवानां वरम् ।\nरुचिरजामातृयोगीन्द्र पादाश्रयं वरदनारायणं मद्गुरुं संश्रये ॥',
    tamil_text: 'ஸகலவேதாந்த ஸாரார்த்த பூர்ணாசயம் விபுல வாதூல கோத்ரோத்பவானாம் வரம் |\nருசிரஜாமாத்ருயோகீந்த்ர பாதாச்ரயம் வரதநாராயணம் மத்குரும் ஸம்ச்ரயே ||',
    english_iast: 'Sakalavedānta sārārtha pūrṇāśayaṁ vipula vādhūla gotrodbhavānāṁ varam | Rucirajāmātṛyogīndra pādāśrayaṁ varadanārāyaṇaṁ madguruṁ saṁśraye ||',
    meaning_en: 'Thaniyan of elder brother Sri Kovil Kandhadai Annan (Varadanarayanan), Purattasi Poorattathi.',
    meaning_ta: 'புரட்டாசி பூரட்டாதியில் அவதரித்த தமையனார் கோவில் கந்தாடை அண்ணன் (வரதநாராயணர்) தனியன்.',
    meaning_hi: 'पुरट्टासि पूर्वाभाद्रपद में अवतरित ज्येष्ठ भ्राता श्री कोविल कंधाडै अण्णन (वरदनारायण) का तनियन।'
  },
  {
    category: 'purvacharya',
    title_en: 'Sri Manavala Mamunigal & Mudaliandan Thaniyans',
    title_ta: 'ஸ்ரீ மணவாள மாமுனிகள் & முதலியாண்டான் தனியன்கள்',
    title_hi: 'श्री मणवाळ मामुनिगल एवं मुदलियांडान तनियन',
    sanskrit_text: 'श्रीशैलॆश दयापात्रं धीभक्त्यादि गुणार्णवम् । यतीन्द्र प्रवणं वन्दे रम्यजामातरं मुनिम् ॥\nपादुके यतिराजस्य कथयन्ति यदाख्यया । तस्य दाशरथेः पादौ शिरसा धारयाम्यहम् ॥',
    tamil_text: 'ஸ்ரீசைலேச தயாபாத்ரம் தீபக்த்யாதி குணார்ணவம் | யதீந்த்ர ப்ரவணம் வந்தே ரம்யஜாமாதரம் முநிம் ||\nபாதுகே யதிராஜஸ்ய கதயந்தி யதாக்யயா | தஸ்ய தாசரதே: பாதௌ சிரஸா தாரயாம்யஹம் ||',
    english_iast: 'Śrīśaileśa dayāpātraṁ dhībhaktyādi guṇārṇavam | Yatīndra pravaṇaṁ vande ramyajāmātaraṁ munim ||\nPāduke yatirājasya kathayanti yadākhyayā | Tasya dāśaratheḥ pādau śirasā dhārayāmyaham ||',
    meaning_en: 'Foundational Purvacharya Thaniyans of Sri Manavala Mamunigal (Aippasi Moolam) and Mudaliandan (Chithirai Punarpoosam).',
    meaning_ta: 'ஐப்பசி மூலத்தில் அவதரித்த ஸ்ரீ மணவாள மாமுனிகள் மற்றும் சித்திரை புனர்பூசத்தில் அவதரித்த முதலியாண்டான் தனியன்கள்.',
    meaning_hi: 'ऐप्पसि मूल में अवतरित श्री मणवाळ मामुनिगल तथा चैत्र पुनर्वसु में अवतरित मुदलियांडान के तनियन।'
  }
];

const DEFAULT_LINEAGE = [
  { gen: 1, eraGroup: 'era1', name_en: 'Emperumanar (Bhagavad Ramanuja)', name_ta: 'எம்பெருமானார் (பகவத் ராமாநுஜர்)', name_hi: 'एम्पेरुमानार (भगवद् रामानुजाचार्य)', era_or_star: '1017–1137 CE • Chithirai Thiruvadirai', sthalam: 'Sriperumbudur & Srirangam', bio_en: 'Foundational Acharya of Vishishtadvaita Sri Vaishnavism who established the 74 Simhasanadhipathis and entrusted Srirangam temple administration to Mudaliandan and Kandhadai Andan.', bio_ta: 'விசிஷ்டாத்வைத ஸ்ரீவைஷ்ணவ தரிசனத்தை ஸ்தாபித்து 74 சிம்மாசனாதிபதிகளை நியமித்த எம்பெருமானார்.', bio_hi: 'विशिष्टाद्वैत श्रीवैष्णव संप्रदाय के प्रवर्तक आचार्य, जिन्होंने 74 सिंहासनाधिपतियों की स्थापना की।' },
  { gen: 2, eraGroup: 'era1', name_en: 'Mudaliandan (Dasarathi)', name_ta: 'முதலியாண்டான் (தாசரதி)', name_hi: 'मुदलियांडान (दाशरथि)', era_or_star: 'Chithirai Punarpoosam • Vadhula Gothram', sthalam: 'Pachai Varanam (Nazharpettai)', bio_en: 'Nephew and foremost disciple of Bhagavad Ramanuja, revered as Yatiraja Paduka and Tridandam; progenitor of all Kandhadai Acharya Purusha families.', bio_ta: 'எம்பெருமானாரின் மருமகனும் யதிராஜ பாதுகையாகவும் திரிதண்டமாகவும் போற்றப்படுபவருமான வாதூல கோத்ர முதல்வர்.', bio_hi: 'भगवद् रामानुज के भांजे एवं प्रमुख शिष्य, जिन्हें यतिराज पादुका कहा जाता है; कंधाडै वंश के आदि गुरु।' },
  { gen: 3, eraGroup: 'era1', name_en: 'Kandhadai Andan', name_ta: 'கந்தாடையாண்டான்', name_hi: 'कंधाडैयांडान', era_or_star: 'Maasi Punarpoosam', sthalam: 'Srirangam', bio_en: 'Illustrious son of Mudaliandan, appointed by Bhagavad Ramanuja to oversee Srirangam ("Kovil") kainkaryam, earning the prefix "Kovil Kandhadai".', bio_ta: 'முதலியாண்டானின் திருக்குமாரர்; ஸ்ரீரங்கம் திருக்கோயில் நிர்வாகப் பொறுப்பேற்று "கோவில் கந்தாடை" என்னும் திருநாமம் பெற்றவர்.', bio_hi: 'मुदलियांडान के सुपुत्र, जिन्हें श्रीरंगम ("कोविल") मंदिर प्रशासन का दायित्व प्राप्त हुआ।' },
  { gen: 4, eraGroup: 'era1', name_en: 'Thunnupugazh Kandhadai Thozhappar', name_ta: 'துன்னுபுகழ் கந்தாடைத் தோழப்பர்', name_hi: 'तुन्नुपुगळ कंधाडै तोळप्पर', era_or_star: 'Aadi Poorattathi', sthalam: 'Srirangam', bio_en: '4th Acharya in the Vadhula Kandhadai Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 4-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के चौथे आचार्य।' },
  { gen: 5, eraGroup: 'era1', name_en: 'Eeyan Ramanujachariar', name_ta: 'ஈயான் ராமாநுஜாசாரியர்', name_hi: 'ईयान रामानुजाचार्य', era_or_star: 'Purattasi Thiruvonam', sthalam: 'Srirangam', bio_en: '5th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 5-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के पांचवें आचार्य।' },
  { gen: 6, eraGroup: 'era1', name_en: 'Thirukkopurathu Nayinar', name_ta: 'திருக்கோபுரத்து நயினார்', name_hi: 'तिरुककोपुरत्तु नयिनार', era_or_star: 'Maasi Kettai', sthalam: 'Srirangam', bio_en: '6th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 6-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के छठे आचार्य।' },
  { gen: 7, eraGroup: 'era1', name_en: 'Deivangal Perumal', name_ta: 'தெய்வங்கள் பெருமாள்', name_hi: 'दैवंगळ पेरुमाळ', era_or_star: 'Avani Thiruvonam', sthalam: 'Srirangam', bio_en: '7th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 7-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के सातवें आचार्य।' },
  { gen: 8, eraGroup: 'era1', name_en: 'Devaraja Thozhappar', name_ta: 'தேவராஜ தோழப்பர்', name_hi: 'देवराज तोळप्पर', era_or_star: 'Chithirai Hastham', sthalam: 'Srirangam', bio_en: '8th Acharya; revered father of Sri Kovil Kandhadai Annan and Sri Kovil Kandhadai Appan.', bio_ta: '8-வது ஆசார்யர்; கோயில் கந்தாடை அண்ணன் மற்றும் அப்பன் ஸ்வாமிகளின் திருத்தகப்பனார்.', bio_hi: 'आठवें आचार्य; श्री कोविल कंधाडै अण्णन एवं अप्पन स्वामी के पिता।' },

  { gen: 9, eraGroup: 'era2', name_en: 'Kovil Kandhadai Annan', name_ta: 'கோயில் கந்தாடை அண்ணன்', name_hi: 'कोविल कंधाडै अण्णन', era_or_star: 'Purattasi Poorattathi', sthalam: 'Srirangam', bio_en: 'Elder brother of Appan Swamy and foremost among the Ashtadiggajas of Sri Manavala Mamunigal.', bio_ta: 'அப்பன் ஸ்வாமிகளின் தமையனார்; ஸ்ரீ மணவாள மாமுனிகளின் அஷ்டதிக்கஜங்களில் முதன்மையானவர்.', bio_hi: 'अप्पन स्वामी के ज्येष्ठ भ्राता तथा श्री मणवाळ मामुनिगल के प्रमुख अष्टदिग्गज।' },
  { gen: 10, eraGroup: 'era2', name_en: 'Periya Kovil Kandhadai Appan (Srinivasa Guru)', name_ta: 'பெரியகோயில் கந்தாடையப்பன்', name_hi: 'पेरिय कोविल कंधाडै अप्पन', era_or_star: 'Purattasi Magam • Theertham: Karthigai Shukla Panchami', sthalam: 'Srirangam & Kanchipuram', bio_en: 'Cherished disciple of Sri Manavala Mamunigal, renowned for charama parva nishthai, author of Varavaramuni Vaibhava Vijayam, and founder of the Kanchipuram Appan Swamy Thirumaligai.', bio_ta: 'ஸ்ரீ மணவாள மாமுனிகளின் அபிமான சிஷ்யர்; சரம பர்வ நிஷ்டையில் நிலைபெற்றவர்; வரவரமுனி வைபவ விஜயம் இயற்றியருளியவர்.', bio_hi: 'श्री मणवाळ मामुनिगल के प्रिय शिष्य, चरम पर्व निष्ठा के आदर्श तथा वरवरमुनि वैभव विजयम के रचयिता।' },
  { gen: 11, eraGroup: 'era2', name_en: 'Appu Ayyangar', name_ta: 'அப்புவய்யங்கார்', name_hi: 'अप्पु अय्यंगार', era_or_star: 'Vaikasi Thiruvonam • Theertham: Margazhi Krishnashtami', sthalam: 'Kanchipuram', bio_en: '11th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 11-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 11वें आचार्य।' },
  { gen: 12, eraGroup: 'era2', name_en: 'Appuvinannan Varadachariar', name_ta: 'அப்பூவினண்ணன் வரதாசாரியர்', name_hi: 'अप्पूविनण्णन वरदाचार्य', era_or_star: 'Chithirai Moolam • Theertham: Maasi Krishna Dwitiyai', sthalam: 'Kanchipuram', bio_en: '12th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 12-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 12वें आचार्य।' },
  { gen: 13, eraGroup: 'era2', name_en: 'Appuvinannan Venkatachariar', name_ta: 'அப்பூவினண்ணன் வேங்கடாசாரியர்', name_hi: 'अप्पूविनण्णन वेंकटाचार्य', era_or_star: 'Chithirai Visakam', sthalam: 'Kanchipuram', bio_en: '13th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 13-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 13वें आचार्य।' },
  { gen: 14, eraGroup: 'era2', name_en: 'Sareeraka Darpanam Annan Varadachariar', name_ta: 'சாரீரக தர்ப்பணம் அண்ணன் வரதாசாரியர்', name_hi: 'शारीरक दर्पणम अण्णन वरदाचार्य', era_or_star: 'Aani Swathi', sthalam: 'Kanchipuram', bio_en: '14th Acharya; celebrated Vedantic preceptor and expounder of Sareeraka Darpanam.', bio_ta: '14-வது ஆசார்யர்; சாரீரக தர்ப்பணம் அருளிய வேதாந்த வித்வான்.', bio_hi: '14वें आचार्य; शारीरक दर्पणम के प्रसिद्ध वेदांत आचार्य।' },

  { gen: 15, eraGroup: 'era3', name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', name_hi: 'प्रणतार्तिहराचार्य', era_or_star: '15th Generation', sthalam: 'Kanchipuram', bio_en: '15th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 15-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 15वें आचार्य।' },
  { gen: 16, eraGroup: 'era3', name_en: 'Venkatachariar', name_ta: 'வேங்கடாசாரியர்', name_hi: 'वेंकटाचार्य', era_or_star: '16th Generation', sthalam: 'Kanchipuram', bio_en: '16th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 16-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 16वें आचार्य।' },
  { gen: 17, eraGroup: 'era3', name_en: 'Appoorna Appangar Venkatachariar', name_ta: 'அப்பூர்ண அப்பங்கார் வேங்கடாசாரியர்', name_hi: 'अपूर्ण अप्पंगार वेंकटाचार्य', era_or_star: 'Aani Anusham', sthalam: 'Kanchipuram', bio_en: '17th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 17-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 17वें आचार्य।' },
  { gen: 18, eraGroup: 'era3', name_en: 'Appoorna Appangar Varadachariar', name_ta: 'அப்பூர்ண அப்பங்கார் வரதாசாரியர்', name_hi: 'अपूर्ण अप्पंगार वरदाचार्य', era_or_star: '18th Generation', sthalam: 'Kanchipuram', bio_en: '18th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 18-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 18वें आचार्य।' },
  { gen: 19, eraGroup: 'era3', name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', name_hi: 'प्रणतार्तिहराचार्य', era_or_star: 'Maasi Swathi', sthalam: 'Kanchipuram', bio_en: '19th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 19-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 19वें आचार्य।' },
  { gen: 20, eraGroup: 'era3', name_en: 'Varadachariar', name_ta: 'வரதாசாரியர்', name_hi: 'वरदाचार्य', era_or_star: '20th Generation', sthalam: 'Kanchipuram', bio_en: '20th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 20-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 20वें आचार्य।' },
  { gen: 21, eraGroup: 'era3', name_en: 'Venkatachariar', name_ta: 'வேங்கடாசாரியர்', name_hi: 'वेंकटाचार्य', era_or_star: '21st Generation', sthalam: 'Kanchipuram', bio_en: '21st Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 21-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 21वें आचार्य।' },
  { gen: 22, eraGroup: 'era3', name_en: 'Varadachariar', name_ta: 'வரதாசாரியர்', name_hi: 'वरदाचार्य', era_or_star: '22nd Generation', sthalam: 'Kanchipuram', bio_en: '22nd Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 22-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 22वें आचार्य।' },
  { gen: 23, eraGroup: 'era3', name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', name_hi: 'प्रणतार्तिहराचार्य', era_or_star: '23rd Generation', sthalam: 'Kanchipuram', bio_en: '23rd Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 23-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 23वें आचार्य।' },
  { gen: 24, eraGroup: 'era3', name_en: 'Periyappan Venkatachariar', name_ta: 'பெரியப்பன் வேங்கடாசாரியர்', name_hi: 'पेरियप्पन वेंकटाचार्य', era_or_star: 'Chithirai Karthigai', sthalam: 'Kanchipuram', bio_en: '24th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 24-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 24वें आचार्य।' },
  { gen: 25, eraGroup: 'era3', name_en: 'Periyappoorna Appangar Varadachariar', name_ta: 'பெரியப்பூர்ண அப்பங்கார் வரதாசாரியர்', name_hi: 'पेरियपूर्ण अप्पंगार वरदाचार्य', era_or_star: 'Aadi Visakam', sthalam: 'Kanchipuram', bio_en: '25th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 25-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 25वें आचार्य।' },
  { gen: 26, eraGroup: 'era3', name_en: 'Venkatachariar', name_ta: 'வேங்கடாசாரியர்', name_hi: 'वेंकटाचार्य', era_or_star: '26th Generation', sthalam: 'Kanchipuram', bio_en: '26th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 26-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 26वें आचार्य।' },

  { gen: 27, eraGroup: 'era4', name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', name_hi: 'प्रणतार्तिहराचार्य', era_or_star: 'Panguni Magam', sthalam: 'Kanchipuram / Sriperumbudur', bio_en: '27th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 27-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 27वें आचार्य।' },
  { gen: 28, eraGroup: 'era4', name_en: 'Periyaswami Venkatachariar', name_ta: 'பெரியஸ்வாமி வேங்கடாசாரியர்', name_hi: 'पेरियस्वामी वेंकटाचार्य', era_or_star: 'Aani Rohini', sthalam: 'Sriperumbudur', bio_en: '28th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 28-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 28वें आचार्य।' },
  { gen: 29, eraGroup: 'era4', name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', name_hi: 'प्रणतार्तिहराचार्य', era_or_star: 'Avani Uthirattathi • Theertham: Margazhi Shukla Prathamai', sthalam: 'Sriperumbudur', bio_en: '29th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 29-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 29वें आचार्य।' },
  { gen: 30, eraGroup: 'era4', name_en: 'Varadachariar', name_ta: 'வரதாசாரியர்', name_hi: 'वरदाचार्य', era_or_star: 'Maasi Moolam • Theertham: Purattasi Shukla Dashami', sthalam: 'Sriperumbudur', bio_en: '30th Acharya; grandfather of the Varthamana Swami.', bio_ta: '30-வது ஆசார்யர்; வர்த்தமான ஸ்வாமிகளின் பிதாமஹர்.', bio_hi: '30वें आचार्य; वर्तमान स्वामी के पितामह।' },
  { gen: 31, eraGroup: 'era4', name_en: 'Appan Ramanujachariar', name_ta: 'அப்பன் ராமானுஜாசாரியர்', name_hi: 'अप्पन रामानुजाचार्य', era_or_star: 'Margazhi Moolam • Avatharam: Thiruvallikeni', sthalam: 'Sriperumbudur', bio_en: '31st Acharya, born at Kairavani (Thiruvallikeni) in Yuva Varusham; Ubhaya Vedanta scholar and father of the present Swami.', bio_ta: '31-வது ஆசார்யர்; திருவல்லிக்கேணியில் அவதரித்த உபய வேதாந்த வித்வான்.', bio_hi: '31वें आचार्य; तिरुवल्लिकेणी में अवतरित उभय वेदांत विद्वान तथा वर्तमान स्वामी के पिता।' },
  { gen: 32, eraGroup: 'era4', name_en: 'Sri U.Ve. Sriperumbudur Kovil Kandhadai Appan Pranatharthiharacharya Swami', name_ta: 'ஸ்ரீ உ.வே. ஸ்ரீபெரும்பூதூர் கோயில் கந்தாடை அப்பன் ப்ரணதார்த்திஹராசார்ய ஸ்வாமி', name_hi: 'श्री उ.वे. श्रीपेरुम्बुदूर कोविल कंधाडै अप्पन प्रणतार्तिहराचार्य स्वामी', era_or_star: 'Margazhi Visakam • Varthamana Swami', sthalam: 'Lakshmi Bhavanam, Sriperumbudur', bio_en: '32nd & Varthamana Acharya presiding at Lakshmi Bhavanam, 18 North Mada Street, Sriperumbudur.', bio_ta: '32-வது மற்றும் தற்போதைய வர்த்தமான ஆசார்யர் (லக்ஷ்மி பவனம், 18 வடக்குமாட வீதி, ஸ்ரீபெரும்பூதூர்).', bio_hi: '32वें एवं वर्तमान पीठाधिपति आचार्य (लक्ष्मी भवनम, 18 नॉर्थ माडा स्ट्रीट, श्रीपेरुम्बुदूर)।' }
];

let cache = { events: [], thaniyans: DEFAULT_THANIYANS, lineage: DEFAULT_LINEAGE, content: [] };

const SACRED_VERSES = [
  {
    sanskrit: 'वरदगुरु चरणं वरवरमुनिवर्य घनकृपा पात्रम् । प्रवरगुण रत्न जलधिं प्रणमामि श्रीनिवास गुरुवर्यम् ॥',
    tamil: 'வரதகுரு சரணம் வரவரமுநிவர்ய கநக்ருபா பாத்ரம் | ப்ரவரகுண ரத்ந ஜலதிம் ப்ரணமாமி ஸ்ரீநிவாஸ குருவர்யம் ||',
    meaning_en: 'Thaniyan of Sri Kovil Kandhadai Appan (Srinivasa Guru), recipient of Sri Manavala Mamunigal’s grace.',
    meaning_ta: 'ஸ்ரீ மணவாள மாமுனிகளின் கிருபைக்குப் பாத்திரமான கோவில் கந்தாடை அப்பன் தனியன்.',
    meaning_hi: 'श्री मणवाळ मामुनिगल की कृपा के पात्र श्री कोविल कंधाडै अप्पन का तनियन।'
  },
  {
    sanskrit: 'वाधूलान्वय वार्धीन्दुं रामानुजगुरोः सुतम् । तत्प्राप्तोभयवेदान्तं प्रणतार्ति हरं भजे ॥',
    tamil: 'வாதூலான்வய வார்தீந்தும் ராமானுஜகுரோ: ஸுதம் | தத்ப்ராப் தோபயவேதாந்தம் ப்ரணதார்த்தி ஹரம் பஜே ||',
    meaning_en: 'Thaniyan of Varthamana Swami Sri U.Ve. Pranatharthiharacharya Swami.',
    meaning_ta: 'வர்த்தமான ஸ்வாமி ஸ்ரீ உ.வே. ப்ரணதார்த்திஹராசார்ய ஸ்வாமி தனியன்.',
    meaning_hi: 'वर्तमान स्वामी श्री उ.वे. प्रणतार्तिहराचार्य स्वामी का तनियन।'
  },
  {
    sanskrit: 'पार्श्वतः पाणिपद्माभ्यां परिगृह्य भवत्प्रियौ । विन्यस्यन्तं शनैरङ्घ्री मृदुलौ मेदिनीतले ॥',
    tamil: 'பார்ச்வத: பாணிபத்மாப்யாம் பரிக்ருஹ்ய பவத்ப்ரியௌ | விந்யஸ்யந்தம் சநைர் அங்க்ரீ ம்ருதுலௌ மேதிநீதலே ||',
    meaning_en: 'From Varavaramuni Dinacharyai — Kovil Kandhadai Appan gently guiding Sri Manavala Mamunigal’s lotus feet.',
    meaning_ta: 'வரவரமுனி தினசர்யை — ஸ்ரீ மணவாள மாமுனிகளின் திருவடிகளை கோவில் கந்தாடை அப்பன் தாங்கி நடத்திச் செல்லும் வைபவம்.',
    meaning_hi: 'वरवरमुनि दिनचर्या — श्री मणवाळ मामुनिगल के चरणकमलों को कोविल कंधाडै अप्पन द्वारा थामने का वर्णन।'
  }
];

const UI_STRINGS = {
  en: {
    topDisclaimer: 'Shishya Community Archive • Not an Official Thirumaligai Website',
    navSub: 'Sriperumbudur • Kanchipuram • Vadhula Gothram',
    navTitle: 'Kovil Kandhadai Appan Thirumaligai',
    moreLang: 'More Languages ▾',
    navHome: 'Home',
    navEvents: 'Sancharam & Notices',
    navThaniyans: 'Thaniyans',
    navLineage: 'Guru Parampara',
    navVaibhavam: 'Thirumaligai Vaibhavam',
    panchangTitle: 'Daily Panchangam & Auspicious Timings',
    lblTz: 'Timezone:',
    lblMasa: 'Tamil Month',
    lblTithi: "Today's Tithi",
    lblNakshatra: 'Nakshatram',
    lblRahu: 'Rahu Kalam',
    lblYama: 'Yamagandam',
    lblKuligai: 'Kuligai',
    lblAvoid1: 'Avoid New Starts',
    lblAvoid2: 'Inauspicious',
    lblGood: 'Auspicious',
    homeEventsTitle: 'Sancharam & Announcements',
    btnMoreEvents: 'View All →',
    homeThaniyanTitle: 'Samashrayana & Acharya Thaniyans',
    btnMoreThaniyans: 'Full Compendium →',
    homeVaibhavamTitle: 'Thirumaligai Heritage & Varthamana Swami',
    btnMoreVaibhavam: 'Read Full History →',
    verseTag: 'Nithya Anusandhanam',
    nextVerse: 'Next ↻',
    homeLineageTitle: 'Thirumudi Vargam Highlights',
    btnAll32: 'All 32 →',
    fullEventsTitle: 'Sancharam, Utsavams & Announcements',
    fullEventsSub: 'Thirumaligai schedules, Purattasi Magam & Margazhi Visakam observances',
    fullThaniyanTitle: 'Samashrayana Sampradaya Thaniyans & Vazhi Thirunamams',
    fullThaniyanSub: 'Acharya invocations, Avathara Slokas & Vazhi Thirunamams for daily Anusandhanam',
    thPillAll: 'All Verses',
    thPillThaniyan: 'Acharya Thaniyans',
    thPillVazhi: 'Vazhi Thirunamam & Naal Paattu',
    thPillPurva: 'Purvacharya Thaniyans',
    lineageKicker: 'Sri Vadhula Gothra Acharya Parampara',
    fullLineageTitle: 'Complete Thirumudi Vargam (32 Generations)',
    searchPlaceholder: 'Search Acharya or Nakshatram...',
    fullVaibhavamTitle: 'Kovil Kandhadai Appan & Thirumaligai Vaibhavam',
    fullVaibhavamSub: 'Historical Chronicles, Sacred Deities & Sampradaya Traditions',
    backHome: '← Home',
    noEvents: 'No upcoming sancharam announcements posted yet.',
    copy: 'Copy',
    copied: 'Copied',
    share: 'Share ↗',
    footerTitle: 'Kovil Kandhadai Appan Thirumaligai',
    footerLoc: 'Sriperumbudur • Kanchipuram',
    footerDisclaimer: 'Disclaimer: This is a community-maintained shishya archive and information portal created to organize publicly shared announcements, Thaniyans, and Guru Parampara records. It is not an official website of the Thirumaligai.'
  },
  ta: {
    topDisclaimer: 'சிஷ்யர்களின் தகவல் தளம் • அதிகாரப்பூர்வ இணையதளம் அல்ல',
    navSub: 'ஸ்ரீபெரும்பூதூர் • காஞ்சிபுரம் • வாதூல கோத்ரம்',
    navTitle: 'கோவில் கந்தாடை அப்பன் திருமாளிகை',
    moreLang: 'பிற மொழிகள் ▾',
    navHome: 'முகப்பு',
    navEvents: 'சஞ்சாரம் & அறிவிப்புகள்',
    navThaniyans: 'தனியன்கள்',
    navLineage: 'குரு பரம்பரை',
    navVaibhavam: 'திருமாளிகை வைபவம்',
    panchangTitle: 'இன்றைய பஞ்சாங்கம் & சுப நேரங்கள்',
    lblTz: 'நேர மண்டலம்:',
    lblMasa: 'தமிழ் மாதம்',
    lblTithi: 'இன்றைய திதி',
    lblNakshatra: 'நட்சத்திரம்',
    lblRahu: 'ராகு காலம்',
    lblYama: 'எமகண்டம்',
    lblKuligai: 'குளிகை',
    lblAvoid1: 'சுப காரியங்கள் தவிர்க்கவும்',
    lblAvoid2: 'தவிர்க்க வேண்டிய நேரம்',
    lblGood: 'நல்ல நேரம்',
    homeEventsTitle: 'சஞ்சாரம் & அறிவிப்புகள்',
    btnMoreEvents: 'அனைத்தும் →',
    homeThaniyanTitle: 'சமாச்ரயண & ஆசார்ய தனியன்கள்',
    btnMoreThaniyans: 'முழுத் தொகுப்பு →',
    homeVaibhavamTitle: 'திருமாளிகை வரலாறு & வர்த்தமான ஸ்வாமி',
    btnMoreVaibhavam: 'முழு விவரம் →',
    verseTag: 'நித்ய அனுசந்தானம்',
    nextVerse: 'அடுத்தது ↻',
    homeLineageTitle: 'திருமுடிவர்க்கம் முக்கிய ஆசார்யர்கள்',
    btnAll32: '32 ஆசார்யர்கள் →',
    fullEventsTitle: 'சஞ்சாரம், உற்சவங்கள் & அறிவிப்புகள்',
    fullEventsSub: 'திருமாளிகை நிகழ்ச்சிகள், புரட்டாசி மகம் & மார்கழி விசாக உற்சவங்கள்',
    fullThaniyanTitle: 'சமாச்ரயண ஸம்ப்ரதாய தனியன்கள் & வாழித் திருநாமங்கள்',
    fullThaniyanSub: 'நித்ய அனுசந்தானத்திற்கான ஆசார்ய தனியன்கள் & வாழித் திருநாமங்கள்',
    thPillAll: 'அனைத்துப் பாசுரங்கள்',
    thPillThaniyan: 'ஆசார்ய தனியன்கள்',
    thPillVazhi: 'வாழித் திருநாமம் & நாள் பாட்டு',
    thPillPurva: 'பூர்வாசார்ய தனியன்கள்',
    lineageKicker: 'ஸ்ரீ வாதூல கோத்ர ஆசார்ய பரம்பரை',
    fullLineageTitle: 'முழுத் திருமுடிவர்க்கம் (32 தலைமுறைகள்)',
    searchPlaceholder: 'ஆசார்யர் அல்லது நட்சத்திரம் தேடுக...',
    fullVaibhavamTitle: 'கோவில் கந்தாடை அப்பன் & திருமாளிகை வைபவம்',
    fullVaibhavamSub: 'வரலாற்றுச் சிறப்புகள், திருவாராதன மூர்த்திகள் & ஸம்ப்ரதாயம்',
    backHome: '← முகப்பு',
    noEvents: 'தற்போது புதிய சஞ்சார அறிவிப்புகள் எதுவும் பதிவிடப்படவில்லை.',
    copy: 'நகலெடு',
    copied: 'நகலெடுக்கப்பட்டது',
    share: 'பகிர் ↗',
    footerTitle: 'கோவில் கந்தாடை அப்பன் திருமாளிகை',
    footerLoc: 'ஸ்ரீபெரும்பூதூர் • காஞ்சிபுரம்',
    footerDisclaimer: 'குறிப்பு: இது சிஷ்யர்களின் பயன்பாட்டிற்காக உருவாக்கப்பட்ட தகவல் மற்றும் தனியன் தொகுப்புத் தளமாகும். திருமாளிகையின் அதிகாரப்பூர்வ இணையதளம் அல்ல.'
  },
  hi: {
    topDisclaimer: 'शिष्य समुदाय संग्रह • यह तिरुमालिगै की आधिकारिक वेबसाइट नहीं है',
    navSub: 'श्रीपेरुम्बुदूर • कांचीपुरम • वाधूल गोत्र',
    navTitle: 'कोविल कंधाडै अप्पन तिरुमालिगै',
    moreLang: 'अन्य भाषाएं ▾',
    navHome: 'मुखपृष्ठ',
    navEvents: 'संचारम एवं सूचनाएं',
    navThaniyans: 'तनियन',
    navLineage: 'गुरु परंपरा',
    navVaibhavam: 'तिरुमालिगै वैभव',
    panchangTitle: 'दैनिक पंचांग एवं शुभ समय',
    lblTz: 'समय क्षेत्र:',
    lblMasa: 'तमिल मास',
    lblTithi: 'आज की तिथि',
    lblNakshatra: 'नक्षत्र',
    lblRahu: 'राहु काल',
    lblYama: 'यमगंडम',
    lblKuligai: 'कुलिक काल',
    lblAvoid1: 'नया कार्य वर्जित',
    lblAvoid2: 'अशुभ समय',
    lblGood: 'शुभ समय',
    homeEventsTitle: 'संचारम एवं मुख्य सूचनाएं',
    btnMoreEvents: 'सभी देखें →',
    homeThaniyanTitle: 'समाश्रयण एवं आचार्य तनियन',
    btnMoreThaniyans: 'संपूर्ण संग्रह →',
    homeVaibhavamTitle: 'तिरुमालिगै विरासत एवं वर्तमान स्वामी',
    btnMoreVaibhavam: 'पूरा इतिहास पढ़ें →',
    verseTag: 'नित्य अनुसंधानम',
    nextVerse: 'अगला ↻',
    homeLineageTitle: 'तिरुमुडिवर्गम प्रमुख आचार्य',
    btnAll32: 'सभी 32 →',
    fullEventsTitle: 'संचारम, उत्सव एवं सूचनाएं',
    fullEventsSub: 'तिरुमालिगै कार्यक्रम, पुरट्टासि मघा एवं मार्गशीर्ष विशाखा उत्सव',
    fullThaniyanTitle: 'समाश्रयण संप्रदाय तनियन एवं वाळि तिरुनामम',
    fullThaniyanSub: 'दैनिक अनुसंधानम हेतु आचार्य तनियन एवं स्तोत्र',
    thPillAll: 'सभी श्लोक',
    thPillThaniyan: 'आचार्य तनियन',
    thPillVazhi: 'वाळि तिरुनामम',
    thPillPurva: 'पूर्वाचार्य तनियन',
    lineageKicker: 'श्री वाधूल गोत्र आचार्य परंपरा',
    fullLineageTitle: 'संपूर्ण तिरुमुडिवर्गम (32 पीढ़ियां)',
    searchPlaceholder: 'आचार्य या नक्षत्र खोजें...',
    fullVaibhavamTitle: 'कोविल कंधाडै अप्पन एवं तिरुमालिगै वैभव',
    fullVaibhavamSub: 'ऐतिहासिक विवरण, तिरुवाराधन विग्रह एवं संप्रदाय परंपरा',
    backHome: '← मुखपृष्ठ',
    noEvents: 'अभी कोई नई संचारम सूचना उपलब्ध नहीं है।',
    copy: 'कॉपी करें',
    copied: 'कॉपी हो गया',
    share: 'साझा करें ↗',
    footerTitle: 'कोविल कंधाडै अप्पन तिरुमालिगै',
    footerLoc: 'श्रीपेरुम्बुदूर • कांचीपुरम',
    footerDisclaimer: 'अस्वीकरण: यह शिष्यों द्वारा सार्वजनिक सूचनाओं, तनियन एवं गुरु परंपरा अभिलेखों को व्यवस्थित करने हेतु बनाया गया एक सामुदायिक पोर्टल है। यह तिरुमालिगै की आधिकारिक वेबसाइट नहीं है।'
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
    document.getElementById('daily-meaning').textContent = v['meaning_' + lang] || v.meaning_en;
    box.style.opacity = '1';
  }, 150);
}

function nextVerse() {
  verseIdx = (verseIdx + 1) % SACRED_VERSES.length;
  renderVerse();
}

function setLang(newLang) {
  lang = newLang;
  ['en', 'ta', 'hi'].forEach(c => {
    const btn = document.getElementById('btn-' + c);
    if (!btn) return;
    btn.className = c === lang
      ? 'px-2.5 py-1.5 rounded-lg bg-[#9A3412] text-white shadow-sm transition cursor-pointer'
      : 'px-2.5 py-1.5 rounded-lg text-[#6E2614] hover:text-[#261E1B] transition cursor-pointer';
  });

  const s = UI_STRINGS[lang];
  const map = {
    'top-disclaimer': s.topDisclaimer,
    'nav-sub': s.navSub,
    'nav-title': s.navTitle,
    'btn-more-lang': s.
