/* Travel With Tivanka — help & support assistant.
   Runs fully in the browser: no server, no API key, no cost.
   It understands questions typed in 8 languages by keywords, answers with
   short replies + buttons, and hands anything else to Tivanka on WhatsApp.
   Edit the answers in BOT_TEXT below. */
(() => {
"use strict";

const BOT_LANGS = [
  ["en", "English"], ["si", "සිංහල"], ["ta", "தமிழ்"], ["hi", "हिन्दी"],
  ["he", "עברית"], ["ja", "日本語"], ["ko", "한국어"], ["zh", "中文"]
];
const LOCALE = { en: "en-GB", si: "si-LK", ta: "ta-LK", hi: "hi-IN", he: "he-IL", ja: "ja-JP", ko: "ko-KR", zh: "zh-CN" };
const PHONE = "+94 77 447 0090", EMAIL = "tivankat@gmail.com";
const CAT_IDS = ["history", "culture", "nature", "adventure", "wildlife", "beach"];
const MONTHS = {
  si: { m: ["ජනවාරි", "පෙබරවාරි", "මාර්තු", "අප්‍රේල්", "මැයි", "ජූනි", "ජූලි", "අගෝස්තු", "සැප්තැම්බර්", "ඔක්තෝබර්", "නොවැම්බර්", "දෙසැම්බර්"], today: "අද", tomorrow: "හෙට", in: n => `දින ${n}කින්` },
  ta: { m: ["ஜனவரி", "பிப்ரவரி", "மார்ச்", "ஏப்ரல்", "மே", "ஜூன்", "ஜூலை", "ஆகஸ்ட்", "செப்டம்பர்", "அக்டோபர்", "நவம்பர்", "டிசம்பர்"], today: "இன்று", tomorrow: "நாளை", in: n => `${n} நாட்களில்` }
};
const POYA_SI = { Unduvap: "උඳුවප්", Duruthu: "දුරුතු", Navam: "නවම්", Madin: "මැදින්", Bak: "බක්", Vesak: "වෙසක්", Poson: "පොසොන්", Esala: "ඇසළ", Nikini: "නිකිණි", Binara: "බිනර", Vap: "වප්", Il: "ඉල්" };

const BOT_TEXT = {
en: {
  status: "Travel assistant · online", lang: "Language", close: "Close", placeholder: "Type your question…", send: "Send", tip: "Hi! Need help? Ask me 👋",
  hello: "Ayubowan! 🙏 I'm Tivanka's travel assistant. I can help in English, Sinhala, Tamil, Hindi, Hebrew, Japanese, Korean and Chinese.",
  ask: "What would you like to know?",
  chips: { tours: "Tours & places", plan: "Plan my trip", fest: "Festivals & Poya", celebrate: "Surprise celebrations", price: "Prices", airport: "Airport pickup", besttime: "Best time to visit", visa: "Visa", contact: "Contact", human: "Talk to Tivanka" },
  cats: ["History", "Culture", "Nature", "Adventure", "Wildlife", "Beach"],
  tours: "We plan private trips all over Sri Lanka in six styles. Pick one to see the places:",
  cat: "Here are our {cat} experiences — tap to open them. Want one added to your trip? Just ask on WhatsApp.",
  open: "Open {cat}",
  plan: "Lovely! Tell us your dates, how many people and what you enjoy, and Tivanka will shape a route for you. You can also use the trip planner on the site.",
  btnPlan: "Open trip planner",
  fest: "Every full moon is a Poya holiday in Sri Lanka. The next one is {poya} Poya on {date} ({rel}). See all festivals with live countdowns:",
  btnFest: "Festivals & countdowns",
  celebrate: "Celebrating a birthday, anniversary, honeymoon or proposal? Tivanka turns it into a day you'll never forget — as a surprise or planned with you.",
  btnMem: "See Memorable Days",
  price: "Every trip is tailor-made, so the price depends on your dates, group size, hotels and route. Share those on WhatsApp and Tivanka will send you a free quote.",
  airport: "Yes! Tivanka can welcome you at Colombo airport (Bandaranaike International) and take you to your hotel or first stop. Send your flight details on WhatsApp.",
  besttime: "There's always a sunny side! The west and south coasts (Colombo, Galle, Mirissa) are best from December to April, the east coast (Trincomalee, Arugam Bay) from May to September, and the hill country is pleasant most of the year.",
  visa: "Most visitors need an ETA (Electronic Travel Authorization) before arriving. Please apply on the official site eta.gov.lk — rules can change, so always check there.",
  contact: "You can reach Tivanka directly:\n📱 WhatsApp / phone: {phone}\n✉️ Email: {email}\n📘 Facebook: Travel With Tivanka",
  human: "Of course — Tivanka will reply personally on WhatsApp.",
  gallery: "Have a look at real moments from our tours:",
  btnGallery: "Open the gallery",
  thanks: "You're welcome! Have a wonderful trip to Sri Lanka 🌴",
  langs: "I can chat in English, සිංහල, தமிழ், हिन्दी, עברית, 日本語, 한국어 and 中文 — choose one at the top or just type in your language.",
  fallback: "I'm not sure about that one, but Tivanka can answer personally. Send your question on WhatsApp:",
  btnWa: "Chat on WhatsApp", btnEmail: "Send an email", menu: "Main menu",
  waHello: "Hi Tivanka! I'm visiting your website."
},
si: {
  status: "සංචාරක සහායක · සබැඳිව", lang: "භාෂාව", close: "වසන්න", placeholder: "ඔබේ ප්‍රශ්නය ලියන්න…", send: "යවන්න", tip: "ආයුබෝවන්! උදව් ඕනද? අහන්න 👋",
  hello: "ආයුබෝවන්! 🙏 මම Tivanka ගේ සංචාරක සහායකයා. ඉංග්‍රීසි, සිංහල, දෙමළ, හින්දි, හෙබ්‍රෙව්, ජපන්, කොරියන් සහ චීන භාෂාවලින් උදව් කරන්න පුළුවන්.",
  ask: "ඔබට දැනගන්න ඕන මොකක්ද?",
  chips: { tours: "සංචාර සහ ස්ථාන", plan: "මගේ ගමන සැලසුම් කරන්න", fest: "උත්සව සහ පෝය", celebrate: "සුවිශේෂී සැමරුම්", price: "මිල ගණන්", airport: "ගුවන්තොටුපළෙන් පිළිගැනීම", besttime: "එන්න හොඳම කාලය", visa: "වීසා", contact: "සම්බන්ධ වන්න", human: "Tivanka සමඟ කතා කරන්න" },
  cats: ["ඉතිහාසය", "සංස්කෘතිය", "සොබාදහම", "ත්‍රාසජනක", "වනජීවී", "වෙරළ"],
  tours: "අපි ශ්‍රී ලංකාව පුරා පෞද්ගලික සංචාර ආකාර හයකට සැලසුම් කරනවා. ස්ථාන බලන්න එකක් තෝරන්න:",
  cat: "මෙන්න අපේ {cat} අත්දැකීම් — බලන්න ඔබන්න. ඔබේ ගමනට එකතු කරගන්න ඕන නම් WhatsApp එකෙන් අහන්න.",
  open: "{cat} බලන්න",
  plan: "හරිම සතුටුයි! ඔබේ දින, කී දෙනෙක්ද සහ ඔබ කැමති දේවල් කියන්න — Tivanka ඔබට ගැළපෙන ගමනක් සකස් කරයි. වෙබ් අඩවියේ ගමන් සැලසුම්කරුවත් භාවිතා කරන්න පුළුවන්.",
  btnPlan: "ගමන් සැලසුම්කරු",
  fest: "ශ්‍රී ලංකාවේ සෑම පුර පසළොස්වක දිනයක්ම පෝය නිවාඩු දිනයක්. ඊළඟට එන්නේ {poya} පෝය — {date} ({rel}). සියලු උත්සව සහ countdown බලන්න:",
  btnFest: "උත්සව සහ countdown",
  celebrate: "උපන්දිනයක්, විවාහ සංවත්සරයක්, මධුසමයක් හෝ විවාහ යෝජනාවක්ද? Tivanka එය කවදාවත් අමතක නොවන දවසක් කරනවා — පුදුමයක් ලෙස හෝ ඔබ සමඟ සැලසුම් කරලා.",
  btnMem: "Memorable Days බලන්න",
  price: "සෑම ගමනක්ම ඔබට ගැළපෙන්න හදන නිසා මිල රඳා පවතින්නේ දින, කණ්ඩායමේ ප්‍රමාණය, හෝටල් සහ මාර්ගය මතයි. ඒ විස්තර WhatsApp එකෙන් එවන්න — Tivanka නොමිලේ මිල ගණනක් එවයි.",
  airport: "ඔව්! Tivanka ඔබව කොළඹ ගුවන්තොටුපළේදී (බණ්ඩාරනායක ජාත්‍යන්තර) පිළිඅරගෙන ඔබේ හෝටලයට හෝ පළමු නැවතුමට රැගෙන යනවා. ඔබේ ගුවන් ගමනේ විස්තර WhatsApp එකෙන් එවන්න.",
  besttime: "ලංකාවේ හැමදාම හිරු එළිය තියෙන පැත්තක් තියෙනවා! බටහිර සහ දකුණු වෙරළ (කොළඹ, ගාල්ල, මිරිස්ස) දෙසැම්බර් සිට අප්‍රේල් දක්වා, නැගෙනහිර වෙරළ (ත්‍රිකුණාමලය, අරුගම්බේ) මැයි සිට සැප්තැම්බර් දක්වා හොඳම කාලයයි. කඳුකරය අවුරුද්දේ වැඩි කාලයක් ප්‍රසන්නයි.",
  visa: "බොහෝ සංචාරකයින්ට ලංකාවට එන්න කලින් ETA (Electronic Travel Authorization) එකක් ඕන. නිල වෙබ් අඩවිය eta.gov.lk හරහා අයදුම් කරන්න — නීති වෙනස් වෙන්න පුළුවන් නිසා හැමවිටම එතනින් බලන්න.",
  contact: "Tivanka ව කෙළින්ම සම්බන්ධ කරගන්න:\n📱 WhatsApp / දුරකථන: {phone}\n✉️ ඊමේල්: {email}\n📘 Facebook: Travel With Tivanka",
  human: "අනිවාර්යෙන්ම — Tivanka WhatsApp එකෙන් ඔබට පෞද්ගලිකව පිළිතුරු දෙයි.",
  gallery: "අපේ සංචාරවල සැබෑ මොහොතවල් බලන්න:",
  btnGallery: "ගැලරිය බලන්න",
  thanks: "ස්තූතියි! ශ්‍රී ලංකා ගමන සුබ වේවා 🌴",
  langs: "මට English, සිංහල, தமிழ், हिन्दी, עברית, 日本語, 한국어 සහ 中文 භාෂාවලින් කතා කරන්න පුළුවන් — උඩින් භාෂාව තෝරන්න, නැත්නම් ඔබේ භාෂාවෙන්ම ලියන්න.",
  fallback: "ඒ ගැන මට හරියටම කියන්න බැහැ, නමුත් Tivanka ඔබට පෞද්ගලිකව පිළිතුරු දෙයි. ඔබේ ප්‍රශ්නය WhatsApp එකෙන් එවන්න:",
  btnWa: "WhatsApp එකෙන් කතා කරන්න", btnEmail: "ඊමේල් එකක් යවන්න", menu: "ප්‍රධාන මෙනුව",
  waHello: "ආයුබෝවන් Tivanka! මම ඔබේ වෙබ් අඩවිය බලනවා."
},
ta: {
  status: "பயண உதவியாளர் · இணைப்பில்", lang: "மொழி", close: "மூடு", placeholder: "உங்கள் கேள்வியை எழுதுங்கள்…", send: "அனுப்பு", tip: "வணக்கம்! உதவி வேண்டுமா? கேளுங்கள் 👋",
  hello: "வணக்கம்! 🙏 நான் Tivanka-வின் பயண உதவியாளர். ஆங்கிலம், சிங்களம், தமிழ், இந்தி, ஹீப்ரு, ஜப்பானியம், கொரியன், சீனம் ஆகிய மொழிகளில் உதவ முடியும்.",
  ask: "நீங்கள் என்ன தெரிந்துகொள்ள விரும்புகிறீர்கள்?",
  chips: { tours: "சுற்றுலா & இடங்கள்", plan: "என் பயணத்தைத் திட்டமிடு", fest: "திருவிழாக்கள் & போயா", celebrate: "சர்ப்ரைஸ் கொண்டாட்டங்கள்", price: "விலைகள்", airport: "விமான நிலைய வரவேற்பு", besttime: "வர சிறந்த காலம்", visa: "விசா", contact: "தொடர்பு", human: "Tivanka-வுடன் பேசுங்கள்" },
  cats: ["வரலாறு", "கலாச்சாரம்", "இயற்கை", "சாகசம்", "வனவிலங்கு", "கடற்கரை"],
  tours: "இலங்கை முழுவதும் ஆறு வகையான தனிப்பட்ட பயணங்களை நாங்கள் திட்டமிடுகிறோம். இடங்களைப் பார்க்க ஒன்றைத் தேர்ந்தெடுக்கவும்:",
  cat: "இதோ எங்கள் {cat} அனுபவங்கள் — திறக்கத் தட்டவும். உங்கள் பயணத்தில் சேர்க்க வேண்டுமா? WhatsApp-ல் கேளுங்கள்.",
  open: "{cat} திற",
  plan: "அருமை! உங்கள் தேதிகள், எத்தனை பேர், உங்களுக்குப் பிடித்தவை ஆகியவற்றைச் சொல்லுங்கள் — Tivanka உங்களுக்கான பயண வழியை அமைப்பார். தளத்திலுள்ள பயணத் திட்டமிடலையும் பயன்படுத்தலாம்.",
  btnPlan: "பயணத் திட்டமிடல்",
  fest: "இலங்கையில் ஒவ்வொரு பௌர்ணமியும் போயா விடுமுறை நாள். அடுத்தது {poya} போயா — {date} ({rel}). அனைத்து திருவிழாக்களையும் நேரடி கவுண்ட்டவுனுடன் பாருங்கள்:",
  btnFest: "திருவிழாக்கள் & கவுண்ட்டவுன்",
  celebrate: "பிறந்தநாள், திருமண ஆண்டுவிழா, தேனிலவு அல்லது காதல் முன்மொழிவா? Tivanka அதை என்றும் மறக்க முடியாத நாளாக்குவார் — சர்ப்ரைஸாக அல்லது உங்களுடன் திட்டமிட்டு.",
  btnMem: "Memorable Days பார்க்க",
  price: "ஒவ்வொரு பயணமும் உங்களுக்கேற்ப அமைக்கப்படுவதால், விலை தேதிகள், குழு அளவு, ஹோட்டல்கள், பயண வழி ஆகியவற்றைப் பொறுத்தது. அவற்றை WhatsApp-ல் அனுப்புங்கள் — Tivanka இலவச விலைப்பட்டியல் அனுப்புவார்.",
  airport: "ஆம்! கொழும்பு விமான நிலையத்தில் (பண்டாரநாயக்க சர்வதேச) Tivanka உங்களை வரவேற்று உங்கள் ஹோட்டலுக்கு அழைத்துச் செல்வார். உங்கள் விமான விவரங்களை WhatsApp-ல் அனுப்புங்கள்.",
  besttime: "இலங்கையில் எப்போதும் வெயில் உள்ள பக்கம் உண்டு! மேற்கு மற்றும் தெற்கு கடற்கரை (கொழும்பு, காலி, மிரிஸ்ஸ) டிசம்பர்–ஏப்ரல், கிழக்கு கடற்கரை (திருகோணமலை, அறுகம்பே) மே–செப்டம்பர் சிறந்தது. மலைநாடு ஆண்டின் பெரும்பகுதி இனிமையானது.",
  visa: "பெரும்பாலான பயணிகளுக்கு வருவதற்கு முன் ETA (Electronic Travel Authorization) தேவை. அதிகாரப்பூர்வ தளமான eta.gov.lk-ல் விண்ணப்பிக்கவும் — விதிகள் மாறலாம், எனவே அங்கேயே சரிபார்க்கவும்.",
  contact: "Tivanka-வை நேரடியாகத் தொடர்புகொள்ளுங்கள்:\n📱 WhatsApp / தொலைபேசி: {phone}\n✉️ மின்னஞ்சல்: {email}\n📘 Facebook: Travel With Tivanka",
  human: "நிச்சயமாக — Tivanka WhatsApp-ல் தனிப்பட்ட முறையில் பதிலளிப்பார்.",
  gallery: "எங்கள் பயணங்களின் உண்மையான தருணங்களைப் பாருங்கள்:",
  btnGallery: "கேலரியைத் திற",
  thanks: "நன்றி! உங்கள் இலங்கைப் பயணம் இனிதாகட்டும் 🌴",
  langs: "நான் English, සිංහල, தமிழ், हिन्दी, עברית, 日本語, 한국어, 中文 ஆகிய மொழிகளில் பேசுவேன் — மேலே மொழியைத் தேர்ந்தெடுங்கள் அல்லது உங்கள் மொழியிலேயே எழுதுங்கள்.",
  fallback: "அதைப் பற்றி எனக்கு உறுதியாகத் தெரியவில்லை, ஆனால் Tivanka தனிப்பட்ட முறையில் பதிலளிப்பார். உங்கள் கேள்வியை WhatsApp-ல் அனுப்புங்கள்:",
  btnWa: "WhatsApp-ல் பேசுங்கள்", btnEmail: "மின்னஞ்சல் அனுப்பு", menu: "முதன்மை மெனு",
  waHello: "வணக்கம் Tivanka! நான் உங்கள் இணையதளத்தைப் பார்க்கிறேன்."
},
hi: {
  status: "यात्रा सहायक · ऑनलाइन", lang: "भाषा", close: "बंद करें", placeholder: "अपना सवाल लिखें…", send: "भेजें", tip: "नमस्ते! मदद चाहिए? पूछिए 👋",
  hello: "नमस्ते! 🙏 मैं Tivanka का यात्रा सहायक हूँ। मैं अंग्रेज़ी, सिंहल, तमिल, हिन्दी, हिब्रू, जापानी, कोरियाई और चीनी में मदद कर सकता हूँ।",
  ask: "आप क्या जानना चाहेंगे?",
  chips: { tours: "टूर और जगहें", plan: "मेरी यात्रा प्लान करें", fest: "त्योहार और पोया", celebrate: "सरप्राइज़ सेलिब्रेशन", price: "कीमतें", airport: "एयरपोर्ट पिकअप", besttime: "घूमने का सबसे अच्छा समय", visa: "वीज़ा", contact: "संपर्क", human: "Tivanka से बात करें" },
  cats: ["इतिहास", "संस्कृति", "प्रकृति", "रोमांच", "वन्यजीव", "समुद्र तट"],
  tours: "हम पूरे श्रीलंका में छह तरह की निजी यात्राएँ प्लान करते हैं। जगहें देखने के लिए एक चुनें:",
  cat: "ये रहे हमारे {cat} अनुभव — खोलने के लिए टैप करें। इन्हें अपनी यात्रा में जोड़ना है? WhatsApp पर पूछें।",
  open: "{cat} खोलें",
  plan: "बहुत बढ़िया! अपनी तारीखें, कितने लोग और आपको क्या पसंद है बताइए — Tivanka आपके लिए रूट तैयार करेंगे। आप साइट पर ट्रिप प्लानर भी इस्तेमाल कर सकते हैं।",
  btnPlan: "ट्रिप प्लानर खोलें",
  fest: "श्रीलंका में हर पूर्णिमा पोया की छुट्टी होती है। अगली है {poya} पोया — {date} ({rel})। सभी त्योहार लाइव काउंटडाउन के साथ देखें:",
  btnFest: "त्योहार और काउंटडाउन",
  celebrate: "जन्मदिन, सालगिरह, हनीमून या प्रपोज़ल? Tivanka उसे कभी न भूलने वाला दिन बना देंगे — सरप्राइज़ के रूप में या आपके साथ प्लान करके।",
  btnMem: "Memorable Days देखें",
  price: "हर यात्रा आपके हिसाब से बनाई जाती है, इसलिए कीमत तारीखों, लोगों की संख्या, होटलों और रूट पर निर्भर करती है। ये जानकारी WhatsApp पर भेजें — Tivanka आपको मुफ़्त कोटेशन भेजेंगे।",
  airport: "हाँ! Tivanka कोलंबो एयरपोर्ट (भंडारनायके इंटरनेशनल) पर आपका स्वागत करके आपको होटल या पहले पड़ाव तक ले जा सकते हैं। अपनी फ़्लाइट की जानकारी WhatsApp पर भेजें।",
  besttime: "श्रीलंका में हमेशा कहीं न कहीं धूप होती है! पश्चिमी और दक्षिणी तट (कोलंबो, गाले, मिरिस्सा) दिसंबर से अप्रैल, पूर्वी तट (त्रिंकोमाली, अरुगम बे) मई से सितंबर सबसे अच्छे हैं, और पहाड़ी इलाका साल के ज़्यादातर समय सुहावना रहता है।",
  visa: "ज़्यादातर यात्रियों को आने से पहले ETA (Electronic Travel Authorization) चाहिए। आधिकारिक साइट eta.gov.lk पर आवेदन करें — नियम बदल सकते हैं, इसलिए हमेशा वहीं जाँचें।",
  contact: "Tivanka से सीधे संपर्क करें:\n📱 WhatsApp / फ़ोन: {phone}\n✉️ ईमेल: {email}\n📘 Facebook: Travel With Tivanka",
  human: "ज़रूर — Tivanka WhatsApp पर ख़ुद जवाब देंगे।",
  gallery: "हमारे टूर के असली पल देखिए:",
  btnGallery: "गैलरी खोलें",
  thanks: "धन्यवाद! आपकी श्रीलंका यात्रा शानदार हो 🌴",
  langs: "मैं English, සිංහල, தமிழ், हिन्दी, עברית, 日本語, 한국어 और 中文 में बात कर सकता हूँ — ऊपर भाषा चुनें या सीधे अपनी भाषा में लिखें।",
  fallback: "इस बारे में मुझे पक्का नहीं पता, लेकिन Tivanka ख़ुद जवाब देंगे। अपना सवाल WhatsApp पर भेजें:",
  btnWa: "WhatsApp पर बात करें", btnEmail: "ईमेल भेजें", menu: "मुख्य मेनू",
  waHello: "नमस्ते Tivanka! मैं आपकी वेबसाइट देख रहा हूँ।"
},
he: {
  status: "עוזר טיולים · מחובר", lang: "שפה", close: "סגירה", placeholder: "כתבו את השאלה שלכם…", send: "שליחה", tip: "שלום! צריכים עזרה? שאלו אותי 👋",
  hello: "שלום! 🙏 אני העוזר של Tivanka. אפשר לדבר איתי באנגלית, סינהלית, טמילית, הינדית, עברית, יפנית, קוריאנית וסינית.",
  ask: "מה תרצו לדעת?",
  chips: { tours: "טיולים ומקומות", plan: "תכנון הטיול שלי", fest: "פסטיבלים ופויה", celebrate: "חגיגות הפתעה", price: "מחירים", airport: "איסוף משדה התעופה", besttime: "מתי הכי טוב להגיע", visa: "ויזה", contact: "יצירת קשר", human: "לדבר עם Tivanka" },
  cats: ["היסטוריה", "תרבות", "טבע", "הרפתקאות", "חיות בר", "חופים"],
  tours: "אנחנו מתכננים טיולים פרטיים בכל סרי לנקה בשישה סגנונות. בחרו אחד כדי לראות מקומות:",
  cat: "הנה חוויות ה{cat} שלנו — הקישו כדי לפתוח. רוצים להוסיף לטיול? שאלו בוואטסאפ.",
  open: "פתיחת {cat}",
  plan: "נהדר! ספרו לנו תאריכים, כמה אנשים ומה אתם אוהבים — ו-Tivanka יבנה לכם מסלול. אפשר גם להשתמש במתכנן הטיולים באתר.",
  btnPlan: "מתכנן הטיולים",
  fest: "כל ירח מלא בסרי לנקה הוא חג פויה. הבא בתור: {poya} פויה ב-{date} ({rel}). כל הפסטיבלים עם ספירה לאחור:",
  btnFest: "פסטיבלים וספירה לאחור",
  celebrate: "יום הולדת, יום נישואין, ירח דבש או הצעת נישואין? Tivanka יהפוך את זה ליום בלתי נשכח — כהפתעה או בתכנון משותף.",
  btnMem: "לימים בלתי נשכחים",
  price: "כל טיול נבנה במיוחד, ולכן המחיר תלוי בתאריכים, בגודל הקבוצה, במלונות ובמסלול. שלחו את הפרטים בוואטסאפ ו-Tivanka ישלח הצעת מחיר בחינם.",
  airport: "כן! Tivanka יכול לקבל אתכם בשדה התעופה של קולומבו (בנדרנאיקה) ולהסיע אתכם למלון או לתחנה הראשונה. שלחו את פרטי הטיסה בוואטסאפ.",
  besttime: "תמיד יש צד שמשי! החופים המערביים והדרומיים (קולומבו, גאלה, מיריסה) הכי טובים מדצמבר עד אפריל, החוף המזרחי (טרינקומלי, ארוגם ביי) ממאי עד ספטמבר, והרי התה נעימים רוב השנה.",
  visa: "רוב המבקרים צריכים ETA (אישור נסיעה אלקטרוני) לפני ההגעה. הגישו באתר הרשמי eta.gov.lk — הכללים יכולים להשתנות, אז תמיד בדקו שם.",
  contact: "אפשר לפנות ישירות ל-Tivanka:\n📱 וואטסאפ / טלפון: {phone}\n✉️ אימייל: {email}\n📘 פייסבוק: Travel With Tivanka",
  human: "בשמחה — Tivanka יענה לכם אישית בוואטסאפ.",
  gallery: "הציצו ברגעים אמיתיים מהטיולים שלנו:",
  btnGallery: "לגלריה",
  thanks: "בשמחה! טיול נפלא בסרי לנקה 🌴",
  langs: "אני מדבר English, සිංහල, தமிழ், हिन्दी, עברית, 日本語, 한국어 ו-中文 — בחרו שפה למעלה או פשוט כתבו בשפה שלכם.",
  fallback: "אני לא בטוח לגבי זה, אבל Tivanka יענה לכם אישית. שלחו את השאלה בוואטסאפ:",
  btnWa: "שיחה בוואטסאפ", btnEmail: "שליחת אימייל", menu: "תפריט ראשי",
  waHello: "שלום Tivanka! אני מבקר באתר שלך."
},
ja: {
  status: "旅行アシスタント · オンライン", lang: "言語", close: "閉じる", placeholder: "質問を入力してください…", send: "送信", tip: "こんにちは！お手伝いしましょうか？👋",
  hello: "アーユボーワン！🙏 Tivanka の旅行アシスタントです。英語・シンハラ語・タミル語・ヒンディー語・ヘブライ語・日本語・韓国語・中国語でお手伝いできます。",
  ask: "何を知りたいですか？",
  chips: { tours: "ツアーと観光地", plan: "旅行を計画する", fest: "お祭りとポヤ", celebrate: "サプライズのお祝い", price: "料金", airport: "空港送迎", besttime: "ベストシーズン", visa: "ビザ", contact: "お問い合わせ", human: "Tivanka と話す" },
  cats: ["歴史", "文化", "自然", "アドベンチャー", "野生動物", "ビーチ"],
  tours: "スリランカ全土で6つのスタイルのプライベートツアーをご用意しています。ひとつ選んで場所をご覧ください：",
  cat: "{cat}の体験はこちら — タップで開きます。旅程に加えたい場合は WhatsApp でどうぞ。",
  open: "{cat}を見る",
  plan: "素敵ですね！日程、人数、お好きなことを教えてください。Tivanka がぴったりのルートを作ります。サイトの旅行プランナーも使えます。",
  btnPlan: "旅行プランナー",
  fest: "スリランカでは毎月の満月がポヤの祝日です。次は {poya} ポヤ、{date}（{rel}）です。すべてのお祭りをカウントダウン付きでどうぞ：",
  btnFest: "お祭りとカウントダウン",
  celebrate: "誕生日、記念日、ハネムーン、プロポーズ？Tivanka が一生忘れられない一日にします — サプライズでも、一緒に計画しても。",
  btnMem: "Memorable Days を見る",
  price: "すべてオーダーメイドのため、料金は日程・人数・ホテル・ルートによって変わります。WhatsApp で詳細を送っていただければ、Tivanka が無料でお見積もりします。",
  airport: "はい！コロンボ空港（バンダラナイケ国際空港）で Tivanka がお出迎えし、ホテルや最初の目的地までお送りします。フライト情報を WhatsApp でお送りください。",
  besttime: "スリランカにはいつも晴れている場所があります！西・南海岸（コロンボ、ゴール、ミリッサ）は12月〜4月、東海岸（トリンコマリー、アルガムベイ）は5月〜9月がベスト。高原地帯は一年の大半が快適です。",
  visa: "ほとんどの方は入国前に ETA（電子渡航認証）が必要です。公式サイト eta.gov.lk で申請してください。規則は変わることがあるので、必ずそちらでご確認ください。",
  contact: "Tivanka に直接ご連絡ください：\n📱 WhatsApp / 電話：{phone}\n✉️ メール：{email}\n📘 Facebook：Travel With Tivanka",
  human: "もちろんです — Tivanka が WhatsApp で直接お返事します。",
  gallery: "私たちのツアーの本物の瞬間をご覧ください：",
  btnGallery: "ギャラリーを開く",
  thanks: "どういたしまして！素敵なスリランカ旅行を 🌴",
  langs: "English, සිංහල, தமிழ், हिन्दी, עברית, 日本語, 한국어, 中文 で話せます — 上で言語を選ぶか、そのままご自分の言語で入力してください。",
  fallback: "その件ははっきり分かりませんが、Tivanka が直接お答えします。WhatsApp で質問を送ってください：",
  btnWa: "WhatsApp で話す", btnEmail: "メールを送る", menu: "メインメニュー",
  waHello: "こんにちは Tivanka！ウェブサイトを見ています。"
},
ko: {
  status: "여행 도우미 · 온라인", lang: "언어", close: "닫기", placeholder: "질문을 입력하세요…", send: "보내기", tip: "안녕하세요! 도움이 필요하세요? 👋",
  hello: "아유보완! 🙏 저는 Tivanka의 여행 도우미예요. 영어, 싱할라어, 타밀어, 힌디어, 히브리어, 일본어, 한국어, 중국어로 도와드릴 수 있어요.",
  ask: "무엇이 궁금하세요?",
  chips: { tours: "투어와 명소", plan: "여행 계획하기", fest: "축제와 포야", celebrate: "서프라이즈 기념일", price: "가격", airport: "공항 픽업", besttime: "여행하기 좋은 시기", visa: "비자", contact: "연락처", human: "Tivanka와 대화" },
  cats: ["역사", "문화", "자연", "모험", "야생동물", "해변"],
  tours: "스리랑카 전역에서 여섯 가지 스타일의 프라이빗 여행을 계획해 드려요. 하나를 골라 장소를 보세요:",
  cat: "{cat} 체험이에요 — 눌러서 열어 보세요. 여행에 추가하고 싶으면 WhatsApp으로 물어보세요.",
  open: "{cat} 보기",
  plan: "좋아요! 날짜, 인원, 좋아하는 것을 알려 주시면 Tivanka가 딱 맞는 일정을 짜 드려요. 사이트의 여행 플래너도 이용할 수 있어요.",
  btnPlan: "여행 플래너 열기",
  fest: "스리랑카에서는 보름달마다 포야 공휴일이에요. 다음은 {poya} 포야, {date} ({rel})예요. 모든 축제를 카운트다운과 함께 보세요:",
  btnFest: "축제와 카운트다운",
  celebrate: "생일, 결혼기념일, 신혼여행, 프러포즈? Tivanka가 잊지 못할 하루로 만들어 드려요 — 깜짝 이벤트로도, 함께 계획해서도요.",
  btnMem: "Memorable Days 보기",
  price: "모든 여행은 맞춤으로 만들어져서 가격은 날짜, 인원, 호텔, 일정에 따라 달라져요. WhatsApp으로 보내 주시면 Tivanka가 무료 견적을 보내 드려요.",
  airport: "네! Tivanka가 콜롬보 공항(반다라나이케 국제공항)에서 맞이해 호텔이나 첫 목적지까지 모셔다 드려요. 항공편 정보를 WhatsApp으로 보내 주세요.",
  besttime: "스리랑카에는 언제나 맑은 곳이 있어요! 서부·남부 해안(콜롬보, 갈레, 미리사)은 12월~4월, 동부 해안(트링코말리, 아루감 베이)은 5월~9월이 가장 좋고, 고원 지대는 일 년 내내 대체로 쾌적해요.",
  visa: "대부분의 방문객은 입국 전에 ETA(전자여행허가)가 필요해요. 공식 사이트 eta.gov.lk에서 신청하세요 — 규정이 바뀔 수 있으니 꼭 그곳에서 확인하세요.",
  contact: "Tivanka에게 직접 연락하세요:\n📱 WhatsApp / 전화: {phone}\n✉️ 이메일: {email}\n📘 Facebook: Travel With Tivanka",
  human: "물론이죠 — Tivanka가 WhatsApp으로 직접 답해 드려요.",
  gallery: "저희 투어의 진짜 순간들을 구경해 보세요:",
  btnGallery: "갤러리 열기",
  thanks: "천만에요! 즐거운 스리랑카 여행 되세요 🌴",
  langs: "English, සිංහල, தமிழ், हिन्दी, עברית, 日本語, 한국어, 中文로 대화할 수 있어요 — 위에서 언어를 고르거나 그냥 편한 언어로 입력하세요.",
  fallback: "그 부분은 잘 모르겠어요. 하지만 Tivanka가 직접 답해 드릴 거예요. WhatsApp으로 질문을 보내 주세요:",
  btnWa: "WhatsApp으로 대화", btnEmail: "이메일 보내기", menu: "메인 메뉴",
  waHello: "안녕하세요 Tivanka! 웹사이트를 보고 연락드려요."
},
zh: {
  status: "旅行助手 · 在线", lang: "语言", close: "关闭", placeholder: "请输入您的问题…", send: "发送", tip: "您好！需要帮助吗？问我吧 👋",
  hello: "阿育宝温！🙏 我是 Tivanka 的旅行助手，可以用英语、僧伽罗语、泰米尔语、印地语、希伯来语、日语、韩语和中文为您服务。",
  ask: "您想了解什么？",
  chips: { tours: "行程与景点", plan: "规划我的旅行", fest: "节日与波耶日", celebrate: "惊喜庆祝", price: "价格", airport: "机场接机", besttime: "最佳旅行时间", visa: "签证", contact: "联系方式", human: "和 Tivanka 聊聊" },
  cats: ["历史", "文化", "自然", "冒险", "野生动物", "海滩"],
  tours: "我们在斯里兰卡各地提供六种风格的私人行程。选一个看看有哪些地方：",
  cat: "这是我们的{cat}体验 — 点击打开。想加入您的行程？在 WhatsApp 上告诉我们。",
  open: "查看{cat}",
  plan: "太好了！告诉我们日期、人数和您的喜好，Tivanka 会为您量身规划路线。您也可以使用网站上的行程规划工具。",
  btnPlan: "打开行程规划",
  fest: "在斯里兰卡，每个满月都是波耶节假日。下一个是 {poya} 波耶日，{date}（{rel}）。查看所有节日和实时倒计时：",
  btnFest: "节日与倒计时",
  celebrate: "生日、结婚纪念日、蜜月还是求婚？Tivanka 会让这一天终生难忘 — 可以是惊喜，也可以和您一起策划。",
  btnMem: "查看 Memorable Days",
  price: "每个行程都是量身定制的，价格取决于日期、人数、酒店和路线。请通过 WhatsApp 发送这些信息，Tivanka 会免费为您报价。",
  airport: "可以！Tivanka 可以在科伦坡机场（班达拉奈克国际机场）迎接您，并送您到酒店或第一站。请在 WhatsApp 上发送您的航班信息。",
  besttime: "斯里兰卡总有晴朗的一边！西海岸和南海岸（科伦坡、加勒、美瑞莎）12月至4月最佳，东海岸（亭可马里、阿鲁甘湾）5月至9月最佳，山区一年中大部分时间都很宜人。",
  visa: "大多数游客需要在抵达前办理 ETA（电子旅行许可）。请在官方网站 eta.gov.lk 申请 — 规定可能会变化，请以官网为准。",
  contact: "直接联系 Tivanka：\n📱 WhatsApp / 电话：{phone}\n✉️ 邮箱：{email}\n📘 Facebook：Travel With Tivanka",
  human: "当然 — Tivanka 会在 WhatsApp 上亲自回复您。",
  gallery: "看看我们旅途中的真实瞬间：",
  btnGallery: "打开相册",
  thanks: "不客气！祝您斯里兰卡之旅愉快 🌴",
  langs: "我会说 English, සිංහල, தமிழ், हिन्दी, עברית, 日本語, 한국어 和 中文 — 在上方选择语言，或直接用您的语言输入。",
  fallback: "这个问题我不太确定，但 Tivanka 可以亲自回答。请在 WhatsApp 上发送您的问题：",
  btnWa: "在 WhatsApp 上聊天", btnEmail: "发送邮件", menu: "主菜单",
  waHello: "您好 Tivanka！我正在浏览您的网站。"
}
};

/* keywords: lower-case, any language. Short Latin words match as whole words. */
const KW = {
  "cat:history": ["history", "historic", "ancient", "sigiriya", "ruins", "anuradhapura", "polonnaruwa", "ඉතිහාස", "සීගිරිය", "පුරාණ", "வரலாறு", "சிகிரியா", "इतिहास", "सिगिरिया", "역사", "시기리야", "היסטוריה", "סיגיריה", "歴史", "シーギリヤ", "历史", "狮子岩"],
  "cat:culture": ["culture", "perahera", "kandy", "dance", "සංස්කෘති", "පෙරහැර", "මහනුවර", "கலாச்சார", "பண்பாடு", "கண்டி", "संस्कृति", "कैंडी", "문화", "캔디", "תרבות", "קנדי", "文化", "キャンディ", "康提"],
  "cat:nature": ["nature", "ella", "waterfall", "mountain", "tea", "hike", "hiking", "train", "සොබාදහම", "ස්වභාව", "ඇල්ල", "දිය ඇල්ල", "කඳු", "தேயிலை", "இயற்கை", "எல்ல", "प्रकृति", "झरना", "चाय", "자연", "엘라", "폭포", "טבע", "אלה", "מפל", "自然", "エッラ", "滝", "埃拉", "瀑布"],
  "cat:adventure": ["adventure", "surf", "surfing", "rafting", "balloon", "abseil", "abseiling", "rappel", "canyoning", "rope", "climb", "climbing", "ella rock", "කඹ", "නැගීම", "ඇල්ල රොක්", "කිතුල්ගල", "kayak", "dive", "diving", "snorkel", "ත්‍රාසජනක", "සර්ෆ්", "සාහසික", "சாகச", "அலைச்சறுக்கு", "रोमांच", "सर्फ़", "एडवेंचर", "모험", "서핑", "액티비티", "הרפתקה", "גלישה", "צלילה", "アドベンチャー", "冒険", "サーフ", "冒险", "冲浪", "潜水"],
  "cat:wildlife": ["wildlife", "safari", "leopard", "elephant", "whale", "yala", "animal", "වනජීවී", "සෆාරි", "කොටි", "අලි", "තල්මස්", "යාල", "வனவிலங்கு", "சஃபாரி", "சிறுத்தை", "யானை", "वन्यजीव", "सफारी", "तेंदुआ", "हाथी", "야생", "사파리", "표범", "코끼리", "고래", "חיות בר", "ספארי", "נמר", "פיל", "לוויתן", "野生", "サファリ", "ヒョウ", "ゾウ", "クジラ", "野生动物", "豹", "大象", "鲸"],
  "cat:beach": ["beach", "beaches", "sea", "ocean", "mirissa", "coast", "bentota", "වෙරළ", "මුහුද", "මිරිස්ස", "கடற்கரை", "கடல்", "समुद्र", "बीच", "तट", "해변", "바다", "해수욕", "חוף", "ים", "ビーチ", "海", "海滩", "海边"],
  tours: ["tour", "tours", "trip", "trips", "place", "places", "visit", "sightseeing", "explore", "package", "සංචාර", "චාරිකා", "ස්ථාන", "ගමන", "ටුවර්", "சுற்றுலா", "இடங்கள்", "யாத்திரை", "टूर", "यात्रा", "जगह", "घूम", "투어", "여행", "관광", "명소", "טיול", "טיולים", "סיור", "מקומות", "ツアー", "観光", "旅行", "名所", "旅游", "景点", "行程"],
  plan: ["plan", "planner", "itinerary", "route", "schedule", "days", "සැලසුම්", "සැලැස්ම", "මාර්ගය", "திட்ட", "பயணத் திட்ட", "योजना", "प्लान", "कार्यक्रम", "일정", "계획", "플래너", "תכנון", "מסלול", "לתכנן", "プラン", "計画", "日程", "旅程", "计划", "规划"],
  fest: ["festival", "festivals", "poya", "full moon", "vesak", "poson", "avurudu", "new year", "christmas", "holiday", "deepavali", "පෝය", "උත්සව", "වෙසක්", "පොසොන්", "අවුරුදු", "නත්තල්", "පුර පසළොස්වක", "திருவிழா", "போயா", "பௌர்ணமி", "புத்தாண்டு", "त्योहार", "पोया", "पूर्णिमा", "उत्सव", "축제", "포야", "보름", "명절", "פסטיבל", "חג", "פויה", "ירח מלא", "祭り", "ポヤ", "満月", "祝日", "节日", "波耶", "满月", "卫塞"],
  celebrate: ["birthday", "anniversary", "honeymoon", "proposal", "propose", "surprise", "celebrat", "wedding", "romantic", "උපන්දින", "සංවත්සර", "මධුසමය", "විවාහ", "යෝජනා", "සැමරුම", "පුදුම", "பிறந்தநாள்", "ஆண்டுவிழா", "தேனிலவு", "திருமண", "கொண்டாட்ட", "जन्मदिन", "सालगिरह", "हनीमून", "प्रपोज़", "सरप्राइज़", "शादी", "생일", "기념일", "신혼", "프러포즈", "서프라이즈", "יום הולדת", "יום נישואין", "ירח דבש", "הצעת נישואין", "הפתעה", "誕生日", "記念日", "ハネムーン", "プロポーズ", "サプライズ", "生日", "纪念日", "蜜月", "求婚", "惊喜"],
  price: ["price", "prices", "cost", "how much", "rate", "rates", "budget", "quote", "charge", "fee", "usd", "dollar", "cheap", "මිල", "ගාස්තු", "කීයද", "කීයක්", "ගණන", "விலை", "கட்டணம்", "எவ்வளவு", "कीमत", "दाम", "कितना", "खर्च", "पैसे", "가격", "비용", "얼마", "요금", "מחיר", "עלות", "כמה עולה", "値段", "料金", "費用", "いくら", "价格", "多少钱", "费用", "价钱"],
  airport: ["airport", "pickup", "pick up", "pick-up", "transfer", "arrival", "flight", "katunayake", "ගුවන්තොටුපළ", "ගුවන් තොටුපළ", "එයාර්පෝට්", "කටුනායක", "විමාන", "விமான நிலைய", "விமானம்", "हवाई अड्डा", "एयरपोर्ट", "फ़्लाइट", "공항", "픽업", "항공편", "שדה תעופה", "שדה התעופה", "איסוף", "טיסה", "空港", "送迎", "フライト", "机场", "接机", "航班"],
  besttime: ["best time", "when to", "~when should", "weather", "season", "rain", "monsoon", "~month", "climate", "කාලය", "කාලගුණ", "වැසි", "~මාසය", "හොඳම කාලය", "~எப்போது", "காலநிலை", "மழை", "பருவ", "मौसम", "~कब", "बारिश", "~महीना", "날씨", "~언제", "시기", "우기", "מזג אוויר", "~מתי", "עונה", "גשם", "天気", "~いつ", "季節", "雨季", "天气", "~什么时候", "季节", "雨季"],
  visa: ["visa", "eta", "passport", "entry", "වීසා", "පාස්පෝට්", "ගමන් බලපත්‍ර", "விசா", "கடவுச்சீட்டு", "वीज़ा", "वीसा", "पासपोर्ट", "비자", "여권", "ויזה", "דרכון", "ビザ", "パスポート", "签证", "护照"],
  contact: ["contact", "phone", "call", "email", "e-mail", "number", "whatsapp", "facebook", "reach", "address", "සම්බන්ධ", "දුරකථන", "අංකය", "ඊමේල්", "කෝල්", "தொடர்பு", "தொலைபேசி", "மின்னஞ்சல்", "संपर्क", "फ़ोन", "नंबर", "ईमेल", "연락", "전화", "이메일", "번호", "צור קשר", "טלפון", "אימייל", "מספר", "連絡", "電話", "メール", "联系", "电话", "邮箱"],
  human: ["human", "person", "agent", "talk to", "speak to", "real person", "operator", "මිනිසෙක්", "කෙනෙක් එක්ක", "කතා කරන්න", "மனிதர்", "பேச வேண்டும்", "इंसान", "बात करनी", "एजेंट", "상담원", "사람", "직원", "נציג", "בן אדם", "担当者", "人と話", "スタッフ", "人工", "真人", "客服"],
  gallery: ["photo", "photos", "picture", "pictures", "gallery", "video", "ඡායාරූප", "ෆොටෝ", "පින්තූර", "புகைப்பட", "படங்கள்", "फोटो", "तस्वीर", "गैलरी", "사진", "갤러리", "תמונות", "גלריה", "写真", "ギャラリー", "照片", "相册", "图片"],
  thanks: ["thank", "thanks", "thx", "ty", "great", "ස්තූති", "ස්තුති", "බොහොම ස්තූතියි", "நன்றி", "धन्यवाद", "शुक्रिया", "감사", "고마워", "고맙", "תודה", "ありがとう", "谢谢", "感谢"],
  greet: ["hi", "hello", "hey", "ayubowan", "good morning", "ආයුබෝවන්", "හායි", "හලෝ", "වණක්කම්", "வணக்கம்", "नमस्ते", "हेलो", "안녕", "שלום", "היי", "こんにちは", "やあ", "你好", "您好"],
  langs: ["language", "languages", "speak", "භාෂා", "மொழி", "भाषा", "언어", "שפה", "שפות", "言語", "语言"]
};

/* ---- helpers ---- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
const sstore = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
const waNum = (typeof agencyWhatsApp !== "undefined" && agencyWhatsApp) || "94774470090";
const wa = text => `https://wa.me/${waNum}?text=${encodeURIComponent(text)}`;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
/* the site also serves pages from sub-folders, so build asset paths from this script's own URL */
const BASE = (document.currentScript && document.currentScript.src || "").replace(/[^/]*$/, "");
const AVATAR = BASE + "tivanka-bot.webp?v=real1";

function detectScript(s) {
  if (/[඀-෿]/.test(s)) return "si";
  if (/[஀-௿]/.test(s)) return "ta";
  if (/[ऀ-ॿ]/.test(s)) return "hi";
  if (/[֐-׿]/.test(s)) return "he";
  if (/[가-힯ᄀ-ᇿ㄰-㆏]/.test(s)) return "ko";
  if (/[぀-ヿ]/.test(s)) return "ja";
  if (/[一-鿿]/.test(s)) return "zh";
  return null;
}
function siteLang() {
  const h = (document.documentElement.lang || "en").toLowerCase();
  if (h.startsWith("he")) return "he"; if (h.startsWith("zh")) return "zh"; if (h.startsWith("ja")) return "ja";
  return null;
}
function pickLang() {
  const saved = store.get("twt-bot-lang"); if (saved && BOT_TEXT[saved]) return saved;
  const s = siteLang(); if (s) return s;
  for (const l of navigator.languages || [navigator.language || "en"]) { const k = l.slice(0, 2).toLowerCase(); if (BOT_TEXT[k]) return k; }
  return "en";
}

function intentOf(text) {
  const q = " " + text.toLowerCase().replace(/[!?.,،。！？、]/g, " ").replace(/\s+/g, " ") + " ";
  let best = null, score = 0;
  for (const [intent, words] of Object.entries(KW)) {
    let s = 0;
    for (let w of words) {
      const weak = w[0] === "~"; if (weak) w = w.slice(1);          // "~" = generic word, counts less
      const latin = /^[a-z\s-]+$/.test(w);
      const hit = latin && w.length <= 4 ? new RegExp(`[^a-z]${w}[^a-z]`).test(q) : q.includes(w);
      if (hit) s += weak ? 1 : latin && w.includes(" ") ? 3 : latin && w.length <= 4 ? 1 : 2;
    }
    if (intent.startsWith("cat:")) s += s ? .5 : 0;          // a named category beats "tours"
    if (intent === "greet" || intent === "thanks") s -= .6;    // only when nothing else matched
    if (s > score) { score = s; best = intent; }
  }
  return score > 0 ? best : null;
}

function nextPoya() {
  if (typeof poyas === "undefined") return null;
  const now = Date.now();
  const p = poyas.map(([d, n]) => [new Date(`${d}T00:00:00+05:30`), n]).find(([d]) => d.getTime() + 864e5 > now);
  return p || null;
}

/* ---- UI ---- */
let lang = pickLang(), manual = !!store.get("twt-bot-lang"), started = false, panel, log, chipsBox, input, launch;
const T = () => BOT_TEXT[lang];

function build() {
  const av = AVATAR;
  launch = document.createElement("button");
  launch.type = "button"; launch.className = "bot-launch"; launch.setAttribute("aria-haspopup", "dialog");
  launch.innerHTML = `<span class="bot-ring"><img src="${av}" alt="" width="256" height="256"></span><span class="bot-dot" aria-hidden="true"></span><span class="bot-tip" aria-hidden="true"></span>`;
  document.body.appendChild(launch);

  panel = document.createElement("section");
  panel.className = "bot-panel"; panel.hidden = true;
  panel.setAttribute("role", "dialog"); panel.setAttribute("aria-modal", "false");
  panel.innerHTML = `
    <header class="bot-head">
      <span class="bot-ring sm"><img src="${av}" alt="" width="256" height="256"></span>
      <div class="bot-who"><strong>Tivanka</strong><small class="bot-status"></small></div>
      <label class="bot-lang"><span class="sr-only bot-lang-l"></span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.8 2.6 15.2 0 18M12 3c-2.6 2.8-2.6 15.2 0 18"/></svg>
        <select>${BOT_LANGS.map(([k, n]) => `<option value="${k}">${n}</option>`).join("")}</select>
      </label>
      <button type="button" class="bot-x"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    </header>
    <div class="bot-log" aria-live="polite"></div>
    <div class="bot-chips"></div>
    <form class="bot-form" autocomplete="off">
      <input type="text" maxlength="400" enterkeyhint="send">
      <button type="submit" class="bot-send"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4 21 12 3.4 3.6l-.1 6.5L15 12 3.3 13.9z"/></svg></button>
    </form>`;
  document.body.appendChild(panel);
  log = $(".bot-log", panel); chipsBox = $(".bot-chips", panel); input = $("input", panel);

  launch.addEventListener("click", () => toggle(panel.hidden));
  $(".bot-x", panel).addEventListener("click", () => toggle(false));
  $("select", panel).addEventListener("change", e => setLang(e.target.value, true));
  $(".bot-form", panel).addEventListener("submit", e => { e.preventDefault(); const v = input.value.trim(); if (v) { input.value = ""; ask(v); } });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) toggle(false); });
  panel.addEventListener("click", e => {
    const b = e.target.closest("[data-intent]");
    if (b) { say("me", b.textContent); reply(b.dataset.intent); return; }
    const a = e.target.closest("a[href^='#']");
    if (a && matchMedia("(max-width:600px)").matches) toggle(false);   // let the page show on phones
  });
  // header photo opens the assistant too
  document.querySelectorAll(".hdr-avatar").forEach(h => h.addEventListener("click", e => { e.preventDefault(); toggle(true); }));
  applyLang();
  // a little hello bubble once per visit
  if (!sstore.get("twt-bot-tip")) setTimeout(() => { if (panel.hidden) { launch.classList.add("tip-on"); sstore.set("twt-bot-tip", "1"); setTimeout(() => launch.classList.remove("tip-on"), 7000); } }, 5000);
}

