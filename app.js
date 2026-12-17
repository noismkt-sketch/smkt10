const extra=[[],[
['ฟิชชิงคืออะไร','ฟิชชิงคือการปลอมตัวเป็นคนหรือหน่วยงานที่เราไว้ใจ เพื่อหลอกให้เปิดเผยข้อมูลหรือเปิดไฟล์อันตราย คนร้ายอาจใช้โลโก้โรงเรียน รูปเพื่อน หรือแม้แต่บัญชีจริงที่ถูกยึดไปแล้ว'],
['อ่านชื่อเว็บให้เป็น','ลองดู https://school.example.fake.test/login ส่วนหลัง https:// จนถึงเครื่องหมาย / ตัวถัดไปคือชื่อโฮสต์ ในตัวอย่างนี้ชื่อที่ลงท้ายคือ fake.test คำว่า school.example ที่อยู่ข้างหน้าจึงไม่ได้พาไปเว็บโรงเรียน ชื่อทั้งหมดนี้เป็นตัวอย่างสมมติ'],
['แยกการเข้ารหัสออกจากความน่าเชื่อถือ','HTTPS ช่วยป้องกันคนอื่นอ่านข้อมูลระหว่างเครื่องเรากับเว็บ แต่ผู้สร้างเว็บปลอมก็ใช้ HTTPS ได้เช่นกัน ก่อนพิมพ์รหัส ให้ตรวจชื่อเว็บทุกครั้ง แม้หน้าเข้าสู่ระบบจะเหมือนของจริง'],
['สแกน QR อย่างระวัง','ถ้าเห็นสติกเกอร์รับของรางวัลติดทับโปสเตอร์โรงเรียน ให้ถามครูก่อนสแกน หากกล้องแสดงตัวอย่างลิงก์ ให้อ่านชื่อเว็บก่อนแตะเปิด ลิงก์ย่อที่บอกปลายทางไม่ได้ควรตรวจสอบกับผู้จัดกิจกรรมก่อน'],
['รับมือไฟล์แนบที่ไม่ได้ขอ','เพื่อนส่งไฟล์ชื่อ “เฉลยการบ้าน” มาโดยไม่บอกล่วงหน้า ถามเพื่อนผ่านช่องทางอื่นว่าเป็นไฟล์อะไร ถ้าต้องติดตั้งโปรแกรมหรือปิดระบบป้องกันเพื่อเปิดไฟล์ ให้หยุดและขอให้ครูช่วยตรวจ'],
['เผลอคลิกแล้วทำอย่างไร','ถ้าแค่เปิดหน้าเว็บ ให้ปิดแท็บและอย่ากดยอมรับคำขอใด ๆ ถ้าดาวน์โหลดไฟล์แล้วอย่าเปิด หากเปิดไฟล์ไปแล้ว ให้แจ้งผู้ใหญ่หรือผู้ดูแลเครื่องเพื่ออัปเดตและสแกนหาซอฟต์แวร์อันตราย หากกรอกรหัสผ่าน ให้รีบเปลี่ยนจากเครื่องที่เชื่อถือได้']
],[
['ทำไมอีเมลจึงสำคัญ','ลองนึกว่าคนอื่นเข้าอีเมลเราได้ แล้วกด “ลืมรหัสผ่าน” ในเกมที่ผูกกับอีเมลนั้น เขาอาจได้รับลิงก์ตั้งรหัสใหม่แทนเรา จึงควรเริ่มป้องกันอีเมลก่อนบัญชีอื่น'],
['ฝึกสร้างวลีรหัสผ่าน','ลองนึกถึงสิ่งของ สถานที่ การกระทำ และสีที่ไม่สัมพันธ์กัน แล้วเรียงเป็นวลียาวที่จำได้เอง หลีกเลี่ยงเนื้อเพลงฮิตหรือประโยคที่เคยโพสต์ อย่าบอกรหัสจริงในกิจกรรมหน้าชั้นเรียน'],
['ระวังรหัสที่ดูต่างกันเพียงเล็กน้อย','การใช้คำเดิมแล้วเติมชื่อแอปหรือเปลี่ยนเลขท้ายทำให้คนที่รู้รหัสหนึ่งเดารหัสอื่นได้ง่ายขึ้น ให้ตัวจัดการรหัสผ่านสร้างรหัสแยกกัน แล้วป้องกันตัวจัดการด้วยรหัสหลักที่เดายากและไม่ใช้ที่อื่น'],
['รู้จักรหัสใช้ครั้งเดียว','OTP คือรหัสยืนยันที่ใช้ได้ครั้งเดียว บางครั้งใช้ยืนยันการเข้าบัญชีหรือเปลี่ยนรหัสผ่าน อ่านข้อความให้ครบก่อนใช้ หากไม่ได้เริ่มทำรายการเอง อย่ากรอกรหัสหรือกดยืนยัน แม้อีกฝ่ายจะอ้างว่ากำลังช่วยยกเลิกรายการ'],
['เตรียมทางกลับเข้าบัญชี','ตรวจว่าเบอร์โทรและอีเมลกู้คืนยังเป็นของเรา หากบริการให้รหัสสำรอง ให้เก็บไว้ในที่ปลอดภัยแยกจากโทรศัพท์ ปรึกษาผู้ปกครองเรื่องที่เก็บ และอย่าส่งรหัสสำรองไว้ในแชตกลุ่ม'],
['พบอุปกรณ์ที่ไม่รู้จัก','เปิดการตั้งค่าความปลอดภัยจากแอปจริง ตรวจเวลาและอุปกรณ์ที่เข้าระบบ หากพบกิจกรรมที่ไม่ใช่ของเรา ให้เปลี่ยนรหัส ออกจากระบบในอุปกรณ์ที่ไม่รู้จัก และตรวจข้อมูลกู้คืน หากเข้าไม่ได้ให้ใช้หน้ากู้บัญชีของผู้ให้บริการ']
],[
['ร่องรอยดิจิทัลคืออะไร','โพสต์ รูปภาพ ความคิดเห็น และประวัติการใช้งานล้วนทิ้งร่องรอยไว้ ลองคิดก่อนโพสต์ว่าอีกหนึ่งปีข้างหน้า หากเพื่อนใหม่หรือครูเห็นข้อความนี้ เรายังรู้สึกสบายใจหรือไม่'],
['ข้อมูลเล็ก ๆ ที่รวมกันแล้วบอกได้มาก','รูปชุดนักเรียนบอกชื่อโรงเรียน ภาพป้ายรถบอกเส้นทาง และข้อความ “กลับคนเดียวทุกวันสี่โมง” บอกเวลา เมื่อนำสามโพสต์มารวมกัน คนแปลกหน้าอาจรู้กิจวัตรของเรา ควรงดบอกเส้นทางและเวลาแบบเจาะจง'],
['เคารพสิทธิของเพื่อน','ก่อนลงรูปหมู่ ให้บอกเพื่อนว่าจะโพสต์ที่ไหนและใครเห็นได้บ้าง หากเพื่อนไม่สะดวก ให้เลือกรูปอื่นหรือตัดเพื่อนออกจากภาพ การยอมให้ถ่ายรูปไม่ได้แปลว่ายอมให้เผยแพร่เสมอไป'],
['อนุญาตเท่าที่จำเป็น','ห้องเรียนวิดีโออาจต้องใช้ไมโครโฟน แต่เว็บอ่านบทความทั่วไปไม่จำเป็นต้องใช้ หากเคยกดอนุญาตไป ให้เปิดการตั้งค่าเว็บไซต์ในเบราว์เซอร์ เลือกชื่อเว็บ แล้วเปลี่ยนสิทธิ์กล้อง ไมโครโฟน หรือตำแหน่งที่ตั้ง'],
['ใช้คอมพิวเตอร์ห้องสมุด','เปิดโหมดผู้มาเยือนถ้ามี ไม่บันทึกรหัสผ่าน และออกจากบัญชีเมื่อใช้เสร็จ ปิดหน้าต่างทั้งหมดและตรวจโฟลเดอร์ดาวน์โหลด ลบเฉพาะไฟล์ส่วนตัวที่เราเก็บไว้ โหมดไม่ระบุตัวตนยังคงเก็บไฟล์ที่ดาวน์โหลด และโรงเรียนอาจเห็นกิจกรรมบนเครือข่ายได้'],
['เมื่อมีคนเอาข้อมูลเราไปโพสต์','เก็บลิงก์ ชื่อบัญชี และเวลาไว้โดยไม่แชร์โพสต์ต่อ ขอให้ผู้ใหญ่ที่ไว้ใจช่วยรายงานต่อแพลตฟอร์ม หากมีการข่มขู่ อย่านัดพบหรือรับมือคนเดียว แจ้งผู้ปกครองหรือครูทันที']
]]
const casesByPage=[null,
['แชตจากหัวหน้าห้อง','“ครูให้ทุกคนลงชื่อรับทุนด่วน กรอกรหัสอีเมลในฟอร์มนี้ก่อนเที่ยงนะ”','ข้อความนี้เร่งเวลาและขอรหัสอีเมลซึ่งไม่จำเป็นต่อการลงชื่อ ให้ถามครูผ่านช่องทางเดิมโดยไม่เปิดฟอร์ม และเตือนเพื่อนโดยไม่ส่งต่อลิงก์'],
['แจ้งเตือนกลางดึก','หน้าจอถามว่า “คุณกำลังเข้าสู่ระบบใช่ไหม” ทั้งที่กำลังอ่านหนังสืออยู่ มีคนโทรมาขอให้กดยืนยันเพื่อให้ข้อความหายไป','กดปฏิเสธ วางสาย แล้วเปิดแอปจริงเพื่อตรวจสอบกิจกรรม หากพบการเข้าถึงผิดปกติให้เปลี่ยนรหัสผ่านและตรวจอุปกรณ์ทันที'],
['ภาพโต๊ะอ่านหนังสือ','ในภาพมีบัตรนักเรียน กล่องพัสดุ และเพื่อนที่กำลังคุยวิดีโออยู่บนจอ ก่อนโพสต์ต้องจัดการอะไรบ้าง?','เก็บบัตรและกล่องให้พ้นกล้อง ปิดหน้าต่างวิดีโอแล้วถ่ายใหม่ ตรวจภาพเต็มจออีกครั้งก่อนเลือกกลุ่มผู้ชม']]
const moreQuestions=[
['หน้าเว็บมี HTTPS เชื่อถือได้เสมอหรือไม่?','เสมอ เพราะเว็บปลอมใช้ไม่ได้','ยังต้องตรวจชื่อเว็บและที่มา',1,'HTTPS เข้ารหัสการเชื่อมต่อ แต่เว็บปลอมก็ใช้ได้'],
['มี QR ติดทับประกาศรับทุนของโรงเรียน ควรทำอย่างไร?','ถามครูผู้ดูแลก่อนเปิด','สแกนแล้วกรอกข้อมูลทันที',0,'สติกเกอร์อาจพาไปคนละเว็บกับที่โรงเรียนตั้งใจ'],
['ไฟล์การบ้านขอให้ปิดโปรแกรมป้องกันไวรัสก่อนเปิด ควรทำอย่างไร?','หยุดและแจ้งครู','ปิดชั่วคราวแล้วเปิดไฟล์',0,'ไฟล์ที่ขอให้ปิดระบบป้องกันอาจเป็นอันตราย'],
['ถ้ารหัสเกมรั่ว วิธีใดช่วยให้บัญชีอื่นปลอดภัยกว่า?','เปลี่ยนเลขท้ายตามชื่อเกม','ใช้รหัสต่างกันทุกบัญชี',1,'รหัสที่ไม่ซ้ำช่วยลดโอกาสที่ผู้ได้รหัสเกมจะนำไปใช้กับอีเมลได้'],
['มีคำขอเข้าสู่ระบบที่เราไม่ได้เริ่ม ควรทำอย่างไร?','กดยืนยันเพื่อปิดแจ้งเตือน','ปฏิเสธแล้วตรวจบัญชีจากแอปจริง',1,'คำขออาจมาจากคนอื่นที่กำลังพยายามเข้าใช้บัญชี'],
['ก่อนเปลี่ยนเบอร์โทรควรตรวจอะไร?','เบอร์และอีเมลกู้คืนบัญชี','สีพื้นหลังหน้าโปรไฟล์',0,'ข้อมูลกู้คืนที่เป็นปัจจุบันช่วยให้กลับเข้าบัญชีได้'],
['เว็บอ่านนิทานขอพิกัดบ้านเพื่อเปิดเรื่องถัดไป ควรทำอย่างไร?','อนุญาตทุกครั้ง','ปฏิเสธเพราะไม่จำเป็นต่อการอ่าน',1,'ควรให้สิทธิ์เฉพาะที่จำเป็นต่อกิจกรรม'],
['เมื่อปิดหน้าต่างไม่ระบุตัวตน ไฟล์ที่ดาวน์โหลดหายไปด้วยไหม?','ไม่หาย ต้องตรวจไฟล์ที่เก็บไว้','หายทั้งหมด',0,'ไฟล์ที่ดาวน์โหลดยังคงอยู่ในเครื่อง'],
['เพื่อนให้ถ่ายรูปแต่ไม่อยากให้โพสต์ ควรทำอย่างไร?','เลือกรูปอื่นที่ไม่มีเพื่อน','โพสต์แล้วไม่แท็กชื่อ',0,'แม้ไม่แท็กชื่อ คนดูก็อาจจำเพื่อนได้ ควรเคารพการตัดสินใจของเพื่อน']]

