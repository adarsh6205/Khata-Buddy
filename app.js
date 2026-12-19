// ===== Khata Buddy – app logic =====
const $=s=>document.querySelector(s),R=n=>'₹'+(+n).toLocaleString('en-IN',{maximumFractionDigits:2});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const M=['UPI','Cash','Card','Udhar','Split'],ML={UPI:'QR / UPI'},C={UPI:'#4f46e5',Cash:'#10b981',Card:'#f59e0b',Udhar:'#ef4444'};
const NAV=[['home','🏠','Home'],['bill','🧾','Bill'],['items','📦','Items'],['khata','📒','Udhar'],['rep','📅','Hisaab']];
const mk=()=>({shop:'Meri Dukaan',addr:'',ph:'',gst:'',tag:'',note:'',btpl:'modern',bcol:'#4f46e5',blogo:true,bqr:true,bn:0,lang:'hn',upi:'',qr:'',sales:[],ud:{},lg:{},nid:9,
 low:5,cats:['Beauty Parlour','Cosmetics','Stationery','Badminton'],items:[]});
let S=mk();
try{LANG=localStorage.getItem('kb_lang')||'hn'}catch(e){}
// Data ab login ke baad Auth.start() se load hota hai (auth.js). sv() = browser cache + cloud sync.
const sv=()=>Cloud.save();
// cn = bill ka customer, ck = udhar screen ka customer, kq = udhar search
let v='home',cart={},qv='',cn='',ck='',kq='',md='UPI',cin=0,sp=0,last=null,er=0,sd='',bt='',bm='',iq='',rc=0,bc='',ic='',lc='',dc=0,sa=0,xs=[],ce='',cLab='',xn=0;
const xt=()=>xs.reduce((a,x)=>a+x.a,0);
const T=()=>Math.round((S.items.reduce((a,x)=>a+x.r*(cart[x.id]||0),0)+xt())*100)/100;
const lines=()=>S.items.filter(x=>cart[x.id]>0);
const owe=k=>S.ud[k]||0;
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dtx=k=>new Date(k+'T00:00:00').toLocaleDateString(LOC(),{weekday:'long',day:'numeric',month:'short',year:'numeric'});
const key=s=>s.k||ymd(new Date(s.d));
const dayS=k=>S.sales.filter(s=>key(s)==k);
const kn=()=>[...new Set([...Object.keys(S.ud),...S.sales.map(s=>s.n).filter(n=>n!='Customer')])].sort((a,b)=>a.localeCompare(b));
const lgp=(k,a,n)=>{(S.lg[k]=S.lg[k]||[]).push({d:new Date().toLocaleDateString('en-IN'),a,n})};
const wa=t=>'https://wa.me/?text='+encodeURIComponent(t);
const remTxt=k=>LANG=='hi'?`नमस्ते ${k} जी, ${S.shop} में आपका ${R(owe(k))} बकाया है। कृपया जल्द भुगतान कर दें। 🙏`:LANG=='en'?`Hello ${k}, you have ${R(owe(k))} pending at ${S.shop}. Please clear it soon. 🙏`:`Namaste ${k} ji, ${S.shop} me aapka ${R(owe(k))} baaki hai. Kripya jald payment kar dein. 🙏`;
const go=x=>{v=x;rc=0;dc=0;bm='';draw()};
const sit=s=>s.it||s.items.map(i=>{const m=i.match(/^(.*) x(\d+) = ₹([\d,.]+)$/);return m?{n:m[1],q:+m[2],a:parseFloat(m[3].replace(/,/g,''))}:{n:i,q:1,a:0}});
const pdfBar=(k,l)=>TR`<div class="cd pbar"><b>📄 ${tl(l)}</b><span class="pb"><button class="btn o" onclick="pdfAct('${k}','dl')">⬇️ Download</button><button class="btn" onclick="pdfAct('${k}','sh')">📤 Share</button></span></div>`;
let dip=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dip=e;if(v=='set')draw()});
addEventListener('appinstalled',()=>{dip=null;if(v=='set')draw()});
const installed=()=>(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone;
async function doInstall(){if(!dip)return;dip.prompt();try{await dip.userChoice}catch(e){}dip=null;draw()}
const installCard=()=>installed()?'':TR`<div class="cd" style="margin-bottom:12px"><b>📲 Phone me app ki tarah install karo</b><p style="color:var(--mut);margin:6px 0">Home screen par icon aa jayega aur app seedha khulegi.</p>${dip?TR`<button class="btn" onclick="doInstall()">📲 Install karo</button>`:TR`<small style="color:var(--mut)">Android Chrome: ⋮ menu → Add to Home screen. iPhone Safari: Share → Add to Home Screen.</small>`}</div>`;
const tg=()=>{S.dark=!(S.dark===undefined?darkNow():S.dark);sv();draw()};
const darkNow=()=>!!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);
const pl=k=>tl(ML[k]||k);
const payTxt=p=>Object.entries(p).map(([k,x])=>pl(k)+' '+R(x)).join(' + ');
const bno=s=>'#'+String(s.no||0).padStart(4,'0');
const NOTE=()=>S.note||tl('Dhanyavaad! Phir padharein 🙏');
const billTxt=s=>{const its=sit(s);return [`*${S.shop}*`,S.addr,S.ph&&'📞 '+S.ph,S.gst&&'GSTIN: '+S.gst,
 `${tl('Bill No:')} ${bno(s)} · ${s.k?dtx(s.k):''}${s.t?' '+s.t:''}`,s.n!='Customer'&&`${tl('Customer:')} ${s.n}`,'----------',
 ...its.map(i=>`${i.n}  ${i.q} x ${R(i.q?i.a/i.q:0)} = ${R(i.a)}`),'----------',
 `*${tl('Bill total')}: ${R(s.total)}*`,`${tl('Payment:')} ${payTxt(s.p)}`,
 s.after>0&&`${tl('Purana udhar:')} ${R(s.prev)}`,s.after>0&&s.p.Udhar&&`${tl('Is bill ka udhar:')} ${R(s.p.Udhar)}`,s.after>0&&`*${tl('Kul udhar baaki:')} ${R(s.after)}*`,NOTE()].filter(Boolean).join('\n')};

// ----- Items -----
// ----- Categories -----
const trk=x=>typeof x.s=='number';
const isLow=x=>trk(x)&&x.s<=(S.low||0);
const stockVal=()=>R(S.items.reduce((a,x)=>a+(trk(x)?x.r*x.s:0),0));
const CK=()=>['',...(S.items.some(isLow)?['__low']:[]),...S.cats,...(S.items.some(x=>!S.cats.includes(x.c))?['__none']:[])];
const inCat=(x,c)=>!c||(c=='__low'?isLow(x):c=='__none'?!S.cats.includes(x.c):x.c==c);
const cnm=c=>c==''?tl('Sab'):c=='__low'?tl('⚠️ Kam stock'):c=='__none'?tl('Bina category'):c;
const chips=(cur,fn)=>TR`<div class="chips">${CK().map((c,i)=>TR`<button class="chp ${c==cur?'on':''}" onclick="${fn}(${i})">${esc(cnm(c))}</button>`).join('')}</div>`;
const catOpts=(sel,blank)=>S.cats.map(c=>TR`<option ${c==sel?'selected':''}>${esc(c)}</option>`).join('')+(blank?TR`<option value="" ${S.cats.includes(sel)?'':'selected'}>Bina category</option>`:'');
const lcat=()=>S.cats.includes(lc)?lc:(S.cats[0]||'');
function addC(){const n=$('#nc2').value.trim();if(!n||S.cats.some(c=>c.toLowerCase()==n.toLowerCase()))return;S.cats.push(n);lc=n;sv();draw()}
function delC(i){const n=S.cats[i];S.cats.splice(i,1);S.items.forEach(x=>{if(x.c==n)x.c=''});if(bc==n)bc='';if(ic==n)ic='';sv();draw()}
function dun(){S.items=S.items.filter(x=>S.cats.includes(x.c));dc=0;sv();draw()}
function icSet(i){ic=CK()[i]||'';$('#icc').innerHTML=chips(ic,'icSet');$('#il').innerHTML=ilHTML()}
function bcSet(i){bc=CK()[i]||'';$('#cc').innerHTML=chips(bc,'bcSet');$('#gr').innerHTML=gridHTML()}

