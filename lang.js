// ===== Khata Buddy – Bhasha (language) =====
// LANG: 'hn' = Hinglish (default), 'hi' = हिंदी, 'en' = English
// App ke saare text `TR`...`` ke andar likhe hain. TR sirf text wale hisse ko translate karta hai,
// ${...} ke andar ka data (naam, rate, items) kabhi nahi badalta.
// Naya text add karna ho to TR`...` ke andar Hinglish me likho aur neeche LANGS me uska Hindi/English jodo.
let LANG='hn';
const LOC=()=>LANG=='hi'?'hi-IN':'en-IN';
const _c={hi:new Map(),en:new Map()};
function tl(s){
 if(LANG=='hn'||!s||typeof s!='string')return s;
 const c=_c[LANG];let r=c.get(s);if(r!==undefined)return r;
 const D=LANGS[LANG],f=t=>{const m=t.match(/^(\s*)([\s\S]*?)(\s*)$/);if(!m[2])return t;const v=D[m[2]];return v===undefined?t:m[1]+v+m[3]};
 r=s.replace(/(^|>)([^<>]+)(?=<|$)/g,(a,b,t)=>b+f(t)).replace(/(placeholder|title|alt)="([^"]*)"/g,(a,k,v)=>`${k}="${f(v)}"`);
 c.set(s,r);return r}