const pages=['index','phishing','password','privacy','quiz','about'], names=['หน้าแรก','รู้ทันลิงก์ปลอม','ป้องกันรหัสผ่าน','ข้อมูลส่วนตัว','แบบทดสอบ','ผู้จัดทำ'],p=+document.body.dataset.page
const link=i=>pages[i]+'.html'
const paths=['M12 2 3 6v6q1 6 9 10 8-4 9-10V6Z M8 12l3 3 5-6','M2 5h20v14H2Z M2 6l10 8L22 6','M5 10h14v11H5Z M8 10V7a4 4 0 018 0v3 M12 14v3','M15 7a3 3 0 11-6 0 3 3 0 116 0 M4 21a8 8 0 0116 0Z','M5 4h14v18H5Z M9 2h6v4H9Z M9 14l2 2 4-5','M2 9l10-5 10 5-10 5Z M6 11v6q6 5 12 0v-6 M22 9v8','M4 12h16m-7-7 7 7-7 7','M3 5h7v15H3Z M14 5h7v15h-7Z','M4 6h16M4 12h16M4 18h16']
const icon=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[i]+'"/></svg>'
const logo='<a class="logo" href="index.html">'+icon(0)+'<span>Safe<b>Surf</b></span></a>'
const nav=i=>'<a class="'+(p===i?'on':'')+'" href="'+link(i)+'">'+names[i]+'</a>'
const intro=['เรียนรู้วิธีรับมือภัยออนไลน์ ปกป้องข้อมูลส่วนตัว<br>และใช้อินเทอร์เน็ตอย่างมั่นใจในทุกคลิก','ข้อความแจ้งว่าคุณได้รับรางวัล แต่ต้องกดลิงก์ภายใน 5 นาที คุณจะเชื่อได้อย่างไรว่าใครเป็นคนส่ง?','ถ้าเกมที่เล่นอยู่ทำรหัสผ่านรั่ว บัญชีอีเมลของเราจะยังปลอดภัยไหม?','ก่อนโพสต์รูป ลองซูมดูว่ามีอะไรบอกคนอื่นได้บ้างว่าเราอยู่ที่ไหน','ลองตัดสินใจใน 12 สถานการณ์ใกล้ตัว แล้วดูคำอธิบายหลังตอบแต่ละข้อ','โครงงานเว็บไซต์เพื่อการเรียนรู้ เรื่อง ท่องเว็บอย่างปลอดภัย โรงเรียนวัดสามัคคีธรรม']
const lessons=[[],['หยุดก่อนคลิก|ผู้ส่งอาจปลอมชื่อหรือรูปของเพื่อนได้ ระวังข้อความเร่งให้โอนเงิน เปิดไฟล์ หรือกรอกรหัสเพื่อรับรางวัล','ตรวจที่อยู่จริง|สมมติว่าโรงเรียนใช้ school.example แต่ลิงก์พาไป school.example.fake.test นั่นคือคนละเว็บไซต์ ให้เปิดเว็บโรงเรียนจากที่คั่นหน้าที่เชื่อถือได้ แล้วสอบถามครูโดยตรง','เผลอกรอกรหัสไปแล้ว|บอกผู้ปกครองหรือครูทันที เข้าแอปจริงเพื่อเปลี่ยนรหัสและออกจากระบบในเครื่องอื่น หากใช้รหัสเดียวกันที่อื่นให้เปลี่ยนด้วย'],['ตั้งให้ยาวและเดายาก|ลองเลือกคำที่ไม่เกี่ยวข้องกันหลายคำมารวมเป็นวลีที่จำได้ หลีกเลี่ยงชื่อเล่น วันเกิด และเบอร์โทรศัพท์','แยกรหัสทุกบัญชี|ใช้ตัวจัดการรหัสผ่านที่เชื่อถือได้ช่วยสร้างและเก็บรหัสต่างกันสำหรับเกม อีเมล และโซเชียลมีเดีย','เปิดการยืนยันสองขั้นตอน|ไปที่การตั้งค่าความปลอดภัยของบัญชี เลือกการยืนยันสองขั้นตอน แล้วทำตามคำแนะนำ อย่าส่งรหัส OTP ให้คนอื่นหรือกดยืนยันการเข้าสู่ระบบที่ไม่ได้เริ่มเอง'],['ตรวจรูปก่อนแชร์|ปิดบังเลขประจำตัวนักเรียน ที่อยู่บนกล่องพัสดุ และป้ายชื่อที่ไม่อยากเผยแพร่ ขออนุญาตเพื่อนที่อยู่ในรูปด้วย','เลือกคนดู|ตั้งค่าโพสต์ให้เห็นเฉพาะกลุ่มที่ไว้ใจ จำไว้ว่าคนที่เห็นยังบันทึกภาพหน้าจอและส่งต่อได้','ทบทวนสิทธิ์เว็บไซต์|ถ้าเว็บอ่านการ์ตูนขอเปิดกล้องหรือดูตำแหน่ง ให้กดปฏิเสธ ตรวจและถอนสิทธิ์เก่าได้ในการตั้งค่าเว็บไซต์ของเบราว์เซอร์']]
const topics=[6,7,8,9]
pages.push('checklist','news','social','glossary')
names.push('เช็กลิสต์ความปลอดภัย','รู้ทันข่าวปลอม','โซเชียลปลอดภัย','ศัพท์ไซเบอร์')
intro.push('ลองตรวจ 6 พฤติกรรมที่ช่วยปกป้องบัญชีและข้อมูลของเรา แล้วเลือกสิ่งที่จะทำเพิ่มในวันนี้','ฝึกแยกข่าวจริงจากข้อความชวนเชื่อ ด้วยตัวอย่างประกาศที่อาจเจอในแชตห้องเรียน','ฝึกรับมือคำขอเป็นเพื่อน ข้อความกดดัน และการกลั่นแกล้งในกลุ่มแชต','ค้นคำที่เจอระหว่างท่องเว็บ อ่านความหมายภาษาไทยพร้อมตัวอย่างใกล้ตัว')
paths.push('M3 5h9M3 12h7M3 19h9M15 5l2 2 4-5M14 16l3 3 5-7','M3 4h15v15a2 2 0 0 0 4 0V9h-4M20 21H5a2 2 0 0 1-2-2ZM7 8h7v4H7ZM7 16h7','M3 4h18v13H10l-6 4v-4H3ZM8 10h.1M12 10h.1M16 10h.1','M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14')
const hints=['ตรวจ 6 พฤติกรรม','คิดก่อนเชื่อ เช็กก่อนแชร์','รับมือเรื่องยากในแชต','ค้นหาคำพร้อมตัวอย่าง']
const explore=()=>topics.map(i=>`<a class="topic tone${i}" href="${link(i)}"><i>${icon(i+3)}</i><span>${names[i]}<small>${hints[i-6]}</small></span>${icon(6)}</a>`).join('')
const activity=[
['“พรุ่งนี้โรงเรียนหยุด ส่งต่อด่วน!”','ตรวจประกาศของโรงเรียนหรือสอบถามครูโดยตรง ดูวันที่และปีการศึกษาด้วย ภาพประกาศของปีก่อนอาจถูกส่งซ้ำในปีนี้'],
['“ภาพน้ำท่วมหน้าโรงเรียนเมื่อเช้า”','มองหาป้ายสถานที่ในภาพ เทียบกับข่าวท้องถิ่นและประกาศล่าสุด ลองค้นภาพย้อนกลับเพื่อดูว่าเคยเผยแพร่ที่อื่นหรือไม่ หากยังระบุเวลาและสถานที่ไม่ได้ ให้รอก่อนแชร์'],
['“ผลสำรวจพบว่านักเรียน 90% เห็นด้วย”','ถามว่าใครสำรวจ ถามใคร และมีผู้ตอบกี่คน หากถามเพื่อนเพียง 10 คนแล้วมี 9 คนเห็นด้วย ก็ยังสรุปแทนนักเรียนทั้งโรงเรียนไม่ได้'],
['ส่งข่าวผิดไปแล้ว ทำอย่างไรดี?','กลับไปแก้ไขในกลุ่มเดิม พร้อมแนบแหล่งข้อมูลที่ตรวจแล้ว เช่น “ขอแก้ข่าวนะ รูปประกาศเมื่อกี้เป็นของปีที่แล้ว พรุ่งนี้ยังเรียนตามปกติตามประกาศล่าสุดของโรงเรียน”']
]
const chats=[
['คนใช้รูปเพื่อนทักมาขอเบอร์โทร','ลองถามเพื่อนตัวจริงผ่านช่องทางที่เคยใช้ก่อนตอบ ไม่ส่งเบอร์ของตัวเองหรือเพื่อนคนอื่น ตอบได้ว่า “เดี๋ยวเราไปคุยกันที่โรงเรียนนะ”'],
['เพื่อนในเกมชวนไปเจอและขอให้เก็บเป็นความลับ','หยุดคุยเรื่องนัดหมาย ไม่บอกที่อยู่หรือส่งพิกัด และเล่าให้ผู้ปกครองหรือครูที่ไว้ใจฟัง หากยังถูกกดดัน ให้บล็อกและรายงานบัญชีนั้น'],
['มีคนส่งรูปเพื่อนมาล้อในกลุ่ม','ไม่ส่งต่อหรือกดหัวเราะ ลองทักเพื่อนเป็นการส่วนตัวว่า “เราเห็นแล้วนะ อยากให้เราไปบอกครูด้วยกันไหม” ขอให้ผู้ดูแลกลุ่มนำรูปออก'],
['ถูกส่งข้อความกลั่นแกล้งซ้ำ ๆ','จดชื่อบัญชี วันเวลา และลิงก์ข้อความไว้โดยไม่โพสต์ซ้ำ ใช้เมนูรายงานและบล็อก แล้วขอความช่วยเหลือจากผู้ใหญ่ หากคนแรกยังไม่ช่วย ให้ลองคุยกับผู้ใหญ่คนอื่นที่ไว้ใจ']
]
const terms=[
['URL','ที่อยู่ของหน้าเว็บ เช่น https://school.example/news ใช้ตรวจว่าเรากำลังจะเปิดหน้าใด'],
['โดเมน (Domain)','ชื่อที่ใช้ระบุเว็บไซต์ เช่น school.example ระวังชื่อสะกดคล้ายที่สลับตัวอักษร'],
['HTTPS','การเชื่อมต่อเว็บแบบเข้ารหัส เว็บปลอมก็ใช้ได้ จึงต้องตรวจชื่อเว็บด้วย'],
['ฟิชชิง (Phishing)','การปลอมตัวเพื่อหลอกเอาข้อมูล เช่น ส่งลิงก์รับรางวัลแล้วขอรหัสผ่าน'],
['OTP','รหัสใช้ครั้งเดียว เช่น รหัสที่ส่งมาเพื่อยืนยันการเข้าสู่ระบบ อย่าส่งต่อให้คนอื่น'],
['2FA','การยืนยันตัวตนสองปัจจัย เช่น ใช้รหัสผ่านร่วมกับการยืนยันผ่านมือถือ'],
['มัลแวร์ (Malware)','ซอฟต์แวร์ที่สร้างความเสียหาย เช่น โปรแกรมแฝงในไฟล์เกมที่ขโมยข้อมูล'],
['คุกกี้ (Cookie)','ข้อมูลขนาดเล็กที่เว็บไซต์เก็บในเบราว์เซอร์ เช่น ภาษาที่เลือกไว้'],
['สแปม (Spam)','ข้อความที่ส่งมาจำนวนมากโดยเราไม่ได้ขอ เช่น โฆษณาซ้ำ ๆ ในกล่องอีเมล'],
['ร่องรอยดิจิทัล (Digital footprint)','ข้อมูลที่เกิดจากกิจกรรมออนไลน์ เช่น ความคิดเห็นที่เราเคยโพสต์ไว้']]
const habits=['ฉันใช้รหัสผ่านต่างกันสำหรับเกมและอีเมล','ฉันเปิดการยืนยันสองขั้นตอนในบัญชีที่รองรับ','ฉันตรวจข้อมูลกู้คืนบัญชีให้เป็นปัจจุบัน','ฉันตรวจชื่อเว็บก่อนกรอกรหัสผ่าน','ฉันตรวจผู้ชมและข้อมูลในภาพก่อนโพสต์','ฉันออกจากบัญชีเมื่อใช้คอมพิวเตอร์ส่วนรวมเสร็จ']
function activityPage(){
if(p===6)return `<div class="tool"><h2>วันนี้ทำได้กี่ข้อ?</h2><p>เลือกข้อที่ทำอยู่แล้ว รายการนี้จะเริ่มใหม่เมื่อโหลดหน้าอีกครั้ง</p><output aria-live="polite"></output><progress max="6" value="0"></progress>${habits.map(t=>'<label><input type="checkbox">'+t+'</label>').join('')}<button class="ghost">เริ่มใหม่</button></div>`
if(p===9)return '<div class="tool"><input type="search" aria-label="ค้นหาศัพท์" placeholder="ค้นหาคำ เช่น OTP หรือ ฟิชชิง"><div id="results" aria-live="polite"></div></div>'
return '<div class="tool"><h2>'+(p===7?'ลองตรวจข่าวในกลุ่มห้องเรียน':'ถ้าเป็นเรา จะตอบอย่างไร?')+'</h2><p>ลองคิดคำตอบเองก่อน แล้วกดแต่ละข้อเพื่อดูแนวทาง</p>'+(p===7?activity:chats).map(([t,v],i)=>`<details><summary>0${i+1}　${t}</summary><p>${v}</p></details>`).join('')+'</div>'
}

