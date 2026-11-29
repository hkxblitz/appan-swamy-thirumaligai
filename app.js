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

// Verified Thaniyans & Vazhi Thirunamams from the Thirumaligai Book (Pages 4-30)
const DEFAULT_THANIYANS = [
  {
    title: 'Kovil Kandhadai Appan Swami Thaniyan (Book p. 7)',
    sanskrit_text: 'वरदगुरु चरणं वरवरमुनिवर्य घनकृपा पात्रम् ।\nप्रवरगुण रत्न जलधिं प्रणमामि श्रीनिवास गुरुवर्यम् ॥\nदेशिकं श्रीनिवासाख्यं देवराज गुरोस्सुतम् ।\nभूषितं सद्गुणैर्वन्दे जीवितं मम सर्वदा ॥',
    tamil_text: 'வரதகுரு சரணம் வரவரமுநிவர்ய கநக்ருபா பாத்ரம் |\nப்ரவரகுண ரத்ந ஜலதிம் ப்ரணமாமி ஸ்ரீநிவாஸ குருவர்யம் ||\nதேசிகம் ஸ்ரீநிவாஸாக்யம் தேவராஜ குரோஸ்ஸுதம் |\nபூஷிதம் ஸத்குணைர்வந்தே ஜீவிதம் மம ஸர்வதா ||',
    english_iast: 'Varadhaguru charaṇaṁ varavaramunivarya ghanakṛpā pātram | Pravaraguṇa ratna jaladhiṁ praṇamāmi śrīnivāsa guruvaryam ||\nDeśikaṁ śrīnivāsākhyaṁ devarāja gurossutam | Bhūṣitaṁ sadguṇairvande jīvitaṁ mama sarvadā ||',
    meaning: 'Dual Thaniyan of Sri Kovil Kandhadai Appan (Srinivasa Desikan, son of Devaraja Guru and disciple of Sri Manavala Mamunigal).'
  },
  {
    title: 'Varthamana Swami — Sri Pranatharthiharacharya Swami Thaniyan (Book p. 4)',
    sanskrit_text: 'वाधूलान्वय वार्धीन्दुं रामानुजगुरोः सुतम् ।\nतत्प्राप्तोभयवेदान्तं प्रणतार्ति हरं भजे ॥',
    tamil_text: 'வாதூலான்வய வார்தீந்தும் ராமானுஜகுரோ: ஸுதம் |\nதத்ப்ராப் தோபயவேதாந்தம் ப்ரணதார்த்தி ஹரம் பஜே ||',
    english_iast: 'Vādhūlānvaya vārdhīnduṁ rāmānujaguroḥ sutam | Tatprāptobhayavedāntaṁ praṇatārti haraṁ bhaje ||',
    meaning: 'Thaniyan of the Varthamana Acharya, Sri U.Ve. Sriperumbudur Kovil Kandhadai Appan Pranatharthiharacharya Swami (son and disciple of Sri Appan Ramanujachariar Swami).'
  },
  {
    title: 'Sri Appan Ramanujachariar Swami Avathara Sloka & Thaniyan (Book p. 4, 12)',
    sanskrit_text: 'श्रीमद्वाधूलवरदार्यगुरोस्तनूजं श्रीवाससूरि पदपङ्कज राजहंसम् ।\nश्रीमन्नतार्तिहरदेशिक पौत्ररत्नं रामानुजं गुरुवरं शरणं प्रपद्ये ॥',
    tamil_text: 'ஸ்ரீமத் வதூலவர தார்யகுரோஸ் தனூஜம் ஸ்ரீவாஸஸூரி பதபங்கஜ ராஜ ஹம்ஸம் |\nஸ்ரீமந் நதார்த்தி ஹரதேசிக பௌத்ர ரத்னம் ராமானுஜம் குருவரம் சரணம் ப்ரபத்யே ||',
    english_iast: 'Śrīmadvādhūlavaradāryagurostanūjaṁ śrīvāsasūri padapaṅkaja rājahaṁsam | Śrīmannatārtiharadeśika pautraratnaṁ rāmānujam guruvaraṁ śaraṇaṁ prapadye ||',
    meaning: 'Born at Thiruvallikeni (Kairavani) in Yuva Varusham, Margazhi Moolam; father of the present Varthamana Swami.'
  },
  {
    title: 'Kovil Kandhadai Appan Vazhi Thirunamam (Book p. 27–28)',
    tamil_text: 'எதிராசன் நேராக இங்குதித்தோன் வாழியே\nஎழில் கந்தாடை அண்ணனுக்கு இளையவனார் வாழியே\nமதித்தபுகழ் கன்னி தன்னில் மகத்துதித்தோன் வாழியே\nமணவாளமாமுனிகள் மலரடியோன் வாழியே\nபதிபாரும் நூற்றெட்டும் பணியுமவன் வாழியே\nபதின்மர்கலை அனுதினமும் பகருமவன் வாழியே\nஎதிராசன் பாடியத்திற் கீடுரைப்போன் வாழியே\nஎழிலமர் கந்தாடையப்பன் இணையடிகள் வாழியே.',
    meaning: 'Traditional Vazhi Thirunamam celebrating Kovil Kandhadai Appan’s birth in Purattasi (Kanni) Magam and devotion to Sri Manavala Mamunigal.'
  },
  {
    title: 'Kovil Kandhadai Annan Thaniyan (Book p. 8)',
    sanskrit_text: 'सकलवेदान्त सारार्थ पूर्णाशयं विपुल वाधूल गोत्रोद्भवानां वरम् ।\nरुचिरजामातृयोगीन्द्र पादाश्रयं वरदनारायणं मद्गुरुं संश्रये ॥',
    tamil_text: 'ஸகலவேதாந்த ஸாரார்த்த பூர்ணாசயம் விபுல வாதூல கோத்ரோத்பவானாம் வரம் |\nருசிரஜாமாத்ருயோகீந்த்ர பாதாச்ரயம் வரதநாராயணம் மத்குரும் ஸம்ச்ரயே ||',
    english_iast: 'Sakalavedānta sārārtha pūrṇāśayaṁ vipula vādhūla gotrodbhavānāṁ varam | Rucirajāmātṛyogīndra pādāśrayaṁ varadanārāyaṇaṁ madguruṁ saṁśraye ||',
    meaning: 'Thaniyan of elder brother Sri Kovil Kandhadai Annan (Varadanarayanan), Purattasi Pooradam.'
  },
  {
    title: 'Sri Manavala Mamunigal & Mudaliandan Thaniyans (Book p. 8–9)',
    sanskrit_text: 'श्रीशैलॆश दयापात्रं धीभक्त्यादि गुणार्णवम् । यतीन्द्र प्रवणं वन्दे रम्यजामातरं मुनिम् ॥\nपादुके यतिराजस्य कथयन्ति यदाख्यया । तस्य दाशरथेः पादौ शिरसा धारयाम्यहम् ॥',
    tamil_text: 'ஸ்ரீசைலேச தயாபாத்ரம் தீபக்த்யாதி குணார்ணவம் | யதீந்த்ர ப்ரவணம் வந்தே ரம்யஜாமாதரம் முநிம் ||\nபாதுகே யதிராஜஸ்ய கதயந்தி யதாக்யயா | தஸ்ய தாசரதே: பாதௌ சிரஸா தாரயாம்யஹம் ||',
    english_iast: 'Śrīśaileśa dayāpātraṁ dhībhaktyādi guṇārṇavam | Yatīndra pravaṇaṁ vande ramyajāmātaraṁ munim ||\nPāduke yatirājasya kathayanti yadākhyayā | Tasya dāśaratheḥ pādau śirasā dhārayāmyaham ||',
    meaning: 'Foundational Thaniyans of Sri Manavala Mamunigal (Aippasi Moolam) and Mudaliandan (Chithirai Punarpoosam).'
  }
];

