// ===== Khata Buddy – Login / Join + cloud sync (Supabase) =====
// Config: config.js | Database: supabase.sql | Steps: README.md
// Data ka flow: app me kuch badlo -> sv() -> Auth.save() -> pehle is browser ke cache me, phir (1 second baad) cloud me.
const Auth=(()=>{
const cfg=window.KB_CONFIG||{},lib=window.supabase;
const configured=!!(cfg.SUPABASE_URL&&cfg.SUPABASE_ANON_KEY&&!/YOUR/i.test(cfg.SUPABASE_URL+cfg.SUPABASE_ANON_KEY)&&lib&&lib.createClient);
let cli=null;
if(configured){try{cli=lib.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}})}catch(e){cli=null}}
const A={ready:false};
let uid=null,user=null,known=null,dirty=false,pushing=false,again=false,rev=0,timer=null,retryT=null,state='ok',local=false,leaving=false,
 screen='login',recovery=false,mail='',fails=0,lockUntil=0,legacy=null,bound=false,flash=null,lastErr=null;
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const q=id=>document.getElementById(id);
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};

// ----- Text: [Hinglish, हिंदी, English] -----
const D={
 h1:['Dukaan ka khata, ab kabhi gum nahi.','दुकान का खाता, अब कभी गुम नहीं।','Your shop\'s ledger, never lost again.'],
 sub:['Bill, udhar aur stock — sab aapke apne account me, cloud par surakshit.','बिल, उधार और स्टॉक — सब आपके अपने अकाउंट में, क्लाउड पर सुरक्षित।','Bills, udhar and stock — all in your own account, safe in the cloud.'],
 b1:['Browser clear karo ya phone badlo — data wahin rahega','ब्राउज़र क्लियर करो या फ़ोन बदलो — डेटा वहीं रहेगा','Clear the browser or switch phones — your data stays'],
 b2:['Har dukaan ka alag login, doosra koi aapka khata nahi dekh sakta','हर दुकान का अलग लॉगिन, कोई दूसरा आपका खाता नहीं देख सकता','Every shop has its own login; nobody else can see your ledger'],
 b3:['Net na ho tab bhi billing chalti rahegi, net aate hi sync','नेट न हो तब भी बिलिंग चलती रहेगी, नेट आते ही सिंक','Billing keeps working offline and syncs when you are back online'],
 tabLogin:['Login','लॉगिन','Log in'],tabJoin:['Join karo','जॉइन करो','Join'],
 lTitle:['Apne khate me login karo','अपने खाते में लॉगिन करो','Log in to your ledger'],
 lSub:['Email aur password daalo.','ईमेल और पासवर्ड डालो।','Enter your email and password.'],
 jTitle:['Apni dukaan jodo','अपनी दुकान जोड़ो','Add your shop'],
 jSub:['Ek minute me free account banao. Har dukaan ka khata alag rehta hai.','एक मिनट में फ्री अकाउंट बनाओ। हर दुकान का खाता अलग रहता है।','Create a free account in a minute. Every shop keeps its own ledger.'],
 shop:['Dukaan ka naam','दुकान का नाम','Shop name'],owner:['Aapka naam','आपका नाम','Your name'],phone:['Phone (optional)','फ़ोन (वैकल्पिक)','Phone (optional)'],
 email:['Email','ईमेल','Email'],pass:['Password','पासवर्ड','Password'],pass2:['Password dobara likho','पासवर्ड दोबारा लिखो','Confirm password'],newpass:['Naya password','नया पासवर्ड','New password'],
 btnLogin:['Login karo','लॉगिन करो','Log in'],btnJoin:['Account banao','अकाउंट बनाओ','Create account'],forgot:['Password bhool gaye?','पासवर्ड भूल गए?','Forgot password?'],
 remember:['Email yaad rakho','ईमेल याद रखो','Remember my email'],show:['Dikhao','दिखाओ','Show'],hide:['Chhupao','छुपाओ','Hide'],
 google:['Google se login','Google से लॉगिन','Continue with Google'],or:['ya','या','or'],
 weak:['Kamzor','कमज़ोर','Weak'],fair:['Theek-thaak','ठीक-ठाक','Fair'],strong:['Mazboot','मज़बूत','Strong'],
 passHint:['Kam se kam 8 akshar, letter aur number dono.','कम से कम 8 अक्षर, अक्षर और अंक दोनों।','At least 8 characters, with letters and numbers.'],
 fTitle:['Password reset','पासवर्ड रीसेट','Reset password'],fSub:['Apna email likho, hum reset link bhejenge.','अपना ईमेल लिखो, हम रीसेट लिंक भेजेंगे।','Enter your email and we will send a reset link.'],
 sendReset:['Reset link bhejo','रीसेट लिंक भेजो','Send reset link'],back:['← Login par wapas','← लॉगिन पर वापस','← Back to log in'],
 fSent:['Agar ye email registered hai to reset link bhej diya gaya hai. Inbox aur spam dono dekho.','अगर ये ईमेल रजिस्टर्ड है तो रीसेट लिंक भेज दिया गया है। इनबॉक्स और स्पैम दोनों देखो।','If this email is registered, a reset link has been sent. Check inbox and spam.'],
 vTitle:['Email verify karo','ईमेल वेरिफ़ाई करो','Verify your email'],
 vBody:['Humne {e} par ek link bheja hai. Link kholo, phir yahan login karo.','हमने {e} पर एक लिंक भेजा है। लिंक खोलो, फिर यहाँ लॉगिन करो।','We sent a link to {e}. Open it, then log in here.'],
 resend:['Link dobara bhejo','लिंक दोबारा भेजो','Resend link'],iVerified:['Maine verify kar liya, login karo','मैंने वेरिफ़ाई कर लिया, लॉगिन करो','I have verified, log in'],resent:['Link dobara bhej diya.','लिंक दोबारा भेज दिया।','Link sent again.'],
 rTitle:['Naya password set karo','नया पासवर्ड सेट करो','Set a new password'],rBtn:['Password save karo','पासवर्ड सेव करो','Save password'],
 mTitle:['Is device ka purana data mila','इस डिवाइस का पुराना डेटा मिला','Found existing data on this device'],
 mBody:['Is browser me {n} items aur {b} bills pehle se saved hain. Kya inhe is account me le aayein?','इस ब्राउज़र में {n} आइटम और {b} बिल पहले से सेव हैं। क्या इन्हें इस अकाउंट में ले आएँ?','This browser already has {n} items and {b} bills saved. Bring them into this account?'],
 mYes:['Haan, account me le aao','हाँ, अकाउंट में ले आओ','Yes, bring them in'],mNo:['Nahi, naya khata shuru karo','नहीं, नया खाता शुरू करो','No, start a fresh ledger'],
 nTitle:['Khata load nahi hua','खाता लोड नहीं हुआ','Could not load your ledger'],retry:['Dobara try karo','दोबारा कोशिश करो','Try again'],
 loadingT:['Khata khul raha hai…','खाता खुल रहा है…','Opening your ledger…'],
 cfgTitle:['Supabase abhi jura nahi hai','Supabase अभी जुड़ा नहीं है','Supabase is not connected yet'],
 cfgBody:['config.js me apna Project URL aur anon key daalo. Tab tak is device par bina login ke chala sakte ho (data sirf is browser me rahega).','config.js में अपना Project URL और anon key डालो। तब तक इस डिवाइस पर बिना लॉगिन के चला सकते हो (डेटा सिर्फ़ इसी ब्राउज़र में रहेगा)।','Put your Project URL and anon key in config.js. Until then you can run without login (data stays in this browser only).'],
 cfgLocal:['Bina login ke chalao (sirf is device par)','बिना लॉगिन के चलाओ (सिर्फ़ इस डिवाइस पर)','Continue without login (this device only)'],
 eEmail:['Sahi email likho.','सही ईमेल लिखो।','Enter a valid email.'],eNeedPass:['Password likho.','पासवर्ड लिखो।','Enter your password.'],
 eShop:['Dukaan ka naam likho.','दुकान का नाम लिखो।','Enter your shop name.'],eOwner:['Apna naam likho.','अपना नाम लिखो।','Enter your name.'],
 ePass8:['Password kam se kam 8 akshar ka rakho.','पासवर्ड कम से कम 8 अक्षर का रखो।','Use at least 8 characters.'],
 ePassMix:['Password me letter aur number dono hone chahiye.','पासवर्ड में अक्षर और अंक दोनों होने चाहिए।','Password needs both letters and numbers.'],
 eMatch:['Dono password same nahi hain.','दोनों पासवर्ड एक जैसे नहीं हैं।','The two passwords do not match.'],
 eCred:['Email ya password galat hai.','ईमेल या पासवर्ड गलत है।','Wrong email or password.'],
 eNoVerify:['Email abhi verify nahi hua. Inbox me link kholo.','ईमेल अभी वेरिफ़ाई नहीं हुआ। इनबॉक्स में लिंक खोलो।','Email is not verified yet. Open the link in your inbox.'],
 eExists:['Is email se account pehle se hai. Login karo.','इस ईमेल से अकाउंट पहले से है। लॉगिन करो।','An account with this email already exists. Log in instead.'],
 eRate:['Bahut baar try kiya. Thodi der baad dobara koshish karo.','बहुत बार कोशिश की। थोड़ी देर बाद दोबारा कोशिश करो।','Too many attempts. Try again in a little while.'],
 eNet:['Internet nahi chal raha. Check karke dobara try karo.','इंटरनेट नहीं चल रहा। चेक करके दोबारा कोशिश करो।','No internet connection. Check and try again.'],
 eLock:['Bahut galat try. {s} second ruko.','बहुत गलत कोशिशें। {s} सेकंड रुको।','Too many wrong tries. Wait {s} seconds.'],
 eSame:['Naya password purane se alag rakho.','नया पासवर्ड पुराने से अलग रखो।','Choose a password different from the old one.'],
 eCfg:['Pehle config.js me Supabase jodo (README dekho).','पहले config.js में Supabase जोड़ो (README देखो)।','Connect Supabase in config.js first (see README).'],
 eTable:['Database table nahi mila. supabase.sql ko Supabase SQL Editor me run karo.','डेटाबेस टेबल नहीं मिला। supabase.sql को Supabase SQL Editor में चलाओ।','Database table not found. Run supabase.sql in the Supabase SQL Editor.'],
 eExpired:['Login ka samay khatam ho gaya. Dobara login karo (aapka data safe hai).','लॉगिन का समय खत्म हो गया। दोबारा लॉगिन करो (आपका डेटा सुरक्षित है)।','Your session expired. Log in again (your data is safe).'],
 eGeneric:['Kuch gadbad hui. Dobara try karo.','कुछ गड़बड़ हुई। दोबारा कोशिश करो।','Something went wrong. Please try again.'],
 sOk:['Cloud me saved','क्लाउड में सेव','Saved to cloud'],sSync:['Sync ho raha hai…','सिंक हो रहा है…','Syncing…'],sPend:['Save hone wala hai…','सेव होने वाला है…','About to save…'],
 sErr:['Offline – net aate hi sync hoga','ऑफ़लाइन – नेट आते ही सिंक होगा','Offline – will sync when online'],sLocal:['Sirf is device par saved','सिर्फ़ इस डिवाइस पर सेव','Saved on this device only'],
 aTitle:['Account aur cloud','अकाउंट और क्लाउड','Account & cloud'],aAs:['Login:','लॉगिन:','Logged in as'],aSync:['Abhi sync karo','अभी सिंक करो','Sync now'],aLogout:['Logout','लॉगआउट','Log out'],
 aLogin:['Login / Join karo','लॉगिन / जॉइन करो','Log in / Join'],
 aLocalNote:['Abhi aap bina login ke chala rahe ho. Data sirf is browser me hai aur clear karne par ja sakta hai.','अभी आप बिना लॉगिन के चला रहे हो। डेटा सिर्फ़ इस ब्राउज़र में है और क्लियर करने पर जा सकता है।','You are running without login. Data lives only in this browser and can be lost if it is cleared.'],
 aLogoutWarn:['Kuch changes abhi sync nahi hue. Logout karoge to wo chale jayenge. Phir bhi logout karein?','कुछ बदलाव अभी सिंक नहीं हुए। लॉगआउट करोगे तो वो चले जाएँगे। फिर भी लॉगआउट करें?','Some changes are not synced yet and will be lost if you log out. Log out anyway?'],
 aChangePw:['Password badlo','पासवर्ड बदलो','Change password'],aPwDone:['Password badal gaya ✅','पासवर्ड बदल गया ✅','Password changed ✅'],
 aBackup:['⬇️ Backup download','⬇️ बैकअप डाउनलोड','⬇️ Download backup'],aRestore:['⬆️ Backup se wapas lao','⬆️ बैकअप से वापस लाओ','⬆️ Restore from backup'],
 aRestoreAsk:['Is backup se abhi ka poora data badal jayega. Pakka?','इस बैकअप से अभी का पूरा डेटा बदल जाएगा। पक्का?','This backup will replace all current data. Sure?'],aRestoreBad:['Ye backup file sahi nahi lagti.','ये बैकअप फ़ाइल सही नहीं लगती।','This does not look like a valid backup file.'],
 aSynced:['Sync ho gaya ✅','सिंक हो गया ✅','Synced ✅'],aRestored:['Backup wapas aa gaya ✅','बैकअप वापस आ गया ✅','Backup restored ✅']
};
const LI={hn:0,hi:1,en:2};
const t=(k,r)=>{const d=D[k];let s=d?d[LI[LANG]!=null?LI[LANG]:0]:k;if(r)for(const x in r)s=s.split('{'+x+'}').join(r[x]);return s};
const ICON={ok:'☁️',sync:'🔄',pend:'⏳',err:'⚠️',local:'💾'},SK={ok:'sOk',sync:'sSync',pend:'sPend',err:'sErr',local:'sLocal'};
const statusText=()=>t(SK[state]);