const resources=[
 ['สำนักงานพัฒนาธุรกรรมทางอิเล็กทรอนิกส์ (ETDA)','ติดตามข่าวและบทความเกี่ยวกับการใช้บริการออนไลน์ในประเทศไทย','https://www.etda.or.th/th/',5],
 ['ศูนย์ต่อต้านข่าวปลอม ประเทศไทย','ตรวจข่าวที่ส่งต่อกันในแชต หากพบหน้าต้อนรับ ให้เลือกเข้าสู่เว็บไซต์ก่อนค้นข่าว','https://www.antifakenewscenter.com/',10],
 ['Be Internet Awesome','ฝึกแยกแยะกลลวงและเรียนรู้การเป็นพลเมืองดิจิทัลผ่านกิจกรรมของ Google สำหรับเด็ก','https://beinternetawesome.withgoogle.com/th_th/',0],
 ['เปิดการยืนยัน 2 ขั้นตอน','ทำตามคู่มือภาษาไทยเพื่อเพิ่มการป้องกันให้บัญชี Google','https://support.google.com/accounts/answer/185839?hl=th',2],
 ['จัดการสิทธิ์เว็บไซต์ใน Chrome','ตรวจว่าเว็บใดเข้าถึงกล้อง ไมโครโฟน หรือตำแหน่งที่ตั้ง และเรียนรู้วิธีเปลี่ยนสิทธิ์','https://support.google.com/chrome/answer/114662?hl=th',3],
 ['รู้ทันฟิชชิงกับ FTC','ดูตัวอย่างข้อความหลอกลวงและวิธีรับมือจากหน่วยงานคุ้มครองผู้บริโภคของสหรัฐฯ (ภาษาอังกฤษ)','https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams',1]
]
pages.push('resources')
names.push('แหล่งเรียนรู้')
intro.push('เลือกเว็บไซต์ของหน่วยงานหรือคู่มือที่ตรงกับเรื่องที่อยากรู้ ลิงก์ภายนอกจะเปิดในแท็บใหม่เพื่อให้กลับมาเรียนต่อได้ง่าย')
paths.push('M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20')
const external=(r,full=false)=>`<a href="${r[2]}" target="_blank" rel="noopener noreferrer" class="source tone${6+resources.indexOf(r)%4}"><i>${icon(r[3])}</i><span>${r[0]}${full?'<small>'+r[1]+'</small>':''}<em>${new URL(r[2]).hostname}</em></span><span aria-label="เปิดแท็บใหม่">↗</span></a>`
function library(){
 return ['หน่วยงานและการตรวจสอบข่าว','กิจกรรมและคู่มือใช้งาน'].map((t,i)=>'<h2>'+t+'</h2><div class="library">'+resources.slice(i?2:0,i?6:2).map(r=>external(r,true)).join('')+'</div>').join('')+'<a class="ghost" href="about.html#refs">แหล่งอ้างอิงของโครงงาน →</a>'
}

