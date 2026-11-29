let lang = 'en';
let verseIdx = 0;
let currentView = 'home';
let currentThaniyanCat = 'all';

function toggleMoreLangs() {
  const box = document.getElementById('google_translate_element');
  if (box) box.classList.toggle('hidden');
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

function setThaniyanCat(cat) {
  currentThaniyanCat = cat;
  document.querySelectorAll('.th-pill').forEach(btn => {
    btn.classList.remove('bg-[#9F1239]', 'text-white', 'shadow-sm');
    btn.classList.add('bg-white', 'text-[#9F1239]');
  });
  const active = document.getElementById('th-pill-' + cat);
  if (active) {
    active.classList.remove('bg-white', 'text-[#9F1239]');
    active.classList.add('bg-[#9F1239]', 'text-white', 'shadow-sm');
  }
  renderFullThaniyans();
}

function computePanchangam() {
  const tz = document.getElementById('tz-select')?.value || 'Asia/Kolkata';
  const now = new Date();

  const localStr = now.toLocaleTimeString('en-US', {
    timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: true
  });
  const dateStr = now.toLocaleDateString('en-IN', {
    timeZone: tz, day: '2-digit', month: 'short', year: 'numeric'
  });
  const weekdayName = now.toLocaleDateString('en-US', { timeZone: tz, weekday: 'long' });
  const dayIndex = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].indexOf(weekdayName);

  const jd = (now.getTime() / 86400000) + 2440587.5;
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
    hi: ['प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पंचमी', 'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी', 'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी', 'पूर्णिमा',
         'प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पंचमी', 'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी', 'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी', 'अमावस्या']
  };

  const NAKS = {
    en: ['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashirsham', 'Thiruvadirai', 'Punarpoosam', 'Poosam', 'Ayilyam', 'Magam', 'Pooram', 'Uthiram', 'Hastham', 'Chithirai', 'Swathi', 'Visakam', 'Anusham', 'Kettai', 'Moolam', 'Pooradam', 'Uthiradam', 'Thiruvonam', 'Avittam', 'Sathayam', 'Poorattathi', 'Uthirattathi', 'Revathi'],
    ta: ['அஸ்வினி', 'பரணி', 'கார்த்திகை', 'ரோகிணி', 'மிருகசீரிஷம்', 'திருவாதிரை', 'புனர்பூசம்', 'பூசம்', 'ஆயில்யம்', 'மகம்', 'பூரம்', 'உத்திரம்', 'ஹஸ்தம்', 'சித்திரை', 'சுவாதி', 'விசாகம்', 'அனுஷம்', 'கேட்டை', 'மூலம்', 'பூராடம்', 'உத்திராடம்', 'திருவோணம்', 'அவிட்டம்', 'சதயம்', 'பூரட்டாதி', 'உத்திரட்டாதி', 'ரேவதி'],
    hi: ['अश्विनी', 'भरणी', 'कृत्तिका', 'रोहिणी', 'मृगशिरा', 'आर्द्रा', 'पुनर्वसु', 'पुष्य', 'आश्लेषा', 'मघा', 'पूर्वाफाल्गुनी', 'उत्तराफाल्गुनी', 'हस्त', 'चित्रा', 'स्वाति', 'विशाखा', 'अनुराधा', 'ज्येष्ठा', 'मूल', 'पूर्वाषाढ़ा', 'उत्तराषाढ़ा', 'श्रवण', 'धनिष्ठा', 'शतभिषा', 'पूर्वभाद्रपद', 'उत्तरभाद्रपद', 'रेवती']
  };

  const WEEKDAYS = {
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

  const safeIdx = dayIndex >= 0 ? dayIndex : 0;
  document.getElementById('panchang-gregorian').textContent = dateStr;
  document.getElementById('val-masa').textContent = MASAS[lang][masaNum];
  document.getElementById('val-paksha').textContent = pakshaText;
  document.getElementById('val-tithi').textContent = TITHIS[lang][tithiNum - 1];
  document.getElementById('val-local-time').textContent = localStr;
  document.getElementById('val-nakshatra').textContent = NAKS[lang][nakNum];
  document.getElementById('val-weekday').textContent = WEEKDAYS[lang][safeIdx];
  document.getElementById('val-rahu').textContent = RAHU[safeIdx];
  document.getElementById('val-yama').textContent = YAMA[safeIdx];
  document.getElementById('val-kuligai').textContent = KULI[safeIdx];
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
    meaning_ta: 'தேவராஜ தோழப்பரின் திருக்குமாரரும் ஸ்ரீ மணவாள மாமுனிகளின் அபிமான சிஷ்யருமான கோயில் கந்தாடை அப்பன் ஸ்வாமியின் தனியன்.',
    meaning_hi: 'देवराज तोळप्पर के सुपुत्र एवं श्री मणवाळ मामुनिगल के प्रिय शिष्य श्री कोविल कंधाडै अप्पन स्वामी का तनियन।'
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
    meaning_ta: 'தற்போதைய வர்த்தமான ஆசார்யரான ஸ்ரீ உ.வே. ஸ்ரீபெரும்பூதூர் கோயில் கந்தாடை அப்பன் ப்ரணதார்த்திஹராசார்ய ஸ்வாமியின் தனியன்.',
    meaning_hi: 'वर्तमान आचार्य श्री उ.वे. श्रीपेरुम्बुदूर कोविल कंधाडै अप्पन प्रणतार्तिहराचार्य स्वामी का तनियन।'
  },
  {
    category: 'thaniyan',
    title_en: 'Sri Appan Ramanujachariar Swami Avathara Sloka & Thaniyan',
    title_ta: 'ஸ்ரீ அப்பன் ராமானுஜாசாரியார் ஸ்வாமி தனியன்',
    title_hi: 'श्री अप्पन रामानुजाचार्य स्वामी तनियन',
    sanskrit_text: 'श्रीमद्वाधूलवरदार्यगुरोस्तनूजं श्रीवाससूरि पदपङ्कज राजहंसम् ।\nश्रीमन्नतार्तिहरदेशिक पौत्ररत्नं रामानुजं गुरुवरं शरणं प्रपद्ये ॥',
    tamil_text: 'ஸ்ரீமத் வதூலவர தார்யகுரோஸ் தனூஜம் ஸ்ரீவாஸஸூரி பதபங்கஜ ராஜ ஹம்ஸம் |\nஸ்ரீமந் நதார்த்தி ஹரதேசிக பௌத்ர ரத்னம் ராமானுஜம் குருவரம் சரணம் ப்ரபத்யே ||',
    english_iast: 'Śrīmadvādhūlavaradāryagurostanūjaṁ śrīvāsasūri padapaṅkaja rājahaṁsam | Śrīmannatārtiharadeśika pautraratnaṁ rāmānujam guruvaraṁ śaraṇaṁ prapadye ||',
    meaning_en: 'Born at Thiruvallikeni (Kairavani) on the banks of Pushkarini in Yuva Varusham, Margazhi Moolam.',
    meaning_ta: 'யுவ வருஷம் மார்கழி மாதம் மூல நட்சத்திரத்தில் திருவல்லிக்கேணியில் அவதரித்த ஆசார்யரின் தனியன்.',
    meaning_hi: 'युव संवत्सर मार्गशीर्ष मूल नक्षत्र में तिरुवल्लिकेणी में अवतरित आचार्य का तनियन।'
  },
  {
    category: 'vazhi',
    title_en: 'Kovil Kandhadai Appan Vazhi Thirunamam & Naal Paattu',
    title_ta: 'கோவில் கந்தாடை அப்பன் வாழித் திருநாமம் & நாள் பாட்டு',
    title_hi: 'कोविल कंधाडै अप्पन वाळि तिरुनामम',
    tamil_text: 'எதிராசன் நேராக இங்குதித்தோன் வாழியே\nஎழில் கந்தாடை அண்ணனுக்கு இளையவனார் வாழியே\nமதித்தபுகழ் கன்னி தன்னில் மகத்துதித்தோன் வாழியே\nமணவாளமாமுனிகள் மலரடியோன் வாழியே\nபதிபாரும் நூற்றெட்டும் பணியுமவன் வாழியே\nபதின்மர்கலை அனுதினமும் பகருமவன் வாழியே\nஎதிராசன் பாடியத்திற் கீடுரைப்போன் வாழியே\nஎழிலமர் கந்தாடையப்பன் இணையடிகள் வாழியே.',
    meaning_en: 'Vazhi Thirunamam celebrating Kovil Kandhadai Appan’s avatharam in Purattasi (Kanni) Magam, his exposition of Sri Bhashyam, and his service to Sri Manavala Mamunigal.',
    meaning_ta: 'புரட்டாசி மகத்தில் அவதரித்து ஸ்ரீபாஷ்யத்திற்கும் அருளிச்செயலுக்கும் வியாக்கியானம் அருளிய கோவில் கந்தாடை அப்பன் வாழித் திருநாமம்.',
    meaning_hi: 'पुरट्टासि मघम में अवतरित श्री कोविल कंधाडै अप्पन स्वामी का वाळि तिरुनामम।'
  },
  {
    category: 'thaniyan',
    title_en: 'Kovil Kandhadai Annan Thaniyan',
    title_ta: 'கோவில் கந்தாடையண்ணன் தனியன்',
    title_hi: 'कोविल कंधाडै अण्णन तनियन',
    sanskrit_text: 'सकलवेदान्त सारार्थ पूर्णाशयं विपुल वाधूल गोत्रोद्भवानां वरम् ।\nरुचिरजामातृयोगीन्द्र पादाश्रयं वरदनारायणं मद्गुरुं संश्रये ॥',
    tamil_text: 'ஸகலவேதாந்த ஸாரார்த்த பூர்ணாசயம் விபுல வாதூல கோத்ரோத்பவானாம் வரம் |\nருசிரஜாமாத்ருயோகீந்த்ர பாதாச்ரயம் வரதநாராயணம் மத்குரும் ஸம்ச்ரயே ||',
    english_iast: 'Sakalavedānta sārārtha pūrṇāśayaṁ vipula vādhūla gotrodbhavānāṁ varam | Rucirajāmātṛyogīndra pādāśrayaṁ varadanārāyaṇaṁ madguruṁ saṁśraye ||',
    meaning_en: 'Thaniyan of elder brother Sri Kovil Kandhadai Annan (Varadanarayanan), Purattasi Poorattathi.',
    meaning_ta: 'புரட்டாசி பூரட்டாதியில் அவதரித்த தமையனார் கோவில் கந்தாடை அண்ணன் ஸ்வாமியின் தனியன்.',
    meaning_hi: 'पुरट्टासि पूर्वभाद्रपद में अवतरित अग्रज श्री कोविल कंधाडै अण्णन स्वामी का तनियन।'
  },
  {
    category: 'purvacharya',
    title_en: 'Sri Manavala Mamunigal & Mudaliandan Thaniyans',
    title_ta: 'மணவாள மாமுனிகள் & முதலியாண்டான் தனியன்கள்',
    title_hi: 'श्री मणवाळ मामुनिगल एवं मुदलियांडान तनियन',
    sanskrit_text: 'श्रीशैलॆश दयापात्रं धीभक्त्यादि गुणार्णवम् । यतीन्द्र प्रवणं वन्दे रम्यजामातरं मुनिम् ॥\nपादुके यतिराजस्य कथयन्ति यदाख्यया । तस्य दाशरथेः पादौ शिरसा धारयाम्यहम् ॥',
    tamil_text: 'ஸ்ரீசைலேச தயாபாத்ரம் தீபக்த்யாதி குணார்ணவம் | யதீந்த்ர ப்ரவணம் வந்தே ரம்யஜாமாதரம் முநிம் ||\nபாதுகே யதிராஜஸ்ய கதயந்தி யதாக்யயா | தஸ்ய தாசரதே: பாதௌ சிரஸா தாரயாம்யஹம் ||',
    english_iast: 'Śrīśaileśa dayāpātraṁ dhībhaktyādi guṇārṇavam | Yatīndra pravaṇaṁ vande ramyajāmātaraṁ munim ||\nPāduke yatirājasya kathayanti yadākhyayā | Tasya dāśaratheḥ pādau śirasā dhārayāmyaham ||',
    meaning_en: 'Foundational Purvacharya Thaniyans of Sri Manavala Mamunigal (Aippasi Moolam) and Mudaliandan (Chithirai Punarpoosam).',
    meaning_ta: 'பூர்வாசார்யர்களான ஸ்ரீ மணவாள மாமுனிகள் மற்றும் முதலியாண்டான் தனியன்கள்.',
    meaning_hi: 'पूर्वाचार्य श्री मणवाळ मामुनिगल एवं मुदलियांडान के तनियन।'
  }
];