// ----- helpers -----
const okMail=s=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
const passErr=p=>p.length<8?'ePass8':(!/[A-Za-z\u0900-\u097F]/.test(p)||!/\d/.test(p))?'ePassMix':'';
const score=p=>{let s=0;if(p.length>=8)s++;if(p.length>=12)s++;if(/[a-z]/.test(p)&&/[A-Z]/.test(p))s++;if(/\d/.test(p))s++;if(/[^A-Za-z0-9]/.test(p))s++;return Math.min(s,4)};
const redirect=()=>/^https?:$/.test(location.protocol)?location.origin+location.pathname:undefined;
function em(err){const m=String((err&&(err.message||err.error_description))||err||'').toLowerCase(),c=String((err&&(err.code||err.error_code))||'').toLowerCase(),x=m+' '+c;
 if(/invalid login|invalid_credentials/.test(x))return t('eCred');
 if(/not confirmed|email_not_confirmed/.test(x))return t('eNoVerify');
 if(/already registered|user_already_exists|already been registered/.test(x))return t('eExists');
 if(/rate limit|over_email_send_rate_limit|over_request_rate_limit|too many/.test(x))return t('eRate');
 if(/failed to fetch|networkerror|network request|load failed/.test(x))return t('eNet');
 if(/same_password|different from the old/.test(x))return t('eSame');
 if(/pgrst205|42p01|schema cache|does not exist/.test(x))return t('eTable');
 if(/weak_password|password should be at least/.test(x))return t('ePass8');
 return t('eGeneric')+(err&&err.message?' ('+err.message+')':'')}
