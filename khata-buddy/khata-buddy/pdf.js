// ===== Khata Buddy – PDF download / share =====
// PDF canvas par draw hoti hai (page image ki tarah), isliye Hindi naam aur ₹ sahi dikhte hain.
// jsPDF library internet (CDN) se aati hai: index.html me script tag dekho.
const PF='"Segoe UI",Roboto,"Noto Sans Devanagari","Noto Sans",Mangal,system-ui,Arial,sans-serif';

function pdfWrap(cx,t,w){const out=[];
 String(t).split('\n').forEach(par=>{let ln='';
  par.split(' ').forEach(wd=>{
   while(cx.measureText(wd).width>w&&wd.length>1){let k=wd.length-1;while(k>1&&cx.measureText(wd.slice(0,k)).width>w)k--;if(ln){out.push(ln);ln=''}out.push(wd.slice(0,k));wd=wd.slice(k)}
   const tr=ln?ln+' '+wd:wd;if(!ln||cx.measureText(tr).width<=w)ln=tr;else{out.push(ln);ln=wd}});
  out.push(ln)});
 return out}

// meta={shop,title,sub,stats:[{l,v,c}]}  secs=[{title,cols:[{h,w,a}],rows:[[cell]],total:[cell]}]  (cell = text ya {t,c,b})
function buildPdf(meta,secs){
 const W=794,H=1123,M=40,K=1.5,CW=W-2*M,pages=[];let cx,y,pn=0;
 const txt=(t,x,yy,o={})=>{cx.font=TR`${o.b?700:400} ${o.s||13}px ${PF}`;cx.fillStyle=o.c||'#1e1b4b';cx.textAlign=o.a||'left';cx.fillText(t,x,yy)};
 const newPage=()=>{const cv=document.createElement('canvas');cv.width=W*K;cv.height=H*K;cx=cv.getContext('2d');cx.scale(K,K);
  cx.fillStyle='#fff';cx.fillRect(0,0,W,H);pages.push(cv);pn++;
  const hh=pn==1?100:46;cx.fillStyle=meta.col||'#4f46e5';cx.fillRect(0,0,W,hh);
  if(pn==1){txt(meta.shop,M,42,{b:1,s:26,c:'#fff'});txt(tl(meta.title),M,68,{b:1,s:16,c:'#e0e7ff'});txt(meta.sub||'',M,88,{s:12,c:'#c7d2fe'})}
  else txt(meta.shop+' · '+meta.title,M,30,{b:1,s:14,c:'#fff'});
  y=hh+26};
 newPage();
 if(meta.stats&&meta.stats.length){const n=meta.stats.length,g=12,bw=(CW-g*(n-1))/n;
  meta.stats.forEach((s,i)=>{const x=M+i*(bw+g);cx.fillStyle='#f5f6fb';cx.fillRect(x,y,bw,60);cx.fillStyle=s.c||'#4f46e5';cx.fillRect(x,y,4,60);
   txt(tl(s.l),x+14,y+22,{s:11,c:'#6b7280'});
   let fs=19;cx.font=TR`700 ${fs}px ${PF}`;while(fs>10&&cx.measureText(String(s.v)).width>bw-24){fs--;cx.font=TR`700 ${fs}px ${PF}`}
   txt(String(s.v),x+14,y+46,{b:1,s:fs,c:s.c||'#1e1b4b'})});
  y+=84}
 secs.forEach(sec=>{
  const ws=sec.cols.map(c=>c.w*CW),xs=[];let ax=M;ws.forEach(w=>{xs.push(ax);ax+=w});
  const X=(k)=>sec.cols[k].a=='r'?xs[k]+ws[k]-8:xs[k]+8,AL=k=>sec.cols[k].a=='r'?'right':'left';
  const head=()=>{cx.fillStyle='#eef2ff';cx.fillRect(M,y,CW,28);sec.cols.forEach((c,k)=>txt(tl(c.h),X(k),y+19,{b:1,s:12,c:'#4f46e5',a:AL(k)}));y+=28};
  if(sec.title){if(y+28+28+40>H-56)newPage();txt(tl(sec.title),M,y+14,{b:1,s:16});y+=28}
  head();
  const row=(r,tot,i)=>{cx.font=TR`${tot?700:400} 13px ${PF}`;
   const ls=r.map((c,k)=>pdfWrap(cx,typeof c=='object'?c.t:c,ws[k]-16)),rh=Math.max(...ls.map(a=>a.length))*17+12;
   if(y+rh>H-56){newPage();head()}
   if(tot){cx.fillStyle='#e0e7ff';cx.fillRect(M,y,CW,rh)}else if(i%2){cx.fillStyle='#fafbff';cx.fillRect(M,y,CW,rh)}
   ls.forEach((a,k)=>{const o=typeof r[k]=='object'?r[k]:{};a.forEach((ln,j)=>txt(ln,X(k),y+18+j*17,{b:tot||o.b,c:o.c,a:AL(k)}))});
   cx.fillStyle='#e5e7eb';cx.fillRect(M,y+rh-1,CW,1);y+=rh};
  sec.rows.forEach((r,i)=>row(r,0,i));
  if(sec.total)row(sec.total.map(c=>typeof c=='string'?tl(c):c),1,0);
  if(!sec.rows.length){txt(tl('Koi entry nahi'),M+8,y+20,{c:'#6b7280'});y+=34}
  y+=24});
 pages.forEach((cv,i)=>{cx=cv.getContext('2d');cx.fillStyle='#e5e7eb';cx.fillRect(M,H-40,CW,1);
  txt(tl('Khata Buddy se banaya gaya · ')+new Date().toLocaleString(LOC()),M,H-20,{s:10,c:'#6b7280'});
  txt(TR`Page ${i+1} / ${pages.length}`,W-M,H-20,{s:10,c:'#6b7280',a:'right'})});
 const J=(typeof jspdf!='undefined'&&jspdf.jsPDF)||(typeof JSPDF!='undefined'&&JSPDF);if(!J)throw new Error('nolib');
 const doc=new J({unit:'pt',format:'a4',compress:true});
 pages.forEach((cv,i)=>{if(i)doc.addPage();doc.addImage(cv.toDataURL('image/jpeg',.82),'JPEG',0,0,595.28,841.89)});
 return doc}