const DEFAULT_LINEAGE = [
  { gen: 1, eraGroup: 'era1', name_en: 'Emperumanar (Bhagavad Ramanuja)', name_ta: 'எம்பெருமானார் (பகவத் ராமாநுஜர்)', name_hi: 'एम्पेरुमानार (भगवद् रामानुजाचार्य)', era_or_star: '1017–1137 CE • Chithirai Thiruvadirai', sthalam: 'Sriperumbudur & Srirangam', bio_en: 'Foundational Acharya of Vishishtadvaita Sri Vaishnavism who established the 74 Simhasanadhipathis and entrusted Srirangam temple administration to Mudaliandan and Kandhadai Andan.', bio_ta: 'விசிஷ்டாத்வைத ஸ்ரீவைஷ்ணவ தரிசனத்தை நிலைநாட்டி, 74 சிம்மாசனாதிபதிகளை நியமித்த எம்பெருமானார்.', bio_hi: 'विशिष्टाद्वैत श्रीवैष्णव दर्शन के प्रवर्तक आचार्य, जिन्होंने 74 सिंहासनाधिपतियों की स्थापना की।' },
  { gen: 2, eraGroup: 'era1', name_en: 'Mudaliandan (Dasarathi)', name_ta: 'முதலியாண்டான் (தாசரதி)', name_hi: 'मुदलियांडान (दाशरथि)', era_or_star: 'Chithirai Punarpoosam • Vadhula Gothram', sthalam: 'Pachai Varanam', bio_en: 'Nephew and foremost disciple of Bhagavad Ramanuja, revered as Yatiraja Paduka (Ramanuja’s sacred sandals) and Tridandam; progenitor of all Kandhadai Acharya Purusha families.', bio_ta: 'எம்பெருமானாரின் மருமகனும் முதன்மை சீடருமான முதலியாண்டான்; யதிராஜ பாதுகா எனப் போற்றப்படுபவர்.', bio_hi: 'भगवद् रामानुज के भांजे एवं प्रमुख शिष्य, जिन्हें यतिराज पादुका कहा जाता है।' },
  { gen: 3, eraGroup: 'era1', name_en: 'Kandhadai Andan', name_ta: 'கந்தாடையாண்டான்', name_hi: 'कंधाडै आंडान', era_or_star: 'Maasi Punarpoosam', sthalam: 'Srirangam', bio_en: 'Illustrious son of Mudaliandan, appointed by Bhagavad Ramanuja to oversee Srirangam ("Kovil"), earning the ancestral title "Kovil Kandhadai".', bio_ta: 'முதலியாண்டானின் திருக்குமாரர்; ஸ்ரீரங்கம் திருக்கோயில் நிர்வாகப் பொறுப்பை ஏற்றதால் கோவில் கந்தாடை எனப் பெயர் பெற்றவர்.', bio_hi: 'मुदलियांडान के सुपुत्र, जिन्हें श्रीरंगम मंदिर प्रशासन का दायित्व प्राप्त हुआ।' },
  { gen: 4, eraGroup: 'era1', name_en: 'Thunnupugazh Kandhadai Thozhappar', name_ta: 'துன்னுபுகழ் கந்தாடைத் தோழப்பர்', name_hi: 'तुन्नुपुगळ कंधाडै तोळप्पर', era_or_star: 'Aadi Poorattathi', sthalam: 'Srirangam', bio_en: '4th Acharya in the Vadhula Kandhadai Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 4-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के चौथे आचार्य।' },
  { gen: 5, eraGroup: 'era1', name_en: 'Eeyan Ramanujachariar', name_ta: 'ஈயான் ராமாநுஜாசாரியர்', name_hi: 'ईयान रामानुजाचार्य', era_or_star: 'Purattasi Thiruvonam', sthalam: 'Srirangam', bio_en: '5th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 5-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के पाँचवें आचार्य।' },
  { gen: 6, eraGroup: 'era1', name_en: 'Thirukkopurathu Nayinar', name_ta: 'திருக்கோபுரத்து நயினார்', name_hi: 'तिरुक्कोपुरत्तु नयिनार', era_or_star: 'Maasi Kettai', sthalam: 'Srirangam', bio_en: '6th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 6-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के छठे आचार्य।' },
  { gen: 7, eraGroup: 'era1', name_en: 'Deivangal Perumal', name_ta: 'தெய்வங்கள் பெருமாள்', name_hi: 'दैवंगल पेरुमाळ', era_or_star: 'Avani Thiruvonam', sthalam: 'Srirangam', bio_en: '7th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 7-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के सातवें आचार्य।' },
  { gen: 8, eraGroup: 'era1', name_en: 'Devaraja Thozhappar', name_ta: 'தேவராஜ தோழப்பர்', name_hi: 'देवराज तोळप्पर', era_or_star: 'Chithirai Hastham', sthalam: 'Srirangam', bio_en: '8th Acharya; revered father of Sri Kovil Kandhadai Annan and Sri Kovil Kandhadai Appan.', bio_ta: 'கோவில் கந்தாடை அண்ணன் மற்றும் அப்பன் ஸ்வாமிகளின் திருத்தகப்பனார்.', bio_hi: 'कोविल कंधाडै अण्णन एवं अप्पन स्वामी के पूज्य पिता।' },

  { gen: 9, eraGroup: 'era2', name_en: 'Kovil Kandhadai Annan', name_ta: 'கோயில் கந்தாடை அண்ணன்', name_hi: 'कोविल कंधाडै अण्णन', era_or_star: 'Purattasi Poorattathi', sthalam: 'Srirangam', bio_en: 'Elder brother of Appan Swamy and foremost among the Ashtadiggajas of Sri Manavala Mamunigal.', bio_ta: 'ஸ்ரீ மணவாள மாமுனிகளின் அஷ்டதிக்கஜங்களில் முதன்மையானவர்.', bio_hi: 'श्री मणवाळ मामुनिगल के अष्टदिग्गजों में प्रमुख।' },
  { gen: 10, eraGroup: 'era2', name_en: 'Periya Kovil Kandhadai Appan (Srinivasa Guru)', name_ta: 'பெரியகோயில் கந்தாடையப்பன்', name_hi: 'पेरिय कोविल कंधाडै अप्पन', era_or_star: 'Purattasi Magam • Theertham: Karthigai Shukla Panchami', sthalam: 'Srirangam & Kanchipuram', bio_en: 'Cherished disciple of Sri Manavala Mamunigal, renowned for charama parva nishthai, author of Varavaramuni Vaibhava Vijayam, and founder of the Kanchipuram Appan Swamy Thirumaligai.', bio_ta: 'ஸ்ரீ மணவாள மாமுனிகளின் அபிமான சிஷ்யர்; வரவரமுனி வைபவ விஜயம் இயற்றியவரும் காஞ்சிபுரம் அப்பன் ஸ்வாமி திருமாளிகையை நிறுவியவரும் ஆவார்.', bio_hi: 'श्री मणवाळ मामुनिगल के प्रिय शिष्य, वरवरमुनि वैभव विजयम के रचयिता एवं कांचीपुरम अप्पन स्वामी तिरुमालिगै के संस्थापक।' },
  { gen: 11, eraGroup: 'era2', name_en: 'Appu Ayyangar', name_ta: 'அப்புவய்யங்கார்', name_hi: 'अप्पु अय्यंगार', era_or_star: 'Vaikasi Thiruvonam', sthalam: 'Kanchipuram', bio_en: '11th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 11-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 11वें आचार्य।' },
  { gen: 12, eraGroup: 'era2', name_en: 'Appuvinannan Varadachariar', name_ta: 'அப்பூவினண்ணன் வரதாசாரியர்', name_hi: 'अप्पूविनण्णन वरदाचार्य', era_or_star: 'Chithirai Moolam', sthalam: 'Kanchipuram', bio_en: '12th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 12-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 12वें आचार्य।' },
  { gen: 13, eraGroup: 'era2', name_en: 'Appuvinannan Venkatachariar', name_ta: 'அப்பூவினண்ணன் வேங்கடாசாரியர்', name_hi: 'अप्पूविनण्णन वेंकटाचार्य', era_or_star: 'Chithirai Visakam', sthalam: 'Kanchipuram', bio_en: '13th Acharya in the Thirumudi Vargam.', bio_ta: 'திருமுடிவர்க்கத்தில் 13-வது ஆசார்யர்.', bio_hi: 'तिरुमुडिवर्गम के 13वें आचार्य।' },
  { gen: 14, eraGroup: 'era2', name_en: 'Sareeraka Darpanam Annan Varadachariar', name_ta: 'சாரீரக தர்ப்பணம் அண்ணன் வரதாசாரியர்', name_hi: 'शारीरक दर्पणम अण्णन वरदाचार्य', era_or_star: 'Aani Swathi', sthalam: 'Kanchipuram', bio_en: '14th Acharya; celebrated Vedantic preceptor and expounder of Sareeraka Darpanam.', bio_ta: 'சாரீரக தர்ப்பணம் அருளிய வேதாந்த ஆசார்யர்.', bio_hi: 'शारीरक दर्पणम के प्रसिद्ध वेदांत आचार्य।' },

  { gen: 15, eraGroup: 'era3', name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', name_hi: 'प्रणतार्तिहराचार्य', era_or_star: '15th Generation', sthalam: 'Kanchipuram', bio_en: '15th Acharya in the Thirumudi Vargam.', bio_ta: '15-வது ஆசார்யர்.', bio_hi: '15वें आचार्य।' },
  { gen: 16, eraGroup: 'era3', name_en: 'Venkatachariar', name_ta: 'வேங்கடாசாரியர்', name_hi: 'वेंकटाचार्य', era_or_star: '16th Generation', sthalam: 'Kanchipuram', bio_en: '16th Acharya in the Thirumudi Vargam.', bio_ta: '16-வது ஆசார்யர்.', bio_hi: '16वें आचार्य।' },
  { gen: 17, eraGroup: 'era3', name_en: 'Appoorna Appangar Venkatachariar', name_ta: 'அப்பூர்ண அப்பங்கார் வேங்கடாசாரியர்', name_hi: 'अपूर्ण अप्पंगार वेंकटाचार्य', era_or_star: 'Aani Anusham', sthalam: 'Kanchipuram', bio_en: '17th Acharya in the Thirumudi Vargam.', bio_ta: '17-வது ஆசார்யர்.', bio_hi: '17वें आचार्य।' },
  { gen: 18, eraGroup: 'era3', name_en: 'Appoorna Appangar Varadachariar', name_ta: 'அப்பூர்ண அப்பங்கார் வரதாசாரியர்', name_hi: 'अपूर्ण अप्पंगार वरदाचार्य', era_or_star: '18th Generation', sthalam: 'Kanchipuram', bio_en: '18th Acharya in the Thirumudi Vargam.', bio_ta: '18-வது ஆசார்யர்.', bio_hi: '18वें आचार्य।' },
  { gen: 19, eraGroup: 'era3', name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', name_hi: 'प्रणतार्तिहराचार्य', era_or_star: 'Maasi Swathi', sthalam: 'Kanchipuram', bio_en: '19th Acharya in the Thirumudi Vargam.', bio_ta: '19-வது ஆசார்யர்.', bio_hi: '19वें आचार्य।' },
  { gen: 20, eraGroup: 'era3', name_en: 'Varadachariar', name_ta: 'வரதாசாரியர்', name_hi: 'वरदाचार्य', era_or_star: '20th Generation', sthalam: 'Kanchipuram', bio_en: '20th Acharya in the Thirumudi Vargam.', bio_ta: '20-வது ஆசார்யர்.', bio_hi: '20वें आचार्य।' },
  { gen: 21, eraGroup: 'era3', name_en: 'Venkatachariar', name_ta: 'வேங்கடாசாரியர்', name_hi: 'वेंकटाचार्य', era_or_star: '21st Generation', sthalam: 'Kanchipuram', bio_en: '21st Acharya in the Thirumudi Vargam.', bio_ta: '21-வது ஆசார்யர்.', bio_hi: '21वें आचार्य।' },
  { gen: 22, eraGroup: 'era3', name_en: 'Varadachariar', name_ta: 'வரதாசாரியர்', name_hi: 'वरदाचार्य', era_or_star: '22nd Generation', sthalam: 'Kanchipuram', bio_en: '22nd Acharya in the Thirumudi Vargam.', bio_ta: '22-வது ஆசார்யர்.', bio_hi: '22वें आचार्य।' },
  { gen: 23, eraGroup: 'era3', name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', name_hi: 'प्रणतार्तिहराचार्य', era_or_star: '23rd Generation', sthalam: 'Kanchipuram', bio_en: '23rd Acharya in the Thirumudi Vargam.', bio_ta: '23-வது ஆசார்யர்.', bio_hi: '23वें आचार्य।' },
  { gen: 24, eraGroup: 'era3', name_en: 'Periyappan Venkatachariar', name_ta: 'பெரியப்பன் வேங்கடாசாரியர்', name_hi: 'पेरियप्पन वेंकटाचार्य', era_or_star: 'Chithirai Karthigai', sthalam: 'Kanchipuram', bio_en: '24th Acharya in the Thirumudi Vargam.', bio_ta: '24-வது ஆசார்யர்.', bio_hi: '24वें आचार्य।' },
  { gen: 25, eraGroup: 'era3', name_en: 'Periyappoorna Appangar Varadachariar', name_ta: 'பெரியப்பூர்ண அப்பங்கார் வரதாசாரியர்', name_hi: 'पेरियप्पूर्ण अप्पंगार वरदाचार्य', era_or_star: 'Aadi Visakam', sthalam: 'Kanchipuram', bio_en: '25th Acharya in the Thirumudi Vargam.', bio_ta: '25-வது ஆசார்யர்.', bio_hi: '25वें आचार्य।' },
  { gen: 26, eraGroup: 'era3', name_en: 'Venkatachariar', name_ta: 'வேங்கடாசாரியர்', name_hi: 'वेंकटाचार्य', era_or_star: '26th Generation', sthalam: 'Kanchipuram', bio_en: '26th Acharya in the Thirumudi Vargam.', bio_ta: '26-வது ஆசார்யர்.', bio_hi: '26वें आचार्य।' },

  { gen: 27, eraGroup: 'era4', name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', name_hi: 'प्रणतार्तिहराचार्य', era_or_star: 'Panguni Magam', sthalam: 'Sriperumbudur', bio_en: '27th Acharya in the Thirumudi Vargam.', bio_ta: '27-வது ஆசார்யர்.', bio_hi: '27वें आचार्य।' },
  { gen: 28, eraGroup: 'era4', name_en: 'Periyaswami Venkatachariar', name_ta: 'பெரியஸ்வாமி வேங்கடாசாரியர்', name_hi: 'पेरियस्वामी वेंकटाचार्य', era_or_star: 'Aani Rohini', sthalam: 'Sriperumbudur', bio_en: '28th Acharya in the Thirumudi Vargam.', bio_ta: '28-வது ஆசார்யர்.', bio_hi: '28वें आचार्य।' },
  { gen: 29, eraGroup: 'era4', name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', name_hi: 'प्रणतार्तिहराचार्य', era_or_star: 'Avani Uthirattathi', sthalam: 'Sriperumbudur', bio_en: '29th Acharya in the Thirumudi Vargam.', bio_ta: '29-வது ஆசார்யர்.', bio_hi: '29वें आचार्य।' },
  { gen: 30, eraGroup: 'era4', name_en: 'Varadachariar', name_ta: 'வரதாசாரியர்', name_hi: 'वरदाचार्य', era_or_star: 'Maasi Moolam', sthalam: 'Sriperumbudur', bio_en: '30th Acharya; revered grandfather of the Varthamana Swami.', bio_ta: 'வர்த்தமான ஸ்வாமியின் பிதாமஹர்.', bio_hi: 'वर्तमान स्वामी के पूज्य पितामह।' },
  { gen: 31, eraGroup: 'era4', name_en: 'Appan Ramanujachariar', name_ta: 'அப்பன் ராமானுஜாசாரியர்', name_hi: 'अप्पन रामानुजाचार्य', era_or_star: 'Margazhi Moolam • Avatharam: Thiruvallikeni', sthalam: 'Sriperumbudur', bio_en: '31st Acharya, born at Kairavani (Thiruvallikeni) in Yuva Varusham; Ubhaya Vedanta scholar and father of the present Swami.', bio_ta: 'திருவல்லிக்கேணியில் அவதரித்த உபய வேதாந்த வித்வான்; வர்த்தமான ஸ்வாமியின் திருத்தகப்பனார்.', bio_hi: 'तिरुवल्लिकेणी में अवतरित उभय वेदांत विद्वान; वर्तमान स्वामी के पिता।' },
  { gen: 32, eraGroup: 'era4', name_en: 'Sri U.Ve. Sriperumbudur Kovil Kandhadai Appan Pranatharthiharacharya Swami', name_ta: 'ஸ்ரீ உ.வே. ஸ்ரீபெரும்பூதூர் கோயில் கந்தாடை அப்பன் ப்ரணதார்த்திஹராசார்ய ஸ்வாமி', name_hi: 'श्री उ.वे. श्रीपेरुम्बुदूर कोविल कंधाडै अप्पन प्रणतार्तिहराचार्य स्वामी', era_or_star: 'Margazhi Visakam • Varthamana Swami', sthalam: 'Lakshmi Bhavanam, Sriperumbudur', bio_en: '32nd & Varthamana Acharya presiding at Lakshmi Bhavanam, 18 North Mada Street, Sriperumbudur, guiding shishyas in Samashrayanam and Nithya Thiruvaradhanam.', bio_ta: 'லக்ஷ்மி பவனம், 18 வடக்குமாட வீதி, ஸ்ரீபெரும்பூதூரில் எழுந்தருளியுள்ள தற்போதைய வர்த்தமான ஆசார்யர்.', bio_hi: 'लक्ष्मी भवनम, 18 उत्तर माड वीथी, श्रीपेरुम्बुदूर में विराजमान वर्तमान आचार्य।' }
];

let cache = { events: [], thaniyans: DEFAULT_THANIYANS, lineage: DEFAULT_LINEAGE, content: [] };

const SACRED_VERSES = [
  {
    sanskrit: 'वरदगुरु चरणं वरवरमुनिवर्य घनकृपा पात्रम् । प्रवरगुण रत्न जलधिं प्रणमामि श्रीनिवास गुरुवर्यम् ॥',
    tamil: 'வரதகுரு சரணம் வரவரமுநிவர்ய கநக்ருபா பாத்ரம் | ப்ரவரகுண ரத்ந ஜலதிம் ப்ரணமாமி ஸ்ரீநிவாஸ குருவர்யம் ||',
    meaning_en: 'Thaniyan of Sri Kovil Kandhadai Appan (Srinivasa Guru), recipient of Sri Manavala Mamunigal’s grace.',
    meaning_ta: 'ஸ்ரீ மணவாள மாமுனிகளின் கிருபைக்குப் பாத்திரமான கோவில் கந்தாடை அப்பன் தனியன்.',
    meaning_hi: 'श्री मणवाळ मामुनिगल की कृपा के पात्र कोविल कंधाडै अप्पन स्वामी का तनियन।'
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
    meaning_en: 'From Varavaramuni Dinacharyai — Kovil Kandhadai Appan guiding Sri Manavala Mamunigal’s lotus feet.',
    meaning_ta: 'வரவரமுனி தினசர்யை — ஸ்ரீ மணவாள மாமுனிகளின் திருவடிகளை கோவில் கந்தாடை அப்பன் தாங்கி நடத்திச் செல்லும் வைபவம்.',
    meaning_hi: 'वरवरमुनि दिनचर्या — श्री मणवाळ मामुनिगल के चरणकमलों को संभालते हुए कोविल कंधाडै अप्पन।'
  }
];

const I18N = {
  en: {
    topDisclaimer: 'Shishya Community Archive • Not an Official Thirumaligai Website',
    navSub: 'Sriperumbudur • Kanchipuram • Vadhula Gothram',
    navTitle: 'Kovil Kandhadai Appan Thirumaligai',
    otherLang: 'Other Languages ▾',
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
    homeVaibhavamTitle: 'Thirumaligai Heritage & Varthamana Swami',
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
    pillVazhi: 'Vazhi Thirunamam & Naal Paattu',
    pillPurva: 'Purvacharyas',
    lineageKicker: 'Sri Vadhula Gothra Acharya Parampara',
    fullLineageTitle: 'Thirumudi Vargam (32 Generations)',
    fullLineageSub: 'The spiritual and hereditary Acharya succession descending from Bhagavad Ramanuja and Mudaliandan (Yatiraja Paduka), through Sri Manavala Mamunigal’s disciple Periya Kovil Kandhadai Appan, down to the Varthamana Acharya.',
    searchPlaceholder: 'Search Acharya or Nakshatram...',
    fullVaibhavamTitle: 'Kovil Kandhadai Appan & Thirumaligai Vaibhavam',
    fullVaibhavamSub: 'Historical Chronicles, Sacred Deities & Sampradaya Traditions',
    backHome: '← Back to Home',
    noEvents: 'No upcoming sancharam announcements posted yet.',
    copy: 'Copy',
    copied: 'Copied',
    share: 'Share ↗',
    footerDisclaimer: 'Disclaimer: This is a community-maintained shishya archive and information portal created to organize publicly shared announcements, Thaniyans, and Guru Parampara records. It is not an official website of the Thirumaligai.'
  },
  ta: {
    topDisclaimer: 'சிஷ்யர்களின் தகவல் தளம் • அதிகாரப்பூர்வ இணையதளம் அல்ல',
    navSub: 'ஸ்ரீபெரும்பூதூர் • காஞ்சிபுரம் • வாதூல கோத்ரம்',
    navTitle: 'கோவில் கந்தாடை அப்பன் திருமாளிகை',
    otherLang: 'பிற மொழிகள் ▾',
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
    fullThaniyanSub: 'நித்ய அனுசந்தானத்திற்கான ஆசார்ய தனியன்கள் மற்றும் நாள் பாட்டு',
    pillAll: 'அனைத்துப் பாடல்கள்',
    pillThaniyan: 'ஆசார்ய தனியன்கள்',
    pillVazhi: 'வாழித் திருநாமம் & நாள் பாட்டு',
    pillPurva: 'பூர்வாசார்யர்கள்',
    lineageKicker: 'ஸ்ரீ வாதூல கோத்ர ஆசார்ய பரம்பரை',
    fullLineageTitle: 'திருமுடிவர்க்கம் (32 தலைமுறைகள்)',
    fullLineageSub: 'பகவத் ராமாநுஜர் மற்றும் முதலியாண்டான் தொடங்கி, ஸ்ரீ மணவாள மாமுனிகளின் சீடர் பெரிய கோவில் கந்தாடை அப்பன் வழியாக வர்த்தமான ஆசார்யர் வரை தொடரும் குரு பரம்பரை.',
    searchPlaceholder: 'ஆசார்யர் அல்லது நட்சத்திரம் தேடுக...',
    fullVaibhavamTitle: 'கோவில் கந்தாடை அப்பன் & திருமாளிகை வைபவம்',
    fullVaibhavamSub: 'வரலாற்றுச் சிறப்புகள், திருவாராதன மூர்த்திகள் & ஸம்ப்ரதாயம்',
    backHome: '← முகப்புக்குத் திரும்பு',
    noEvents: 'தற்போது புதிய சஞ்சார அறிவிப்புகள் எதுவும் பதிவிடப்படவில்லை.',
    copy: 'நகலெடு',
    copied: 'நகலெடுக்கப்பட்டது',
    share: 'பகிர் ↗',
    footerDisclaimer: 'குறிப்பு: இது சிஷ்யர்களின் பயன்பாட்டிற்காக உருவாக்கப்பட்ட தகவல், தனியன் மற்றும் குரு பரம்பரை தொகுப்புத் தளமாகும். திருமாளிகையின் அதிகாரப்பூர்வ இணையதளம் அல்ல.'
  },
  hi: {
    topDisclaimer: 'शिष्य समुदाय संग्रह • यह तिरुमालिगै की आधिकारिक वेबसाइट नहीं है',
    navSub: 'श्रीपेरुम्बुदूर • कांचीपुरम • वाधूल गोत्र',
    navTitle: 'कोविल कंधाडै अप्पन तिरुमालिगै',
    otherLang: 'अन्य भाषाएं ▾',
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
    fullLineageSub: 'भगवद् रामानुजाचार्य एवं मुदलियांडान (यतिराज पादुका) से आरंभ होकर श्री मणवाळ मामुनिगल के शिष्य पेरिय कोविल कंधाडै अप्पन से वर्तमान आचार्य तक की गुरु परंपरा।',
    searchPlaceholder: 'आचार्य या नक्षत्र खोजें...',
    fullVaibhavamTitle: 'कोविल कंधाडै अप्पन एवं तिरुमालिगै वैभव',
    fullVaibhavamSub: 'ऐतिहासिक विवरण, तिरुवाराधन पेरुमाळ एवं संप्रदाय परंपरा',
    backHome: '← मुख्य पृष्ठ',
    noEvents: 'अभी कोई नई संचारम सूचना उपलब्ध नहीं है।',
    copy: 'कॉपी करें',
    copied: 'कॉपी हो गया',
    share: 'साझा करें ↗',
    footerDisclaimer: 'सूचना: यह शिष्यों की सुविधा हेतु बनाया गया सामुदायिक सूचना एवं तनियन संग्रह पोर्टल है। यह तिरुमालिगै की आधिकारिक वेबसाइट नहीं है।'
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
  ['en', 'ta', 'hi'].forEach(code => {
    const btn = document.getElementById('btn-' + code);
    if (!btn) return;
    btn.className = code === lang
      ? 'px-3 py-1.5 rounded-lg bg-[#9A3412] text-white shadow-sm transition cursor-pointer'
      : 'px-3 py-1.5 rounded-lg text-[#6E2614] hover:text-[#261E1B] transition cursor-pointer';
  });

  const t = I18N[lang];
  const map = {
    'top-disclaimer': t.topDisclaimer,
    'nav-sub': t.navSub,
    'nav-title': t.navTitle,
    'btn-other-lang': t.otherLang,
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
  };

  Object.entries(map).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });

  const searchInput = document.getElementById('lineage-search');
  if (searchInput) searchInput.placeholder = t.searchPlaceholder;

  renderPanchangam();
  renderVerse();
  renderAll();
}

function copyText(text, btn) {
  navigator.clipboard.writeText(text);
  const t = I18N[lang];
  btn.textContent = t.copied;
  setTimeout(() => btn.textContent = t.copy, 1400);
}

function shareWhatsApp(title, meta) {
  const msg = `*${title}*\n${meta}\n\n${window.location.origin}`; window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
}

function renderEventCard(e) {
  const t = I18N[lang];
  const title = (lang === 'ta' && e.title_ta) ? e.title_ta : e.title_en;
  const desc = (lang === 'ta' && e.description_ta) ? e.description_ta : (e.description_en || '');
  return `
  <article class="p-5 hover:bg-[#FFFDF9] transition ${e.is_pinned ? 'bg-[#FFF7ED]/70 border-l-4 border-l-[#EA580C]' : ''}">
    <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
      <div class="flex items-center gap-2 text-xs">
        ${e.event_date ? `<span class="bg-[#FFEDD5] text-[#9A3412] font-bold px-2.5 py-0.5 rounded-md">${e.event_date}</span>` : ''}
        ${e.location ? `<span class="text-[#C2410C] font-semibold">• ${e.location}</span>` : ''}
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
}

function renderThaniyanCard(item) {
  const t = I18N[lang];
  const title = item['title_' + lang] || item.title_en || item.title;
  const meaning = item['meaning_' + lang] || item.meaning_en || item.meaning || '';
  const skt = item.sanskrit_text || item.devanagari_text || '';
  return `
  <div class="p-5 sm:p-6 hover:bg-[#FFFDF9] transition space-y-2.5">
    <div class="flex items-center justify-between gap-2">
      <h3 class="font-heritage text-sm sm:text-base font-bold text-[#881337]">${title}</h3>
      <button type="button" onclick="copyText(\`${(item.tamil_text + (item.english_iast ? '\n' + item.english_iast : '')).replace(/`/g, '')}\`, this)"
        class="cursor-pointer text-xs font-bold bg-[#FFE4E6] hover:bg-[#E11D48] hover:text-white text-[#9F1239] px-3 py-1 rounded-lg transition shrink-0">
        ${t.copy}
      </button>
    </div>
    ${skt ? `<p class="font-sanskrit text-xs sm:text-sm text-[#9F1239] font-medium whitespace-pre-line leading-relaxed bg-[#FFF1F2] px-3.5 py-2.5 rounded-xl border-l-2 border-[#F43F5E]">${skt}</p>` : ''}
    <p class="font-tamil text-sm sm:text-base font-semibold text-stone-900 whitespace-pre-line leading-loose">${item.tamil_text}</p>${lang === 'en' && item.english_iast ? `<p class="text-xs italic text-stone-600 whitespace-pre-line">${item.english_iast}</p>` : ''}
    ${meaning ? `<p class="text-xs text-stone-600 pt-1">${meaning}</p>` : ''}
  </div>`;
}

function renderFullThaniyans() {
  const filtered = currentThaniyanCat === 'all'
    ? cache.thaniyans
    : cache.thaniyans.filter(t => (t.category || 'thaniyan') === currentThaniyanCat);
  document.getElementById('full-thaniyans-list').innerHTML = filtered.map(renderThaniyanCard).join('');
}

function renderFullLineageTree() {
  const query = (document.getElementById('lineage-search')?.value || '').toLowerCase().trim();
  const eras = [
    {
      id: 'era1',
      badge: lang === 'ta' ? 'தலைமுறைகள் 01 – 08' : lang === 'hi' ? 'पीढ़ी 01 – 08' : 'Generations 01 – 08',
      title: lang === 'ta' ? 'எம்பெருமானார் & முதலியாண்டான் காலம் (ஸ்ரீரங்கம்)' : lang === 'hi' ? 'भगवद् रामानुज एवं मुदलियांडान काल (श्रीरंगम)' : 'Bhagavad Ramanuja & Mudaliandan Era (Srirangam)',
      desc: lang === 'ta'
        ? 'பகவத் ராமாநுஜரின் திருவடி சம்பந்தம் பெற்ற முதலியாண்டான் (வாதூல கோத்ரம்) மற்றும் ஸ்ரீரங்கம் திருக்கோயில் நிர்வாகப் பொறுப்பேற்ற கந்தாடை ஆண்டான் பரம்பரை.'
        : lang === 'hi'
          ? 'भगवद् रामानुज से संबंधित मुदलियांडान (वाधूल गोत्र) एवं श्रीरंगम मंदिर प्रशासन संभालने वाले कंधाडै आंडान की परंपरा।'
          : 'Foundational Vadhula Gothra lineage descending from Mudaliandan (Yatiraja Paduka) and Kandhadai Andan, entrusted with Srirangam ("Kovil") administration.'
    },
    {
      id: 'era2',
      badge: lang === 'ta' ? 'தலைமுறைகள் 09 – 14' : lang === 'hi' ? 'पीढ़ी 09 – 14' : 'Generations 09 – 14',
      title: lang === 'ta' ? 'மணவாள மாமுனிகள் & பெரிய கோயில் கந்தாடையப்பன் காலம்' : lang === 'hi' ? 'श्री मणवाळ मामुनिगल एवं पेरिय कोविल कंधाडै अप्पन काल' : 'Sri Manavala Mamunigal & Ashtadiggaja Era (Kanchipuram)',
      desc: lang === 'ta'
        ? 'ஸ்ரீ மணவாள மாமுனிகளின் அஷ்டதிக்கஜங்களான கோவில் கந்தாடை அண்ணன் மற்றும் பெரிய கோவில் கந்தாடை அப்பன் (புரட்டாசி மகம்) காஞ்சிபுரத்தில் திருமாளிகை நிறுவிய காலம்.'
        : lang === 'hi'
          ? 'श्री मणवाळ मामुनिगल के अष्टदिग्गज कोविल कंधाडै अण्णन एवं पेरिय कोविल कंधाडै अप्पन द्वारा कांचीपुरम तिरुमालिगै की स्थापना।'
          : 'Era of brothers Kovil Kandhadai Annan and Periya Kovil Kandhadai Appan (Purattasi Magam), establishment of the Kanchipuram Thirumaligai, and Sareeraka Darpanam scholarship.'
    },
    {
      id: 'era3',
      badge: lang === 'ta' ? 'தலைமுறைகள் 15 – 26' : lang === 'hi' ? 'पीढ़ी 15 – 26' : 'Generations 15 – 26',
      title: lang === 'ta' ? 'காஞ்சிபுரம் ஆசார்ய பரம்பரை' : lang === 'hi' ? 'कांचीपुरम आचार्य परंपरा' : 'Kanchipuram Acharya Succession',
      desc: lang === 'ta'
        ? 'காஞ்சிபுரம் அப்பன் ஸ்வாமி திருமாளிகையில் நித்ய திருவாராதனத்தையும் சமாச்ரயண ஸம்ப்ரதாயத்தையும் வளர்த்த ஆசார்யர்கள்.'
        : lang === 'hi'
          ? 'कांचीपुरम अप्पन स्वामी तिरुमालिगै में नित्य तिरुवाराधनम एवं समाश्रयण संप्रदाय को आगे बढ़ाने वाले आचार्य।'
          : 'Successive preceptors who safeguarded the daily Thiruvaradhanam of Sri Kalyana Ramar and Samashrayana traditions in Kanchipuram.'
    },
    {
      id: 'era4',
      badge: lang === 'ta' ? 'தலைமுறைகள் 27 – 32' : lang === 'hi' ? 'पीढ़ी 27 – 32' : 'Generations 27 – 32',
      title: lang === 'ta' ? 'ஸ்ரீபெரும்பூதூர் திருமாளிகை & வர்த்தமான ஸ்வாமி' : lang === 'hi' ? 'श्रीपेरुम्बुदूर तिरुमालिगै एवं वर्तमान स्वामी' : 'Sriperumbudur Seat & Varthamana Acharya',
      desc: lang === 'ta'
        ? 'ஸ்ரீபெரும்பூதூர் லக்ஷ்மி பவனத்தில் எழுந்தருளியுள்ள ஆசார்யர்கள் மற்றும் தற்போதைய வர்த்தமான ஸ்வாமி ஸ்ரீ உ.வே. ப்ரணதார்த்திஹராசார்ய ஸ்வாமி.'
        : lang === 'hi'
          ? 'श्रीपेरुम्बुदूर लक्ष्मी भवनम में विराजमान आचार्य एवं वर्तमान स्वामी श्री उ.वे. प्रणतार्तिहराचार्य स्वामी।'
          : 'Modern Acharya lineage centered at Lakshmi Bhavanam, 18 North Mada Street, Sriperumbudur, down to Varthamana Swami Sri U.Ve. Pranatharthiharacharya Swami.'
    }
  ];

  const container = document.getElementById('full-lineage-tree');
  container.innerHTML = eras.map(era => {
    const nodes = cache.lineage.filter(n => {
      const matchesEra = (n.eraGroup || 'era3') === era.id;
      if (!matchesEra) return false;
      if (!query) return true;
      return (n.name_en || '').toLowerCase().includes(query) ||
             (n.name_ta || '').toLowerCase().includes(query) ||
             (n.name_hi || '').toLowerCase().includes(query) ||
             (n.era_or_star || '').toLowerCase().includes(query) ||
             (n.bio_en || '').toLowerCase().includes(query);
    });

    if (!nodes.length) return '';

    return `
      <section class="glass-panel border border-[#99F6E4] overflow-hidden">
        <div class="bg-gradient-to-r from-[#F0FDFA] to-[#CCFBF1] px-6 py-4 border-b border-[#99F6E4]">
          <span class="inline-block text-[10px] uppercase tracking-wider font-extrabold bg-[#0F766E] text-white px-2.5 py-0.5 rounded-full">
            ${era.badge}
          </span>
          <h3 class="font-heritage text-base sm:text-lg font-extrabold text-[#115E59] mt-1.5">${era.title}</h3>
          <p class="text-xs text-stone-600 mt-1">${era.desc}</p>
        </div>

        <div class="p-5 sm:p-6">
          <div class="relative border-l-2 border-[#14B8A6] ml-3.5 pl-6 space-y-5">
            ${nodes.map((n, i) => {
              const num = n.gen || (i + 1);
              const isHighlight = num === 1 || num === 2 || num === 10 || num === 31 || num === 32;
              const name = n['name_' + lang] || n.name_en;
              const bio = n['bio_' + lang] || n.bio_en || '';
              return `
              <div class="relative rounded-2xl p-4 sm:p-5 border ${isHighlight ? 'bg-gradient-to-br from-[#F0FDFA] to-white border-[#5EEAD4] shadow-sm' : 'bg-white border-[#E2E8F0]'} transition hover:border-[#0D9488]">
                <span class="w-4 h-4 rounded-full ${isHighlight ? 'bg-[#0F766E] ring-4 ring-[#CCFBF1]' : 'bg-[#5EEAD4] ring-4 ring-[#F0FDFA]'} absolute -left-[33px] top-5"></span>
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2.5">
                    <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#CCFBF1] text-[#0F766E] text-xs font-extrabold shrink-0">
                      ${String(num).padStart(2, '0')}
                    </span>
                    <div>
                      <h4 class="font-bold text-sm sm:text-base text-[#115E59]">${name}</h4>
                      ${lang === 'en' && n.name_ta ? `<span class="font-tamil text-xs text-[#0F766E] font-medium block">${n.name_ta}</span>` : ''}
                    </div>
                  </div>
                  <div class="flex flex-wrap gap-1.5">
                    ${n.era_or_star ? `<span class="text-[11px] font-bold bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4] px-2.5 py-0.5 rounded-full">${n.era_or_star}</span>` : ''}
                    ${n.sthalam ? `<span class="text-[11px] font-semibold bg-amber-50 text-amber-900 border border-amber-200 px-2.5 py-0.5 rounded-full">${n.sthalam}</span>` : ''}
                  </div>
                </div>
                ${bio ? `<p class="text-xs sm:text-sm text-stone-600 mt-2.5 leading-relaxed border-t border-stone-100 pt-2.5">${bio}</p>` : ''}
              </div>`;
            }).join('')}
          </div>
        </div>
      </section>`;
  }).join('');
}

function renderAll() {
  const t = I18N[lang];

  const eventsHtml = cache.events.length
    ? cache.events.map(renderEventCard).join('')
    : `<div class="p-7 text-center text-xs font-medium text-stone-500">${t.noEvents}</div>`;
  document.getElementById('home-events-list').innerHTML = cache.events.length
    ? cache.events.slice(0, 3).map(renderEventCard).join('')
    : eventsHtml;
  document.getElementById('full-events-list').innerHTML = eventsHtml;

  document.getElementById('home-thaniyans-list').innerHTML = cache.thaniyans.slice(0, 3).map(renderThaniyanCard).join('');
  renderFullThaniyans();

  const keyGens = [1, 2, 10, 31, 32];
  const highlights = cache.lineage.filter(n => keyGens.includes(n.gen));
  document.getElementById('home-lineage-preview').innerHTML = highlights.map(n => `
    <div onclick="switchView('lineage')" class="cursor-pointer p-4 hover:bg-[#F0FDFA]/70 transition">
      <div class="flex items-start justify-between gap-2">
        <div>
          <h3 class="font-bold text-xs sm:text-sm text-[#115E59]">
            <span class="inline-block bg-[#CCFBF1] text-[#0F766E] px-1.5 py-0.5 rounded text-[10px] mr-1.5">${String(n.gen).padStart(2, '0')}</span>${n['name_' + lang] || n.name_en}
          </h3>
          <p class="text-[11px] text-stone-500 mt-0.5 pl-7">${n.era_or_star || ''}</p>
        </div>
        <span class="text-xs text-[#0D9488] font-bold">→</span>
      </div>
    </div>
  `).join('');

  renderFullLineageTree();

  const hist = cache.content.find(c => c.section_key === 'history');
  const customText = hist ? ((lang === 'ta' && hist.body_ta) ? hist.body_ta : hist.body_en) : '';

  if (lang === 'ta') {
    document.getElementById('home-vaibhavam-body').innerHTML = `
      <p><strong>வர்த்தமான ஸ்வாமி:</strong> ஸ்ரீ உ.வே. ஸ்ரீபெரும்பூதூர் கோயில் கந்தாடை அப்பன் ப்ரணதார்த்திஹராசார்ய ஸ்வாமி (திருநட்சத்திரம்: மார்கழி விசாகம்).</p
