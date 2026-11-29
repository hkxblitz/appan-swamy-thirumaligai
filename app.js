let lang = 'en';
let verseIdx = 0;
let currentView = 'home';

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

// Authentic Thaniyans & Vazhi Thirunamams (Clean Titles without page markers)
const DEFAULT_THANIYANS = [
  {
    category: 'thaniyan',
    title: 'Kovil Kandhadai Appan Swami Thaniyan',
    sanskrit_text: 'वरदगुरु चरणं वरवरमुनिवर्य घनकृपा पात्रम् ।\nप्रवरगुण रत्न जलधिं प्रणमामि श्रीनिवास गुरुवर्यम् ॥\nदेशिकं श्रीनिवासाख्यं देवराज गुरोस्सुतम् ।\nभूषितं सद्गुणैर्वन्दे जीवितं मम सर्वदा ॥',
    tamil_text: 'வரதகுரு சரணம் வரவரமுநிவர்ய கநக்ருபா பாத்ரம் |\nப்ரவரகுண ரத்ந ஜலதிம் ப்ரணமாமி ஸ்ரீநிவாஸ குருவர்யம் ||\nதேசிகம் ஸ்ரீநிவாஸாக்யம் தேவராஜ குரோஸ்ஸுதம் |\nபூஷிதம் ஸத்குணைர்வந்தே ஜீவிதம் மம ஸர்வதா ||',
    english_iast: 'Varadhaguru charaṇaṁ varavaramunivarya ghanakṛpā pātram | Pravaraguṇa ratna jaladhiṁ praṇamāmi śrīnivāsa guruvaryam ||\nDeśikaṁ śrīnivāsākhyaṁ devarāja gurossutam | Bhūṣitaṁ sadguṇairvande jīvitaṁ mama sarvadā ||',
    meaning: 'Dual Thaniyan saluting Sri Kovil Kandhadai Appan (Srinivasa Desikan), son of Devaraja Thozhappar and beloved disciple of Sri Manavala Mamunigal.'
  },
  {
    category: 'thaniyan',
    title: 'Varthamana Swami — Sri Pranatharthiharacharya Swami Thaniyan',
    sanskrit_text: 'वाधूलान्वय वार्धीन्दुं रामानुजगुरोः सुतम् ।\nतत्प्राप्तोभयवेदान्तं प्रणतार्ति हरं भजे ॥',
    tamil_text: 'வாதூலான்வய வார்தீந்தும் ராமானுஜகுரோ: ஸுதம் |\nதத்ப்ராப் தோபயவேதாந்தம் ப்ரணதார்த்தி ஹரம் பஜே ||',
    english_iast: 'Vādhūlānvaya vārdhīnduṁ rāmānujaguroḥ sutam | Tatprāptobhayavedāntaṁ praṇatārti haraṁ bhaje ||',
    meaning: 'Thaniyan of the Varthamana Acharya, Sri U.Ve. Sriperumbudur Kovil Kandhadai Appan Pranatharthiharacharya Swami, master of Ubhaya Vedanta.'
  },
  {
    category: 'thaniyan',
    title: 'Sri Appan Ramanujachariar Swami Avathara Sloka & Thaniyan',
    sanskrit_text: 'श्रीमद्वाधूलवरदार्यगुरोस्तनूजं श्रीवाससूरि पदपङ्कज राजहंसम् ।\nश्रीमन्नतार्तिहरदेशिक पौत्ररत्नं रामानुजं गुरुवरं शरणं प्रपद्ये ॥',
    tamil_text: 'ஸ்ரீமத் வதூலவர தார்யகுரோஸ் தனூஜம் ஸ்ரீவாஸஸூரி பதபங்கஜ ராஜ ஹம்ஸம் |\nஸ்ரீமந் நதார்த்தி ஹரதேசிக பௌத்ர ரத்னம் ராமானுஜம் குருவரம் சரணம் ப்ரபத்யே ||',
    english_iast: 'Śrīmadvādhūlavaradāryagurostanūjaṁ śrīvāsasūri padapaṅkaja rājahaṁsam | Śrīmannatārtiharadeśika pautraratnaṁ rāmānujam guruvaraṁ śaraṇaṁ prapadye ||',
    meaning: 'Born at Thiruvallikeni (Kairavani) on the banks of Pushkarini in Yuva Varusham, Margazhi Moolam.'
  },
  {
    category: 'vazhi',
    title: 'Kovil Kandhadai Appan Vazhi Thirunamam & Naal Paattu',
    tamil_text: 'எதிராசன் நேராக இங்குதித்தோன் வாழியே\nஎழில் கந்தாடை அண்ணனுக்கு இளையவனார் வாழியே\nமதித்தபுகழ் கன்னி தன்னில் மகத்துதித்தோன் வாழியே\nமணவாளமாமுனிகள் மலரடியோன் வாழியே\nபதிபாரும் நூற்றெட்டும் பணியுமவன் வாழியே\nபதின்மர்கலை அனுதினமும் பகருமவன் வாழியே\nஎதிராசன் பாடியத்திற் கீடுரைப்போன் வாழியே\nஎழிலமர் கந்தாடையப்பன் இணையடிகள் வாழியே.',
    meaning: 'Vazhi Thirunamam celebrating Kovil Kandhadai Appan’s avatharam in Purattasi (Kanni) Magam, his exposition of Sri Bhashyam, and his service to Sri Manavala Mamunigal.'
  },
  {
    category: 'thaniyan',
    title: 'Kovil Kandhadai Annan Thaniyan',
    sanskrit_text: 'सकलवेदान्त सारार्थ पूर्णाशयं विपुल वाधूल गोत्रोद्भवानां वरम् ।\nरुचिरजामातृयोगीन्द्र पादाश्रयं वरदनारायणं मद्गुरुं संश्रये ॥',
    tamil_text: 'ஸகலவேதாந்த ஸாரார்த்த பூர்ணாசயம் விபுல வாதூல கோத்ரோத்பவானாம் வரம் |\nருசிரஜாமாத்ருயோகீந்த்ர பாதாச்ரயம் வரதநாராயணம் மத்குரும் ஸம்ச்ரயே ||',
    english_iast: 'Sakalavedānta sārārtha pūrṇāśayaṁ vipula vādhūla gotrodbhavānāṁ varam | Rucirajāmātṛyogīndra pādāśrayaṁ varadanārāyaṇaṁ madguruṁ saṁśraye ||',
    meaning: 'Thaniyan of elder brother Sri Kovil Kandhadai Annan (Varadanarayanan), Purattasi Poorattathi.'
  },
  {
    category: 'purvacharya',
    title: 'Sri Manavala Mamunigal & Mudaliandan Thaniyans',
    sanskrit_text: 'श्रीशैलॆश दयापात्रं धीभक्त्यादि गुणार्णवम् । यतीन्द्र प्रवणं वन्दे रम्यजामातरं मुनिम् ॥\nपादुके यतिराजस्य कथयन्ति यदाख्यया । तस्य दाशरथेः पादौ शिरसा धारयाम्यहम् ॥',
    tamil_text: 'ஸ்ரீசைலேச தயாபாத்ரம் தீபக்த்யாதி குணார்ணவம் | யதீந்த்ர ப்ரவணம் வந்தே ரம்யஜாமாதரம் முநிம் ||\nபாதுகே யதிராஜஸ்ய கதயந்தி யதாக்யயா | தஸ்ய தாசரதே: பாதௌ சிரஸா தாரயாம்யஹம் ||',
    english_iast: 'Śrīśaileśa dayāpātraṁ dhībhaktyādi guṇārṇavam | Yatīndra pravaṇaṁ vande ramyajāmātaraṁ munim ||\nPāduke yatirājasya kathayanti yadākhyayā | Tasya dāśaratheḥ pādau śirasā dhārayāmyaham ||',
    meaning: 'Foundational Purvacharya Thaniyans of Sri Manavala Mamunigal (Aippasi Moolam) and Mudaliandan (Chithirai Punarpoosam).'
  }
];