function applyLang() {
  const t = T();
  panel.setAttribute("dir", lang === "he" ? "rtl" : "ltr");
  panel.setAttribute("lang", lang); panel.setAttribute("aria-label", "Tivanka — " + t.status);
  $(".bot-status", panel).textContent = t.status;
  $(".bot-lang-l", panel).textContent = t.lang;
  $("select", panel).value = lang; $("select", panel).setAttribute("aria-label", t.lang);
  $(".bot-x", panel).setAttribute("aria-label", t.close);
  $(".bot-send", panel).setAttribute("aria-label", t.send);
  input.placeholder = t.placeholder; input.setAttribute("aria-label", t.placeholder);
  launch.setAttribute("aria-label", t.tip.replace(/\s*👋/, ""));
  $(".bot-tip", launch).textContent = t.tip;
}
function setLang(l, user) {
  if (!BOT_TEXT[l] || l === lang) return;
  lang = l; if (user) { store.set("twt-bot-lang", l); manual = true; }
  applyLang();
  if (user) { reply("menu"); }
}

function toggle(open) {
  panel.hidden = !open;
  launch.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("bot-open", open);
  launch.classList.remove("tip-on");
  if (open) {
    if (!started) { started = true; if (!store.get("twt-bot-lang")) { const s = siteLang(); if (s && s !== lang) { lang = s; applyLang(); } } reply("hello"); }
    if (!matchMedia("(hover:none)").matches) setTimeout(() => input.focus(), 60);
  } else launch.focus({ preventScroll: true });
}