function TR(st,...v){let o='';for(let i=0;i<st.length;i++)o+=tl(st[i])+(i<v.length?v[i]:'');return o}
const LANGS={hi:{},en:{}};
// [Hinglish text, हिंदी, English]  — text exactly waisa likho jaisa app me hai (tags aur ${...} ke bahar wala hissa)
[
// ----- menu / common -----
['Home','होम','Home'],['Bill','बिल','Bill'],['Items','आइटम','Items'],['Udhar','उधार','Udhar'],['Hisaab','हिसाब','Summary'],
['Cash','नकद','Cash'],['Card','कार्ड','Card'],['Split','स्प्लिट','Split'],
['Sab','सब','All'],['⚠️ Kam stock','⚠️ कम स्टॉक','⚠️ Low stock'],['Bina category','बिना कैटेगरी','No category'],
['Classic','क्लासिक','Classic'],['Modern','मॉडर्न','Modern'],['Minimal','मिनिमल','Minimal'],['Elegant','एलिगेंट','Elegant'],
['PAID','भुगतान हुआ','PAID'],['UDHAR','उधार','UDHAR'],['PARTIAL','आंशिक','PARTIAL'],
['Dhanyavaad! Phir padharein 🙏','धन्यवाद! फिर पधारें 🙏','Thank you! Visit again 🙏'],
['⬇️ Download','⬇️ डाउनलोड','⬇️ Download'],['📤 Share','📤 शेयर','📤 Share'],
['Aaj','आज','Today'],['Dark / Light','डार्क / लाइट','Dark / Light'],['Settings','सेटिंग्स','Settings'],
['Cancel','रद्द करो','Cancel'],['Add','जोड़ो','Add'],['Reset','रीसेट','Reset'],['Clear','साफ़ करो','Clear'],['Done','हो गया','Done'],
['Print','प्रिंट','Print'],['Rang','रंग','Colour'],['Stock','स्टॉक','Stock'],['Customers','ग्राहक','Customers'],['customers','ग्राहक','customers'],
['bills','बिल','bills'],['items','आइटम','items'],['Page','पेज','Page'],['Time','समय','Time'],['Total','कुल','Total'],['Kul','कुल','Total'],
// ----- home -----
['AAJ ·','आज ·','TODAY ·'],['bills · baaki udhar','बिल · बकाया उधार','bills · udhar due'],['% kal se','% कल से','% vs yesterday'],
['⚠️ Kam stock:','⚠️ कम स्टॉक:','⚠️ Low stock:'],['— dekhne ke liye tap karo ›','— देखने के लिए टैप करो ›','— tap to view ›'],
['Naya bill','नया बिल','New bill'],['Items &amp; stock (','आइटम और स्टॉक (','Items &amp; stock ('],['Udhar khata','उधार खाता','Udhar ledger'],
['Din-wise hisaab','दिन-वार हिसाब','Daily summary'],['Is hafte (7 din)','इस हफ़्ते (7 दिन)','This week (7 days)'],['Is mahine','इस महीने','This month'],
['Baaki udhar','बकाया उधार','Udhar due'],['Stock ki keemat','स्टॉक की कीमत','Stock value'],['Pichhle 7 din ki sale','पिछले 7 दिन की बिक्री','Sales – last 7 days'],
['Payment mix (7 din)','पेमेंट मिक्स (7 दिन)','Payment mix (7 days)'],['Sabse zyada bikne wale items (7 din)','सबसे ज़्यादा बिकने वाले आइटम (7 दिन)','Top selling items (7 days)'],
['Bill banate hi yahan top items dikhenge.','बिल बनते ही यहाँ टॉप आइटम दिखेंगे।','Top items will appear here once you make bills.'],
['Abhi koi bill nahi','अभी कोई बिल नहीं','No bills yet'],
// ----- settings -----
['🌐 Bhasha / Language','🌐 भाषा / Language','🌐 Language / भाषा'],['Dukaan ki details (bill par dikhengi)','दुकान की जानकारी (बिल पर दिखेगी)','Shop details (shown on bill)'],
['Dukaan ka pata','दुकान का पता','Shop address'],['Phone number','फ़ोन नंबर','Phone number'],['GSTIN (optional)','GSTIN (ज़रूरी नहीं)','GSTIN (optional)'],
['Tagline (jaise: Beauty, Cosmetics &amp; Sports)','टैगलाइन (जैसे: Beauty, Cosmetics &amp; Sports)','Tagline (e.g. Beauty, Cosmetics &amp; Sports)'],
['Bill ke end ka sandesh (jaise: Dhanyavaad! Phir padharein)','बिल के अंत का संदेश (जैसे: धन्यवाद! फिर पधारें)','Message at bottom of bill (e.g. Thank you! Visit again)'],
['Dukaan ki setting','दुकान की सेटिंग','Shop settings'],['Dukaan ka naam','दुकान का नाम','Shop name'],
['Kitne ya usse kam bachne par "Kam stock" dikhaye?','कितने या उससे कम बचने पर "कम स्टॉक" दिखाएँ?','Show "Low stock" when this many or fewer are left?'],
['UPI ID (optional, asli QR banane ke liye)','UPI ID (वैकल्पिक, असली QR बनाने के लिए)','UPI ID (optional, to generate a real QR)'],
['Dukaan ka QR','दुकान का QR','Shop QR'],['QR hatao','QR हटाओ','Remove QR'],
['Abhi QR upload nahi hua. Apne UPI app ka QR screenshot yahan upload karo.','अभी QR अपलोड नहीं हुआ। अपने UPI ऐप के QR का स्क्रीनशॉट यहाँ अपलोड करो।','No QR uploaded yet. Upload a screenshot of your UPI app\'s QR here.'],
['Pakka reset karna hai?','पक्का रीसेट करना है?','Are you sure you want to reset?'],
['Sab items, bills, udhar aur QR delete ho jayenge. Ye wapas nahi aayega.','सारे आइटम, बिल, उधार और QR डिलीट हो जाएंगे। ये वापस नहीं आएगा।','All items, bills, udhar and QR will be deleted. This cannot be undone.'],
['Haan, sab delete karo','हाँ, सब डिलीट करो','Yes, delete everything'],['Nahi, rehne do','नहीं, रहने दो','No, keep it'],
['Sab items, bills, udhar aur QR delete karne ke liye.','सारे आइटम, बिल, उधार और QR डिलीट करने के लिए।','To delete all items, bills, udhar and QR.'],
['🗑 Sab data reset karo','🗑 सारा डेटा रीसेट करो','🗑 Reset all data'],
// ----- items / stock / categories -----
['Naya item add karo','नया आइटम जोड़ो','Add new item'],['Ye item kis category me rakhna hai?','ये आइटम किस कैटेगरी में रखना है?','Which category should this item go in?'],
['Item ka naam','आइटम का नाम','Item name'],['Rate ₹','रेट ₹','Rate ₹'],['Rate (₹)','रेट (₹)','Rate (₹)'],['Stock (kitne hain)','स्टॉक (कितने हैं)','Stock (how many)'],['Stock (optional)','स्टॉक (ज़रूरी नहीं)','Stock (optional)'],
['🏷️ Categories','🏷️ कैटेगरी','🏷️ Categories'],['Nayi category (jaise Gift Items)','नई कैटेगरी (जैसे Gift Items)','New category (e.g. Gift Items)'],['Koi category nahi','कोई कैटेगरी नहीं','No categories'],
['Bina category wale','बिना कैटेगरी वाले','Delete'],['items delete karein?','आइटम डिलीट करें?','items without a category?'],
['🧹 Bina category wale','🧹 बिना कैटेगरी वाले','🧹 Remove'],['items hatao','आइटम हटाओ','items without a category'],['Haan, hatao','हाँ, हटाओ','Yes, remove'],['Nahi','नहीं','No'],
['📥 Ek saath bahut items add karo','📥 एक साथ बहुत सारे आइटम जोड़ो','📥 Add many items at once'],['Har line me ek item:','हर लाइन में एक आइटम:','One item per line:'],
['naam, rate','नाम, रेट','name, rate'],['ya','या','or'],['naam, rate, stock','नाम, रेट, स्टॉक','name, rate, stock'],['(jaise','(जैसे','(e.g.'],
['). Excel ya Google Sheet ke 2 column (naam, rate) copy karke yahan paste karo, ya CSV file upload karo.','). Excel या Google Sheet के 2 कॉलम (नाम, रेट) कॉपी करके यहाँ पेस्ट करो, या CSV फ़ाइल अपलोड करो।','). Copy 2 columns (name, rate) from Excel or Google Sheets and paste here, or upload a CSV file.'],
['Import hone wale sab items kis category me jayein?','इम्पोर्ट होने वाले सारे आइटम किस कैटेगरी में जाएँ?','Which category should all imported items go in?'],
['Saved items (','सेव्ड आइटम (','Saved items ('],
['naam, rate, stock aur category yahin badal sakte ho. Stock khaali chhodoge to us item ka stock nahi ginega.','नाम, रेट, स्टॉक और कैटेगरी यहीं बदल सकते हो। स्टॉक खाली छोड़ोगे तो उस आइटम का स्टॉक नहीं गिना जाएगा।','You can edit name, rate, stock and category here. Leave stock empty to not track stock for that item.'],
['Kul stock ki keemat:','कुल स्टॉक की कीमत:','Total stock value:'],['🔍 Item dhundo','🔍 आइटम ढूँढो','🔍 Search items'],
['Pehle 200 dikh rahe hain, search karke baaki dhundo.','पहले 200 दिख रहे हैं, सर्च करके बाकी ढूँढो।','Showing the first 200. Search to find the rest.'],['Koi item nahi.','कोई आइटम नहीं।','No items.'],
['items mile','आइटम मिले','items found'],['naye,','नए,','new,'],['ka rate update)','का रेट अपडेट)','to update)'],
['line samajh nahi aayi (jaise "','लाइन समझ नहीं आई (जैसे "','lines not understood (e.g. "'],['Import karo (','इम्पोर्ट करो (','Import ('],
['naye items add hue,','नए आइटम जुड़े,','new items added,'],['ka rate update hua.','का रेट अपडेट हुआ।','rates updated.'],['· stock','· स्टॉक','· stock'],
['Excel file seedha nahi padh sakte. Excel me File → Save As → CSV karke upload karo, ya 2 column copy-paste karo.','Excel फ़ाइल सीधे नहीं पढ़ सकते। Excel में File → Save As → CSV करके अपलोड करो, या 2 कॉलम कॉपी-पेस्ट करो।','Excel files cannot be read directly. In Excel use File → Save As → CSV and upload it, or copy-paste 2 columns.'],
['Stock khatam','स्टॉक खत्म','Out of stock'],['Stock:','स्टॉक:','Stock:'],['Stock me sirf','स्टॉक में सिर्फ','Only'],['bacha hai','बचा है','left in stock'],
['⚠️ Kam stock bacha:','⚠️ कम स्टॉक बचा:','⚠️ Low stock left:'],
// ----- billing / payment -----
['🔍 Item ya customer ka naam likho, Enter dabao...','🔍 आइटम या ग्राहक का नाम लिखो, Enter दबाओ...','🔍 Type an item or customer name, press Enter...'],
['👤 Customer ka naam (udhar ke liye)','👤 ग्राहक का नाम (उधार के लिए)','👤 Customer name (for udhar)'],
['Items tab me item, rate aur category add karo.','आइटम टैब में आइटम, रेट और कैटेगरी जोड़ो।','Add items, rates and categories in the Items tab.'],
['Is category me abhi koi item nahi.','इस कैटेगरी में अभी कोई आइटम नहीं।','No items in this category yet.'],['Abhi koi item save nahi hai.','अभी कोई आइटम सेव नहीं है।','No items saved yet.'],
['” saved items me nahi mila. Naya item banao:','” सेव्ड आइटम में नहीं मिला। नया आइटम बनाओ:','” was not found in saved items. Create a new item:'],
['Save item &amp; bill me daalo','आइटम सेव करो &amp; बिल में डालो','Save item &amp; add to bill'],['TOTAL','कुल','TOTAL'],['Payment lo','पेमेंट लो','Take payment'],
['Item search karke ya tap karke add karo','आइटम सर्च करके या टैप करके जोड़ो','Search or tap items to add them'],
['Udhar nahi','उधार नहीं','No udhar'],['Is customer ka udhar nahi hai','इस ग्राहक का उधार नहीं है','This customer has no udhar'],
['Purana udhar baaki:','पुराना उधार बकाया:','Previous due:'],['Purana','पुराना','Previous'],['+ ye bill','+ ये बिल','+ this bill'],['Kul baaki','कुल बकाया','Total due'],
['BILL TOTAL','बिल कुल','BILL TOTAL'],['Payment mil gaya','पेमेंट मिल गया','Payment received'],['Received','मिला','Received'],['· Bill','· बिल','· Bill'],['Wapas do','वापस दो','Give back'],
['Machine pe swipe karo','मशीन पर स्वाइप करो','Swipe on the machine'],['Payment done','पेमेंट हो गया','Payment done'],['Ye','ये','This'],
['customer ke khate me jud jayega.','ग्राहक के खाते में जुड़ जाएगा।','will be added to the customer\'s account.'],['Udhar likho','उधार लिखो','Record udhar'],
['Split payment done','स्प्लिट पेमेंट हो गया','Split payment done'],['← Bill me wapas','← बिल में वापस','← Back to bill'],
['Udhar ke liye customer ka naam likho','उधार के लिए ग्राहक का नाम लिखो','Enter the customer\'s name for udhar'],
['Demo QR – Home me apna QR upload karo','डेमो QR – सेटिंग में अपना QR अपलोड करो','Demo QR – upload your own QR in Settings'],
// ----- bill (receipt) -----
['Bill No:','बिल नंबर:','Bill No:'],['Customer:','ग्राहक:','Customer:'],['Payment:','पेमेंट:','Payment:'],['Item','आइटम','Item'],['Qty','मात्रा','Qty'],['Rate','रेट','Rate'],['Amount','रकम','Amount'],
['items ·','आइटम ·','items ·'],['qty','मात्रा','qty'],['Bill total','बिल कुल','Bill total'],['Cash received','नकद मिला','Cash received'],['Wapas diya','वापस दिया','Change returned'],
['Is bill ka udhar','इस बिल का उधार','Udhar on this bill'],['Is bill ka udhar:','इस बिल का उधार:','Udhar on this bill:'],['Purana udhar','पुराना उधार','Previous due'],['Purana udhar:','पुराना उधार:','Previous due:'],
['Kul udhar baaki','कुल उधार बकाया','Total due'],['Kul udhar baaki:','कुल उधार बकाया:','Total due:'],['Scan karke pay karo','स्कैन करके पेमेंट करो','Scan to pay'],
['Bill WhatsApp pe bhejo','बिल WhatsApp पर भेजो','Send bill on WhatsApp'],['⬇️ Bill PDF','⬇️ बिल PDF','⬇️ Bill PDF'],['📤 PDF Share','📤 PDF शेयर','📤 Share PDF'],
['Next customer','अगला ग्राहक','Next customer'],['🎨 Bill ka design','🎨 बिल का डिज़ाइन','🎨 Bill design'],['Logo dikhao','लोगो दिखाओ','Show logo'],['Bill par QR dikhao','बिल पर QR दिखाओ','Show QR on bill'],
// ----- udhar -----
['KUL UDHAR BAAKI','कुल बकाया उधार','TOTAL UDHAR DUE'],['🔍 Customer ka naam search karo','🔍 ग्राहक का नाम खोजो','🔍 Search customer name'],['Naya udhar add karo','नया उधार जोड़ो','Add new udhar'],
['Customer ka naam','ग्राहक का नाम','Customer name'],['WhatsApp reminder','WhatsApp रिमाइंडर','WhatsApp reminder'],['← Udhar list','← उधार सूची','← Udhar list'],['baaki udhar','बकाया उधार','udhar due'],
['Paisa mila / aur udhar','पैसा मिला / और उधार','Payment received / more udhar'],['Paisa mila','पैसा मिला','Payment received'],['Udhar add','उधार जोड़ो','Add udhar'],['Amount ₹','रकम ₹','Amount ₹'],
['Hisaab ki history','हिसाब की हिस्ट्री','Account history'],['Koi udhar nahi mila 🎉','कोई उधार नहीं मिला 🎉','No udhar found 🎉'],
['Udhar ki poori PDF','उधार की पूरी PDF','Full udhar PDF'],['Is customer ki PDF','इस ग्राहक की PDF','This customer\'s PDF'],
// ----- hisaab / history -----
['bills · sab dino ka sale','बिल · सब दिनों की बिक्री','bills · all-time sales'],['Din-wise sale','दिन-वार बिक्री','Daily sales'],['(tap karke us din ka poora hisaab dekho)','(टैप करके उस दिन का पूरा हिसाब देखो)','(tap a day to see its full details)'],
['Din-wise hisaab ki poori PDF','दिन-वार हिसाब की पूरी PDF','Full daily summary PDF'],['Is din ki PDF','इस दिन की PDF','This day\'s PDF'],['← Din-wise hisaab','← दिन-वार हिसाब','← Daily summary'],
['Payment mix','पेमेंट मिक्स','Payment mix'],['Is din koi bill nahi','इस दिन कोई बिल नहीं','No bills on this day'],['Bills:','बिल:','Bills:'],['Sale:','बिक्री:','Sales:'],
['Hisaab WhatsApp pe bhejo','हिसाब WhatsApp पर भेजो','Send summary on WhatsApp'],
// ----- pdf -----
['Koi entry nahi','कोई एंट्री नहीं','No entries'],['Khata Buddy se banaya gaya ·','Khata Buddy से बनाया गया ·','Made with Khata Buddy ·'],['Udhar summary','उधार सारांश','Udhar summary'],
['Customer','ग्राहक','Customer'],['Aakhri entry','आखिरी एंट्री','Last entry'],['Taareekh','तारीख','Date'],['Detail','विवरण','Detail'],['Udhar Khata – Poori Report','उधार खाता – पूरी रिपोर्ट','Udhar Ledger – Full Report'],
['Entries','एंट्री','Entries'],['Sabse zyada baaki','सबसे ज़्यादा बकाया','Highest due'],['Din-wise Hisaab – Poori Report','दिन-वार हिसाब – पूरी रिपोर्ट','Daily Summary – Full Report'],
['Kul sale','कुल बिक्री','Total sales'],['Kul bills','कुल बिल','Total bills'],['Din','दिन','Days'],['Sabse achha din','सबसे अच्छा दिन','Best day'],['Bills','बिल','Bills'],['Sale','बिक्री','Sales'],
['Status','स्थिति','Status'],['Payment','पेमेंट','Payment'],['Udhar diya','उधार दिया','Udhar given'],['Saare bills','सारे बिल','All bills'],
['(baaki','(बकाया','(due'],['Udhar hisaab –','उधार हिसाब –','Udhar account –'],['din ka hisaab ·','दिन का हिसाब ·','days of records ·'],['tak','तक',''],['Din ka hisaab –','दिन का हिसाब –','Day summary –'],
['PDF ban rahi hai...','PDF बन रही है...','Creating PDF...'],['Share ho gaya ✅','शेयर हो गया ✅','Shared ✅'],
['Is device par seedha share nahi ho sakta. PDF download ho gayi hai, use WhatsApp me attach karke bhejo.','इस डिवाइस पर सीधे शेयर नहीं हो सकता। PDF डाउनलोड हो गई है, उसे WhatsApp में अटैच करके भेजो।','Direct sharing isn\'t available on this device. The PDF has been downloaded; attach it in WhatsApp.'],
['PDF download ho gayi ✅','PDF डाउनलोड हो गई ✅','PDF downloaded ✅'],['Share cancel hua','शेयर रद्द हुआ','Share cancelled'],
['PDF library load nahi hui. Internet chalu karke dobara try karo.','PDF लाइब्रेरी लोड नहीं हुई। इंटरनेट चालू करके दोबारा कोशिश करो।','PDF library didn\'t load. Turn on internet and try again.'],
['PDF banane me dikkat aayi. Dobara try karo.','PDF बनाने में दिक्कत आई। दोबारा कोशिश करो।','Problem creating the PDF. Please try again.'],
['🔍 Item ya customer dhundo','🔍 आइटम या ग्राहक ढूँढो','🔍 Search item or customer'],
['📲 Phone me app ki tarah install karo','📲 फ़ोन में ऐप की तरह इंस्टॉल करो','📲 Install on your phone like an app'],
['Home screen par icon aa jayega aur app seedha khulegi.','होम स्क्रीन पर आइकन आ जाएगा और ऐप सीधे खुलेगी।','An icon appears on your home screen and the app opens directly.'],
['📲 Install karo','📲 इंस्टॉल करो','📲 Install'],
['Android Chrome: ⋮ menu → Add to Home screen. iPhone Safari: Share → Add to Home Screen.','Android Chrome: ⋮ मेनू → Add to Home screen। iPhone Safari: Share → Add to Home Screen।','Android Chrome: ⋮ menu → Add to Home screen. iPhone Safari: Share → Add to Home Screen.'],
['⚡ Sabse tez tareeka','⚡ सबसे तेज़ तरीका','⚡ Fastest way'],
['Template download karo → Excel ya Google Sheet me Name, Rate, Stock, Category bharo (copy-paste aur fill-down se bahut jaldi hota hai) → file upload karo → Import karo. Category column bharoge to nayi category apne aap ban jayegi.','टेम्पलेट डाउनलोड करो → Excel या Google Sheet में Name, Rate, Stock, Category भरो (कॉपी-पेस्ट और फ़िल-डाउन से बहुत जल्दी होता है) → फ़ाइल अपलोड करो → Import करो। Category कॉलम भरोगे तो नई कैटेगरी अपने आप बन जाएगी।','Download the template → fill Name, Rate, Stock, Category in Excel or Google Sheets (copy-paste and fill-down make it quick) → upload the file → Import. If you fill the Category column, new categories are created automatically.'],
['📄 Template download','📄 टेम्पलेट डाउनलोड','📄 Download template'],
['⬇️ Meri items ki file','⬇️ मेरे आइटम की फ़ाइल','⬇️ My items file'],
['Excel (.xlsx) ya CSV file upload karo','Excel (.xlsx) या CSV फ़ाइल अपलोड करो','Upload an Excel (.xlsx) or CSV file'],
['Excel file padh nahi paye. Internet chalu karke dobara try karo, ya Excel me Save As → CSV UTF-8 karke upload karo.','Excel फ़ाइल पढ़ नहीं पाए। इंटरनेट चालू करके दोबारा कोशिश करो, या Excel में Save As → CSV UTF-8 करके अपलोड करो।','Could not read the Excel file. Turn on internet and try again, or save it from Excel as CSV UTF-8 and upload that.'],
['Nayi category banegi:','नई कैटेगरी बनेगी:','New categories to be created:'],
['Shuru ke','शुरू के','First'],['items dikh rahe hain. Baaki ke liye search karo ya category chuno.','आइटम दिख रहे हैं। बाकी के लिए सर्च करो या कैटेगरी चुनो।','items shown. Search or pick a category for the rest.'],['items dikhao','आइटम दिखाओ','items'],
['🧾 Items se bill','🧾 आइटम से बिल','🧾 Bill from items'],['🧮 Calculator','🧮 कैलकुलेटर','🧮 Calculator'],
['Saman ka naam (optional)','सामान का नाम (ज़रूरी नहीं)','Item name (optional)'],['Jaise 50+80 likho; × aur ÷ bhi chalte hain.','जैसे 50+80 लिखो; × और ÷ भी चलते हैं।','Type like 50+80; × and ÷ work too.'],
['➕ Bill me jodo','➕ बिल में जोड़ो','➕ Add to bill'],['Saman','सामान','Item'],['bill me jud gaya ✅','बिल में जुड़ गया ✅','added to bill ✅'],
].forEach(([k,h,e])=>{LANGS.hi[k]=h;LANGS.en[k]=e});