function setMsg(k,text){const e=q('au-msg');if(!e)return;e.className='au-msg '+k;e.textContent=text}
function setAm(k,text){const e=q('am');if(!e)return;e.className='au-msg '+k;e.textContent=text}
function busy(b){const bt=q('au-go');if(!bt)return;if(b){bt.dataset.l=bt.textContent;bt.disabled=true;bt.textContent='…'}else{bt.disabled=false;if(bt.dataset.l)bt.textContent=bt.dataset.l}}
const val=id=>{const e=q(id);return e?e.value:''};

// ----- Screens -----
const langBar=()=>`<div class="au-lang">${[['hn','Hinglish'],['hi','हिंदी'],['en','English']].map(([k,l])=>`<button type="button" class="chp ${LANG==k?'on':''}" onclick="Auth.lang('${k}')">${l}</button>`).join('')}</div>`;
const pw=(id,ph,ac,meter)=>`<div class="au-pw"><input id="${id}" type="password" autocomplete="${ac}" placeholder="${E(ph)}" ${meter?'oninput="Auth.meter(this.value)"':''}><button type="button" class="au-eye" onclick="Auth.eye('${id}',this)">${t('show')}</button></div>`;
const banner=()=>cli?'':`<div class="au-warn"><b>${t('cfgTitle')}</b><br>${t('cfgBody')}<button type="button" class="btn o" onclick="Auth.useLocal()">${t('cfgLocal')}</button></div>`;
const tabs=()=>`<div class="tabs au-tabs"><button type="button" class="${screen=='login'?'on':''}" onclick="Auth.go('login')">${t('tabLogin')}</button><button type="button" class="${screen=='join'?'on':''}" onclick="Auth.go('join')">${t('tabJoin')}</button></div>`;
const gbtn=()=>cfg.GOOGLE_LOGIN&&cli?`<div class="au-or"><span>${t('or')}</span></div><button type="button" class="btn o au-g" onclick="Auth.google()"><svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg> ${t('google')}</button>`:'';
function s_login(){const em0=store.get('kb_email')||'';
 return `${tabs()}<h2>${t('lTitle')}</h2><p class="sub">${t('lSub')}</p>${banner()}
 <form onsubmit="Auth.login(event)" novalidate>
 <label class="au-f">${t('email')}<input id="au-e" type="email" inputmode="email" autocomplete="username" placeholder="aap@example.com" value="${E(em0)}"></label>
 <span class="au-f">${t('pass')}</span>${pw('au-p','••••••••','current-password')}
 <div class="au-row"><label class="au-chk"><input type="checkbox" id="au-r" ${em0?'checked':''}> ${t('remember')}</label><button type="button" class="au-link" onclick="Auth.go('forgot')">${t('forgot')}</button></div>
 <div id="au-msg" class="au-msg"></div><button id="au-go" class="btn">${t('btnLogin')}</button></form>${gbtn()}`}