// ----- kis cheez ki PDF banani hai -----
function pdfData(kind){
 const tk=ymd(new Date()),RED='#ef4444',GRN='#10b981';
 const mixOf=L=>{const m={};L.forEach(x=>Object.entries(x.p).forEach(([k,y])=>m[k]=(m[k]||0)+y));return m};
 const sum=L=>L.reduce((a,x)=>a+x.total,0);
 if(kind=='udhar'||kind=='cust'){
  const ks=kind=='cust'?[ck]:Object.keys(S.ud).filter(k=>S.ud[k]>0).sort((a,b)=>S.ud[b]-S.ud[a]),tot=ks.reduce((a,k)=>a+owe(k),0);
  const last=k=>{const L=S.lg[k]||[];return L.length?L[L.length-1].d:'-'};
  const secs=[];
  if(kind=='udhar')secs.push({title:'Udhar summary',cols:[{h:'#',w:.07},{h:'Customer',w:.43},{h:'Baaki udhar',w:.26,a:'r'},{h:'Aakhri entry',w:.24}],
   rows:ks.map((k,i)=>[String(i+1),k,{t:R(owe(k)),c:RED,b:1},last(k)]),total:['','Kul udhar baaki',R(tot),'']});
  ks.forEach(k=>{if(kind=='cust'||(S.lg[k]||[]).length)secs.push({title:TR`${k}  (baaki ${R(owe(k))})`,cols:[{h:'Taareekh',w:.18},{h:'Detail',w:.57},{h:'Amount',w:.25,a:'r'}],
   rows:(S.lg[k]||[]).map(e=>[e.d,tl(e.n),{t:(e.a>0?'+ ':'− ')+R(Math.abs(e.a)),c:e.a>0?RED:GRN,b:1}])})});
  return{fn:kind=='cust'?TR`KhataBuddy-Udhar-${ck.replace(/[^\w\u0900-\u097F]+/g,'_')}.pdf`:TR`KhataBuddy-Udhar-${tk}.pdf`,secs,
   meta:{shop:S.shop,title:kind=='cust'?TR`Udhar hisaab – ${ck}`:'Udhar Khata – Poori Report',sub:dtx(tk),
    stats:kind=='cust'?[{l:'Baaki udhar',v:R(tot),c:RED},{l:'Entries',v:(S.lg[ck]||[]).length}]
     :[{l:'Kul udhar baaki',v:R(tot),c:RED},{l:'Customers',v:ks.length},{l:'Sabse zyada baaki',v:ks[0]?TR`${ks[0]} · ${R(owe(ks[0]))}`:'-'}]}}}
 if(kind=='hisaab'){
  const ds={};S.sales.forEach(x=>(ds[key(x)]=ds[key(x)]||[]).push(x));const dl=Object.keys(ds).sort().reverse();
  const all=S.sales,m=mixOf(all),best=dl.slice().sort((a,b)=>sum(ds[b])-sum(ds[a]))[0];
  return{fn:TR`KhataBuddy-Hisaab-${tk}.pdf`,
   meta:{shop:S.shop,title:'Din-wise Hisaab – Poori Report',sub:TR`${dl.length} din ka hisaab · ${dtx(tk)} tak`,
    stats:[{l:'Kul sale',v:R(sum(all)),c:'#4f46e5'},{l:'Kul bills',v:all.length},{l:'Din',v:dl.length},{l:'Sabse achha din',v:best?TR`${dtx(best).split(',')[1].trim()} · ${R(sum(ds[best]))}`:'-'}]},
   secs:[{title:'Din-wise sale',cols:[{h:'Taareekh',w:.3},{h:'Bills',w:.08,a:'r'},{h:'Sale',w:.16,a:'r'},{h:'UPI',w:.115,a:'r'},{h:'Cash',w:.115,a:'r'},{h:'Card',w:.115,a:'r'},{h:'Udhar',w:.115,a:'r'}],
    rows:dl.map(k=>{const L=ds[k],q=mixOf(L);return[dtx(k),String(L.length),{t:R(sum(L)),b:1},R(q.UPI||0),R(q.Cash||0),R(q.Card||0),R(q.Udhar||0)]}),
    total:['Kul',String(all.length),R(sum(all)),R(m.UPI||0),R(m.Cash||0),R(m.Card||0),R(m.Udhar||0)]}]}}
 if(kind=='bill'){
  const L=sit(last),qty=L.reduce((a,i)=>a+i.q,0),st=last.p.Udhar?(Object.keys(last.p).length>1?'PARTIAL':'UDHAR'):'PAID';
  return{fn:TR`KhataBuddy-Bill-${String(last.no||0).padStart(4,'0')}.pdf`,
   meta:{shop:S.shop,col:S.bcol,title:TR`Bill ${bno(last)}`,sub:[last.k?dtx(last.k):'',last.t,S.addr,S.ph?'Ph: '+S.ph:'',S.gst?'GSTIN: '+S.gst:''].filter(Boolean).join(' · '),
    stats:[{l:'Bill total',v:R(last.total),c:S.bcol||'#4f46e5'},{l:'Status',v:tl(st),c:st=='PAID'?'#059669':'#dc2626'},{l:'Customer',v:last.n=='Customer'?'-':last.n}]},
   secs:[{title:'Items',cols:[{h:'Item',w:.46},{h:'Qty',w:.12,a:'r'},{h:'Rate',w:.2,a:'r'},{h:'Amount',w:.22,a:'r'}],
    rows:L.map(i=>[i.n,String(i.q),R(i.q?i.a/i.q:0),R(i.a)]),total:['Bill total',String(qty),'',R(last.total)]},
    {title:'Payment',cols:[{h:'Detail',w:.6},{h:'Amount',w:.4,a:'r'}],
     rows:[...Object.entries(last.p).map(([k,y])=>[pl(k),R(y)]),...(last.cr>0?[[tl('Cash received'),R(last.cr)],[tl('Wapas diya'),R(Math.max(0,last.cr-last.total))]]:[]),...(last.after>0?[[tl('Purana udhar'),R(last.prev)],[{t:tl('Kul udhar baaki'),b:1,c:'#ef4444'},{t:R(last.after),b:1,c:'#ef4444'}]]:[])]}]}}
 if(kind=='day'){
  const L=dayS(sd),m=mixOf(L);
  return{fn:TR`KhataBuddy-Din-${sd}.pdf`,
   meta:{shop:S.shop,title:TR`Din ka hisaab – ${dtx(sd)}`,sub:TR`${L.length} bills`,stats:[{l:'Kul sale',v:R(sum(L)),c:'#4f46e5'},{l:'Bills',v:L.length},{l:'Udhar diya',v:R(m.Udhar||0),c:RED}]},
   secs:[{title:'Payment mix',cols:[{h:'Payment',w:.5},{h:'Amount',w:.5,a:'r'}],rows:Object.entries(m).map(([k,y])=>[pl(k),R(y)]),total:['Kul',R(sum(L))]},
    {title:'Saare bills',cols:[{h:'Time',w:.1},{h:'Customer',w:.19},{h:'Items',w:.41},{h:'Payment',w:.15},{h:'Total',w:.15,a:'r'}],
     rows:L.map(x=>[x.t||'-',x.n,x.items.join('\n'),Object.entries(x.p).map(([k,y])=>pl(k)+' '+R(y)).join('\n'),{t:R(x.total),b:1}])}]}}}

function toast(m){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}
 t.textContent=tl(m);t.className='show';clearTimeout(toast.t);toast.t=setTimeout(()=>{t.className=''},4000)}

async function pdfAct(kind,mode){
 try{toast('PDF ban rahi hai...');
  const d=pdfData(kind),doc=buildPdf(d.meta,d.secs),blob=doc.output('blob');
  let file=null;try{file=new File([blob],d.fn,{type:'application/pdf'})}catch(e){}
  if(mode=='sh'&&file&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:d.meta.title});toast('Share ho gaya ✅');return}
  const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=d.fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);
  toast(mode=='sh'?'Is device par seedha share nahi ho sakta. PDF download ho gayi hai, use WhatsApp me attach karke bhejo.':'PDF download ho gayi ✅')
 }catch(e){if(e&&e.name=='AbortError'){toast('Share cancel hua');return}
  toast(e&&e.message=='nolib'?'PDF library load nahi hui. Internet chalu karke dobara try karo.':'PDF banane me dikkat aayi. Dobara try karo.')}}