function say(who, html, raw) {
  const row = document.createElement("div");
  row.className = "bot-msg " + who;
  row.innerHTML = who === "bot" ? `<span class="bot-ring xs"><img src="${AVATAR}" alt=""></span><div class="bubble">${html}</div>` : `<div class="bubble">${raw ? html : esc(html)}</div>`;
  log.appendChild(row);
  log.scrollTop = log.scrollHeight;
  return row;
}
function typing() {
  const r = say("bot", `<span class="dots"><i></i><i></i><i></i></span>`);
  r.classList.add("typing"); return r;
}
function setChips(list) {
  chipsBox.innerHTML = list.map(c => c.href
    ? `<a class="bot-chip${c.wa ? " wa" : ""}" href="${esc(c.href)}"${c.ext ? ' target="_blank" rel="noopener"' : ""}>${esc(c.label)}</a>`
    : `<button type="button" class="bot-chip" data-intent="${c.intent}">${esc(c.label)}</button>`).join("");
}
const menuChips = () => { const c = T().chips; return Object.keys(c).map(k => ({ intent: k, label: c[k] })); };
const waChip = (q) => ({ href: wa(T().waHello + (q ? "\n\n" + q : "")), label: T().btnWa, ext: 1, wa: 1 });
const homeChip = () => ({ intent: "menu", label: "↩ " + T().menu });