const art=p<4?'<div role="img" aria-label="'+['หุ่นยนต์กับโล่','จดหมายหลอกลวง','แม่กุญแจ','แล็ปท็อปส่วนตัว'][p]+'" class="art a'+p+'"></div>':'<div class="badge tone'+p+'">'+icon(p>=6?p+3:p)+'</div>'
const btn=(i,t)=>'<a class="btn" href="'+link(i)+'">'+t+icon(6)+'</a>'
document.body.insertAdjacentHTML("beforeend",`<header id="topbar"><div class="wrap bar">${logo}<button id="menu" aria-label="เมนู" aria-expanded="false">${icon(8)}</button><nav>${nav(0)}<details><summary class="${lessons[p]?.length?'on':''}">บทเรียน ﹀</summary><div>${[1,2,3].map(nav).join('')}</div></details><details class="discover"><summary class="${p>=6&&p<10?'on':''}">สำรวจเพิ่มเติม ﹀</summary><div>${explore()}</div></details>${nav(4)}${nav(5)}<details class="sources"><summary>แหล่งเรียนรู้ ﹀</summary><div><a class="allSources" href="resources.html">ดูแหล่งเรียนรู้ทั้งหมด →</a>${resources.slice(0,3).map(r=>external(r)).join("")}<a href="about.html#refs">แหล่งอ้างอิงของโครงงาน</a></div></details></nav>${btn(p===1?2:1,p===1?'บทถัดไป':'เริ่มเรียนรู้')}</div></header>
<main><section><div class="wrap hero ${p?'small':''}"><div><strong>${icon(0)} ${p?(p<4?'บทเรียนที่ 0'+p+' / 03':'SafeSurf'):'ห้องเรียนความปลอดภัยออนไลน์'}</strong><h1>${p?names[p]:'ท่องเว็บ<br><b>อย่างปลอดภัย</b>'}</h1><p>${intro[p]}</p>${p?'':btn(1,'เริ่มเรียนรู้')+' <a class="ghost" href="quiz.html">'+icon(4)+'ทำแบบทดสอบ</a>'}</div>${art}</div></section>
<article class="wrap">${p===10?library():p>=6?activityPage():!p?'<h2>เลือกหัวข้อ<b>เรียนรู้</b></h2><div class="cards">'+[1,2,3].map(i=>'<a href="'+link(i)+'"><i>'+icon(i)+'</i><aside>'+icon(6)+'</aside><h3>'+names[i]+'</h3>'+['','จับสัญญาณฟิชชิงก่อนกดลิงก์','ตั้งรหัสให้แข็งแรงและดูแลบัญชี','แชร์อย่างไรให้รักษาความเป็นส่วนตัว'][i]+'</a>').join('')+'</div>':p<4?lessons[p].map((s,i)=>'<div class="row"><i>0'+(i+1)+'</i><div><h3>'+s.split('|')[0]+'</h3>'+s.split('|')[1]+'</div></div>').join('')+btn(p+1,p===3?'ทำแบบทดสอบ':names[p+1]):p===4?'<div id="test"></div>':`<h2>วัตถุประสงค์</h2>เพื่อให้นักเรียนสังเกตกลลวงออนไลน์ ปกป้องบัญชี และฝึกตัดสินใจก่อนคลิกหรือแชร์ผ่านสถานการณ์จำลอง
<h2>คณะผู้จัดทำ</h2>เด็กชายฐิติโชค ชาวนา<br>เด็กหญิงขวัญตา ใจหลัก<p>ครูผู้สอน ครูสุรีรัตน์ พึ่งชอุ่ม<br>โรงเรียนวัดสามัคคีธรรม</p>
<h2 id="refs">แหล่งข้อมูลอ้างอิง</h2><a href="https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams">FTC • วิธีสังเกตและหลีกเลี่ยงฟิชชิง ↗</a><br><a href="https://support.google.com/accounts/answer/185839?hl=th">Google • การยืนยันแบบสองขั้นตอน ↗</a><br><a href="https://support.google.com/chrome/answer/114662?hl=th">Chrome • การจัดการสิทธิ์เว็บไซต์ ↗</a>`}</article></main>
${siteFooter()}`)
const m=document.querySelector('#menu'), d=document.querySelector('details')
m.onclick=()=>m.setAttribute('aria-expanded',document.querySelector('header nav').classList.toggle('open'))
const menus=document.querySelectorAll('header details')
function dismiss(){menus.forEach(el=>el.open=false);document.querySelector('header nav').classList.remove('open');m.setAttribute('aria-expanded','false')}
document.addEventListener('click',e=>{
 if(!e.target.closest('header'))dismiss()
 else menus.forEach(el=>{if(!el.contains(e.target))el.open=false})
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')dismiss()})
if(p===4){
let n=0,score=0
const q=[['เพื่อนส่งลิงก์รับเกมฟรีมา ควรทำอย่างไร?','กดแล้วลองเข้าสู่ระบบ','โทรถามเพื่อนและตรวจจากเว็บเกมโดยตรง',1,'บัญชีเพื่อนอาจถูกยึด จึงควรตรวจผ่านช่องทางอื่น'],['คนที่อ้างว่าเป็นเจ้าหน้าที่ขอ OTP ทำอย่างไร?','ปฏิเสธและติดต่อศูนย์บริการทางช่องทางจริง','ส่งให้ทันที',0,'OTP ใช้ยืนยันการทำรายการ ให้เก็บไว้กับตัว'],['ภาพที่จะโพสต์มีที่อยู่บ้านติดมาด้วย ควรทำอย่างไร?','โพสต์แล้วค่อยลบ','ตัดส่วนที่มีที่อยู่ออกก่อน',1,'แม้ลบโพสต์แล้ว คนอื่นอาจบันทึกภาพไว้ได้']]
const box=document.querySelector('#test')
q.push(...moreQuestions)
window.englishQuiz=()=>{
 q.splice(0,q.length,...[
 ['A friend sends a free game link.','Sign in through it','Verify through another channel',1,'Their account may be compromised.'],
 ['A caller asks for your OTP.','Refuse and contact official support','Share it',0,'Keep one-time codes private.'],
 ['A photo shows your home address.','Post and delete later','Crop it before sharing',1,'Others can save a copy.'],
 ['Is every HTTPS site trustworthy?','Yes','No',1,'Check the domain too.'],
 ['A QR sticker covers the school poster.','Ask a teacher first','Scan and enter your data',0,'A sticker may change the destination.'],
 ['An attachment asks you to disable antivirus.','Stop and tell a teacher','Disable protection',0,'This is a warning sign.'],
 ['How can you limit password leaks?','Change one digit','Use unique passwords',1,'Reused passwords put other accounts at risk.'],
 ['Unexpected login prompt?','Approve','Reject and check your account',1,'Someone else may be trying to log in.'],
 ['Changing your phone number?','Update recovery details','Change your profile colour',0,'Keep recovery options current.'],
 ['A reading site asks for your address.','Allow','Deny',1,'Reading does not require your address.'],
 ['Do downloads remain after private browsing?','Yes','No',0,'Files stay on the device.'],
 ['A friend asks you not to post their photo.','Use another photo','Share without a tag',0,'Respect their choice.']
 ]);show()
}
function show(){
if(n===q.length&&document.documentElement.lang==='en'){box.innerHTML='<h2>'+score+' / 12</h2>'+btn(4,'Try again');finishQuiz(score,box);box.querySelector('p').textContent=score>=9?'Passed!':'Review the lessons and try again.';if(score>=9)box.querySelector('button').textContent='Get certificate';return}if(n===q.length){box.innerHTML='<h2>ได้ '+score+' / 12 คะแนน</h2>'+btn(4,'ลองอีกครั้ง');finishQuiz(score,box);return}
let a=q[n]
box.innerHTML=(document.documentElement.lang==='en'?'<b>Question ':'<b>ข้อ ')+(n+1)+' / 12</b><h2>'+a[0]+'</h2><button>'+a[1]+'</button><button>'+a[2]+'</button><div aria-live="polite"></div>'
box.querySelectorAll('button').forEach((el,i,list)=>el.onclick=()=>{
let ok=i===a[3];score+=+ok;list.forEach(x=>x.disabled=true);list[a[3]].style.background='#c6fbea'
box.lastChild.innerHTML='<p>'+(document.documentElement.lang==='en'?(ok?'Correct! ':'Try again · '):(ok?'ถูกต้อง! ':'ยังไม่ถูก • '))+a[4]+'</p><button class="btn">'+(document.documentElement.lang==='en'?(n===11?'Results':'Next'):(n===q.length-1?'ดูคะแนน':'ข้อต่อไป'))+'</button>'
box.lastChild.lastChild.onclick=()=>{n++;show()}
})
}show()}

const article=document.querySelector('article')
if(!p)article.insertAdjacentHTML('beforeend',`<section class="guide"><h2>ก่อนคลิก ลองถามตัวเอง 3 ข้อ</h2><h3>ใครเป็นคนส่ง?</h3>ชื่อและรูปโปรไฟล์อาจถูกเลียนแบบได้ ถ้าเพื่อนส่งข้อความแปลกไปจากเดิม ลองโทรถามด้วยเบอร์ที่เคยใช้<h3>เขาอยากให้เราทำอะไร?</h3>ระวังข้อความที่อ้างว่าบัญชีจะถูกปิดหรือจะหมดสิทธิ์รับของฟรี โดยเฉพาะเมื่อขอรหัสผ่าน เงิน หรือข้อมูลส่วนตัว<h3>มีทางตรวจสอบโดยไม่กดลิงก์ไหม?</h3>เปิดแอปที่ใช้ประจำหรือพิมพ์ที่อยู่เว็บที่รู้จักเอง หากเป็นประกาศของโรงเรียน ให้ถามครูประจำชั้น</section><h2>ถ้าเผลอกดไปแล้ว</h2>หยุดกรอกข้อมูล ปิดหน้าเว็บ และเล่าให้ผู้ใหญ่ที่ไว้ใจฟังว่าเกิดอะไรขึ้น บอกด้วยว่าได้เปิดไฟล์หรือใส่รหัสไปหรือยัง เพื่อให้ช่วยแก้ปัญหาได้ตรงจุด<p><a href="phishing.html#learn">ดูวิธีรับมือเมื่อคลิกลิงก์หรือเปิดไฟล์ →</a></p>`)
if(p>0&&p<4){
const [title,question,answer]=casesByPage[p]
article.querySelector('.btn').insertAdjacentHTML('beforebegin',`<div id="learn"><h2>เรียนรู้เพิ่มเติม</h2>${extra[p].map(([t,v])=>'<h3>'+t+'</h3><p>'+v+'</p>').join('')}</div><section class="guide"><b>ลองคิดก่อนเปิดเฉลย</b><h2>${title}</h2>${question}<details><summary>เปิดดูวิธีรับมือ</summary><p>${answer}</p></details></section>`)
}
if(p===5)document.querySelector('#refs').insertAdjacentHTML('afterend','<a href="https://support.google.com/accounts/answer/6294825?hl=th">Google • รับมือเมื่อบัญชีถูกบุกรุก ↗</a><br><a href="https://support.google.com/chrome/answer/95464?hl=th">Chrome • ขอบเขตของโหมดไม่ระบุตัวตน ↗</a><br>')

function siteFooter(){
 const symbol=path=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>'
 const phone=symbol('M6 3H3q-1 16 17 18l1-5-5-2-2 2a14 14 0 0 1-6-6l2-2-2-5Z')
 const up=symbol('M12 20V4M5 11l7-7 7 7')
 const globe='<svg class="world" aria-hidden="true" viewBox="-160 -160 320 320"><circle r="118"/>'+[28,55,80,102].map(r=>'<ellipse rx="'+r+'" ry="118"/><ellipse rx="118" ry="'+r+'"/>').join('')+'<ellipse rx="152" ry="50" transform="rotate(-18)"/><circle cx="132" cy="-62" r="5" fill="cyan"/></svg>'
 return `<footer class="ocean">${globe}<div class="wrap foot">
 <div class="footGrid">
 <div class="identity">${logo}<p>ท่องเว็บอย่างปลอดภัย</p><span>${icon(5)} โรงเรียนวัดสามัคคีธรรม</span></div>
 <nav aria-label="เมนูท้ายหน้า"><h3>สำรวจเว็บไซต์</h3>${nav(0)}${nav(4)}${nav(5)}<a href="about.html#refs">แหล่งอ้างอิง</a></nav>
 <nav aria-label="บทเรียนท้ายหน้า"><h3>บทเรียน</h3>${[1,2,3].map(nav).join('')}</nav>
 <div class="contact"><h3>ติดต่อเรา</h3><a href="tel:0871717062">${phone}087-1717062</a><a href="mailto:smkt@gmail.com">${icon(1)}smkt@gmail.com</a></div>
 </div><div class="quick">${nav(10)}${topics.map(nav).join("")}</div><div class="footBase"><span>© SafeSurf · โรงเรียนวัดสามัคคีธรรม</span><a href="#top">กลับขึ้นด้านบน ${up}</a></div></div></footer>`
}


if(p===6){
 const checks=[...document.querySelectorAll('.tool input')]
 function tally(){
 const count=checks.filter(c=>c.checked).length
 document.querySelector('progress').value=count
 document.querySelector('output').textContent=count===6?'ครบทั้ง 6 ข้อแล้ว! ลองทำแบบทดสอบต่อได้เลย':'ทำได้แล้ว '+count+' จาก 6 ข้อ'
 }
 checks.forEach(c=>c.onchange=tally)
 document.querySelector('.tool button').onclick=()=>{checks.forEach(c=>c.checked=false);tally()}
 tally()
}
if(p===9){
 const search=document.querySelector('.tool input')
 search.oninput=()=>document.querySelector('#results').innerHTML=terms.filter(pair=>{const key=search.value.trim().toLowerCase();return key==='otp'?pair[0]==='OTP':pair.join(' ').toLowerCase().includes(key)}).map(([t,v])=>'<h3>'+t+'</h3><p>'+v+'</p>').join('')||'<p>ไม่พบคำนี้ ลองค้นด้วยคำสั้น ๆ เช่น รหัส</p>'
 search.oninput()
}
if(!p||p>=6)article.insertAdjacentHTML(p?'beforeend':'afterbegin',`<div class="hub"><h2>สำรวจ<b>เพิ่มเติม</b></h2><div>${explore()}</div></div>`)
if(!p)article.querySelector('.cards').after(article.querySelector('.hub'))



if(p===0){
 const shortcuts=[
 ['ETDA','ความรู้ดิจิทัล','#1460ff','#42dcff'],
 ['ศูนย์ต่อต้านข่าวปลอม','ตรวจสอบข่าว','#db354d','#ff9462'],
 ['Be Internet Awesome','กิจกรรมสำหรับเด็ก','#008570','#45ebbd'],
 ['บัญชี Google','ยืนยัน 2 ขั้นตอน','#7134ee','#c590ff'],
 ['Chrome','จัดการสิทธิ์เว็บ','#006bc7','#5adfff'],
 ['FTC','รู้ทันฟิชชิง · EN','#c35a00','#ffce57']
 ]
 article.insertAdjacentHTML('afterbegin',`<section class="portal" aria-labelledby="portal-title">
 <div class="portalHead"><h2 id="portal-title">${icon(13)} แหล่งเรียนรู้<span>ออนไลน์</span></h2><a href="resources.html">ดูรายละเอียด ${icon(6)}</a></div>
 <div class="portalGrid">${resources.map(([title,,url,id],j)=>{
 const [name,topic,base,light]=shortcuts[j]
 return `<a href="${url}" target="_blank" rel="noopener noreferrer" style="--base:${base};--light:${light}" aria-label="${title} เปิดในแท็บใหม่" title="${title} · ${new URL(url).hostname}"><i>${icon(id)}</i><span>${name}</span><small>${topic}</small></a>`
 }).join('')}</div></section>`)
}

if(p===0){
 const greeting='ยินดีต้อนรับทุกท่านที่มาเยี่ยมชมเว็บไซต์ SafeSurf ท่องเว็บอย่างปลอดภัย'
 const message=`<span>${greeting} <u>✦</u> โรงเรียนวัดสามัคคีธรรม <u>✦</u> คิดก่อนคลิก ตรวจสอบก่อนแชร์ <u>✦</u></span>`
 document.querySelector('#topbar').insertAdjacentHTML('afterend',`
 <aside class="welcome" aria-label="ข้อความต้อนรับ">
  <div class="wrap">
   <div class="greetTag"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9h5l12-5v16L8 15H3zM8 9v6M5 15l2 6h4l-2-5"/></svg>ยินดีต้อนรับ</div>
   <div class="greetWindow"><div class="greetTrack">${message}${message.replace('<span>','<span aria-hidden="true">')}</div></div>
   <button type="button" aria-label="หยุดข้อความวิ่ง"></button>
  </div>
 </aside>`)
 const banner=document.querySelector('.welcome'),toggle=banner.querySelector('button')
 function pauseGreeting(paused){
  banner.classList.toggle('paused',paused)
  toggle.title=paused?'เล่นข้อความต่อ':'หยุดข้อความวิ่ง'
  toggle.setAttribute('aria-label',toggle.title)
  toggle.innerHTML=paused?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5L19 12 8 19Z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6v12M16 6v12"/></svg>'
 }
 pauseGreeting(false)
 toggle.onclick=()=>pauseGreeting(!banner.classList.contains('paused'))
}

const thaiFont=document.createElement('link');thaiFont.rel='stylesheet';thaiFont.href='https://fonts.googleapis.com/css2?family=Kanit:wght@400;500;600;700&display=swap';document.head.append(thaiFont)


// Interactive learning centre
;(()=>{
const $=s=>document.querySelector(s), file=location.protocol==='file:'
const key='safeSurfProgress2'
let state=[0,0,0,0,0],saved=true
try{const a=JSON.parse(localStorage.getItem(key));if(Array.isArray(a)&&a.length===5)state=a.map(x=>Number(x)||0)}catch{saved=false}
const incoming=new URLSearchParams(location.search).get('study')
if(file&&incoming&&/^\d+(,\d+){3},-?\d+$/.test(incoming)){
 const a=incoming.split(',').map(Number)
 state[0]|=a[0]&7
 for(let i=1;i<4;i++)state[i]=Math.max(state[i],Math.min(a[i],i===1?12:5))
 state[4]=Math.max(-1,Math.min(4,a[4]))
}
function save(){
 try{localStorage.setItem(key,JSON.stringify(state))}catch{saved=false}
 if(file)document.querySelectorAll('a[href*=".html"]').forEach(a=>{
 const u=new URL(a.href);if(u.protocol==='file:'){u.searchParams.set('study',state.join(','));a.href=u.href}
 })
}
window.syncStudy=save;const menu=['ความก้าวหน้า','จับผิดเว็บปลอม','จริงหรือปลอม','ทดลองรหัสผ่าน','SafeBot','ค้นหาทั้งเว็บ','เครื่องมืออ่าน','เกียรติบัตร']
const symbols=['🏅','🔎','🎯','🔐','🤖','🔍','🔊','🎓']
document.body.insertAdjacentHTML('beforeend',`<div class="dock"><button data-lab="5" aria-label="ค้นหา">${icon(13)}</button><button data-lab="4" aria-label="SafeBot">🤖</button><button data-lab="0" aria-label="เปิดศูนย์กิจกรรม">${icon(8)}</button></div>
<dialog id="lab" aria-label="ศูนย์กิจกรรม"><div class="labbar"><button data-lab="0">✦ SafeSurf Lab</button><button id="closeLab" aria-label="ปิด">×</button></div><div id="tools">${menu.map((t,i)=>`<button data-lab="${i}">${symbols[i]} ${t}</button>`).join('')}</div><div id="pane"></div></dialog>`)
const lab=$('#lab'), pane=$('#pane')
$('#closeLab').onclick=()=>lab.close()
if(!p)article.insertAdjacentHTML('afterbegin','<button class="launch" data-lab="0">🎮　ศูนย์กิจกรรม　·　เกม ฝึกทักษะ และสะสมเหรียญ　→</button>')
if(p>0&&p<4){
 const done=document.createElement('button')
 done.className='ghost finish'
 function refresh(){done.disabled=!!(state[0]&(1<<(p-1)));done.textContent=done.disabled?'✓ เรียนจบบทนี้แล้ว':'เรียนจบบทนี้'}
 refresh();done.onclick=()=>{state[0]|=1<<(p-1);save();refresh();openLab(0)}
 article.append(done)
}
if(p===4)article.insertAdjacentHTML('afterbegin','<p>ผ่านที่ 9 จาก 12 ข้อ เพื่อรับเกียรติบัตร SafeSurf</p>')
const games=[
[['เว็บโรงเรียนคือ school.example ลิงก์ไหนตรงกับเว็บนี้?','school.example.fake.test','school.example/news',1,'ชื่อเว็บต้องจบก่อนเครื่องหมาย / แรก'],
['เว็บเกมคือ play.example เลือกลิงก์จริง','play.example/login','p1ay.example/login',0,'เลข 1 แทนตัว l ทำให้ชื่อเว็บเปลี่ยน'],
['เว็บห้องสมุดคือ book.example เลือกลิงก์จริง','gift.test/book.example','book.example/read',1,'ข้อความหลัง / เป็นเส้นทาง ไม่ใช่ชื่อเว็บ'],
['เว็บเรียนคือ class.example เลือกลิงก์จริง','class.example/home','class-example.test',0,'เครื่องหมายขีดและส่วนท้ายต่างกัน'],
['ร้านจริงคือ shop.example เลือกลิงก์จริง','shop.example.pay.test','shop.example/cart',1,'เว็บแรกอยู่ใต้ pay.test']],
[['HTTPS แปลว่าเว็บนี้ไม่ใช่เว็บปลอมเสมอ',1,'เว็บปลอมก็เข้ารหัสได้'],['ภาพที่ลบแล้วอาจมีคนเก็บสำเนาไว้',0,'คนอื่นอาจบันทึกหน้าจอไว้'],['แชร์ OTP กับเพื่อนสนิทได้',1,'OTP ใช้ยืนยันตัวตนของคุณเท่านั้น'],['ควรใช้รหัสต่างกันในแต่ละบัญชี',0,'ช่วยลดผลกระทบเมื่อรหัสรั่ว'],['โพสต์เก่าอาจถูกแชร์เหมือนเป็นข่าวใหม่',0,'ตรวจวันที่ก่อนแชร์']].map(([q,c,a])=>[q,'จริง','ปลอม',c,a])]
function game(k){
 let n=0,score=0
 function next(){
 if(n===5){state[2+k]=Math.max(score,state[2+k]);save();pane.innerHTML=`<h2>ได้ ${score}/5 คะแนน</h2>สถิติสูงสุด ${state[2+k]}/5 <button data-lab="${k+1}">เล่นอีกครั้ง</button>`;return}
 const [q,a,b,c,why]=games[k][n]
 pane.innerHTML=`<b>ข้อ ${n+1}/5 · ${score} คะแนน</b><h3>${q}</h3><button>${a}</button><button>${b}</button><div role="status"></div>`
 pane.querySelectorAll('button').forEach((el,i,all)=>el.onclick=()=>{
 all.forEach(x=>x.disabled=true);all[c].style.background='#b9f8dc'
 if(i===c)score++
 pane.lastChild.innerHTML=`<p>${i===c?'ถูกต้อง!':'ยังไม่ถูก'} ${why}</p><button>${n===4?'ดูคะแนน':'ถัดไป →'}</button>`
 pane.lastChild.lastChild.onclick=()=>{n++;next()}
 })
 }next()
}
const records=[]
function add(i,...texts){texts.flat(Infinity).filter(x=>typeof x==='string').forEach(x=>records.push([i,x.replace(/<[^>]*>/g,' ').replaceAll('|',' · ')]))}
pages.forEach((_,i)=>add(i,names[i],intro[i]))
for(let i=1;i<=3;i++){add(i,lessons[i],extra[i].map(x=>x.join(' · ')),casesByPage[i].join(' '))}
add(6,habits);[activity,chats,terms,resources].forEach((list,i)=>add(i+7,list.map(x=>x.slice(0,2).join(' · '))))
add(5,'โรงเรียนวัดสามัคคีธรรม เด็กชายฐิติโชค ชาวนา เด็กหญิงขวัญตา ใจหลัก ครูสุรีรัตน์ พึ่งชอุ่ม 087-1717062 smkt@gmail.com')
add(0,'ก่อนคลิก ลองถามตัวเอง ใครเป็นคนส่ง เขาอยากให้เราทำอะไร มีทางตรวจสอบโดยไม่กดลิงก์ไหม ถ้าเผลอกดไปแล้วให้หยุดกรอกข้อมูลและบอกผู้ใหญ่ที่ไว้ใจ')
add(5,'วัตถุประสงค์ เพื่อให้นักเรียนสังเกตกลลวงออนไลน์ ปกป้องบัญชี และฝึกตัดสินใจก่อนคลิกหรือแชร์ผ่านสถานการณ์จำลอง แหล่งอ้างอิง FTC Google Chrome')
add(4,'เกียรติบัตรกิจกรรม SafeSurf ผ่านแบบทดสอบ 9 จาก 12 ข้อ')
function lookup(bot){
 if(document.documentElement.lang==='en'&&window.ssEnglishSearch)return window.ssEnglishSearch(pane,bot,save)
 pane.innerHTML=`<p>${bot?'🤖 ถาม SafeBot จากเนื้อหาในเว็บ เช่น ลืมรหัสผ่าน หรือ OTP คืออะไร':'ค้นชื่อหน้าและเนื้อหาบทเรียน เช่น ข่าว หรือ ข้อมูลส่วนตัว'}</p><input type="search" aria-label="ค้นคำตอบ" placeholder="พิมพ์คำที่ต้องการ…"><div aria-live="polite"></div>`
 const input=pane.querySelector('input'),out=pane.lastChild
 input.oninput=()=>{
 let q=input.value.trim().toLowerCase();out.replaceChildren();if(!q)return
 let hits=records.filter(([i,t])=>t.toLowerCase().includes(q))
 if(bot){
 const keys=q.match(/otp|ฟิชชิง|ลิงก์|รหัสผ่าน|รหัส|แฮก|ข่าว|กลั่นแกล้ง|ข้อมูลส่วนตัว|โพสต์|หลอก|บัญชี|ไฟล์|ปลอม|qr|สิทธิ์|https|สแปม|คุกกี้|เพื่อน|ตำแหน่ง|เบอร์|แชร์/g)||[]
 if(!hits.length)hits=records.filter(([,t])=>keys.some(k=>t.toLowerCase().includes(k==='แฮก'?'อุปกรณ์ที่ไม่รู้จัก':k)))
 hits=hits.filter(([,t])=>t.length>35&&!t.endsWith('?')).sort((a,b)=>Number(b[1].includes(' · '))-Number(a[1].includes(' · '))).slice(0,3)
 }
 if(!bot)menu.forEach((name,i)=>{if(name.toLowerCase().includes(q)){const b=document.createElement('button');b.dataset.lab=i;b.textContent=name;out.append(b)}});if(!hits.length&&!out.children.length)out.textContent='ยังไม่พบคำตอบ ลองใช้คำสั้น ๆ เช่น OTP หรือ ลิงก์'
 hits.forEach(([i,t])=>{const a=document.createElement('a');a.href=link(i);a.textContent=t+'  → '+names[i];out.append(a)})
 save()
 };input.focus()
}
function password(){
 pane.innerHTML='<p>ใช้รหัสสมมติเท่านั้น ประเมินในเครื่องโดยไม่บันทึก เป็นเพียงค่าประมาณ</p><input aria-label="รหัสสมมติ" type="password" maxlength="128" autocomplete="new-password" placeholder="ลองพิมพ์รหัสสมมติ"><progress max="4" value="0"></progress><output aria-live="polite"></output>'
 const input=pane.querySelector('input')
 input.oninput=()=>{
 const s=input.value,n=Array.from(s).length
 let level=n===0?0:n<8?1:n<12?2:n<16?3:4
 if(/password|123456|qwerty|abcdef|^(.{1,6})\1+$/i.test(s)||new Set(s).size<5)level=Math.min(level,1)
 pane.querySelector('progress').value=level
 pane.lastChild.textContent=['','อ่อนมาก ลองเลี่ยงคำยอดนิยมและตัวซ้ำ','ยังสั้น ลองเพิ่มคำที่ไม่เกี่ยวกัน','ดีขึ้น ลองเพิ่มความยาวถึง 16 ตัว','ยาวดีแล้ว ควรใช้แยกแต่ละบัญชีและเปิดยืนยันสองขั้นตอน'][level]
 }
}
function certificate(){
 if(state[1]<9){pane.innerHTML='ผ่านแบบทดสอบอย่างน้อย 9/12 ข้อก่อนรับเกียรติบัตร '+nav(4);return}
 pane.innerHTML='<p>เกียรติบัตรกิจกรรม SafeSurf · คะแนนสูงสุด '+state[1]+'/12</p><input maxlength="80" aria-label="ชื่อผู้เรียน" placeholder="ชื่อและนามสกุล"><button>ดาวน์โหลด PNG</button><output></output>'
 pane.querySelector('button').onclick=()=>{
 const name=pane.querySelector('input').value.trim()
 if(!name){pane.lastChild.textContent='กรุณากรอกชื่อ';return}
 const canvas=document.createElement('canvas');canvas.width=1800;canvas.height=1240
 const c=canvas.getContext('2d')
 c.fillStyle='#092554';c.fillRect(0,0,1800,1240);c.fillStyle='#f4faff';c.fillRect(48,48,1704,1144)
 c.strokeStyle='#cb9f45';c.lineWidth=5;c.strokeRect(68,68,1664,1104)
 c.textAlign='center'
 function line(t,y,size,color='#102651'){c.fillStyle=color;c.font='bold '+size+'px Kanit,Tahoma,sans-serif';c.fillText(t,900,y,1500)}
 line('✦   SafeSurf   ✦',205,65,'#145bea');line('เกียรติบัตรการเรียนรู้',365,96);line('มอบให้แก่',490,48);line(name,660,90,'#1051c5')
 line('ผ่านแบบทดสอบเรื่อง ท่องเว็บอย่างปลอดภัย',810,58);line('ด้วยคะแนน '+state[1]+' จาก 12 คะแนน',915,49);line('กิจกรรม SafeSurf   •   '+new Date().toLocaleDateString('th-TH'),1080,38)
 const a=document.createElement('a');a.download='SafeSurf.png';a.href=canvas.toDataURL();a.click()
 }
}
function size(){
 document.documentElement.style.setProperty('--reading',1+state[4]*.125)
 document.body.classList.toggle('zoomText',!!state[4])
}
size()
function reader(){
 pane.innerHTML='<button>ก−</button><button>ก ปกติ</button><button>ก+</button><button>เต็มจอ / ออก</button><button>อ่านภาษาไทย</button><button>หยุดอ่าน</button><output role="status"></output>'
 const status=pane.lastChild
 pane.querySelectorAll('button').forEach((b,i)=>b.onclick=async()=>{
 if(i<3){state[4]=i===1?0:Math.max(-1,Math.min(4,state[4]+i-1));size();save();status.textContent='ขนาด '+(100+state[4]*12.5)+'%';return}
 if(i===3){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();lab.close()}catch{status.textContent='เบราว์เซอร์นี้ไม่รองรับการเปิดเต็มจอ'}return}
 if(!window.speechSynthesis){status.textContent='ไม่พบระบบอ่านเสียงในเครื่อง';return}
 speechSynthesis.cancel()
 if(i===5){status.textContent='หยุดอ่านแล้ว';return}
 const voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('th'))
 const chunks=$('main').innerText.match(/[^\n]{1,160}/gu)||[]
 function speak(){
 if(!chunks.length){status.textContent='อ่านจบแล้ว';return}
 const u=new SpeechSynthesisUtterance(chunks.shift());u.lang='th-TH';if(voice)u.voice=voice
 u.onend=speak;u.onerror=()=>status.textContent='อ่านไม่ได้ โปรดตรวจสอบเสียงภาษาไทยในเครื่อง'
 speechSynthesis.speak(u)
 }
 status.textContent='กำลังอ่าน… ปิดหน้าต่างนี้เพื่ออ่านตามได้';speak()
 })
}
function openLab(i){
 if(!lab.open)lab.showModal()
 lab.querySelectorAll('#tools button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 pane.innerHTML=''
 if(i===0){
 const count=[1,2,4].filter(bit=>state[0]&bit).length
 pane.innerHTML=`<h3>เรียนแล้ว ${count}/3 บท</h3><progress value="${count}" max="3"></progress>${[1,2,3].map(j=>'<a href="'+link(j)+'">'+(state[0]&(1<<(j-1))?'✅ ':'○ ')+names[j]+'</a>').join('')}<p>${count===3?'🏅 นักท่องเว็บปลอดภัย':'กดเรียนจบท้ายแต่ละบทเพื่อรับเหรียญ'} ${state[1]>=9?'🏆 ผ่านแบบทดสอบ':''} ${state[2]===5&&state[3]===5?'🥇 เซียนเกม':''}</p>สถิติสูงสุด · จับผิดเว็บ ${state[2]}/5 · จริงหรือปลอม ${state[3]}/5<a href="quiz.html">แบบทดสอบ ${state[1]}/12 · ผ่านที่ 9 →</a><small>${saved?'บันทึกในเบราว์เซอร์นี้':'พื้นที่เก็บข้อมูลไม่พร้อมใช้งาน'}${file?' · เปิดไฟล์โดยตรง ให้ใช้ลิงก์ในเว็บเพื่อส่งต่อความก้าวหน้า':''}</small>`
 save()
 }else if(i<3)game(i-1)
 else if(i===3)password()
 else if(i<6)lookup(i===4)
 else if(i===6)reader()
 else certificate()
 lab.scrollTop=0
}
lab.onclose=()=>pane.replaceChildren()
document.addEventListener('click',e=>{const b=e.target.closest('[data-lab]');if(b)openLab(+b.dataset.lab)})
window.finishQuiz=(score,box)=>{
 state[1]=Math.max(state[1],score);save()
 box.insertAdjacentHTML('beforeend',score>=9?'<p>ผ่านแล้ว! 🎉</p><button class="btn" data-lab="7">รับเกียรติบัตร</button>':'<p>ยังไม่ถึง 9 คะแนน ลองทบทวนบทเรียนแล้วสอบอีกครั้ง</p>')
 if(score>=9&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
 for(let i=0;i<65;i++){
 const bit=document.createElement('span');bit.className='confetti';bit.style.left=Math.random()*100+'vw';bit.style.background=['#ffae22','#18edcd','#438cff','#ff6e98'][i%4];document.body.append(bit)
 bit.animate([{transform:'translateY(-5vh)'},{transform:'translateY(108vh) rotate(720deg)'}],{duration:1500+Math.random()*1500,delay:Math.random()*500}).onfinish=()=>bit.remove()
 }
}
save()
})()


// Page views, grouped by Bangkok calendar date.
;(()=>{
 const localFile=location.protocol==='file:'
 if(localFile&&p!==0)return
 const dateKey=d=>new Date(d+7*3600000).toISOString().slice(0,10)
 const dayList=()=>Array.from({length:7},(_,i)=>dateKey(Date.now()-(6-i)*86400000))
 const key='safeSurf.views.v1'
 const fmt=n=>n.toLocaleString('th-TH')
 function local(){
  const dates=dayList(),day=dates[6]
  const old=JSON.parse(localStorage.getItem(key)||'{"total":0,"days":{}}')
  const days=Object.fromEntries(dates.map(d=>[d,Number(old.days[d])||0]))
  days[day]++
  const data={total:(Number(old.total)||0)+1,days}
  localStorage.setItem(key,JSON.stringify(data))
  return data
 }
 if(!p)article.insertAdjacentHTML('beforeend',`<section class="visits" aria-label="สถิติการเข้าชม"><div class="viewTitle"><h2><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3v18h18M7 16v-4m5 4V8m5 8V4"/></svg> สถิติการเข้าชม</h2><span id="scope">กำลังโหลด…</span></div><div id="totals"></div><small id="countNote"></small></section>`)
 function draw(data,shared){
  if(p)return
  const dates=dayList(),values=dates.map(d=>data.days[d]||0)
  const max=Math.max(1,...values)
  const nums=[data.total,values[6],values.reduce((a,b)=>a+b,0)]
  document.querySelector('#scope').textContent=shared?'ทุกเครื่องบนเซิร์ฟเวอร์นี้':localFile?'หน้าแรก · เบราว์เซอร์นี้':'ทุกหน้า · เบราว์เซอร์นี้'
  document.querySelector('#totals').innerHTML=nums.map((v,i)=>`<div class="stat"><span>${['ยอดชมสะสม','วันนี้','รวม 7 วัน'][i]}</span><div><b>${fmt(v)}</b> ครั้ง</div></div>`).join('')+
  '<div class="week">'+dates.map((d,i)=>`<div title="${d} · ${fmt(values[i])} ครั้ง"><span>${fmt(values[i])}</span><div style="--height:${values[i]*52/max}px"></div>${i===6?'วันนี้':d.slice(8)+'/'+d.slice(5,7)}</div>`).join('')+'</div>'
  document.querySelector('#countNote').textContent='นับทุกครั้งที่เปิดหรือรีโหลด'+(localFile?'หน้าแรก':'หน้าเว็บ')+' รวมการเข้าชมซ้ำ · เวลาไทย'+(shared?'':' · ล้างข้อมูลเว็บไซต์แล้วตัวเลขจะเริ่มใหม่')
 }
 async function count(){
  if(!localFile)try{
   const res=await fetch('./views.json',{cache:'no-store',signal:AbortSignal.timeout(2800)})
   if(res.ok&&(await res.json()).safeSurf===1){
    const update=await fetch('./views.json',{method:'POST',headers:{'X-SafeSurf':'view'},signal:AbortSignal.timeout(3500)})
    if(!update.ok)throw Error()
    draw(await update.json(),true);return
   }
  }catch{}
  try{draw(local(),false)}catch{if(!p)document.querySelector('#scope').textContent='บันทึกสถิติไม่ได้ในเบราว์เซอร์นี้'}
 }
 count()
})()



