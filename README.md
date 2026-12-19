# Khata Buddy – Dukaan ka Billing Saathi

Kirana dukaan ke liye billing + udhar khata app. Mobile aur desktop dono par chalta hai.
Plain HTML/CSS/JS hai, koi build step nahi.

## Login / Join + cloud (naya)
- Har dukaan ka alag login (email + password, optional Google). Data Supabase (free) me save hota hai, isliye browser clear karne par bhi wapas aa jaata hai.
- Setup: Supabase project banao -> `supabase.sql` SQL Editor me run karo -> `config.js` me URL + anon key paste karo. Poore steps chat me diye hain.
- Config na ho to app purane tarah (sirf is browser me) chalti hai: login page par "Bina login ke chalao" dabao.
- Files: `auth.js` (login/join/reset, cloud sync, backup), `config.js` (keys), `supabase.sql` (table + security).
- Login ke liye `index.html` ko double-click mat karo; VS Code Live Server (http://127.0.0.1:5500) ya kisi free hosting par kholo, warna email links kaam nahi karte.
- Settings me: Account, Sync now, Logout, Password badlo, Backup download / restore.

## Mobile + install + offline (naya)
- Phone ke liye: billing me neeche chipakne wala "N items · ₹total · Payment lo" bar, ek line wala header, bill ke upar WhatsApp / Next customer buttons, typing ke time bottom menu hat jaata hai, iPhone par input me auto-zoom nahi.
- Install: Settings (⚙️) me "📲 Install karo" (Android Chrome). iPhone par Safari: Share -> Add to Home Screen.
- Offline: `sw.js` app ke files phone me save kar leta hai, net na ho tab bhi app khulti hai. Net hone par hamesha naya version aata hai. Login aur cloud sync hamesha live chalte hain.
- Files: `manifest.webmanifest`, `sw.js`, `icon-180/192/512.png`.

## Netlify par update kaise karein
1. Naye zip ko extract karo. Folder ke andar seedha `index.html` dikhna chahiye (andar ek aur folder nahi).
2. app.netlify.com -> apni site kholo -> **Deploys** tab.
3. Neeche "drag and drop" wale box me poora folder drag karo (zip nahi, folder). Deploy "Published" ho jaaye to link wahi rehta hai.
4. Phone me app band karke dobara kholo (1-2 baar). Data nahi jaata: login wale ka data cloud me hai.
5. Agar `config.js` me Supabase keys hain to apna `config.js` hi rakho (naye zip me wahi hai).

## Naye features (is version me)
- 🧮 Calculator bill: Bill screen par "Calculator" tab. Bina item chune seedha amount likho (jaise 50+80 = ₹130, × aur ÷ bhi), "➕ Bill me jodo" dabao, phir wahi Payment lo -> receipt -> hisaab ka flow. Items aur calculator ek hi bill me mix ho sakte hain. Calculator wali line "Saman (50+80)" naam se bill par aati hai. Keyboard par bhi chalta hai (Enter = bill me jodo).
- 📥 Bahut saare items jaldi: Items tab -> "Template download" -> Excel/Google Sheet me Name, Rate, Stock, Category bharo -> .xlsx ya .csv upload -> Import. Category column ho to nayi category apne aap ban jaati hai. "Meri items ki file" se items ki file download karke Excel me rate badal ke wapas upload kar sakte ho.
- Billing me shuru ke 48 items dikhte hain (kam scrolling); baaki ke liye search / category chip / "Sab dikhao".
- Layout fix: bade screen par bill panel bahar nahi jaata; 1000px se chhote screen (phone ka "Desktop site" mode bhi) par mobile layout + neeche chipakne wala "Payment lo" bar.

## Chalane ka tareeka
1. Zip ko extract karo, folder VS Code me kholo.
2. "Live Server" extension se `index.html` par right-click -> Open with Live Server.
   (Ya `index.html` ko seedha browser me double-click karke bhi khol sakte ho.)

## Features
- Items tab: apne items, rate aur category add/edit/delete karo (browser me save rehte hain)
- Stock: item add karte time stock (kitne hain) daalo; list me stock column se kabhi bhi badlo/restock karo. Bill hote hi stock apne aap ghat jaata hai (0 se neeche nahi jaata). Stock khaali = us item ka stock nahi ginega
- Kam stock: limit Home settings me set karo; kam bachne par Home par chetavni, bill ke baad alert aur "Kam stock" filter
- Bulk import me 3rd column stock ho sakta hai: `Lipstick, 250, 12`
- Home dashboard: aaj ki sale (kal se % ke saath), hafta/mahina, 7 din ka bar chart, payment mix donut, top selling items
- Dark / Light mode (header me 🌙 button) aur Settings (header me ⚙️)
- PDF: Udhar tab (poori report + har customer ki history), Hisaab tab (din-wise poori report), kisi din ki PDF, customer ki PDF. Download ya Share (phone par seedha WhatsApp waghera). PDF library internet (CDN) se aati hai, to PDF ke liye internet chahiye
- Bhasha: Settings (⚙️) ya bill screen se Hinglish / हिंदी / English chuno. App ka poora text, WhatsApp message aur PDF us bhasha me aate hain. Aapke item/customer ke naam kabhi nahi badalte
- Bill: 4 design (Classic, Modern, Minimal, Elegant), 8 rang, logo aur QR on/off. Bill par bill number, date-time, dukaan ka pata/phone/GSTIN/tagline, item-wise rate x qty = amount, payment status (PAID/UDHAR/PARTIAL), cash wapas, purana + kul udhar, QR aur apna sandesh. Bill ki PDF download/share bhi
- Naya text add karna ho to `TR` ke andar likho aur `lang.js` me uska Hindi/English jodo
- Categories: Beauty Parlour, Cosmetics, Stationery, Badminton (apni nayi category bhi bana sakte ho); item add karte time category chuno; billing aur items list me category chips se filter
- Bill: item ka naam search karo, Enter dabao ya tap karo -> item set rate ke saath bill me add
- Search me item na mile to wahin rate daal ke naya item save karke bill me daal sakte ho
- Payment: UPI (asli QR, UPI ID daalne par), Cash (wapas dene wala hisaab), Card, Udhar, Split
- Udhar tab: sirf udhar wale customers, naam se search, har customer ka hisaab, paisa mila / udhar add
- Billing me customer ka naam search karo -> uska purana udhar dikhta hai; bill me purana + naya = kul udhar baaki
- Home me dukaan ka QR upload karo; payment me QR / UPI tab par wahi dikhta hai
- Header me roz ki date aur din (jaise Wednesday, 16 Dec 2026); raat 12 baje ke baad apne aap naya din shuru
- Hisaab tab: din-wise sale list, kisi din par tap karo to us din ka poora data (bills, items, payment mix)
- Home me Reset button: pehle "Pakka?" poochta hai, "Haan" dabane par hi sab data (items, bills, udhar, QR) delete hota hai
- Items tab me bulk import: Excel/Sheet se naam+rate paste karo ya CSV upload karo; items ki search
- WhatsApp bill, Print / PDF

## Files
- `index.html` structure | `style.css` design (responsive, dark mode) | `app.js` saari logic | `pdf.js` PDF banana + download/share | `lang.js` Hinglish / हिंदी / English ka translation

## Data
Login ke saath: Supabase table `shops` (har dukaan ki ek row) + browser cache `kb_<user id>`.
Bina login (local mode): localStorage key `kb`. Browser data clear karne par data jaata hai.

## Aage ke ideas
Customer phone numbers, PWA (offline), staff login (owner + helper), sales ko alag table me rakhna (bahut bade khate ke liye).