function s_join(){
 return `${tabs()}<h2>${t('jTitle')}</h2><p class="sub">${t('jSub')}</p>${banner()}
 <form onsubmit="Auth.join(event)" novalidate>
 <label class="au-f">${t('shop')}<input id="au-s" autocomplete="organization" maxlength="60"></label>
 <label class="au-f">${t('owner')}<input id="au-o" autocomplete="name" maxlength="60"></label>
 <label class="au-f">${t('phone')}<input id="au-t" type="tel" inputmode="tel" autocomplete="tel" maxlength="20"></label>
 <label class="au-f">${t('email')}<input id="au-e" type="email" inputmode="email" autocomplete="email" placeholder="aap@example.com"></label>
 <span class="au-f">${t('pass')}</span>${pw('au-p','••••••••','new-password',1)}
 <div class="au-bars" id="au-bars"><i></i><i></i><i></i><i></i></div><small class="au-hint"><span id="au-sl"></span> ${t('passHint')}</small>
 <span class="au-f">${t('pass2')}</span>${pw('au-p2','••••••••','new-password')}
 <div id="au-msg" class="au-msg"></div><button id="au-go" class="btn">${t('btnJoin')}</button></form>${gbtn()}`}
const s_forgot=()=>`<h2>${t('fTitle')}</h2><p class="sub">${t('fSub')}</p>${banner()}
 <form onsubmit="Auth.forgot(event)" novalidate><label class="au-f">${t('email')}<input id="au-e" type="email" inputmode="email" autocomplete="email" value="${E(store.get('kb_email')||'')}"></label>
 <div id="au-msg" class="au-msg"></div><button id="au-go" class="btn">${t('sendReset')}</button></form>
 <button type="button" class="au-link" style="margin-top:10px" onclick="Auth.go('login')">${t('back')}</button>`;