// Complete 32-Generation Thirumudi Vargam from the Thirumaligai Book (Pages 10–12)
const DEFAULT_LINEAGE = [
  { name_en: 'Emperumanar (Bhagavad Ramanuja)', name_ta: 'எம்பெருமானார் (பகவத் ராமாநுஜர்)', era_or_star: 'Chithirai • Thiruvadirai', bio_en: 'Foundational Acharya of Vishishtadvaita Sri Vaishnavism (Sriperumbudur).' },
  { name_en: 'Mudaliandan (Dasarathi)', name_ta: 'முதலியாண்டான்', era_or_star: 'Chithirai • Punarpoosam', bio_en: 'Nephew & disciple of Ramanuja; Yatiraja Paduka (Vadhula Gothram).' },
  { name_en: 'Kandhadai Andan', name_ta: 'கந்தாடையாண்டான்', era_or_star: 'Maasi • Punarpoosam', bio_en: 'Son of Mudaliandan; entrusted with Srirangam ("Kovil") kainkaryam.' },
  { name_en: 'Thunnupugazh Kandhadai Thozhappar', name_ta: 'துன்னுபுகழ் கந்தாடைத் தோழப்பர்', era_or_star: 'Aadi • Poorattathi', bio_en: '4th Acharya in the Vadhula Kandhadai Thirumudi Vargam.' },
  { name_en: 'Eeyan Ramanujachariar', name_ta: 'ஈயான் ராமாநுஜாசாரியர்', era_or_star: 'Purattasi • Thiruvonam', bio_en: '5th Acharya in the lineage.' },
  { name_en: 'Thirukkopurathu Nayinar', name_ta: 'திருக்கோபுரத்து நயினார்', era_or_star: 'Maasi • Kettai', bio_en: '6th Acharya in the lineage.' },
  { name_en: 'Deivangal Perumal', name_ta: 'தெய்வங்கள் பெருமாள்', era_or_star: 'Avani • Thiruvonam', bio_en: '7th Acharya in the lineage.' },
  { name_en: 'Devaraja Thozhappar', name_ta: 'தேவராஜ தோழப்பர்', era_or_star: 'Chithirai • Hastham', bio_en: '8th Acharya; father of Kovil Kandhadai Annan and Appan.' },
  { name_en: 'Kovil Kandhadai Annan', name_ta: 'கோயில் கந்தாடை அண்ணன்', era_or_star: 'Purattasi • Poorattathi', bio_en: '9th Acharya; foremost Ashtadiggaja of Sri Manavala Mamunigal.' },
  { name_en: 'Periya Kovil Kandhadai Appan', name_ta: 'பெரியகோயில் கந்தாடையப்பன்', era_or_star: 'Purattasi • Magam (Theertham: Karthigai Shukla Panchami)', bio_en: '10th Acharya; cherished disciple of Sri Manavala Mamunigal, author of Varavaramuni Vaibhava Vijayam.' },
  { name_en: 'Appu Ayyangar', name_ta: 'அப்புவய்யங்கார்', era_or_star: 'Vaikasi • Thiruvonam (Theertham: Margazhi Krishnashtami)', bio_en: '11th Acharya in the Thirumudi Vargam.' },
  { name_en: 'Appuvinannan Varadachariar', name_ta: 'அப்பூவினண்ணன் வரதாசாரியர்', era_or_star: 'Chithirai • Moolam (Theertham: Maasi Krishna Dwitiyai)', bio_en: '12th Acharya in the Thirumudi Vargam.' },
  { name_en: 'Appuvinannan Venkatachariar', name_ta: 'அப்பூவினண்ணன் வேங்கடாசாரியர்', era_or_star: 'Chithirai • Visakam', bio_en: '13th Acharya in the Thirumudi Vargam.' },
  { name_en: 'Sareeraka Darpanam Annan Varadachariar', name_ta: 'சாரீரக தர்ப்பணம் அண்ணன் வரதாசாரியர்', era_or_star: 'Aani • Swathi', bio_en: '14th Acharya; noted scholar of Sareeraka Darpanam.' },
  { name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', era_or_star: '15th Acharya', bio_en: '15th Acharya in the Thirumudi Vargam.' },
  { name_en: 'Venkatachariar', name_ta: 'வேங்கடாசாரியர்', era_or_star: '16th Acharya', bio_en: '16th Acharya in the Thirumudi Vargam.' },
  { name_en: 'Appoorna Appangar Venkatachariar', name_ta: 'அப்பூர்ண அப்பங்கார் வேங்கடாசாரியர்', era_or_star: 'Aani • Anusham', bio_en: '17th Acharya in the Thirumudi Vargam.' },
  { name_en: 'Appoorna Appangar Varadachariar', name_ta: 'அப்பூர்ண அப்பங்கார் வரதாசாரியர்', era_or_star: '18th Acharya', bio_en: '18th Acharya in the Thirumudi Vargam.' },
  { name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', era_or_star: 'Maasi • Swathi', bio_en: '19th Acharya in the Thirumudi Vargam.' },
  { name_en: 'Varadachariar', name_ta: 'வரதாசாரியர்', era_or_star: '20th Acharya', bio_en: '20th Acharya in the Thirumudi Vargam.' },
  { name_en: 'Venkatachariar', name_ta: 'வேங்கடாசாரியர்', era_or_star: '21st Acharya', bio_en: '21st Acharya in the Thirumudi Vargam.' },
  { name_en: 'Varadachariar', name_ta: 'வரதாசாரியர்', era_or_star: '22nd Acharya', bio_en: '22nd Acharya in the Thirumudi Vargam.' },
  { name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', era_or_star: '23rd Acharya', bio_en: '23rd Acharya in the Thirumudi Vargam.' },
  { name_en: 'Periyappan Venkatachariar', name_ta: 'பெரியப்பன் வேங்கடாசாரியர்', era_or_star: 'Chithirai • Karthigai', bio_en: '24th Acharya in the Thirumudi Vargam.' },
  { name_en: 'Periyappoorna Appangar Varadachariar', name_ta: 'பெரியப்பூர்ண அப்பங்கார் வரதாசாரியர்', era_or_star: 'Aadi • Visakam', bio_en: '25th Acharya in the Thirumudi Vargam.' },
  { name_en: 'Venkatachariar', name_ta: 'வேங்கடாசாரியர்', era_or_star: '26th Acharya', bio_en: '26th Acharya in the Thirumudi Vargam.' },
  { name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', era_or_star: 'Panguni • Magam', bio_en: '27th Acharya in the Thirumudi Vargam.' },
  { name_en: 'Periyaswami Venkatachariar', name_ta: 'பெரியஸ்வாமி வேங்கடாசாரியர்', era_or_star: 'Aani • Rohini', bio_en: '28th Acharya in the Thirumudi Vargam.' },
  { name_en: 'Pranatharthiharachariar', name_ta: 'பிரணதார்த்தி ஹராசாரியர்', era_or_star: 'Avani • Uthirattathi (Theertham: Margazhi Shukla Prathamai)', bio_en: '29th Acharya in the Thirumudi Vargam.' },
  { name_en: 'Varadachariar', name_ta: 'வரதாசாரியர்', era_or_star: 'Maasi • Moolam (Theertham: Purattasi Shukla Dashami)', bio_en: '30th Acharya in the Thirumudi Vargam.' },
  { name_en: 'Appan Ramanujachariar', name_ta: 'அப்பன் ராமானுஜாசாரியர்', era_or_star: 'Margazhi • Moolam (Avatharam: Thiruvallikeni)', bio_en: '31st Acharya; father of the current Varthamana Swami.' },
  { name_en: 'Sriperumbudur Kovil Kandhadai Appan Pranatharthiharacharya Swami', name_ta: 'ஸ்ரீபெரும்பூதூர் கோயில் கந்தாடை அப்பன் ப்ரணதார்த்திஹராசார்ய ஸ்வாமி', era_or_star: 'Margazhi • Visakam • Varthamana Swami', bio_en: '32nd & Varthamana Acharya of the Thirumaligai (Lakshmi Bhavanam, 18 North Mada Street, Sriperumbudur).' }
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
    meaning_en: 'Thaniyan of Varthamana Swami Sri U.Ve. Pranatharthiharacharya Swami (Book p. 4).',
    meaning_ta: 'வர்த்தமான ஸ்வாமி ஸ்ரீ உ.வே. ப்ரணதார்த்திஹராசார்ய ஸ்வாமி தனியன்.'
  },
  {
    sanskrit: 'पार्श्वतः पाणिपद्माभ्यां परिगृह्य भवत्प्रियौ । विन्यस्यन्तं शनैरङ्घ्री मृदुलौ मेदिनीतले ॥',
    tamil: 'பார்ச்வத: பாணிபத்மாப்யாம் பரிக்ருஹ்ய பவத்ப்ரியௌ | விந்யஸ்யந்தம் சநைர் அங்க்ரீ ம்ருதுலௌ மேதிநீதலே ||',
    meaning_en: 'From Varavaramuni Dinacharyai — Kovil Kandhadai Appan guiding Sri Manavala Mamunigal’s lotus feet.',
    meaning_ta: 'வரவரமுனி தினசர்யை — ஸ்ரீ மணவாள மாமுனிகளின் திருவடிகளை கோவில் கந்தாடை அப்பன் தாங்கி நடத்திச் செல்லும் வைபவம்.'
  }
];

const UI_TEXT = {
  en: {
    topDisclaimer: 'Shishya Community Archive • Not an Official Thirumaligai Website',
    navTitle: 'Kovil Kandhadai Appan Thirumaligai',
    lblMasa: 'Tamil Month',
    lblTithi: "Today's Tithi",
    lblNakshatra: 'Nakshatram',
    lblLineageKpi: 'Thirumudi Vargam',
    lblRahu: 'Rahu Kalam',
    tabAll: 'Dashboard Overview',
    tabEvents: 'Sancharam & Notices',
    tabThaniyans: 'Thaniyans',
    tabLineage: 'Guru Parampara (32)',
    tabVaibhavam: 'Thirumaligai Vaibhavam',
    secEvents: 'Sancharam & Announcements',
    secThaniyan: 'Samashrayana Sampradaya Thaniyans',
    secLineage: 'Thirumudi Vargam (32 Acharyas)',
    secHistory: 'Kovil Kandhadai Appan & Thirumaligai Vaibhavam',
    noEvents: 'No upcoming sancharam announcements posted yet.',
    copy: 'Copy',
    copied: 'Copied',
    share: 'Share ↗',
    footerDisclaimer: 'Disclaimer: This is a community-maintained shishya archive and information portal compiled from the Thirumaligai Samashrayana booklet and publicly shared announcements. It is not an official website of the Thirumaligai.'
  },
  ta: {
    topDisclaimer: 'சிஷ்யர்களின் தகவல் தளம் • அதிகாரப்பூர்வ இணையதளம் அல்ல',
    navTitle: 'கோவில் கந்தாடை அப்பன் திருமாளிகை',
    lblMasa: 'தமிழ் மாதம்',
    lblTithi: 'இன்றைய திதி',
    lblNakshatra: 'நட்சத்திரம்',
    lblLineageKpi: 'திருமுடிவர்க்கம்',
    lblRahu: 'ராகு காலம்',
    tabAll:
