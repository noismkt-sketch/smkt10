;(()=>{
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const file=location.protocol==='file:',url=new URL(location.href),params=url.searchParams
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('ss.'+k))??d}catch{return d}}
const put=(k,v)=>{try{localStorage.setItem('ss.'+k,JSON.stringify(v))}catch{}}
const prefs=get('prefs',{dark:false,color:0,en:false})
const today=()=>new Date(Date.now()+25200000).toISOString().slice(0,10)
const profile=get('profile',{stars:0,last:'',best:0,fav:[]})
if(file&&params.has('ss')){
 const a=params.get('ss').split('.')
 if(a.length===7&&a.every(x=>/^\d{1,10}$/.test(x))){
 prefs.dark=a[0]==='1';prefs.color=+a[1]%4;prefs.en=a[2]==='1'
 profile.stars=Math.max(profile.stars,+a[3]);profile.best=Math.max(profile.best,+a[4]);profile.fav=[1,2,3].filter(i=>+a[5]&(1<<i))
 if(a[6]===today().replaceAll('-',''))profile.last=today()
 }}
function sync(){
 put('profile',profile);put('prefs',prefs)
 if(file)window.syncStudy?.();if(file)all('a[href*=".html"]').forEach(a=>{
 const u=new URL(a.href);if(u.protocol!=='file:')return
 u.searchParams.set('ss',[+prefs.dark,prefs.color,+prefs.en,profile.stars,profile.best,profile.fav.reduce((s,i)=>s|(1<<i),0),profile.last.replaceAll('-','')||0].join('.'));a.href=u.href
 })
}
document.addEventListener('click',e=>{if(e.target.closest('a'))sync()},true)
const en=prefs.en,T=(th,eng)=>en?eng:th
const titles=['Safe browsing','Spot phishing','Protect passwords','Online privacy','Quiz','About us','Safety checklist','Check the news','Social safety','Cyber glossary','Resources']
const labNames=T(['ภารกิจ','แชตจำลอง','วงล้อ','จับคู่','การ์ด 3D','รายการโปรด','แชร์ / QR','ประเมิน','ตั้งค่า'],['Missions','Chat','Wheel','Match','Flashcards','Saved','Share / QR','Feedback','Settings'])
const signs=['⭐','💬','🎯','🧩','🃏','🔖','▦','📊','⚙']
const controls=()=>labNames.map((t,i)=>`<button data-plus="${i}"><span>${signs[i]}</span>${t}</button>`).join('')
document.body.insertAdjacentHTML('beforeend',`<dialog id="plus"><div class="plusTop"><button data-plus="0">✦ SafeSurf Quest</button><button id="exitPlus" aria-label="Close">×</button></div><div class="tabsPlus">${controls()}</div><div id="play"></div></dialog>`)
const modal=$('#plus'),play=$('#play')
$('#exitPlus').onclick=()=>modal.close()
$('.dock').insertAdjacentHTML('afterbegin','<button data-plus="0" aria-label="SafeSurf Quest">⭐</button><button class="nightSwitch" aria-label="Dark mode"></button>')
$('.hero').insertAdjacentHTML('beforebegin',`<div class="wrap utilities"><time></time><div><button id="language">${en?'ไทย':'EN'}</button><button class="nightSwitch"></button><button data-plus="8">⚙ ${T('ตั้งค่า','Settings')}</button><button data-plus="6">QR</button></div></div>`)
function tick(){$('.utilities time').textContent=new Intl.DateTimeFormat(en?'en-GB':'th-TH',{dateStyle:'medium',timeStyle:'medium',timeZone:'Asia/Bangkok'}).format(new Date())}
tick();setInterval(tick,1000)
function theme(){
 const root=document.documentElement
 root.classList.toggle('night',prefs.dark)
 root.style.setProperty('--accent',['#155eea','#7841db','#007d75','#bf315e'][prefs.color])
 all('.nightSwitch').forEach(b=>{b.textContent=prefs.dark?'☀':'☾';b.title=T('สลับโหมดกลางคืน','Toggle dark mode')})
 sync()
}
$('#language').onclick=()=>{prefs.en=!prefs.en;sync();const u=new URL(location.href);u.searchParams.delete('ss');location.replace(u.href)}
const questions=[
 ['เพื่อนขอ OTP ควรส่งให้ไหม','Should you share an OTP with a friend?',false,'OTP ใช้ยืนยันตัวตน เก็บไว้คนเดียว','An OTP confirms your identity. Keep it private.'],
 ['เว็บปลอมใช้ HTTPS ได้ไหม','Can a fake site use HTTPS?',true,'HTTPS ช่วยเข้ารหัส แต่ไม่ได้รับรองเจ้าของเว็บ','Encryption does not verify the seller.'],
 ['ควรใช้รหัสเดียวกันทุกเว็บไหม','Reuse one password everywhere?',false,'แยกรหัสเพื่อลดความเสียหายถ้ารั่ว','Unique passwords limit the impact of a breach.'],
 ['ควรตรวจวันที่ข่าวก่อนแชร์ไหม','Check dates before sharing?',true,'ข่าวเก่าอาจถูกแชร์เหมือนเพิ่งเกิดขึ้น','Old news can circulate as new.'],
 ['ส่งตำแหน่งบ้านให้คนในเกมได้ไหม','Share your address with a stranger in a game?',false,'อย่าบอกที่อยู่กับคนแปลกหน้า','Keep your location private.'],
 ['ควรออกจากบัญชีเมื่อใช้เครื่องส่วนรวมเสร็จไหม','Sign out on shared computers?',true,'ป้องกันคนถัดไปเข้าบัญชี','Protect your account from the next user.']
]
const shuffle=list=>{const a=[...list];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const action=(t,k)=>`<button class="goPlus" data-plus="${k}">${t}</button>`
function status(){
 const stars=profile.stars,level=stars>=7?2:stars>=3?1:0
 return `<div class="rank"><strong>${T(['มือใหม่','นักป้องกัน','ผู้พิทักษ์ไซเบอร์'],['Rookie','Defender','Cyber guardian'])[level]}</strong>　⭐ ${stars}<progress max="7" value="${Math.min(7,stars)}"></progress>${T('เลื่อนระดับที่ 3 และ 7 ดาว','Level up at 3 and 7 stars')} · ${T('สถิติวงล้อ','Wheel best')} ${profile.best}/6</div>`
}
function award(){
 if(profile.last===today())return ''
 profile.last=today();profile.stars++;sync()
 return '<p role="status">⭐ +1 '+T('สำเร็จภารกิจวันนี้แล้ว','Daily mission complete')+'</p>'
}
function mission(){
 play.innerHTML=status()+'<h3>'+T('ภารกิจประจำวัน','Daily mission')+'</h3><p>'+ (profile.last===today()?T('ได้รับดาววันนี้แล้ว กลับมาเก็บเพิ่มพรุ่งนี้','Star collected. Come back tomorrow.'):T('เล่นแชตให้จบ จับคู่ครบ หรือหมุนวงล้อแล้วตอบถูก 1 ข้อ รับวันละ 1 ดาว ตามเวลาไทย','Finish a chat, complete the matching game or answer a wheel question correctly. One star per Bangkok day.'))+'</p><div class="questTiles">'+controls().split('</button>').slice(1,5).join('</button>')+'</button></div>'
}
function chat(){
 const scenes=[
 ['ยินดีด้วย! ได้ไอเทมหายาก รีบกดลิงก์ใน 5 นาที','Rare item won! Click my link within 5 minutes.','ขอตรวจในเกมเองก่อน','I’ll check the official game.','กดรับทันที','Claim now','ข้อความเร่งให้รีบทำอาจเป็นกลลวง','Urgency can be a trick.'],
 ['งั้นขอ OTP เดี๋ยวรับให้เอง','Send your OTP so I can claim it for you.','ไม่ส่งรหัสให้ใคร','I keep my code private.','ส่งรหัสให้','Send the code.','คนอื่นอาจใช้รหัสนี้เข้าบัญชีของเรา','A code can give someone access to your account.'],
 ['ห้ามบอกผู้ปกครองนะ ไม่งั้นจะปิดบัญชี','Tell no one or I’ll close your account.','หยุดคุย รายงาน และบอกผู้ใหญ่','Report, stop replying and tell a trusted adult.','ทำตามเพราะกลัว','Do what they ask.','คำขู่และการขอให้ปิดเป็นความลับเป็นสัญญาณเตือน','Threats and secrecy are warning signs.']]
 let n=0
 function show(){
 const a=scenes[n],j=+en
 play.innerHTML=`<b>${T('แชตจำลอง · ผู้ส่งไม่รู้จัก','Simulation · Unknown sender')} ${n+1}/3</b><p class="bubble">${a[j]}</p><div id="answers"></div><div role="status"></div>`
 shuffle([2,4]).forEach(k=>{const b=document.createElement('button');b.textContent=a[k+j];$('#answers').append(b)
 b.onclick=()=>{play.lastChild.textContent=(k===2?'✓ ':T('ลองอีกครั้ง · ','Try again · '))+a[6+j]
 if(k===4){b.disabled=true;return}
 $('#answers').replaceChildren();n++
 if(n===3)play.lastChild.insertAdjacentHTML('beforeend',award()+action(T('จบกิจกรรม','Finish'),0))
 else{const next=document.createElement('button');next.textContent=T('ข้อความถัดไป →','Next →');next.onclick=show;play.append(next)}
 }})
 }show()
}
function wheel(){
 let remaining=shuffle([0,1,2,3,4,5]),score=0,angle=0
 play.innerHTML=`<div class="spinner"><div class="disc">${questions.map((_,i)=>`<span style="transform:rotate(${i*60+30}deg) translateY(-77px)">${i+1}</span>`).join('')}</div></div><div id="round"></div>`
 const round=$('#round'),disc=$('.disc')
 function spin(){
 round.innerHTML='<button class="goPlus">'+T('หมุนวงล้อ','Spin')+' · '+score+'/6</button>'
 round.firstChild.onclick=()=>{
 const i=remaining.pop(),q=questions[i];round.firstChild.disabled=true
 angle+=1080+(360-(angle+i*60+30)%360)%360;disc.style.transform='rotate('+angle+'deg)'
 setTimeout(()=>{
 if(!round.isConnected)return
 round.innerHTML='<h3>'+q[+en]+'</h3><button>'+T('ใช่','Yes')+'</button><button>'+T('ไม่ใช่','No')+'</button>'
 round.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{
 const ok=(j===0)===q[2];if(ok)score++
 profile.best=Math.max(score,profile.best);sync()
 round.innerHTML='<p>'+(ok?'✓ ':'✗ ')+q[3+(+en)]+'</p>'+(ok?award():'')+'<b>'+score+'/6</b> '
 if(!remaining.length)round.innerHTML+=action(T('เล่นใหม่','Replay'),2)
 else{const next=document.createElement('button');next.textContent=T('ถัดไป','Next');next.onclick=spin;round.append(next)}
 })
 },matchMedia('(prefers-reduced-motion: reduce)').matches?10:1550)
 }
 }spin()
}
function match(){
 const pairs=[['🔑',T('รหัสผ่าน','Password')],['📧',T('อีเมล','Email')],['🌐',T('เว็บไซต์','Website')],['📍',T('ตำแหน่ง','Location')],['🛡️',T('การป้องกัน','Protection')],['📷',T('กล้อง','Camera')]]
 play.innerHTML='<p>'+T('เลือกภาพและคำที่ตรงกัน','Match each icon with its meaning')+'</p><div class="pairs"></div><output></output>'
 let first=null,count=0
 shuffle(pairs.flatMap((a,i)=>a.map(t=>[t,i]))).forEach(([t,i])=>{
 const b=document.createElement('button');b.textContent=t;b.dataset.pair=i;$('.pairs').append(b)
 b.onclick=()=>{
 if(!first){first=b;b.classList.add('chosen');return}
 first.classList.remove('chosen')
 if(first!==b&&first.dataset.pair===b.dataset.pair){b.disabled=first.disabled=true;count++}
 first=null;play.lastChild.innerHTML=count+'/6 '+(count===6?award()+action(T('เล่นใหม่','Replay'),3):'')
 }
 })
}
function flip(){
 let n=0
 function draw(){
 const q=questions[n]
 play.innerHTML=`<b>${n+1}/6 · ${T('แตะเพื่อพลิก','Tap to flip')}</b><button class="flipPlus"><span>${q[+en]}</span><span>${q[3+(+en)]}</span></button><button>${T('ใบถัดไป','Next card')} →</button>`
 $('.flipPlus').onclick=e=>e.currentTarget.classList.toggle('turned')
 play.lastChild.onclick=()=>{n=(n+1)%6;draw()}
 }draw()
}
function favorites(){
 play.innerHTML='<h3>'+T('บันทึกบทเรียน','Save lessons')+'</h3>'
 for(let i=1;i<=3;i++){
 const line=document.createElement('div');line.className='favLine'
 const on=profile.fav.includes(i)
 line.innerHTML=`<a href="${link(i)}">${en?titles[i]:names[i]} →</a><button>${on?'★ '+T('บันทึกแล้ว','Saved'):'☆ '+T('บันทึก','Save')}</button>`
 line.lastChild.onclick=()=>{profile.fav=on?profile.fav.filter(x=>x!==i):[...profile.fav,i];favorites();sync()}
 play.append(line)
 }
}
function share(){
 play.innerHTML='<p>'+T('ใช้ลิงก์ที่มือถือเปิดได้ เลือกหน้าที่ต้องการแล้วสแกน QR','Use an address reachable from your phone.')+'</p><input type="url" placeholder="https://…" aria-label="URL"><button>QR Code</button><div class="qrOutput"></div>'
 const input=play.querySelector('input'),out=play.lastChild
 function make(){
 try{const u=new URL(input.value)
 if(!['http:','https:'].includes(u.protocol)||['localhost','127.0.0.1','[::1]'].includes(u.hostname)||u.username||u.password)throw Error()
 const qr=qrcode(0,'M');qr.addData(u.href);qr.make()
 out.innerHTML=qr.createSvgTag(4,16);const label=document.createElement('small');label.textContent=u.hostname;out.append(label)
 }catch{out.textContent=T('กรอก URL ออนไลน์หรือ IP ของเว็บในเครือข่ายก่อน','Enter a published or LAN URL.')}
 }
 if(!file)input.value=location.origin+location.pathname
 input.oninput=()=>out.replaceChildren()
 play.querySelector('button').onclick=make;make()
}
async function feedback(){
 const holder=document.createElement('div');play.append(holder)
 let counts=get('votes',[0,0,0,0,0]),shared=false
 holder.textContent=T('กำลังโหลด…','Loading…')
 if(!file)try{const data=await (await fetch('ratings.json',{cache:'no-store',signal:AbortSignal.timeout(3000)})).json();if(data.counts?.length===5){counts=data.counts;shared=true}}catch{}
 function render(note=''){
 const total=counts.reduce((a,b)=>a+b,0)
 holder.innerHTML=`<h3>${T('พึงพอใจกับเว็บไซต์แค่ไหน','How was your experience?')}</h3><small>${shared?T('รวมทุกเครื่องบนเซิร์ฟเวอร์','Server totals'):T('ข้อมูลบนเบราว์เซอร์นี้','This browser only')}</small><div class="votes">${counts.map((_,i)=>'<button>'+ (i+1)+' ★</button>').join('')}</div><div role="status">${note}</div><b>${total?(counts.reduce((n,x,i)=>n+x*(i+1),0)/total).toFixed(1):'–'} / 5 · ${total} ${T('คำตอบ','responses')}</b>${[5,4,3,2,1].map(n=>`<div class="voteBar">${n} ★ <progress value="${counts[n-1]}" max="${total||1}"></progress> ${counts[n-1]}</div>`).join('')}`
 holder.querySelectorAll('button').forEach((b,i)=>b.onclick=async()=>{
 holder.querySelectorAll('button').forEach(x=>x.disabled=true)
 if(shared)try{counts=(await (await fetch('ratings.json',{method:'POST',headers:{'X-SafeSurf':String(i+1)},signal:AbortSignal.timeout(4000)})).json()).counts}catch{render(T('ส่งไม่ได้ ลองใหม่','Could not submit'));return}
 else{counts[i]++;put('votes',counts)}
 render(T('ขอบคุณสำหรับความคิดเห็น','Thank you for your feedback'));holder.querySelectorAll('button').forEach(x=>x.disabled=true)
 })
 }render()
}
function settings(){
 play.innerHTML=`<h3>${T('เลือกสีธีม','Accent colour')}</h3><div class="swatches"></div><button class="nightSwitch"></button><button id="printer">${T('พิมพ์ / บันทึก PDF','Print / Save PDF')}</button><button id="voiceBtn">🎙 ${T('ค้นหาด้วยเสียง','Voice search')}</button><p>${T('การค้นหาด้วยเสียงต้องอนุญาตไมโครโฟน เบราว์เซอร์อาจส่งเสียงไปประมวลผลออนไลน์','Voice search requires microphone access and may use an online speech service.')}</p><output></output>`
 T(['น้ำเงิน','ม่วง','เขียว','ชมพู'],['Blue','Purple','Teal','Rose']).forEach((t,i)=>{
 const b=document.createElement('button');b.textContent=t;b.style.borderBottom='5px solid '+['#155eea','#7841db','#007d75','#bf315e'][i];b.onclick=()=>{prefs.color=i;theme()};$('.swatches').append(b)
 });theme()
 $('#printer').onclick=()=>{modal.close();window.print()}
 $('#voiceBtn').onclick=()=>{
 const Speech=window.SpeechRecognition||window.webkitSpeechRecognition
 const fallback=()=>{play.lastChild.innerHTML=T('ใช้เสียงไม่ได้ ลองค้นหาด้วยข้อความ ','Voice unavailable. ')+'<button id="typeSearch">'+T('พิมพ์ค้นหา','Type search')+'</button>';$('#typeSearch').onclick=()=>search('')}
 function search(t){modal.close();$('.dock [data-lab="5"]').click();const input=$('#pane input');input.value=t;input.dispatchEvent(new Event('input'))}
 if(!Speech)return fallback()
 const rec=new Speech();rec.lang=en?'en-US':'th-TH';play.lastChild.textContent=T('กำลังฟัง…','Listening…')
 rec.onresult=e=>{if($('#voiceBtn')&&modal.open)search(e.results[0][0].transcript)}
 rec.onerror=()=>{if($('#voiceBtn')&&modal.open)fallback()}
 modal.addEventListener('close',()=>rec.abort(),{once:true})
 try{rec.start()}catch{fallback()}
 }
}
function open(i){
 if(!modal.open)modal.showModal()
 play.replaceChildren()
 all('.tabsPlus button').forEach((b,k)=>b.setAttribute('aria-pressed',i===k))
 ;[mission,chat,wheel,match,flip,favorites,share,feedback,settings][i]()
 modal.scrollTop=0;sync()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-plus]')
 if(b)open(+b.dataset.plus)
 if(e.target.closest('.nightSwitch')){prefs.dark=!prefs.dark;theme()}
})
if(p<4&&p>0)article.insertAdjacentHTML('afterbegin','<button class="saveTop" data-plus="5">🔖 '+T('บันทึกบทเรียน','Save lesson')+'</button>')
if(!p)$('.launch').insertAdjacentHTML('afterend',`<div class="questHome"><div><small>SAFESURF　/　QUEST</small><h2>${T('สนามฝึกผู้พิทักษ์ไซเบอร์','Cyber guardian training')}</h2></div><div class="questTiles">${controls().split('</button>').slice(0,5).join('</button>')}</button></div></div>`)
$('.quick').insertAdjacentHTML('beforeend',action(T('ประเมินเว็บไซต์','Feedback'),7))
theme()
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const io=new IntersectionObserver(list=>list.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:.35,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:550,easing:'ease-out'});io.unobserve(e.target)}}))
 all('.guide,.hub,.questHome,.row,.visits,.portal').forEach(e=>io.observe(e))
 if(matchMedia('(hover:hover)').matches)all('.cards a,.questTiles button,.topic').forEach(b=>{
 b.onpointermove=e=>{const r=b.getBoundingClientRect();b.style.transform='perspective(650px) rotateX('+((.5-(e.clientY-r.top)/r.height)*10)+'deg) rotateY('+(((e.clientX-r.left)/r.width-.5)*12)+'deg)'}
 b.onpointerleave=()=>b.style.transform=''
 })
}
if(en)english()
function english(){
 document.documentElement.lang='en';document.title=titles[p]+' | SafeSurf'
 const labels=['Home','Lessons ﹀','Explore ﹀','Quiz','About','Resources ﹀']
 all('header nav>a,header nav>details>summary').forEach((x,i)=>x.textContent=labels[i])
 all('a').forEach(a=>{const i=pages.findIndex(k=>a.pathname.endsWith('/'+k+'.html'));if(i>=0&&!a.children.length)a.textContent=a.hash?'References':titles[i]})
 $('.bar .btn').textContent='Learn →';$('.hero strong').textContent='SafeSurf Academy';$('.hero h1').textContent=titles[p]
 const summary=['Learn to spot scams, protect accounts and share with care.','Pause before opening surprise links or attachments.','Keep each account protected with a different password.','Choose who can see your information.','Pass with 9 correct answers out of 12.','A student project by Wat Samakkhitham School.','Check your everyday habits.','Find the source before sharing a story.','Know when to stop a conversation and ask for help.','Explore common online safety terms.','Explore trusted learning resources.']
 $('.hero p').textContent=summary[p]
 const content=[
 ['Pause before clicking','Who sent this? What do they want? Verify requests through a separate channel, especially when someone pressures you to act quickly.','Already clicked?','Close the page. Tell a trusted adult what happened. If you entered a password, change it from a trusted device.'],
 ['Look past the logo','A familiar logo or a friend’s photo can be copied. Contact the sender through a known number before opening a prize link.','Read the address','In school.example.fake.test the site belongs under fake.test. HTTPS encrypts traffic but does not guarantee an honest owner.','After a mistake','Do not open downloaded files. Ask an adult for help. Change exposed passwords on a trusted device and sign out of unfamiliar sessions.'],
 ['Choose a long passphrase','Combine unrelated words. Avoid names, birthdays and common phrases. Never use a real password in a classroom exercise.','Keep passwords unique','A password manager can create and store different passwords for every service. Protect your email first because it can reset other accounts.','Add a second factor','Enable two-step verification. Never share one-time codes. Reject unexpected sign-in requests and review recovery information.'],
 ['Review the background','Remove school IDs, shipping labels and street signs from photos. Ask friends before sharing their pictures.','Limit the audience','Even friends can take screenshots. Avoid posting daily routes or live locations.','Review permissions','Block unnecessary access to location, camera and microphone. On shared devices, sign out and remove personal downloads.'],
 [],['Our goal','Help students recognise scams, protect accounts and practise safer decisions.'],
 [],['Check dates','An old school closure notice may be shared as new. Ask your teacher and check the school announcement.','Check the evidence','Look for the original photo, place and date. Read survey sample sizes before trusting percentages.'],
 ['Unknown messages','Verify friend requests separately. Never share an address or arrange a secret meeting.','Bullying','Do not repost hurtful content. Save the account name and time, report the incident and tell a trusted adult.'],
 ['Phishing','A fake message designed to steal information.','OTP','A one-time password. Never forward it.','HTTPS','Encrypted browsing. Check the address too.','Malware','Software that can harm devices or steal data.','Digital footprint','Traces left by posts, comments and online activity.'],[]]
  window.ssEnglishSearch=(panel,bot,save)=>{
 panel.innerHTML='<p>'+(bot?'SafeBot · Ask about passwords, privacy or phishing.':'Search lessons and pages')+'</p><input type="search" placeholder="Search" aria-label="Search"><div></div>'
 const input=panel.querySelector('input')
 input.oninput=()=>{
 const words=input.value.toLowerCase().match(/[a-z0-9]+/g)?.filter(w=>!['the','how','what','can','do','my','is','to','a','i','should','of','and'].includes(w))||[]
 panel.lastChild.replaceChildren()
 const list=titles.map((t,i)=>[i,[t,summary[i],...content[i]].join(' · ')]).filter(([,t])=>words.some(w=>t.toLowerCase().includes(w)))
 list.forEach(([i,t])=>{const a=document.createElement('a');a.href=link(i);a.textContent=bot?t:titles[i];panel.lastChild.append(a)})
 if(!list.length)panel.lastChild.textContent='Try a keyword like password or privacy.'
 save()
 };input.focus()
 }
 all('.topic').forEach(a=>{const i=pages.findIndex(k=>a.pathname.endsWith('/'+k+'.html'));if(i>=0)a.innerHTML=icon(3+i)+' '+titles[i]})
 all('.footGrid h3').forEach((h,i)=>h.textContent=['Explore','Lessons','Contact'][i])
 $('.identity p').textContent='Safe browsing'
 $('.footBase a').innerHTML='Back to top '+icon(6)
 all('.sources a.source').forEach((a,i)=>a.textContent=['ETDA ↗','Anti-Fake News Center ↗','Be Internet Awesome ↗'][i])
 all('#tools button').forEach((b,i)=>b.textContent=['Progress','Fake sites','True or false','Passwords','SafeBot','Search','Reader','Certificate'][i])
 const copy=content[p].map((t,i)=>i%2?'<p>'+t+'</p>':'<h3>'+t+'</h3>').join('')
 if(!p){
 $('.welcome')?.remove();$('.hero .btn').textContent='Start learning';$('.hero .ghost').textContent='Quiz'
 $('.launch').textContent='SafeSurf Lab · Games and awards'
 $('.guide').innerHTML=copy
 let x=$('.guide').nextSibling;while(x&&x!==$('.visits')){const next=x.nextSibling;x.remove();x=next}
 all('.cards a').forEach((a,i)=>a.innerHTML=icon(i+1)+' '+titles[i+1])
 all('.topic').forEach((a,i)=>a.innerHTML=icon(9+i%4)+' '+titles[6+i%4])
 $('.hub h2').textContent='Explore more';$('.cards').previousElementSibling.textContent='Lessons'
 $('.portalHead').innerHTML='<a href="resources.html">Learning resources →</a>'
 all('.portalGrid a').forEach((a,i)=>a.innerHTML=icon(resources[i][3])+' '+['ETDA','Fact check','Internet Awesome','Google Account','Chrome','FTC'][i])
 }else if(p<4){
 const end=$('.finish'),fav=$('.saveTop')
 article.innerHTML=copy;article.prepend(fav);article.append(end)
 end.textContent=end.disabled?'Completed':'Mark complete'
 article.insertAdjacentHTML('beforeend',' <a class="btn" href="'+link(p+1)+'">Next →</a>')
 }else if(p===4){article.querySelector("p").textContent=summary[4];window.englishQuiz()}else if(p===5)article.insertAdjacentHTML('afterbegin',copy)
 else if(p===6){all('.tool label').forEach((l,i)=>l.lastChild.textContent=['Unique passwords','Two-step verification','Current recovery details','Check web addresses','Review photos before posting','Sign out on shared computers'][i]);$('.tool h2').textContent='My habits';$('.tool p').textContent='Tick each habit you practise.';$('.tool button').textContent='Reset'}
 else if(p>=7&&p<=9)article.innerHTML=copy
 else if(p===10)article.innerHTML=resources.map((r,i)=>'<a class="source" target="_blank" rel="noopener noreferrer" href="'+r[2]+'">'+['ETDA','Anti-Fake News Center','Be Internet Awesome','Google Account security','Chrome permissions','FTC phishing guide'][i]+' ↗</a>').join('')
 sync()
}
})()