const s_verify=()=>`<div class="c"><div class="ok">📬</div></div><h2 style="text-align:center">${t('vTitle')}</h2><p class="sub" style="text-align:center">${t('vBody',{e:'<b>'+E(mail)+'</b>'})}</p>
 <div id="au-msg" class="au-msg"></div><button class="btn" onclick="Auth.go('login')">${t('iVerified')}</button><button class="btn o" onclick="Auth.resend()">${t('resend')}</button>`;
const s_reset=()=>`<h2>${t('rTitle')}</h2><p class="sub">${t('passHint')}</p>
 <form onsubmit="Auth.setNew(event)" novalidate><span class="au-f">${t('newpass')}</span>${pw('au-p','••••••••','new-password',1)}
 <div class="au-bars" id="au-bars"><i></i><i></i><i></i><i></i></div><small class="au-hint"><span id="au-sl"></span></small>
 <span class="au-f">${t('pass2')}</span>${pw('au-p2','••••••••','new-password')}
 <div id="au-msg" class="au-msg"></div><button id="au-go" class="btn">${t('rBtn')}</button></form>`;
const s_migrate=()=>`<h2>${t('mTitle')}</h2><p class="sub">${t('mBody',{n:legacy&&legacy.items?legacy.items.length:0,b:legacy&&legacy.sales?legacy.sales.length:0})}</p>
 <button class="btn" onclick="Auth.migrate(1)">${t('mYes')}</button><button class="btn o" onclick="Auth.migrate(0)">${t('mNo')}</button>`;