// Complete 32-Generation Thirumudi Vargam grouped by Historical Eras
const DEFAULT_LINEAGE = [
  { gen: 1, eraGroup: 'era1', name_en: 'Emperumanar (Bhagavad Ramanuja)', name_ta: 'எம்பெருமானார் (பகவத் ராமாநுஜர்)', era_or_star: '1017–1137 CE • Chithirai Thiruvadirai', sthalam: 'Sriperumbudur & Srirangam', bio_en: 'Foundational Acharya of Vishishtadvaita Sri Vaishnavism who established the 74 Simhasanadhipathis and entrusted Srirangam temple administration to Mudaliandan and Kandhadai Andan.' },
  { gen: 2, eraGroup: 'era1', name_en: 'Mudaliandan (Dasarathi)', name_ta: 'முதலியாண்டான் (தாசரதி)', era_or_star: 'Chithirai Punarpoosam • Vadhula Gothram', sthalam: 'Pachai Varanam (Nazharpettai)', bio_en: 'Nephew and foremost disciple of Bhagavad Ramanuja, revered as Yatiraja Paduka (Ramanuja’s sacred sandals) and Tridandam; progenitor of all Kandhadai Acharya Purusha families.' },
  { gen: 3, eraGroup: 'era1', name_en: 'Kandhadai Andan', name_ta: 'கந்தாடையாண்டான்', era_or_star: 'Maasi Punarpoosam', sthalam: 'Srirangam', bio_en: 'Illustrious son of Mudaliandan, appointed by Bhagavad Ramanuja to oversee the daily administration of Srirangam ("Kovil"), earning the ancestral prefix "Kovil Kandhadai".' },
  { gen: 4, eraGroup: 'era1', name_en: 'Thunnupugazh Kandhadai Thozhappar', name_ta: 'துன்னுபுகழ் கந்தாடைத் தோழப்பர்', era_or_star: 'Aadi Poorattathi', sthalam: 'Srirangam', bio_en: 'Celebrated scholar in the Vadhula Kandhadai lineage who preserved the Srirangam temple traditions and Ubhaya Vedanta scholarship.' },
  { gen: 5, eraGroup: 'era1', name_en: 'Eeyan Ramanujachariar', name_ta: 'ஈயான் ராமாநுஜாசாரியர்', era_or_star: 'Purattasi Thiruvonam', sthalam: 'Srirangam', bio_en: '5th Acharya in the Thirumudi Vargam succession.' },
  { gen: 6, eraGroup: 'era1', name_en: 'Thirukkopurathu Nayinar', name_ta: 'திருக்கோபுரத்து நயினார்', era_or_star: 'Maasi Kettai', sthalam: 'Srirangam', bio_en: '6th Acharya in the Thirumudi Vargam succession.' },
  { gen: 7, eraGroup: 'era1', name_en: 'Deivangal Perumal', name_ta: 'தெய்வங்கள் பெருமாள்', era_or_star: 'Avani Thiruvonam', sthalam: 'Srirangam', bio_en: '7th Acharya in the Thirumudi Vargam succession.' },
  { gen: 8, eraGroup: 'era1', name_en: 'Devaraja Thozhappar', name_ta: 'தேவராஜ தோழப்பர்', era_or_star: 'Chithirai Hastham', sthalam: 'Srirangam', bio_en: '8th Acharya in the lineage; revered father of Sri Kovil Kandhadai Annan and Sri Kovil Kandhadai Appan.' },

  { gen: 9, eraGroup: 'era2', name_en: 'Kovil Kandhadai Annan', name_ta: 'கோயில் கந்தாடை அண்ணன்', era_or_star: 'Purattasi Poorattathi', sthalam: 'Srirangam', bio_en: 'Elder brother of Appan Swamy. Following a divine dream of Lord Ranganatha, he surrendered to Sri Manavala Mamunigal and became the foremost among his Ashtadiggajas.' },
  { gen: 10, eraGroup: 'era2', name_en: 'Periya Kovil Kandhadai Appan (Srinivasa Guru)', name_ta: 'பெரியகோயில் கந்தாடையப்பன்', era_or_star: 'Purattasi Magam • Theertham: Karthigai Shukla Panchami', sthalam: 'Srirangam & Kanchipuram', bio_en: 'Cherished disciple of Sri Manavala Mamunigal, renowned for charama parva nishthai (steadfast devotion to one’s Acharya), author of Varavaramuni Vaibhava Vijayam, and founder of the Kanchipuram Appan Swamy Thirumaligai.' },
  { gen: 11, eraGroup: 'era2', name_en: 'Appu Ayyangar', name_ta: 'அப்புவய்யங்கார்', era_or_star: 'Vaikasi Thiruvonam • Theertham: Margazhi Krishnashtami', sthalam: 'Kanchipuram', bio_en: '11th Acharya in the Thirumudi Vargam succession.' },
  { gen: 12, eraGroup: 'era2', name_en: 'Appuvinannan Varadachariar', name_ta: 'அப்பூவினண்ணன் வரதாசாரியர்', era_or_star: 'Chithirai Moolam • Theertham: Maasi Krishna Dwitiyai', sthalam: 'Kanchipuram', bio_en: '12th Acharya in the Thirumudi Vargam succession.' },
  { gen: 13, eraGroup: 'era2', name_en: 'Appuvinannan Venkatachariar', name_ta: 'அப்பூவினண்ணன் வேங்கடாசாரியர்', era_or_star: 'Chithirai Visakam', sthalam: 'Kanchipuram', bio_en: '13th Acharya in the Thirumudi Vargam succession.' },
  { gen: 14, eraGroup: 'era2', name_en: 'Sareeraka Darpanam Annan Varadachariar', name_ta: 'சாரீரக தர்ப்பணம் அண்ணன் வரதாசாரியர்', era_or_star: 'Aani Swathi', sthalam: 'Kanchipuram', bio_en: '14th Acharya; celebrated Vedantic preceptor and expounder of Sareeraka Darpanam.' },

  { gen: 15, eraGroup: 'era3', name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', era_or_star: '15th Generation', sthalam: 'Kanchipuram', bio_en: '15th Acharya in the Thirumudi Vargam.' },
  { gen: 16, eraGroup: 'era3', name_en: 'Venkatachariar', name_ta: 'வேங்கடாசாரியர்', era_or_star: '16th Generation', sthalam: 'Kanchipuram', bio_en: '16th Acharya in the Thirumudi Vargam.' },
  { gen: 17, eraGroup: 'era3', name_en: 'Appoorna Appangar Venkatachariar', name_ta: 'அப்பூர்ண அப்பங்கார் வேங்கடாசாரியர்', era_or_star: 'Aani Anusham', sthalam: 'Kanchipuram', bio_en: '17th Acharya in the Thirumudi Vargam.' },
  { gen: 18, eraGroup: 'era3', name_en: 'Appoorna Appangar Varadachariar', name_ta: 'அப்பூர்ண அப்பங்கார் வரதாசாரியர்', era_or_star: '18th Generation', sthalam: 'Kanchipuram', bio_en: '18th Acharya in the Thirumudi Vargam.' },
  { gen: 19, eraGroup: 'era3', name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', era_or_star: 'Maasi Swathi', sthalam: 'Kanchipuram', bio_en: '19th Acharya in the Thirumudi Vargam.' },
  { gen: 20, eraGroup: 'era3', name_en: 'Varadachariar', name_ta: 'வரதாசாரியர்', era_or_star: '20th Generation', sthalam: 'Kanchipuram', bio_en: '20th Acharya in the Thirumudi Vargam.' },
  { gen: 21, eraGroup: 'era3', name_en: 'Venkatachariar', name_ta: 'வேங்கடாசாரியர்', era_or_star: '21st Generation', sthalam: 'Kanchipuram', bio_en: '21st Acharya in the Thirumudi Vargam.' },
  { gen: 22, eraGroup: 'era3', name_en: 'Varadachariar', name_ta: 'வரதாசாரியர்', era_or_star: '22nd Generation', sthalam: 'Kanchipuram', bio_en: '22nd Acharya in the Thirumudi Vargam.' },
  { gen: 23, eraGroup: 'era3', name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', era_or_star: '23rd Generation', sthalam: 'Kanchipuram', bio_en: '23rd Acharya in the Thirumudi Vargam.' },
  { gen: 24, eraGroup: 'era3', name_en: 'Periyappan Venkatachariar', name_ta: 'பெரியப்பன் வேங்கடாசாரியர்', era_or_star: 'Chithirai Karthigai', sthalam: 'Kanchipuram', bio_en: '24th Acharya in the Thirumudi Vargam.' },
  { gen: 25, eraGroup: 'era3', name_en: 'Periyappoorna Appangar Varadachariar', name_ta: 'பெரியப்பூர்ண அப்பங்கார் வரதாசாரியர்', era_or_star: 'Aadi Visakam', sthalam: 'Kanchipuram', bio_en: '25th Acharya in the Thirumudi Vargam.' },
  { gen: 26, eraGroup: 'era3', name_en: 'Venkatachariar', name_ta: 'வேங்கடாசாரியர்', era_or_star: '26th Generation', sthalam: 'Kanchipuram', bio_en: '26th Acharya in the Thirumudi Vargam.' },

  { gen: 27, eraGroup: 'era4', name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', era_or_star: 'Panguni Magam', sthalam: 'Kanchipuram / Sriperumbudur', bio_en: '27th Acharya in the Thirumudi Vargam.' },
  { gen: 28, eraGroup: 'era4', name_en: 'Periyaswami Venkatachariar', name_ta: 'பெரியஸ்வாமி வேங்கடாசாரியர்', era_or_star: 'Aani Rohini', sthalam: 'Sriperumbudur', bio_en: '28th Acharya in the Thirumudi Vargam.' },
  { gen: 29, eraGroup: 'era4', name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', era_or_star: 'Avani Uthirattathi • Theertham: Margazhi Shukla Prathamai', sthalam: 'Sriperumbudur', bio_en: '29th Acharya in the Thirumudi Vargam.' },
  { gen: 30, eraGroup: 'era4', name_en: 'Varadachariar', name_ta: 'வரதாசாரியர்', era_or_star: 'Maasi Moolam • Theertham: Purattasi Shukla Dashami', sthalam: 'Sriperumbudur', bio_en: '30th Acharya; revered grandfather of the Varthamana Swami.' },
  { gen: 31, eraGroup: 'era4', name_en: 'Appan Ramanujachariar', name_ta: 'அப்பன் ராமானுஜாசாரியர்', era_or_star: 'Margazhi Moolam • Avatharam: Thiruvallikeni', sthalam: 'Sriperumbudur', bio_en: '31st Acharya, born at Kairavani (Thiruvallikeni) in Yuva Varusham; Ubhaya Vedanta scholar and father of the present Swami.' },
  { gen: 32, eraGroup: 'era4', name_en: 'Sri U.Ve. Sriperumbudur Kovil Kandhadai Appan Pranatharthiharacharya Swami', name_ta: 'ஸ்ரீ உ.வே. ஸ்ரீபெரும்பூதூர் கோயில் கந்தாடை அப்பன் ப்ரணதார்த்திஹராசார்ய ஸ்வாமி', era_or_star: 'Margazhi Visakam • Varthamana Swami', sthalam: 'Lakshmi Bhavanam, Sriperumbudur', bio_en: '32nd & Varthamana Acharya presiding over the Thirumaligai at Lakshmi Bhavanam, 18 North Mada Street, Sriperumbudur, guiding shishyas in Samashrayanam and Nithya Thiruvaradhanam.' }
];

let cache = { events: [], thaniyans: DEFAULT_THANIYANS, lineage: DEFAULT_LINEAGE, content: [] };

const SACRED_VERSES = [
  {
    sanskrit: 'वरदगुरु चरणं वरवरमुनिवर्य घनकृपा पात्रम् । प्रवरगुण रत्न जलधिं प्रणमामि श्रीनिवास गुरुवर्यम् ॥',
    tamil: 'வரதகுரு சரணம் வரவரமுநிவர்ய கநக்ருபா பாத்ரம் | ப்ரவரகுண ரத்ந ஜலதிம் ப்ரணமாமி ஸ்ரீநிவாஸ குருவர்யம் ||',
    meaning_en: 'Thaniyan of Sri Kovil Kandhadai Appan (Srinivasa Guru), recipient of Sri Manavala Mamunigal’s grace.',
    meaning_ta: 'ஸ்ரீ மணவாள மாமுனிகளின் கிருபைக்குப் பாத்திரமான கோவில் கந்தாடை அப்பன் தனியன்.'
  },
  {
    sanskrit: 'वाधूलान्वय वार्धीन्दुं रामानुजगुरोः सुतम् । तत्प्राप्तोभयवेदान्तं प्रणतार्ति हरं भजे ॥',
    tamil: 'வாதூலான்வய வார்தீந்தும் ராமானுஜகுரோ: ஸுதம் | தத்ப்ராப் தோபயவேதாந்தம் ப்ரணதார்த்தி ஹரம் பஜே ||',
    meaning_en: 'Thaniyan of Varthamana Swami Sri U.Ve. Pranatharthiharacharya Swami.',
    meaning_ta: 'வர்த்தமான ஸ்வாமி ஸ்ரீ உ.வே. ப்ரணதார்த்திஹராசார்ய ஸ்வாமி தனியன்.'
  },
  {
    sanskrit: 'पार्श्वतः पाणिपद्माभ्यां परिगृह्य भवत्प्रियौ । विन्यस्यन्तं शनैरङ्घ्री मृदुलौ मेदिनीतले ॥',
    tamil: 'பார்ச்வத: பாணிபத்மாப்யாம் பரிக்ருஹ்ய பவத்ப்ரியௌ | விந்யஸ்யந்தம் சநைர் அங்க்ரீ ம்ருதுலௌ மேதிநீதலே ||',
    meaning_en: 'From Varavaramuni Dinacharyai — Kovil Kandhadai Appan gently guiding Sri Manavala Mamunigal’s lotus feet.',
    meaning_ta: 'வரவரமுனி தினசர்யை — ஸ்ரீ மணவாள மாமுனிகளின் திருவடிகளை கோவில் கந்தாடை அப்பன் தாங்கி நடத்திச் செல்லும் வைபவம்.'
  }
];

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

  document.getElementById('nav-title').textContent = lang === 'ta' ? 'கோவில் கந்தாடை அப்பன் திருமாளிகை' : 'Kovil Kandhadai Appan Thirumaligai';
  document.getElementById('nav-home').textContent = lang === 'ta' ? 'முகப்பு' : 'Home';
  document.getElementById('nav-events').textContent = lang === 'ta' ? 'சஞ்சாரம் & அறிவிப்புகள்' : 'Sancharam & Notices';
  document.getElementById('nav-thaniyans').textContent = lang === 'ta' ? 'தனியன்கள்' : 'Thaniyans';
  document.getElementById('nav-lineage').textContent = lang === 'ta' ? 'குரு பரம்பரை' : 'Guru Parampara';
  document.getElementById('nav-vaibhavam').textContent = lang === 'ta' ? 'திருமாளிகை வைபவம்' : 'Thirumaligai Vaibhavam';

  renderPanchangam();
  renderVerse();
  renderAll();
}

function copyText(text, btn) {
  navigator.clipboard.writeText(text);
  btn.textContent = lang === 'ta' ? 'நகலெடுக்கப்பட்டது' : 'Copied';
  setTimeout(() => btn.textContent = lang === 'ta' ? 'நகலெடு' : 'Copy', 1400);
}

function shareWhatsApp(title, meta) {
  const msg = `*${title}*\n${meta}\n\n${window.location.origin}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
}

function renderEventCard(e) {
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
        ${lang === 'ta' ? 'பகிர் ↗' : 'Share ↗'}
      </button>
    </div>
    <h3 class="font-editorial text-lg font-semibold text-[#431407] leading-snug">${title}</h3>
    ${e.poster_url ? `<img src="${e.poster_url}" alt="Patrika" loading="lazy" class="mt-3 rounded-xl border border-[#FED7AA] max-h-80 object-contain bg-stone-50" />` : ''}
    ${desc ? `<p class="text-xs sm:text-sm text-stone-700 mt-2 whitespace-pre-line leading-relaxed">${desc}</p>` : ''}
  </article>`;
}

function renderThaniyanCard(item) {
  const skt = item.sanskrit_text || item.devanagari_text || '';
  return `
  <div class="p-5 sm:p-6 hover:bg-[#FFFDF9] transition space-y-2.5">
    <div class="flex items-center justify-between gap-2">
      <h3 class="font-heritage text-sm sm:text-base font-bold text-[#881337]">${item.title}</h3>
      <button type="button" onclick="copyText(\`${(item.tamil_text + (item.english_iast ? '\n' + item.english_iast : '')).replace(/`/g, '')}\`, this)"
        class="cursor-pointer text-xs font-bold bg-[#FFE4E6] hover:bg-[#E11D48] hover:text-white text-[#9F1239] px-3 py-1 rounded-lg transition shrink-0">
        ${lang === 'ta' ? 'நகலெடு' : 'Copy'}
      </button>
    </div>
    ${skt ? `<p class="font-sanskrit text-xs sm:text-sm text-[#9F1239] font-medium whitespace-pre-line leading-relaxed bg-[#FFF1F2] px-3.5 py-2.5 rounded-xl border-l-2 border-[#F43F5E]">${skt}</p>` : ''}
    <p class="font-tamil text-sm sm:text-base font-semibold text-stone-900 whitespace-pre-line leading-loose">${item.tamil_text}</p>
    ${lang === 'en' && item.english_iast ? `<p class="text-xs italic text-stone-600 whitespace-pre-line">${item.english_iast}</p>` : ''}
    ${item.meaning ? `<p class="text-xs text-stone-600 pt-1">${item.meaning}</p>` : ''}
  </div>`;
}

function renderFullThaniyans() {
  const cat = document.getElementById('thaniyan-cat-filter')?.value || 'all';
  const filtered = cat === 'all' ? cache.thaniyans : cache.thaniyans.filter(t => (t.category || 'thaniyan') === cat);
  document.getElementById('full-thaniyans-list').innerHTML = filtered.map(renderThaniyanCard).join('');
}

function renderFullLineageTree() {
  const query = (document.getElementById('lineage-search')?.value || '').toLowerCase().trim();
  const eras = [
    {
      id: 'era1',
      badge: 'Generations 01 – 08',
      title: lang === 'ta' ? 'எம்பெருமானார் & முதலியாண்டான் காலம் (ஸ்ரீரங்கம்)' : 'Bhagavad Ramanuja & Mudaliandan Era (Srirangam)',
      desc: lang === 'ta'
        ? 'பகவத் ராமாநுஜரின் திருவடி சம்பந்தம் பெற்ற முதலியாண்டான் (வாதூல கோத்ரம்) மற்றும் ஸ்ரீரங்கம் திருக்கோயில் நிர்வாகப் பொறுப்பேற்ற கந்தாடை ஆண்டான் பரம்பரை.'
        : 'Foundational Vadhula Gothra lineage descending from Mudaliandan (Yatiraja Paduka) and Kandhadai Andan, entrusted with Srirangam ("Kovil") administration.'
    },
    {
      id: 'era2',
      badge: 'Generations 09 – 14',
      title: lang === 'ta' ? 'மணவாள மாமுனிகள் & பெரிய கோயில் கந்தாடையப்பன் காலம்' : 'Sri Manavala Mamunigal & Ashtadiggaja Era (Kanchipuram)',
      desc: lang === 'ta'
        ? 'ஸ்ரீ மணவாள மாமுனிகளின் அஷ்டதிக்கஜங்களான கோவில் கந்தாடை அண்ணன் மற்றும் பெரிய கோவில் கந்தாடை அப்பன் (புரட்டாசி மகம்) காஞ்சிபுரத்தில் திருமாளிகை நிறுவிய பொற்காலம்.'
        : 'Golden era of brothers Kovil Kandhadai Annan and Periya Kovil Kandhadai Appan (Purattasi Magam), establishment of the Kanchipuram Thirumaligai, and Sareeraka Darpanam scholarship.'
    },
    {
      id: 'era3',
      badge: 'Generations 15 – 26',
      title: lang === 'ta' ? 'காஞ்சிபுரம் ஆசார்ய பரம்பரை' : 'Kanchipuram Acharya Succession',
      desc: lang === 'ta'
        ? 'காஞ்சிபுரம் அப்பன் ஸ்வாமி திருமாளிகையில் நித்ய திருவாராதனத்தையும் சமாச்ரயண ஸம்ப்ரதாயத்தையும் வளர்த்த ஆசார்யர்கள்.'
        : 'Successive preceptors who safeguarded the daily Thiruvaradhanam of Sri Kalyana Ramar and Samashrayana traditions in Kanchipuram.'
    },
    {
      id: 'era4',
      badge: 'Generations 27 – 32',
      title: lang === 'ta' ? 'ஸ்ரீபெரும்பூதூர் திருமாளிகை & வர்த்தமான ஸ்வாமி' : 'Sriperumbudur Seat & Varthamana Acharya',
      desc: lang === 'ta'
        ? 'ஸ்ரீபெரும்பூதூர் லக்ஷ்மி பவனத்தில் எழுந்தருளியுள்ள ஆசார்யர்கள் மற்றும் தற்போதைய வர்த்தமான ஸ்வாமி ஸ்ரீ உ.வே. ப்ரணதார்த்திஹராசார்ய ஸ்வாமி.'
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
              return `
              <div class="relative rounded-2xl p-4 sm:p-5 border ${isHighlight ? 'bg-gradient-to-br from-[#F0FDFA] to-white border-[#5EEAD4] shadow-sm' : 'bg-white border-[#E2E8F0]'} transition hover:border-[#0D9488]">
                <span class="w-4 h-4 rounded-full ${isHighlight ? 'bg-[#0F766E] ring-4 ring-[#CCFBF1]' : 'bg-[#5EEAD4] ring-4 ring-[#F0FDFA]'} absolute -left-[33px] top-5"></span>
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2.5">
                    <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#CCFBF1] text-[#0F766E] text-xs font-extrabold shrink-0">
                      ${String(num).padStart(2, '0')}
                    </span>
                    <div>
                      <h4 class="font-bold text-sm sm:text-base text-[#115E59]">
                        ${(lang === 'ta' && n.name_ta) ? n.name_ta : n.name_en}
                      </h4>
                      ${lang === 'en' && n.name_ta ? `<span class="font-tamil text-xs text-[#0F766E] font-medium block">${n.name_ta}</span>` : ''}
                    </div>
                  </div>
                  <div class="flex flex-wrap gap-1.5">
                    ${n.era_or_star ? `<span class="text-[11px] font-bold bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4] px-2.5 py-0.5 rounded-full">${n.era_or_star}</span>` : ''}
                    ${n.sthalam ? `<span class="text-[11px] font-semibold bg-amber-50 text-amber-900 border border-amber-200 px-2.5 py-0.5 rounded-full">${n.sthalam}</span>` : ''}
                  </div>
                </div>
                ${n.bio_en ? `<p class="text-xs sm:text-sm text-stone-600 mt-2.5 leading-relaxed border-t border-stone-100 pt-2.5">${(lang === 'ta' && n.bio_ta) ? n.bio_ta : n.bio_en}</p>` : ''}
              </div>`;
            }).join('')}
          </div>
        </div>
      </section>`;
  }).join('');
}

function renderAll() {
  const noEventsMsg = lang === 'ta'
    ? 'தற்போது புதிய சஞ்சார அறிவிப்புகள் எதுவும் பதிவிடப்படவில்லை.'
    : 'No upcoming sancharam announcements posted yet.';

  // Home & Full Events
  const eventsHtml = cache.events.length
    ? cache.events.map(renderEventCard).join('')
    : `<div class="p-7 text-center text-xs font-medium text-stone-500">${noEventsMsg}</div>`;
  document.getElementById('home-events-list').innerHTML = cache.events.length
    ? cache.events.slice(0, 3).map(renderEventCard).join('')
    : eventsHtml;
  document.getElementById('full-events-list').innerHTML = eventsHtml;

  // Home Featured Thaniyans (Top 3) & Full Thaniyans
  document.getElementById('home-thaniyans-list').innerHTML = cache.thaniyans.slice(0, 3).map(renderThaniyanCard).join('');
  renderFullThaniyans();

  // Home Key Milestones Preview (Emperumanar, Mudaliandan, Appan Swamy, Appan Ramanujachariar, Varthamana Swami)
  const keyGens = [1, 2, 10, 31, 32];
  const highlights = cache.lineage.filter(n => keyGens.includes(n.gen));
  document.getElementById('home-lineage-preview').innerHTML = highlights.map(n => `
    <div onclick="switchView('lineage')" class="cursor-pointer p-4 hover:bg-[#F0FDFA]/70 transition">
      <div class="flex items-start justify-between gap-2">
        <div>
          <h3 class="font-bold text-xs sm:text-sm text-[#115E59]">
            <span class="inline-block bg-[#CCFBF1] text-[#0F766E] px-1.5 py-0.5 rounded text-[10px] mr-1.5">${String(n.gen).padStart(2, '0')}</span>
            ${(lang === 'ta' && n.name_ta) ? n.name_ta : n.name_en}
          </h3>
          <p class="text-[11px] text-stone-500 mt-0.5 pl-7">${n.era_or_star || ''}</p>
        </div>
        <span class="text-xs text-[#0D9488] font-bold">→</span>
      </div>
    </div>
  `).join('');

  renderFullLineageTree();

  // Home & Full Vaibhavam
  const hist = cache.content.find(c => c.section_key === 'history');
  const customText = hist ? ((lang === 'ta' && hist.body_ta) ? hist.body_ta : hist.body_en) : '';

  document.getElementById('home-vaibhavam-body').innerHTML = lang === 'ta'
    ? `<p><strong>வர்த்தமான ஸ்வாமி:</strong> ஸ்ரீ உ.வே. ஸ்ரீபெரும்பூதூர் கோயில் கந்தாடை அப்பன் ப்ரணதார்த்திஹராசார்ய ஸ்வாமி (திருநட்சத்திரம்: மார்கழி விசாகம்).</p>
       <p class="mt-2"><strong>திருமாளிகை இருப்பிடம்:</strong> லக்ஷ்மி பவனம், 18, வடக்குமாட வீதி, ஸ்ரீபெரும்பூதூர் மற்றும் காஞ்சிபுரம் அப்பன் ஸ்வாமி திருமாளிகை.</p>`
    : `<p><strong>Varthamana Acharya:</strong> Sri U.Ve. Sriperumbudur Kovil Kandhadai Appan Pranatharthiharacharya Swami (Thirunakshatram: Margazhi Visakam).</p>
       <p class="mt-2"><strong>Thirumaligai Seats:</strong> Lakshmi Bhavanam, 18 North Mada Street, Sriperumbudur &amp; Appan Swamy Thirumaligai, Kanchipuram.</p>`;

  document.getElementById('full-vaibhavam-content').innerHTML = `
    <div class="grid sm:grid-cols-2 gap-5">
      <div class="bg-[#EEF2FF]/70 border border-[#C7D2FE] rounded-2xl p-5 space-y-2">
        <span class="text-[10px] uppercase tracking-wider font-extrabold text-[#4338CA]">Foundational Acharya</span>
        <h3 class="font-heritage text-base font-bold text-[#312E81]">Sri Kovil Kandhadai Appan (Srinivasa Guru)</h3>
        <p class="text-xs sm:text-sm text-stone-700 leading-relaxed">
          Born in Srirangam in the sacred Vadhula Gothra lineage of Mudaliandan as the younger brother of Kovil Kandhadai Annan, Sri Kovil Kandhadai Appan (Thirunakshatram: <strong>Purattasi Magam</strong>) was deeply cherished by <strong>Sri Manavala Mamunigal</strong> for his exemplary <em>charama parva nishthai</em> and composed the celebrated Sanskrit work <em>Varavaramuni Vaibhava Vijayam</em>.
        </p>
      </div>

      <div class="bg-[#FFFBEB]/80 border border-[#FDE68A] rounded-2xl p-5 space-y-2">
        <span class="text-[10px] uppercase tracking-wider font-extrabold text-[#B45309]">Thiruvaradhana Perumal</span>
        <h3 class="font-heritage text-base font-bold text-[#78350F]">Sri Kalyana Ramar &amp; Nithya Thiruvaradhanam</h3>
        <p class="text-xs sm:text-sm text-stone-700 leading-relaxed">
          At the Kanchipuram Appan Swamy Thirumaligai, the sacred <em>Thiruvaradhana</em> deities originally worshipped by Swami Erumbiyappa—<strong>Sri Kalyana Ramar</strong> with Thayar, Sri Lakshmanan, and Sri Thiruvadi—are worshipped daily, with Sri Chakravarthi Thirumagan’s <em>Thirukalyanam</em> celebrated every Purattasi Magam.
        </p>
      </div>

      <div class="bg-[#F0FDFA]/80 border border-[#99F6E4] rounded-2xl p-5 space-y-2">
        <span class="text-[10px] uppercase tracking-wider font-extrabold text-[#0F766E]">Present Acharya &amp; Seat</span>
        <h3 class="font-heritage text-base font-bold text-[#115E59]">Sriperumbudur Thirumaligai (Lakshmi Bhavanam)</h3>
        <p class="text-xs sm:text-sm text-stone-700 leading-relaxed">
          Presided over by the 32nd Acharya in the Thirumudi Vargam, <strong>Sri U.Ve. Sriperumbudur Kovil Kandhadai Appan Pranatharthiharacharya Swami</strong> (Margazhi Visakam), at <strong>Lakshmi Bhavanam, 18 North Mada Street, Sriperumbudur</strong>, continuing the Samashrayana and Ubhaya Vedanta traditions.
        </p>
      </div>

      <div class="bg-[#FFF1F2]/70 border border-[#FECDD3] rounded-2xl p-5 space-y-2">
        <span class="text-[10px] uppercase tracking-wider font-extrabold text-[#BE123C]">Sampradaya Observances</span>
        <h3 class="font-heritage text-base font-bold text-[#881337]">Key Annual Thirunakshatrams</h3>
        <ul class="text-xs sm:text-sm text-stone-700 space-y-1">
          <li>• <strong>Purattasi Magam:</strong> Periya Kovil Kandhadai Appan Thirunakshatram</li>
          <li>• <strong>Aippasi Moolam:</strong> Sri Manavala Mamunigal Thirunakshatram</li>
          <li>• <strong>Margazhi Moolam:</strong> Sri Appan Ramanujachariar Swami</li>
          <li>• <strong>Margazhi Visakam:</strong> Varthamana Swami Thirunakshatram</li>
          <li>• <strong>Chithirai Punarpoosam &amp; Thiruvadirai:</strong> Mudaliandan &amp; Emperumanar</li>
        </ul>
      </div>
    </div>
    ${customText ? `<div class="pt-5 border-t border-[#E0E7FF] whitespace-pre-line font-editorial text-base text-stone-800">${customText}</div>` : ''}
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
    if (ln.data && ln.data.length > 5) cache.lineage = ln.data;
    if (ct.data) cache.content = ct.data;

    renderAll();
  } catch (err) {
    console.warn('Supabase sync pending:', err);
  }
}

loadData();