function ai(){const n=$('#in').value.trim(),r=+$('#ir').value,c=$('#ac').value,st=$('#is').value.trim();if(!n||!(r>0))return;lc=c;
 S.items.push({id:S.nid++,n,r,c,...(st!==''?{s:Math.max(0,+st||0)}:{})});sv();draw();$('#in').focus()}
function ei(id,f,val){const x=S.items.find(i=>i.id==id);if(!x)return;if(f=='r')x.r=+val||0;else if(f=='c')x.c=val;else if(f=='s'){if(String(val).trim()==='')delete x.s;else x.s=Math.max(0,+val||0)}else x.n=val.trim()||x.n;sv();const e=$('#sk');if(e)e.textContent=stockVal()}
function di(id){S.items=S.items.filter(x=>x.id!=id);delete cart[id];sv();draw()}

// ----- Bulk import -----
// Har line: "naam, rate" / "naam, rate, stock" / "naam, rate, stock, category" ya Excel se paste (tab). Pehli line header ho to apne aap pehchan leta hai.
const NUM=v=>{const t=String(v==null?'':v).replace(/[₹,\s]|rs\.?|\/-/gi,'');return /^\d+(\.\d+)?$/.test(t)?parseFloat(t):NaN};
const HK={n:/^(name|item|naam|product|samaan|saman|particulars?|description|आइटम|नाम|सामान)/i,r:/^(rate|price|mrp|keemat|kimat|cost|amount|रेट|कीमत|दाम)/i,s:/^(stock|qty|quantity|pcs|piece|matra|मात्रा|स्टॉक)/i,c:/^(category|cat|type|group|कैटेगरी|श्रेणी)/i};
function parseBulk(t){const rows=[],bad=[];let cm=null,first=true;
 t.split(/\r?\n/).forEach(l=>{l=l.replace(/^"|"$/g,'').trim();if(!l)return;
  if(l.includes('\t')){const c=l.split('\t').map(x=>x.trim().replace(/^"|"$/g,''));
   if(first){const h=c.map(x=>Object.keys(HK).find(k=>HK[k].test(x)));first=false;if(isNaN(NUM(c[1]))&&h.filter(Boolean).length>=2){cm={};h.forEach((k,i)=>{if(k&&cm[k]==null)cm[k]=i});return}}
   const m=cm||{n:0,r:1,s:2,c:3},n=c[m.n],r=NUM(c[m.r]);
   if(n&&r>0){const o={n,r};if(m.s!=null&&c[m.s]!==undefined&&c[m.s]!==''&&!isNaN(NUM(c[m.s])))o.s=Math.floor(NUM(c[m.s]));if(m.c!=null&&c[m.c])o.c=c[m.c];rows.push(o)}else bad.push(l);return}
  first=false;
  const m4=l.match(/^(.+?)\s*,\s*(?:(?:₹|rs\.?)\s*)?(\d+(?:\.\d+)?)\s*,\s*(\d{1,6})\s*,\s*([^,]+?)\s*"?$/i);
  if(m4&&parseFloat(m4[2])>0){rows.push({n:m4[1].replace(/"/g,'').trim(),r:parseFloat(m4[2]),s:+m4[3],c:m4[4].trim()});return}
  const m3=l.match(/^(.+?)\s*[,;\t|]\s*(?:(?:₹|rs\.?)\s*)?(\d+(?:\.\d+)?)\s*([,;\t|])\s*(\d{1,6})\s*"?$/i);
  if(m3&&!(m3[3]==','&&m3[4].length==3&&m3[2].length<=3&&!/,\s+\d+\s*"?$/.test(l))&&parseFloat(m3[2])>0){rows.push({n:m3[1].replace(/"/g,'').trim(),r:parseFloat(m3[2]),s:+m3[4]});return}
  const m=l.match(/^(.+?)[\s,;:=|\t\-–]+(?:(?:₹|rs\.?)\s*)?((?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?)\s*(?:\/-|rs\.?|₹)?\s*"?$/i);
  const n=m&&m[1].replace(/"/g,'').replace(/[\s,;:=|\-–]+$/,'').trim(),r=m&&parseFloat(m[2].replace(/,/g,''));
  if(n&&r>0)rows.push({n,r});else bad.push(l)});
 return{rows,bad}}
const hasItem=n=>S.items.find(x=>x.n.toLowerCase()==n.toLowerCase());
const newCats=rows=>[...new Set(rows.map(x=>x.c).filter(Boolean).map(c=>c.trim()))].filter(c=>!S.cats.some(k=>k.toLowerCase()==c.toLowerCase()));
function bpHTML(){if(!bt.trim())return '';const{rows,bad}=parseBulk(bt),up=rows.filter(x=>hasItem(x.n)).length,nc=newCats(rows);
 return TR`<p style="margin:10px 0 0"><b>${rows.length} items mile</b> (${rows.length-up} naye, ${up} ka rate update)${bad.length?TR` · <span style="color:var(--r)">${bad.length} line samajh nahi aayi (jaise "${esc(bad[0].slice(0,30))}")</span>`:''}</p>
 ${nc.length?TR`<small style="color:var(--g)">Nayi category banegi: ${esc(nc.join(', '))}</small><br>`:''}<small style="color:var(--mut)">${rows.slice(0,4).map(x=>esc(x.n)+' '+R(x.r)+(x.s!=null?tl(' · stock ')+x.s:'')+(x.c?' · '+esc(x.c):'')).join(' | ')}${rows.length>4?' ...':''}</small><button class="btn" ${rows.length?'':'disabled'} onclick="bi()">Import karo (${rows.length})</button>`}
function sbt(val){bt=val;bm='';$('#bp').innerHTML=bpHTML()}
function parseCSV(t){const rows=[];let r=[],c='',q=false;t=t.replace(/^\uFEFF/,'');
 for(let i=0;i<t.length;i++){const ch=t[i];
  if(q){if(ch=='"'){if(t[i+1]=='"'){c+='"';i++}else q=false}else c+=ch}
  else if(ch=='"')q=true;else if(ch==','||ch==';'||ch=='\t'){r.push(c);c=''}
  else if(ch=='\n'||ch=='\r'){if(ch=='\r'&&t[i+1]=='\n')i++;r.push(c);rows.push(r);r=[];c=''}else c+=ch}
 r.push(c);rows.push(r);return rows.filter(r=>r.some(x=>String(x).trim()))}
const sheetText=rows=>rows.filter(r=>r.some(c=>String(c).trim())).map(r=>r.map(c=>String(c).replace(/[\t\r\n]+/g,' ').trim()).join('\t')).join('\n');
const XLSX_URLS=['https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js','https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'];
const loadXLSX=()=>window.XLSX?Promise.resolve():XLSX_URLS.reduce((p,u)=>p.catch(()=>new Promise((ok,no)=>{if(window.XLSX)return ok();const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=()=>no(new Error('nolib'));document.head.appendChild(e)})),Promise.reject());
function fbt(inp){const f=inp.files[0];if(!f)return;const done=t=>{bt=t;bm='';draw()};
 if(/\.xlsx?$/i.test(f.name)){loadXLSX().then(()=>f.arrayBuffer()).then(buf=>{const wb=XLSX.read(buf,{type:'array'});done(sheetText(XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,raw:false,defval:''})))})
  .catch(()=>{bm=tl('Excel file padh nahi paye. Internet chalu karke dobara try karo, ya Excel me Save As → CSV UTF-8 karke upload karo.');draw()});return}
 const r=new FileReader();r.onload=()=>{const t=String(r.result);done(/\.csv$/i.test(f.name)?sheetText(parseCSV(t)):t)};r.readAsText(f)}
function dlCSV(name,rows){const q=v=>{v=String(v==null?'':v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
 const u=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');
 a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
const tplCSV=()=>dlCSV('khata-buddy-items-template.csv',[['Name','Rate','Stock','Category'],['Lakme Lipstick',250,12,'Cosmetics'],['Facial Gold',900,'','Beauty Parlour'],['Natraj Pencil',10,100,'Stationery'],['Yonex Shuttle',450,6,'Badminton']]);
const expCSV=()=>dlCSV('khata-buddy-items-'+ymd(new Date())+'.csv',[['Name','Rate','Stock','Category'],...S.items.map(x=>[x.n,x.r,trk(x)?x.s:'',x.c||''])]);
const catFor=n=>{if(!n)return null;const e=S.cats.find(c=>c.toLowerCase()==n.toLowerCase());if(e)return e;S.cats.push(n);return n};
function bi(){const{rows}=parseBulk(bt),dc0=$('#bk').value;let nw=0,up=0;
 rows.forEach(x=>{const c=catFor(x.c)||dc0,e=hasItem(x.n);if(e){e.r=x.r;if(c)e.c=c;if(x.s!=null)e.s=x.s;up++}else{S.items.push({id:S.nid++,n:x.n,r:x.r,c,...(x.s!=null?{s:x.s}:{})});nw++}});
 lc=dc0||lc;sv();bt='';bm=TR`${nw} naye items add hue, ${up} ka rate update hua.`;draw()}
function ilHTML(){const q=iq.trim().toLowerCase(),L=S.items.filter(x=>inCat(x,ic)&&x.n.toLowerCase().includes(q));
 return L.slice(0,200).map(x=>TR`<div class="ir"><input class="n" value="${esc(x.n)}" onchange="ei(${x.id},'n',this.value)"><input class="r" type="number" inputmode="decimal" value="${x.r}" onchange="ei(${x.id},'r',this.value)"><input class="s" type="number" inputmode="numeric" min="0" placeholder="Stock" value="${trk(x)?x.s:''}" ${isLow(x)?'style="border-color:#f59e0b"':''} onchange="ei(${x.id},'s',this.value)"><select onchange="ei(${x.id},'c',this.value)">${catOpts(x.c,1)}</select><button class="sm d" onclick="di(${x.id})">🗑</button></div>`).join('')+(L.length>200?tl('<p>Pehle 200 dikh rahe hain, search karke baaki dhundo.</p>'):'')||tl('<p>Koi item nahi.</p>')}
function siq(val){iq=val;$('#il').innerHTML=ilHTML()}

// ----- Customer box (billing + payment) -----
function puHTML(){const k=cn.trim(),o=owe(k);if(!k)return '';
 if(v=='pay'&&md=='Udhar')return TR`Purana ${R(o)} + ye bill ${R(T())} = <b>Kul baaki ${R(o+T())}</b>`;
 return o>0?TR`Purana udhar baaki: <b>${R(o)}</b>`:tl('Is customer ka udhar nahi hai')}
const custBox=()=>TR`<input id="cu" list="cl" autocomplete="off" placeholder="👤 Customer ka naam (udhar ke liye)" value="${esc(cn)}" oninput="setn(this.value)"><div id="pu" style="margin:6px 0;color:var(--r)">${puHTML()}</div>`;
function setn(val){cn=val;const e=$('#pu');if(e)e.innerHTML=puHTML()}

// ----- Billing: search items + customers -----
const matches=()=>{const q=qv.trim().toLowerCase();return S.items.filter(x=>inCat(x,bc)&&x.n.toLowerCase().includes(q))};
const custMatches=()=>{const q=qv.trim().toLowerCase();return q?kn().filter(k=>k.toLowerCase().includes(q)):[]};
function gridHTML(){const L=matches(),all=kn(),cs=custMatches(),q=qv.trim();
 let h=cs.length?TR`<div class="cd" style="margin-top:10px"><b>Customers</b>${cs.map(k=>TR`<button class="ln cl" onclick="selc(${all.indexOf(k)})"><span>👤 ${esc(k)}</span><b style="color:${owe(k)>0?'var(--r)':'var(--g)'}">${owe(k)>0?tl('Udhar ')+R(owe(k)):tl('Udhar nahi')}</b></button>`).join('')}</div>`:'';
 if(L.length){const part=(!q&&!bc&&!sa&&L.length>48)?L.slice(0,48):L;return h+TR`<div class="ig">${part.map(x=>TR`<button class="it" onclick="pick(${x.id})">${cart[x.id]?TR`<span class="q">${cart[x.id]}</span>`:''}<b>${esc(x.n)}</b><span>${R(x.r)}</span>${trk(x)?TR`<small style="display:block;font-size:11px;color:${x.s<=0?'var(--r)':isLow(x)?'#d97706':'var(--mut)'}">${x.s<=0?tl('Stock khatam'):tl('Stock: ')+x.s}</small>`:''}${!bc&&x.c?TR`<small style="display:block;color:var(--mut);font-size:11px">${esc(x.c)}</small>`:''}</button>`).join('')}</div>${part.length<L.length?TR`<div class="cd c" style="margin-top:10px"><small style="color:var(--mut)">Shuru ke ${part.length} items dikh rahe hain. Baaki ke liye search karo ya category chuno.</small><button class="btn o" onclick="sa=1;$('#gr').innerHTML=gridHTML()">Sab ${L.length} items dikhao</button></div>`:''}`}
 if(!q)return TR`<div class="cd" style="margin-top:10px">${S.items.length?tl('Is category me abhi koi item nahi.'):tl('Abhi koi item save nahi hai.')} Items tab me item, rate aur category add karo.</div>`;
 if(cs.length)return h;
 return TR`<div class="cd" style="margin-top:10px">“${esc(qv)}” saved items me nahi mila. Naya item banao:<input id="nr" type="number" inputmode="decimal" placeholder="Rate (₹)"><input id="ns" type="number" inputmode="numeric" min="0" placeholder="Stock (optional)"><select id="nc">${catOpts(bc&&bc!='__none'?bc:lcat(),1)}</select><button class="btn" onclick="qa()">Save item &amp; bill me daalo</button></div>`}
// ----- Calculator bill: bina item chune seedha amount jodo (jaise 50+80) -----
const xName=x=>(x.n||tl('Saman'))+(/[+−×÷]/.test(x.e)?' ('+x.e+')':'');
function calcEval(src){const s=String(src).replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/\s+/g,'').replace(/[+\-*/.]+$/,'');
 if(!s||!/^[0-9+\-*/.]+$/.test(s))return NaN;let i=0;
 const num=()=>{const m=s.slice(i).match(/^\d*\.?\d*/);if(!m||!m[0]||m[0]=='.')return NaN;i+=m[0].length;return parseFloat(m[0])};
 const fac=()=>{if(s[i]=='-'){i++;return -fac()}if(s[i]=='+'){i++;return fac()}return num()};
 const term=()=>{let a=fac();while(s[i]=='*'||s[i]=='/'){const o=s[i++],b=fac();a=o=='*'?a*b:a/b}return a};
 const expr=()=>{let a=term();while(s[i]=='+'||s[i]=='-'){const o=s[i++],b=term();a=o=='+'?a+b:a-b}return a};
 const r=expr();return(i==s.length&&isFinite(r))?Math.round(r*100)/100:NaN}
const KP=['C','⌫','÷','×','7','8','9','−','4','5','6','+','1','2','3','=','0','00','.'];
function kp(k){
 if(k=='C')ce='';else if(k=='⌫')ce=ce.slice(0,-1);
 else if(k=='='){const r=calcEval(ce);if(!isNaN(r))ce=String(r)}
 else if('+−×÷'.includes(k)){if(!ce)return;ce=/[+−×÷]$/.test(ce)?ce.slice(0,-1)+k:ce+k}
 else if(k=='.'){const last=ce.split(/[+−×÷]/).pop();if(last.includes('.'))return;ce+=last===''?'0.':'.'}
 else{if(k=='00'&&(!ce||/[+−×÷]$/.test(ce)))k='0';if(ce.length>40)return;ce+=k}
 cdraw()}
function cdraw(){const r=calcEval(ce),e=$('#cex'),o=$('#cres'),a=$('#cadd');if(e)e.textContent=ce||'0';if(o)o.textContent=R(isNaN(r)?0:r);if(a)a.disabled=!(r>0)}
function cadd(){const r=calcEval(ce);if(!(r>0))return;xs.push({id:'x'+(++xn),n:cLab.trim(),a:r,e:ce.replace(/[+−×÷.]+$/,'')});ce='';cLab='';toast(TR`${R(r)} bill me jud gaya ✅`);draw()}
function xd(id){xs=xs.filter(x=>x.id!=id);upd()}
const setCalc=v=>{S.calc=!!v;sv();draw()};
const modeTabs=()=>TR`<div class="tabs" style="margin:0 0 10px"><button class="${S.calc?'':'on'}" onclick="setCalc(0)">🧾 Items se bill</button><button class="${S.calc?'on':''}" onclick="setCalc(1)">🧮 Calculator</button></div>`;
const calcHTML=()=>{const r=calcEval(ce);return TR`<div class="cd calc"><input id="cLab" placeholder="Saman ka naam (optional)" value="${esc(cLab)}" oninput="cLab=this.value">
 <div class="cdisp"><div class="cd-l"><small id="cex">${esc(ce)||'0'}</small><b id="cres">${R(isNaN(r)?0:r)}</b></div><button class="btn" id="cadd" ${r>0?'':'disabled'} onclick="cadd()">➕ Bill me jodo</button></div>
 <small style="color:var(--mut)">Jaise 50+80 likho; × aur ÷ bhi chalte hain.</small>
 <div class="kp">${KP.map(k=>`<button class="k${'+−×÷'.includes(k)?' op':''}${k=='C'?' cc':''}${k=='0'?' w2':''}" onclick="kp('${k}')">${k}</button>`).join('')}</div></div>`};
const itemsPane=()=>TR`<input id="q" type="search" autocomplete="off" placeholder="🔍 Item ya customer dhundo" value="${esc(qv)}" oninput="sq(this.value)" onkeydown="ent(event)"><div id="cc">${chips(bc,'bcSet')}</div><div id="gr">${gridHTML()}</div>`;
addEventListener('keydown',e=>{if(v!='bill'||!S.calc||e.ctrlKey||e.metaKey||e.altKey)return;
 if(/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName))return;
 const m={'*':'×','/':'÷','-':'−','+':'+','.':'.',',':'.','=':'='};let k=null;
 if(/^[0-9]$/.test(e.key))k=e.key;else if(m[e.key])k=m[e.key];else if(e.key=='Backspace')k='⌫';else if(e.key=='Escape')k='C';
 else if(e.key=='Enter'){e.preventDefault();return cadd()}
 if(k){e.preventDefault();kp(k)}});

function cartHTML(){const L=lines(),t=T();
 return TR`<b>Bill</b>${custBox()}<div class="cl">${L.map(x=>TR`<div class="ln"><span>${esc(x.n)} × ${cart[x.id]}${trk(x)&&cart[x.id]>x.s?TR`<br><small style="color:var(--r)">Stock me sirf ${x.s} bacha hai</small>`:''}</span><span><button class="sm" onclick="ad(${x.id},-1)">−</button> <button class="sm" onclick="ad(${x.id},1)">+</button> <b>${R(x.r*cart[x.id])}</b></span></div>`).join('')+xs.map(x=>TR`<div class="ln"><span>${esc(xName(x))}</span><span><button class="sm d" onclick="xd('${x.id}')">✕</button> <b>${R(x.a)}</b></span></div>`).join('')||tl('<p style="color:var(--mut)">Item search karke ya tap karke add karo</p>')}</div>
 <div class="row" style="margin-top:10px;font-size:18px"><b>TOTAL</b><b>${R(t)}</b></div>
 <button class="btn" ${t?'':'disabled'} onclick="sb()">Payment lo</button><button class="btn o" onclick="go('home')">Cancel</button>`}
const cbarHTML=()=>{const n=lines().reduce((a,x)=>a+cart[x.id],0)+xs.length;return n?TR`<button class="cb-l" onclick="$('#ct').scrollIntoView({behavior:'smooth',block:'start'})"><b>${n} items</b><span>${R(T())}</span></button><button class="cb-r" onclick="sb()">Payment lo</button>`:''};
const upd=()=>{const g=$('#gr');if(g)g.innerHTML=gridHTML();$('#ct').innerHTML=cartHTML();const cb=$('#cb');if(cb)cb.innerHTML=cbarHTML()};
function ad(id,d){cart[id]=Math.max(0,(cart[id]||0)+d);upd()}
function clr(){qv='';const q=$('#q');if(q){q.value='';q.focus()}}
function pick(id){ad(id,1);if(qv){clr();upd()}}
function selc(i){cn=kn()[i];clr();upd()}
function sq(val){qv=val;$('#gr').innerHTML=gridHTML()}
function ent(e){if(e.key!='Enter')return;const L=matches(),cs=custMatches();if(L.length)pick(L[0].id);else if(cs.length)selc(kn().indexOf(cs[0]))}
function qa(){const n=qv.trim(),r=+$('#nr').value,c=$('#nc').value,st=$('#ns').value.trim();if(!n||!(r>0))return;lc=c;
 const id=S.nid++;S.items.push({id,n,r,c,...(st!==''?{s:Math.max(0,+st||0)}:{})});sv();cart[id]=1;clr();upd()}
function nb(){sa=0;cart={};xs=[];ce='';cLab='';qv='';cn='';er=0;go('bill')}
function sb(){md='UPI';cin=0;er=0;sp=Math.round(T()/20)*10;go('pay')}

// ----- Payment -----
function fin(p){const t=T(),k=cn.trim();if(p.Udhar&&!k){er=1;return draw()}
 const prev=owe(k),its=lines().map(x=>TR`${x.n} x${cart[x.id]} = ${R(x.r*cart[x.id])}`).concat(xs.map(x=>`${xName(x)} x1 = ${R(x.a)}`));
 if(p.Udhar){S.ud[k]=prev+p.Udhar;lgp(k,p.Udhar,its.join(', '))}
 lines().forEach(x=>{if(trk(x))x.s=Math.max(0,x.s-cart[x.id])});const low=lines().filter(isLow).map(x=>x.n+' ('+x.s+')');
 const s={n:k||'Customer',total:t,p,no:(S.bn=(S.bn||0)+1),cr:(p.Cash&&Object.keys(p).length==1&&cin>=t)?cin:0,d:new Date().toDateString(),k:ymd(new Date()),t:new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}),items:its,it:lines().map(x=>({n:x.n,q:cart[x.id],a:x.r*cart[x.id]})).concat(xs.map(x=>({n:xName(x),q:1,a:x.a,x:1}))),prev,after:k?owe(k):0,low};
 S.sales.push(s);sv();last=s;go('done')}
const finS=()=>fin({Cash:sp,UPI:T()-sp});
function qr(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;let r='';
 for(let y=0;y<21;y++)for(let x=0;x<21;x++){let on;
  if((x<7&&y<7)||(x>13&&y<7)||(x<7&&y>13)){const a=x>13?x-14:x,b=y>13?y-14:y;on=a==0||a==6||b==0||b==6||(a>1&&a<5&&b>1&&b<5)}
  else{h=(h*1103515245+12345)>>>0;on=(h>>16)&1}
  if(on)r+=TR`<rect x="${x*8}" y="${y*8}" width="8" height="8"/>`}
 return TR`<svg viewBox="0 0 168 168" width="160">${r}</svg>`}
function drawQR(){const e=$('#qr'),t=T();
 if(S.upi&&window.QRCode)new QRCode(e,{text:TR`upi://pay?pa=${S.upi}&pn=${encodeURIComponent(S.shop)}&am=${t}&cu=INR`,width:160,height:160});
 else e.innerHTML=qr(S.shop+t)+tl('<br><small>Demo QR – Home me apna QR upload karo</small>')}
function upQR(inp){const f=inp.files[0];if(!f)return;const im=new Image(),u=URL.createObjectURL(f);
 im.onload=()=>{const k=Math.min(1,600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);S.qr=c.toDataURL('image/jpeg',.9);URL.revokeObjectURL(u);sv();draw()};im.src=u}

function od(k){sd=k;go('day')}
function rs(){const keep={shop:S.shop,lang:S.lang,owner:S.owner};S=Object.assign(mk(),keep);sv();cart={};qv='';cn='';ck='';kq='';sd='';bt='';bm='';iq='';bc='';ic='';lc='';dc=0;last=null;md='UPI';go('home')}

// ----- Udhar section -----
function klHTML(){const q=kq.trim().toLowerCase(),all=kn();
 const L=all.filter(k=>owe(k)>0&&k.toLowerCase().includes(q));
 return L.map(k=>TR`<button class="cd cl" style="margin-bottom:8px;padding:14px 16px" onclick="oc(${all.indexOf(k)})"><div class="row"><b>👤 ${esc(k)}</b><b style="color:var(--r)">${R(owe(k))} ›</b></div></button>`).join('')||tl('<div class="cd c">Koi udhar nahi mila 🎉</div>')}
function skq(val){kq=val;$('#kl').innerHTML=klHTML()}
function oc(i){ck=kn()[i];go('cust')}
function addU(){const k=$('#un').value.trim(),a=+$('#ua').value;if(!k||!(a>0))return;
 S.ud[k]=owe(k)+a;lgp(k,a,'Udhar add');sv();draw()}
function cj(s){let a=+$('#ca').value;if(!(a>0))return;if(s<0)a=Math.min(a,owe(ck));
 S.ud[ck]=owe(ck)+s*a;lgp(ck,s*a,s<0?'Paisa mila':'Udhar add');sv();draw()}

// ----- Screens -----
// ----- Bill (receipt) design -----
const COLS=['#4f46e5','#db2777','#059669','#d97706','#0891b2','#7c3aed','#be123c','#1e293b'],TPL=[['classic','Classic'],['modern','Modern'],['minimal','Minimal'],['elegant','Elegant']];
const bset=(k,v)=>{S[k]=v;sv();draw()};
function setL(k){S.lang=k;LANG=k;try{localStorage.setItem('kb_lang',k)}catch(e){}sv();draw()}
function billHTML(s){
 const its=sit(s),qty=its.reduce((a,i)=>a+i.q,0),st=s.p.Udhar?(Object.keys(s.p).length>1?'PARTIAL':'UDHAR'):'PAID',d=s.k?dtx(s.k):'';
 return TR`<div id="bl" class="rc t-${S.btpl||'modern'}" style="--ac:${S.bcol||'#4f46e5'}">
 <div class="rh">${S.blogo!==false?TR`<div class="rl">${esc((S.shop[0]||'K').toUpperCase())}</div>`:''}<div class="rn">${esc(S.shop)}</div>${S.tag?TR`<div class="rg">${esc(S.tag)}</div>`:''}${S.addr?TR`<div class="ra">${esc(S.addr)}</div>`:''}${S.ph?TR`<div class="ra">📞 ${esc(S.ph)}</div>`:''}${S.gst?TR`<div class="ra">GSTIN: ${esc(S.gst)}</div>`:''}</div>
 <div class="rm"><span>Bill No: <b>${bno(s)}</b></span><span>${esc(d)}${s.t?' · '+esc(s.t):''}</span></div>
 <div class="rm"><span>${s.n!='Customer'?TR`Customer: <b>${esc(s.n)}</b>`:''}</span><span class="rs ${st}">${tl(st)}</span></div>
 <table class="rtb"><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>${its.map(i=>TR`<tr><td>${esc(i.n)}</td><td>${i.q}</td><td>${R(i.q?i.a/i.q:0)}</td><td>${R(i.a)}</td></tr>`).join('')}</table>
 <div class="rtot"><div class="row"><span>${its.length} items · ${qty} qty</span></div><div class="row big"><b>Bill total</b><b>${R(s.total)}</b></div>
 ${Object.entries(s.p).map(([k,x])=>TR`<div class="row"><span>Payment: ${pl(k)}</span><span>${R(x)}</span></div>`).join('')}
 ${s.cr>0?TR`<div class="row"><span>Cash received</span><span>${R(s.cr)}</span></div><div class="row"><span>Wapas diya</span><span>${R(Math.max(0,s.cr-s.total))}</span></div>`:''}
 ${s.after>0?TR`<div class="row" style="margin-top:6px"><span>Purana udhar</span><span>${R(s.prev)}</span></div>${s.p.Udhar?TR`<div class="row"><span>Is bill ka udhar</span><span>${R(s.p.Udhar)}</span></div>`:''}<div class="row due"><b>Kul udhar baaki</b><b>${R(s.after)}</b></div>`:''}</div>
 ${S.bqr!==false&&S.qr?TR`<div class="rq"><img alt="QR" src="${S.qr}"><small>Scan karke pay karo</small></div>`:''}
 <div class="rf">${esc(NOTE())}</div><div class="rk">Khata Buddy</div></div>`}
const langBar=()=>TR`<div class="chips" style="flex-wrap:wrap">${[['hn','Hinglish'],['hi','हिंदी'],['en','English']].map(([k,l])=>TR`<button class="chp ${LANG==k?'on':''}" onclick="setL('${k}')">${l}</button>`).join('')}</div>`;

function draw(){
 const tk=ymd(new Date()),day=dayS(tk),sale=day.reduce((a,s)=>a+s.total,0);
 const ks=Object.keys(S.ud).filter(k=>S.ud[k]>0),pend=ks.reduce((a,k)=>a+S.ud[k],0),t=T();
 const on=k=>v==k||(k=='bill'&&(v=='pay'||v=='done'))||(k=='khata'&&v=='cust')||(k=='rep'&&v=='day');
 const nav=NAV.map(([k,i,l])=>TR`<button class="${on(k)?'on':''}" onclick="${k=='bill'?'nb()':TR`go('${k}')`}"><i>${i}</i>${tl(l)}</button>`).join('');
 document.documentElement.dataset.theme=(S.dark===undefined?darkNow():S.dark)?'dark':'';
 let h=TR`<div class="shell"><aside class="side"><div class="brand">🤝 Khata Buddy</div>${nav}</aside><div class="main"><header class="hd"><div class="hl"><b class="sn">${esc(S.shop)}</b><small id="dt" style="display:block;color:var(--mut);font-size:12px">${dtx(tk)}</small></div><div class="hbtn"><span class="chip">Aaj ${R(sale)}</span>${Auth.chip()}<button title="Dark / Light" onclick="tg()">${(S.dark===undefined?darkNow():S.dark)?'☀️':'🌙'}</button><button title="Settings" onclick="go('set')">⚙️</button></div></header><section class="pg">`;
 if(v=='home'){
  const now=new Date(),dk=n=>ymd(new Date(now.getFullYear(),now.getMonth(),now.getDate()-n)),tot=k=>dayS(k).reduce((a,x)=>a+x.total,0);
  const last7=[6,5,4,3,2,1,0].map(n=>({k:dk(n),v:tot(dk(n))})),wk=last7.reduce((a,x)=>a+x.v,0),yd=tot(dk(1)),mx=Math.max(1,...last7.map(x=>x.v));
  const mo=S.sales.filter(x=>key(x).slice(0,7)==tk.slice(0,7)).reduce((a,x)=>a+x.total,0),dpc=yd>0?Math.round((sale-yd)/yd*100):null;
  const d7=new Set(last7.map(x=>x.k)),mix={},top={};
  S.sales.filter(x=>d7.has(key(x))).forEach(x=>{Object.entries(x.p).forEach(([k,y])=>mix[k]=(mix[k]||0)+y);sit(x).forEach(i=>{if(!i.x)top[i.n]=(top[i.n]||0)+i.a})});
  const tops=Object.entries(top).filter(e=>e[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,5),tmx=tops.length?tops[0][1]:1,mt=Object.values(mix).reduce((a,b)=>a+b,0);
  const bars=last7.map((x,i)=>{const bh=Math.round(x.v/mx*78),bx=14+i*44;return TR`<rect x="${bx}" y="${98-bh}" width="30" height="${Math.max(bh,3)}" rx="7" style="fill:${x.k==tk?'var(--p)':'var(--p3)'}"/><text x="${bx+15}" y="115" text-anchor="middle" font-size="10" style="fill:var(--mut)">${new Date(x.k+'T00:00:00').toLocaleDateString(LOC(),{weekday:'short'})}</text>${x.v?TR`<text x="${bx+15}" y="${94-bh}" text-anchor="middle" font-size="9" font-weight="700" style="fill:var(--ink)">${x.v>=1000?(Math.round(x.v/100)/10)+'k':Math.round(x.v)}</text>`:''}`}).join('');
  let off=0;const arcs=Object.entries(mix).map(([k,y])=>{const L=y/mt*226.2,a=TR`<circle cx="50" cy="50" r="36" fill="none" stroke="${C[k]||'#999'}" stroke-width="14" stroke-dasharray="${L} ${226.2-L}" stroke-dashoffset="${-off}" transform="rotate(-90 50 50)"/>`;off+=L;return a}).join('');
  h+=TR`<div class="hero"><small>AAJ · ${dtx(tk)}</small><b>${R(sale)}</b><small>${day.length} bills · baaki udhar ${R(pend)}</small>${dpc!==null?TR`<br><span class="dl">${dpc>=0?'▲':'▼'} ${Math.abs(dpc)}% kal se</span>`:''}</div>
 <div class="grid"><button class="act" onclick="nb()"><i>🧾</i>Naya bill</button><button class="act" onclick="go('items')"><i>📦</i>Items &amp; stock (${S.items.length})</button><button class="act" onclick="go('khata')"><i>📒</i>Udhar khata</button><button class="act" onclick="go('rep')"><i>📅</i>Din-wise hisaab</button></div>
 ${S.items.some(isLow)?TR`<button class="cd cl" style="margin-top:12px;padding:14px 16px;color:#b45309" onclick="ic='__low';go('items')"><b>⚠️ Kam stock: ${S.items.filter(isLow).length} items</b> — dekhne ke liye tap karo ›</button>`:''}
 <div class="stats"><div class="st"><small>Is hafte (7 din)</small><b>${R(wk)}</b></div><div class="st"><small>Is mahine</small><b>${R(mo)}</b></div><div class="st"><small>Baaki udhar</small><b style="color:var(--r)">${R(pend)}</b></div><div class="st"><small>Stock ki keemat</small><b>${stockVal()}</b></div></div>
 <div class="two2"><div class="cd"><b>Pichhle 7 din ki sale</b><svg viewBox="0 0 320 122" width="100%" style="margin-top:8px">${bars}</svg></div>
 <div class="cd"><b>Payment mix (7 din)</b><div class="row" style="gap:14px;margin-top:8px"><svg viewBox="0 0 100 100" width="110" style="flex:none">${mt?arcs:'<circle cx="50" cy="50" r="36" fill="none" style="stroke:var(--p3)" stroke-width="14"/>'}</svg><div style="flex:1">${Object.entries(mix).map(([k,y])=>TR`<div class="lgd"><span><i style="background:${C[k]||'#999'}"></i>${pl(k)}</span><b>${Math.round(y/mt*100)}%</b></div>`).join('')||tl('<small style="color:var(--mut)">Abhi koi bill nahi</small>')}</div></div></div></div>
 <div class="cd" style="margin-top:12px"><b>Sabse zyada bikne wale items (7 din)</b>${tops.map(([n,a])=>TR`<div class="row" style="margin-top:8px"><span>${esc(n)}</span><b>${R(a)}</b></div><div class="tb"><u style="width:${Math.round(a/tmx*100)}%"></u></div>`).join('')||tl('<p style="color:var(--mut);margin:6px 0 0">Bill banate hi yahan top items dikhenge.</p>')}</div>`}
 if(v=='set')h+=TR`${Auth.card()}${installCard()}<div class="cd" style="margin-bottom:12px"><b>🌐 Bhasha / Language</b>${langBar()}</div>
 <div class="cd" style="margin-bottom:12px"><b>Dukaan ki details (bill par dikhengi)</b><input value="${esc(S.addr)}" placeholder="Dukaan ka pata" onchange="S.addr=this.value.trim();sv()"><input value="${esc(S.ph)}" placeholder="Phone number" inputmode="tel" onchange="S.ph=this.value.trim();sv()"><input value="${esc(S.gst)}" placeholder="GSTIN (optional)" onchange="S.gst=this.value.trim();sv()"><input value="${esc(S.tag)}" placeholder="Tagline (jaise: Beauty, Cosmetics &amp; Sports)" onchange="S.tag=this.value.trim();sv()"><input value="${esc(S.note)}" placeholder="Bill ke end ka sandesh (jaise: Dhanyavaad! Phir padharein)" onchange="S.note=this.value.trim();sv()"></div>
 <div class="cd"><b>Dukaan ki setting</b><input value="${esc(S.shop)}" placeholder="Dukaan ka naam" onchange="S.shop=this.value.trim()||'Meri Dukaan';sv();draw()"><input value="${esc(S.upi)}" placeholder="UPI ID (optional, asli QR banane ke liye)" onchange="S.upi=this.value.trim();sv()"><small style="color:var(--mut)">Kitne ya usse kam bachne par "Kam stock" dikhaye?</small><input type="number" inputmode="numeric" min="0" value="${S.low}" onchange="S.low=Math.max(0,+this.value||0);sv();draw()">
 <div style="margin-top:12px"><b>Dukaan ka QR</b>${S.qr?TR`<div class="c" style="margin:8px 0"><img alt="Dukaan ka QR" src="${S.qr}" style="max-width:200px;width:100%;border-radius:12px"></div>`:tl('<p style="color:var(--mut)">Abhi QR upload nahi hua. Apne UPI app ka QR screenshot yahan upload karo.</p>')}<input type="file" accept="image/*" onchange="upQR(this)">${S.qr?tl('<button class="btn o" onclick="S.qr=\'\';sv();draw()">QR hatao</button>'):''}</div></div>
 <div class="cd" style="margin-top:12px"><b>Reset</b>${rc?TR`<p style="color:var(--r);margin:8px 0"><b>Pakka reset karna hai?</b> Sab items, bills, udhar aur QR delete ho jayenge. Ye wapas nahi aayega.</p><div class="fr2"><button class="btn" style="background:var(--r)" onclick="rs()">Haan, sab delete karo</button><button class="btn o" onclick="rc=0;draw()">Nahi, rehne do</button></div>`:TR`<p style="color:var(--mut);margin:6px 0">Sab items, bills, udhar aur QR delete karne ke liye.</p><button class="btn" style="background:var(--r)" onclick="rc=1;draw()">🗑 Sab data reset karo</button>`}</div>`;
 if(v=='items')h+=TR`<div class="cd"><b>Naya item add karo</b><div class="fr fr4"><input class="n" id="in" placeholder="Item ka naam" onkeydown="if(event.key=='Enter')$('#ir').focus()"><input id="ir" type="number" inputmode="decimal" placeholder="Rate ₹" onkeydown="if(event.key=='Enter')$('#is').focus()"><input id="is" type="number" inputmode="numeric" min="0" placeholder="Stock" onkeydown="if(event.key=='Enter')ai()"><button class="btn" onclick="ai()">Add</button></div><small style="color:var(--mut)">Ye item kis category me rakhna hai?</small><select id="ac" onchange="lc=this.value">${catOpts(lcat(),1)}</select></div>
 <div class="cd" style="margin-top:12px"><b>🏷️ Categories</b><div class="chips" style="flex-wrap:wrap">${S.cats.map((c,i)=>TR`<span class="chp" style="padding:5px 6px 5px 12px">${esc(c)} <button style="border:0;background:none;color:var(--r);font-weight:800" onclick="delC(${i})">✕</button></span>`).join('')||tl('<small>Koi category nahi</small>')}</div>
 <div class="fr" style="grid-template-columns:1fr auto"><input id="nc2" placeholder="Nayi category (jaise Gift Items)" onkeydown="if(event.key=='Enter')addC()"><button class="btn" onclick="addC()">Add</button></div>
 ${S.items.some(x=>!S.cats.includes(x.c))?(dc?TR`<p style="color:var(--r);margin:10px 0 0"><b>Bina category wale ${S.items.filter(x=>!S.cats.includes(x.c)).length} items delete karein?</b></p><div class="fr2"><button class="btn" style="background:var(--r)" onclick="dun()">Haan, hatao</button><button class="btn o" onclick="dc=0;draw()">Nahi</button></div>`:TR`<button class="btn o" onclick="dc=1;draw()">🧹 Bina category wale ${S.items.filter(x=>!S.cats.includes(x.c)).length} items hatao</button>`):''}</div>
 <div class="cd" style="margin-top:12px"><b>📥 Ek saath bahut items add karo</b><div style="background:var(--p2);border-radius:12px;padding:10px;margin:8px 0"><b>⚡ Sabse tez tareeka</b><br><span style="font-size:14px">Template download karo → Excel ya Google Sheet me Name, Rate, Stock, Category bharo (copy-paste aur fill-down se bahut jaldi hota hai) → file upload karo → Import karo. Category column bharoge to nayi category apne aap ban jayegi.</span><div class="fr2"><button class="btn o" onclick="tplCSV()">📄 Template download</button><button class="btn o" onclick="expCSV()">⬇️ Meri items ki file</button></div></div><p style="color:var(--mut);margin:6px 0">Har line me ek item: <i>naam, rate</i> ya <i>naam, rate, stock</i> (jaise <i>Lipstick, 250, 12</i>). Excel ya Google Sheet ke 2 column (naam, rate) copy karke yahan paste karo, ya CSV file upload karo.</p>
 <small style="color:var(--mut)">Import hone wale sab items kis category me jayein?</small><select id="bk">${catOpts(lcat(),1)}</select>
 <textarea id="bt" rows="6" placeholder="Lipstick, 250&#10;Kajal, 120&#10;Facial, 500" oninput="sbt(this.value)">${esc(bt)}</textarea><small style="color:var(--mut)">Excel (.xlsx) ya CSV file upload karo</small><input type="file" accept=".csv,.txt,.xlsx,.xls,text/csv,text/plain" onchange="fbt(this)">
 <div id="bp">${bpHTML()}</div>${bm?TR`<p style="color:var(--g)"><b>${esc(bm)}</b></p>`:''}</div>
 <div class="cd" style="margin-top:12px"><b>Saved items (${S.items.length})</b> <small style="color:var(--mut)">naam, rate, stock aur category yahin badal sakte ho. Stock khaali chhodoge to us item ka stock nahi ginega.</small><div style="margin-top:6px">Kul stock ki keemat: <b id="sk">${stockVal()}</b></div><input type="search" placeholder="🔍 Item dhundo" value="${esc(iq)}" oninput="siq(this.value)"><div id="icc">${chips(ic,'icSet')}</div><div id="il">${ilHTML()}</div></div>`;
 if(v=='bill')h+=TR`<div class="two"><div>${modeTabs()}${S.calc?calcHTML():itemsPane()}</div><div class="cd cart" id="ct">${cartHTML()}</div></div><div id="cb" class="cbar">${cbarHTML()}</div><div class="cbsp"></div>`;
 if(v=='pay'){h+=TR`<div style="max-width:520px;margin:0 auto"><div class="hero pay"><small>BILL TOTAL</small><b>${R(t)}</b></div>${er?tl('<p style="color:var(--r)">Udhar ke liye customer ka naam likho</p>'):''}${custBox()}
 <div class="tabs">${M.map(m=>TR`<button class="${m==md?'on':''}" onclick="md='${m}';draw()">${pl(m)}</button>`).join('')}</div>`;
  if(md=='UPI')h+=TR`<div class="cd c">${S.qr?TR`<img alt="Dukaan ka QR" src="${S.qr}" style="max-width:280px;width:100%;border-radius:12px">`:'<div id="qr" style="display:inline-block"></div>'}<p>${esc(S.shop)}<br><b>${R(t)}</b></p></div><button class="btn" onclick="fin({UPI:${t}})">Payment mil gaya</button>`;
  if(md=='Cash'){const b=Math.max(0,cin-t);h+=TR`<div class="den">${[10,20,50,100,200,500].map(d=>TR`<button onclick="cin+=${d};draw()">₹${d}</button>`).join('')}</div><div class="cd" style="margin-top:10px">Received ${R(cin)} · Bill ${R(t)}<div style="font-size:30px;font-weight:800;color:var(--g)">Wapas do ${R(b)}</div></div><button class="btn o" onclick="cin=0;draw()">Clear</button><button class="btn" ${cin>=t?'':'disabled'} onclick="fin({Cash:${t}})">Done</button>`}
  if(md=='Card')h+=TR`<div class="cd c"><div class="sp"></div>Machine pe swipe karo</div><button class="btn" onclick="fin({Card:${t}})">Payment done</button>`;
  if(md=='Udhar')h+=TR`<div class="cd">Ye ${R(t)} customer ke khate me jud jayega.</div><button class="btn" onclick="fin({Udhar:${t}})">Udhar likho</button>`;
  if(md=='Split')h+=TR`<div class="cd">Cash <b id="sa">${R(sp)}</b> + UPI <b id="sb">${R(t-sp)}</b><input type="range" min="0" max="${t}" step="10" value="${sp}" oninput="sp=+this.value;$('#sa').textContent=R(sp);$('#sb').textContent=R(T()-sp)"></div><button class="btn" onclick="finS()">Split payment done</button>`;
  h+=tl('<button class="btn o" onclick="go(\'bill\')">← Bill me wapas</button></div>')}
 if(v=='done')h+=TR`<div class="dn"><div><div class="mact"><a class="btn g" target="_blank" href="${wa(billTxt(last))}">Bill WhatsApp pe bhejo</a><button class="btn" onclick="nb()">Next customer</button></div>${billHTML(last)}</div><div>
 ${last.low&&last.low.length?TR`<div class="cd" style="margin-bottom:12px;color:#b45309">⚠️ Kam stock bacha: <b>${esc(last.low.join(', '))}</b></div>`:''}
 <a class="btn g" style="margin-top:0" target="_blank" href="${wa(billTxt(last))}">Bill WhatsApp pe bhejo</a>
 <div class="fr2"><button class="btn o" onclick="pdfAct('bill','dl')">⬇️ Bill PDF</button><button class="btn o" onclick="pdfAct('bill','sh')">📤 PDF Share</button></div>
 <button class="btn o" onclick="window.print()">Print</button><button class="btn" onclick="nb()">Next customer</button>
 <div class="cd" style="margin-top:14px"><b>🎨 Bill ka design</b><div class="chips" style="flex-wrap:wrap">${TPL.map(([k,l])=>TR`<button class="chp ${(S.btpl||'modern')==k?'on':''}" onclick="bset('btpl','${k}')">${tl(l)}</button>`).join('')}</div>
 <small style="color:var(--mut)">Rang</small><div class="sw">${COLS.map(c=>TR`<button style="background:${c}" class="${(S.bcol||'#4f46e5')==c?'on':''}" onclick="bset('bcol','${c}')"></button>`).join('')}</div>
 <label class="tgl"><input type="checkbox" ${S.blogo!==false?'checked':''} onchange="bset('blogo',this.checked)"> Logo dikhao</label>
 <label class="tgl"><input type="checkbox" ${S.bqr!==false?'checked':''} onchange="bset('bqr',this.checked)"> Bill par QR dikhao</label></div>
 <div class="cd" style="margin-top:12px"><b>🌐 Bhasha / Language</b>${langBar()}</div></div></div>`;
 if(v=='khata')h+=TR`<div class="hero red"><small>KUL UDHAR BAAKI</small><b>${R(pend)}</b><small>${ks.length} customers</small></div>
 ${pdfBar('udhar','Udhar ki poori PDF')}<input id="kq"  type="search" autocomplete="off" placeholder="🔍 Customer ka naam search karo" value="${esc(kq)}" oninput="skq(this.value)"><div id="kl" style="margin-top:10px">${klHTML()}</div>
 <div class="cd" style="margin-top:12px"><b>Naya udhar add karo</b><div class="fr"><input id="un" list="cl" placeholder="Customer ka naam"><input id="ua" type="number" inputmode="decimal" placeholder="₹"><button class="btn" onclick="addU()">Add</button></div></div>`;
 if(v=='cust')h+=TR`<button class="btn o" style="margin:0 0 12px" onclick="go('khata')">← Udhar list</button><div class="hero red"><small>👤 ${esc(ck)}</small><b>${R(owe(ck))}</b><small>baaki udhar</small></div>
 ${pdfBar('cust','Is customer ki PDF')}<div class="cd" style="margin-top:12px"><b>Paisa mila / aur udhar</b><input id="ca" type="number" inputmode="decimal" placeholder="Amount ₹"><div class="fr2"><button class="btn" onclick="cj(-1)">Paisa mila</button><button class="btn o" onclick="cj(1)">Udhar add</button></div></div>
 ${owe(ck)>0?TR`<a class="btn g" target="_blank" href="${wa(remTxt(ck))}">WhatsApp reminder</a>`:''}
 <div class="cd" style="margin-top:12px"><b>Hisaab ki history</b>${(S.lg[ck]||[]).slice().reverse().map(e=>TR`<div class="ln"><span>${esc(e.d)}<br><small>${esc(tl(e.n))}</small></span><b style="color:${e.a>0?'var(--r)':'var(--g)'}">${e.a>0?'+':'−'}${R(Math.abs(e.a))}</b></div>`).join('')||tl('<p>Koi entry nahi</p>')}</div>`;
 if(v=='rep'){const ds={};S.sales.forEach(x=>{const k=key(x);(ds[k]=ds[k]||[]).push(x)});ds[tk]=ds[tk]||[];
  const dl=Object.keys(ds).sort().reverse(),all=S.sales.reduce((a,x)=>a+x.total,0);
  h+=TR`<div class="hero"><small>AAJ · ${dtx(tk)}</small><b>${R(sale)}</b><small>${day.length} bills · sab dino ka sale ${R(all)}</small></div>
  ${pdfBar('hisaab','Din-wise hisaab ki poori PDF')}<div style="margin:14px 0 8px"><b>Din-wise sale</b> <small style="color:var(--mut)">(tap karke us din ka poora hisaab dekho)</small></div>
  ${dl.map(k=>{const L=ds[k],tot=L.reduce((a,x)=>a+x.total,0);return TR`<button class="cd cl" style="margin-bottom:8px;padding:14px 16px" onclick="od('${k}')"><div class="row"><span><b>${dtx(k)}</b>${k==tk?tl(' <span class="chip" style="padding:2px 8px;font-size:12px">Aaj</span>'):''}<br><small style="color:var(--mut)">${L.length} bills</small></span><b style="color:var(--p);font-size:18px">${R(tot)} ›</b></div></button>`}).join('')}`}
 if(v=='day'){const L=dayS(sd),tot=L.reduce((a,x)=>a+x.total,0),mix={};L.forEach(x=>Object.entries(x.p).forEach(([k,y])=>mix[k]=(mix[k]||0)+y));
  h+=TR`<button class="btn o" style="margin:0 0 12px" onclick="go('rep')">← Din-wise hisaab</button><div class="hero"><small>${dtx(sd)}</small><b>${R(tot)}</b><small>${L.length} bills</small></div>
  ${pdfBar('day','Is din ki PDF')}<div class="cd" style="margin-top:12px"><b>Payment mix</b>${Object.entries(mix).map(([k,y])=>TR`<div class="row" style="margin-top:8px"><span>${pl(k)}</span><b>${R(y)}</b></div><div class="bar" style="background:${C[k]};width:${Math.round(y/tot*100)}%"></div>`).join('')||tl('<p>Is din koi bill nahi</p>')}</div>
  ${L.slice().reverse().map(x=>TR`<div class="cd" style="margin-top:10px"><div class="row"><b>${esc(x.n)}</b><b>${R(x.total)}</b></div><small style="color:var(--mut)">${esc(x.t||'')} · ${payTxt(x.p)}</small>${x.items.map(i=>TR`<div class="ln"><span>${esc(i)}</span></div>`).join('')}</div>`).join('')}
  ${L.length?TR`<a class="btn g" target="_blank" href="${wa(TR`${S.shop} – ${dtx(sd)}\nBills: ${L.length}\nSale: ${R(tot)}\n${Object.entries(mix).map(([k,y])=>k+': '+R(y)).join('\n')}`)}">Hisaab WhatsApp pe bhejo</a>`:''}`}
 h+=TR`</section></div><nav class="bn">${nav}</nav><datalist id="cl">${kn().map(k=>TR`<option value="${esc(k)}">`).join('')}</datalist></div>`;
 $('#app').innerHTML=h;
 if(v=='pay'&&md=='UPI'&&!S.qr)drawQR();
 if(v=='bill'&&innerWidth>=1000&&$('#q'))$('#q').focus()}
Auth.start();
// date badalte hi (raat 12 baje) hisaab apne aap naye din par chala jaata hai
let curDay=ymd(new Date());
function tick(){const n=ymd(new Date());if(n==curDay)return;curDay=n;if(!Auth.ready)return;
 if(['bill','pay','done'].includes(v)){const e=$('#dt');if(e)e.textContent=dtx(n)}else draw()}
setInterval(tick,30000);document.addEventListener('visibilitychange',tick);