const s_neterr=()=>`<h2>${t('nTitle')}</h2><p class="sub">${E(lastErr?em(lastErr):'')}</p><button class="btn" onclick="Auth.retry()">${t('retry')}</button><button class="btn o" onclick="Auth.logout()">${t('aLogout')}</button>`;
const s_loading=()=>`<div class="c" style="padding:30px 0"><div class="sp"></div><p class="sub">${t('loadingT')}</p></div>`;
const SCR={login:s_login,join:s_join,forgot:s_forgot,verify:s_verify,reset:s_reset,migrate:s_migrate,neterr:s_neterr,loading:s_loading};
function render(){
 document.documentElement.dataset.theme=(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'';
 const app=q('app');if(!app)return;
 app.innerHTML=`<div class="au"><aside class="au-side"><div class="au-brand">🤝 Khata Buddy</div><h1>${t('h1')}</h1><p>${t('sub')}</p><ul><li>${t('b1')}</li><li>${t('b2')}</li><li>${t('b3')}</li></ul></aside><main class="au-main">${langBar()}<div class="au-sheet">${SCR[screen]()}</div></main></div>`;
 if(flash){setMsg(flash.k,flash.text);flash=null}
 if(innerWidth>=1000){const e=q('au-s')||q('au-e');if(e&&!e.value)e.focus();else if(q('au-p')&&screen=='login')q('au-p').focus()}}
const loading=()=>{screen='loading';render()};

// ----- Actions (screens) -----
function go(s){screen=s;flash=null;render()}
function lang(k){LANG=k;store.set('kb_lang',k);render()}
function eye(id,b){const e=q(id);if(!e)return;const h=e.type=='password';e.type=h?'text':'password';b.textContent=t(h?'hide':'show')}
function meter(p){const s=score(p),bars=q('au-bars');if(!bars)return;bars.style.setProperty('--c',s<=1?'#ef4444':s<=3?'#f59e0b':'#10b981');
 [...bars.children].forEach((b,i)=>b.classList.toggle('on',!!p&&i<Math.max(1,s)));const l=q('au-sl');if(l)l.textContent=p?t(s<=1?'weak':s<=3?'fair':'strong')+'.':''}
async function login(ev){ev.preventDefault();if(!cli)return setMsg('err',t('eCfg'));
 const wait=Math.ceil((lockUntil-Date.now())/1000);if(wait>0)return setMsg('err',t('eLock',{s:wait}));
 const e=val('au-e').trim().toLowerCase(),p=val('au-p');
 if(!okMail(e))return setMsg('err',t('eEmail'));if(!p)return setMsg('err',t('eNeedPass'));
 busy(true);setMsg('','');
 try{const r=await cli.auth.signInWithPassword({email:e,password:p});if(r.error)throw r.error;
  fails=0;if(q('au-r')&&q('au-r').checked)store.set('kb_email',e);else store.del('kb_email');
  store.del('kb_local');await enter(r.data.user)}
 catch(x){busy(false);if(/invalid login|invalid_credentials/i.test(String(x&&(x.message||x.code)))){if(++fails>=5){fails=0;lockUntil=Date.now()+30000}}setMsg('err',em(x))}}
async function join(ev){ev.preventDefault();if(!cli)return setMsg('err',t('eCfg'));
 const s=val('au-s').trim(),o=val('au-o').trim(),ph=val('au-t').trim(),e=val('au-e').trim().toLowerCase(),p=val('au-p'),p2=val('au-p2');
 if(!s)return setMsg('err',t('eShop'));if(!o)return setMsg('err',t('eOwner'));if(!okMail(e))return setMsg('err',t('eEmail'));
 const pe=passErr(p);if(pe)return setMsg('err',t(pe));if(p!==p2)return setMsg('err',t('eMatch'));
 busy(true);setMsg('','');
 try{const r=await cli.auth.signUp({email:e,password:p,options:{data:{shop_name:s,owner_name:o,phone:ph},emailRedirectTo:redirect()}});
  if(r.error)throw r.error;
  if(r.data&&r.data.user&&r.data.user.identities&&r.data.user.identities.length===0)throw {code:'user_already_exists',message:'already registered'};
  store.set('kb_email',e);store.del('kb_local');
  if(r.data.session){await enter(r.data.user);return}
  mail=e;go('verify')}
 catch(x){busy(false);setMsg('err',em(x))}}
async function forgot(ev){ev.preventDefault();if(!cli)return setMsg('err',t('eCfg'));
 const e=val('au-e').trim().toLowerCase();if(!okMail(e))return setMsg('err',t('eEmail'));
 busy(true);
 try{const r=await cli.auth.resetPasswordForEmail(e,{redirectTo:redirect()});if(r.error)throw r.error;busy(false);setMsg('ok',t('fSent'))}
 catch(x){busy(false);setMsg('err',em(x))}}
async function resend(){if(!cli||!mail)return;
 try{const r=await cli.auth.resend({type:'signup',email:mail,options:{emailRedirectTo:redirect()}});if(r.error)throw r.error;setMsg('ok',t('resent'))}catch(x){setMsg('err',em(x))}}
async function setNew(ev){ev.preventDefault();const p=val('au-p'),p2=val('au-p2'),pe=passErr(p);
 if(pe)return setMsg('err',t(pe));if(p!==p2)return setMsg('err',t('eMatch'));
 busy(true);
 try{const r=await cli.auth.updateUser({password:p});if(r.error)throw r.error;recovery=false;
  const s=await cli.auth.getSession();await enter(s.data.session.user)}
 catch(x){busy(false);setMsg('err',em(x))}}
async function google(){if(!cli)return;try{const r=await cli.auth.signInWithOAuth({provider:'google',options:{redirectTo:redirect()}});if(r.error)throw r.error}catch(x){setMsg('err',em(x))}}

// ----- Enter the app: load this shop's data -----
const fresh=()=>{const m=(user&&user.user_metadata)||{};return Object.assign(mk(),{shop:String(m.shop_name||'').trim()||'Meri Dukaan',owner:m.owner_name||'',ph:m.phone||'',lang:LANG})};
function legacyData(){try{const o=JSON.parse(store.get('kb')||'null');if(o&&((o.items&&o.items.length)||(o.sales&&o.sales.length)))return o}catch(e){}return null}
async function enter(u){
 user=u;uid=u.id;local=false;loading();
 const ck='kb_'+uid;let cache=null;try{cache=JSON.parse(store.get(ck)||'null')}catch(e){}
 let row=null,fail=false;
 try{const r=await cli.from('shops').select('data,updated_at').eq('user_id',uid).maybeSingle();if(r.error)throw r.error;row=r.data}catch(e){fail=true;lastErr=e}
 if(row){
  if(cache&&store.get('kb_dirty_'+uid)==='1'){S=Object.assign(mk(),cache);dirty=true}   // offline me kiye gaye changes pehle jayenge
  else{S=Object.assign(mk(),row.data||{});dirty=false;store.del('kb_dirty_'+uid)}
  known=row.updated_at;
 }else if(fail){
  if(cache&&!/pgrst205|42p01/i.test(String(lastErr&&(lastErr.code||lastErr.message)))){S=Object.assign(mk(),cache);dirty=true;state='err'}
  else{screen='neterr';render();return}
 }else{
  legacy=legacyData();
  if(legacy){screen='migrate';render();return}
  S=fresh();dirty=true;
 }
 finish()}
function migrate(yes){const f=fresh();
 if(yes&&legacy){S=Object.assign(mk(),legacy);if(!S.shop||S.shop==='Meri Dukaan')S.shop=f.shop;if(!S.ph)S.ph=f.ph;S.owner=S.owner||f.owner;store.del('kb')}else S=f;
 legacy=null;dirty=true;finish()}
function retry(){if(user)enter(user);else go('login')}
function useLocal(){local=true;uid=null;user=null;store.set('kb_local','1');let o=null;try{o=JSON.parse(store.get('kb')||'null')}catch(e){}
 S=Object.assign(mk(),o||{});state='local';finish()}
function leaveLocal(){store.del('kb_local');local=false;A.ready=false;S=mk();state='ok';screen='login';render()}
function finish(){
 LANG=S.lang||LANG;store.set('kb_lang',LANG);
 v='home';cart={};cn='';ck='';qv='';kq='';
 if(local)state='local';else if(state=='local')state='ok';
 cacheWrite();A.ready=true;bind();
 if(dirty&&!local)push();
 draw()}

// ----- Save + sync -----
function cacheWrite(){store.set(local?'kb':'kb_'+uid,JSON.stringify(S))}
function setStatus(s){state=s;const e=q('sy');if(e){e.textContent=ICON[s];e.title=statusText()}const e2=q('sy2');if(e2)e2.textContent=statusText()}
function save(){cacheWrite();if(local||!uid)return;
 rev++;dirty=true;store.set('kb_dirty_'+uid,'1');setStatus('pend');clearTimeout(timer);timer=setTimeout(push,1200)}
async function push(){
 if(local||!cli||!uid)return;
 if(pushing){again=true;return}
 clearTimeout(timer);clearTimeout(retryT);pushing=true;const my=rev;setStatus('sync');
 try{
  const r=await cli.from('shops').upsert({user_id:uid,data:S},{onConflict:'user_id'}).select('updated_at').single();
  if(r.error)throw r.error;
  known=r.data.updated_at;
  if(rev===my){dirty=false;store.del('kb_dirty_'+uid);setStatus('ok')}else again=true;
 }catch(e){
  setStatus('err');
  if(/jwt|token|not authenticated/i.test(String(e&&e.message))){pushing=false;return expired()}
  retryT=setTimeout(push,20000);
 }
 pushing=false;if(again){again=false;push()}}
function expired(){cacheWrite();reset();flash={k:'err',text:t('eExpired')};screen='login';render()}
async function pull(){
 if(local||!cli||!uid||dirty||pushing||!A.ready)return;
 if(['pay','done'].includes(v)||Object.keys(cart).length)return;
 try{
  const a=await cli.from('shops').select('updated_at').eq('user_id',uid).maybeSingle();
  if(a.error||!a.data||a.data.updated_at===known)return;
  const f=await cli.from('shops').select('data,updated_at').eq('user_id',uid).maybeSingle();
  if(f.error||!f.data||dirty||pushing)return;
  S=Object.assign(mk(),f.data.data||{});known=f.data.updated_at;LANG=S.lang||LANG;cacheWrite();draw();
 }catch(e){}}
async function syncNow(){if(local||!uid)return;
 try{if(dirty)await push();else await pull();if(!dirty)setAm('ok',t('aSynced'))}catch(e){}}
function reset(){uid=null;user=null;known=null;dirty=false;pushing=false;again=false;clearTimeout(timer);clearTimeout(retryT);state='ok';local=false;A.ready=false;
 S=mk();v='home';cart={};cn='';ck='';qv='';kq=''}
async function logout(){
 if(local||!uid){return leaveLocal()}
 if(dirty){await push();if(dirty&&!confirm(t('aLogoutWarn')))return}
 const id=uid;leaving=true;
 try{await cli.auth.signOut()}catch(e){}
 leaving=false;store.del('kb_'+id);store.del('kb_dirty_'+id);
 reset();screen='login';render()}

// ----- Settings card, header button, backup -----
const chip=()=>`<button id="sy" title="${E(statusText())}" onclick="Auth.syncNow()">${ICON[state]}</button>`;
function card(){
 return `<div class="cd" style="margin-bottom:12px"><b>☁️ ${t('aTitle')}</b>
 ${local?`<p style="color:var(--mut);margin:8px 0">${t('aLocalNote')}</p><button class="btn" onclick="Auth.leaveLocal()">${t('aLogin')}</button>`
 :`<p style="margin:8px 0 2px">${t('aAs')} <b>${E(user&&user.email||'')}</b></p><p style="margin:0;color:var(--mut)" id="sy2">${statusText()}</p>
 <div class="fr2"><button class="btn o" onclick="Auth.syncNow()">${t('aSync')}</button><button class="btn o" onclick="Auth.logout()">${t('aLogout')}</button></div>
 <details style="margin-top:10px"><summary style="cursor:pointer;font-weight:700">${t('aChangePw')}</summary><input id="npw" type="password" autocomplete="new-password" placeholder="${t('newpass')}"><button class="btn o" onclick="Auth.changePw()">${t('aChangePw')}</button></details>`}
 <div class="fr2"><button class="btn o" onclick="Auth.backup()">${t('aBackup')}</button><label class="btn o" style="cursor:pointer">${t('aRestore')}<input type="file" accept=".json,application/json" style="display:none" onchange="Auth.restore(this)"></label></div>
 <div id="am" class="au-msg"></div></div>`}
async function changePw(){const p=val('npw'),pe=passErr(p);if(pe)return setAm('err',t(pe));
 try{const r=await cli.auth.updateUser({password:p});if(r.error)throw r.error;q('npw').value='';setAm('ok',t('aPwDone'))}catch(x){setAm('err',em(x))}}
function backup(){const n=String(S.shop||'shop').replace(/[^\w\u0900-\u097F-]+/g,'_'),b=new Blob([JSON.stringify(S)],{type:'application/json'}),a=document.createElement('a');
 a.href=URL.createObjectURL(b);a.download='khata-buddy-'+n+'-'+ymd(new Date())+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function restore(inp){const f=inp.files[0];inp.value='';if(!f)return;const r=new FileReader();
 r.onload=()=>{let o=null;try{o=JSON.parse(String(r.result))}catch(e){}
  if(!o||typeof o!='object'||!Array.isArray(o.items)||!Array.isArray(o.sales))return setAm('err',t('aRestoreBad'));
  if(!confirm(t('aRestoreAsk')))return;
  S=Object.assign(mk(),o);LANG=S.lang||LANG;save();draw();setTimeout(()=>setAm('ok',t('aRestored')),0)};
 r.readAsText(f)}

// ----- Start -----
function bind(){if(bound)return;bound=true;
 window.addEventListener('online',()=>{if(dirty)push();else pull()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(dirty)push()}else pull()});
 window.addEventListener('pagehide',()=>{if(dirty)push()});
 if(cli)cli.auth.onAuthStateChange((ev)=>{
  if(ev==='PASSWORD_RECOVERY')setTimeout(()=>{recovery=true;screen='reset';render()},0);
  else if(ev==='SIGNED_OUT')setTimeout(()=>{if(uid&&!leaving){cacheWrite();reset();screen='login';render()}},0)})}
async function start(){
 const h=location.hash||'';
 if(/type=recovery/.test(h))recovery=true;
 const eh=/error_description=([^&]+)/.exec(h);if(eh){try{flash={k:'err',text:decodeURIComponent(eh[1].replace(/\+/g,' '))}}catch(e){}}
 if(!cli){if(store.get('kb_local')==='1'){useLocal();return}screen='login';render();return}
 loading();
 let session=null;try{const r=await cli.auth.getSession();session=r.data&&r.data.session}catch(e){}
 if(/access_token|type=|error/.test(location.hash)){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
 bind();
 if(recovery&&session){screen='reset';render();return}
 if(session&&session.user){await enter(session.user);return}
 screen='login';render()}

Object.assign(A,{start,save,card,chip,go,lang,eye,meter,login,join,forgot,resend,setNew,google,migrate,retry,useLocal,leaveLocal,logout,syncNow,changePw,backup,restore});
return A})();
const Cloud={save:()=>Auth.save()};