function answer(intent, q) {
  const t = T();
  if (intent && intent.startsWith("cat:")) {
    const id = intent.slice(4), i = CAT_IDS.indexOf(id), name = t.cats[i];
    return { text: fill(t.cat, { cat: name }), chips: [{ href: `#explore/${id}`, label: fill(t.open, { cat: name }) }, waChip(name), homeChip()] };
  }
  switch (intent) {
    case "hello": return { text: `${t.hello}<br><br>${t.ask}`, chips: menuChips() };
    case "menu": case "greet": return { text: t.ask, chips: menuChips() };
    case "tours": return { text: t.tours, chips: CAT_IDS.map((id, i) => ({ href: `#explore/${id}`, label: t.cats[i] })).concat(homeChip()) };
    case "plan": return { text: t.plan, chips: [{ href: "#plan", label: t.btnPlan }, waChip(), homeChip()] };
    case "fest": {
      const p = nextPoya(); let text = t.fest;
      if (p) {
        const [d, n] = p, loc = LOCALE[lang];
        let date = d.toLocaleDateString(loc, { day: "numeric", month: "long", timeZone: "Asia/Colombo" }), rel = "";
        const days = Math.max(0, Math.round((d - Date.now()) / 864e5));
        try { rel = new Intl.RelativeTimeFormat(loc, { numeric: "auto" }).format(days, "day"); } catch (e) { rel = days + "d"; }
        const M = MONTHS[lang];
        if (M && /[a-z]/i.test(date + rel)) {             // browsers without Sinhala/Tamil date data
          const md = +d.toLocaleDateString("en-GB", { day: "numeric", timeZone: "Asia/Colombo" }), mm = +d.toLocaleDateString("en-GB", { month: "numeric", timeZone: "Asia/Colombo" }) - 1;
          date = `${M.m[mm]} ${md}`; rel = days === 0 ? M.today : days === 1 ? M.tomorrow : M.in(days);
        }
        text = fill(text, { poya: lang === "si" ? (POYA_SI[n] || n) : n, date, rel });
      } else text = text.split(".")[0] + ".";
      return { text, chips: [{ href: "#explore/culture", label: t.btnFest }, homeChip()] };
    }
    case "celebrate": return { text: t.celebrate, chips: [{ href: "#memorable", label: t.btnMem }, waChip(), homeChip()] };
    case "price": return { text: t.price, chips: [waChip(), homeChip()] };
    case "airport": return { text: t.airport, chips: [waChip(), homeChip()] };
    case "besttime": return { text: t.besttime, chips: [{ href: "#explore/beach", label: t.cats[5] }, { href: "#explore/nature", label: t.cats[2] }, homeChip()] };
    case "visa": return { text: t.visa.replace("eta.gov.lk", `<a href="https://eta.gov.lk" target="_blank" rel="noopener">eta.gov.lk</a>`), chips: [waChip(), homeChip()], html: true };
    case "contact": return { text: esc(fill(t.contact, { phone: PHONE, email: EMAIL })).replace(/\n/g, "<br>"), chips: [waChip(), { href: `mailto:${EMAIL}`, label: t.btnEmail }, { href: typeof facebookPage !== "undefined" ? facebookPage : "https://facebook.com", label: "Facebook", ext: 1 }, homeChip()], html: true };
    case "human": return { text: t.human, chips: [waChip(q), homeChip()] };
    case "gallery": return { text: t.gallery, chips: [{ href: "#gallery", label: t.btnGallery }, homeChip()] };
    case "thanks": return { text: t.thanks, chips: [waChip(), homeChip()] };
    case "langs": return { text: t.langs, chips: menuChips() };
    default: return { text: t.fallback, chips: [waChip(q), homeChip()] };
  }
}

function reply(intent, q) {
  const a = answer(intent, q);
  chipsBox.innerHTML = "";
  const dot = typing();
  setTimeout(() => {
    dot.remove();
    say("bot", a.html ? a.text : a.text.includes("<br>") ? a.text : esc(a.text).replace(/\n/g, "<br>"));
    setChips(a.chips);
  }, reduceMotion ? 120 : 450 + Math.min(700, a.text.length * 4));
}

function ask(q) {
  say("me", q);
  const s = detectScript(q);
  if (s && s !== lang) { lang = s; manual = false; store.set("twt-bot-lang", s); applyLang(); }
  else if (!s && /[a-z]/i.test(q) && !manual && lang !== "en") { lang = "en"; store.set("twt-bot-lang", "en"); applyLang(); }
  reply(intentOf(q) || "fallback", q);
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();
