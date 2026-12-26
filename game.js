{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// ---------- content: edit the questions here. a = animal the option leans towards, r = Bernie's reply
const Q=[
 {place:'ชานชาลา',say:'มูมู่ นายตรวจตั๋ว: "ตั๋วใบนี้ไม่ต้องกรอกชื่อ แค่บอกเราว่าปีนี้ของเธอ อากาศเป็นยังไง"',q:'ถ้าเปรียบปีนี้เป็นสภาพอากาศ โดยรวมแล้วเป็นแบบไหน',why:'เปิดเรื่องแบบไม่ต้องเล่ารายละเอียด',see:'อากาศและเพลงเปลี่ยนตามคำตอบทั้งเกม',
  o:[{t:'หิมะโปรยเบาๆ เงียบแต่สวยดี',a:'bear',v:'calm',short:'หิมะโปรยเบาๆ',r:'เรียบง่ายดีจัง ฟังแล้วรู้สึกสบายใจตามไปด้วยเลย'},{t:'พายุหิมะ มองแทบไม่เห็นทาง',a:'ibex',v:'storm',short:'พายุหิมะ',r:'พายุขนาดนี้ เธอยังมาถึงวันนี้ได้ สุดยอดเลยนะ'},{t:'แดดออกหลังหิมะตก',a:'fox',v:'sun',short:'แดดหลังหิมะ',r:'อบอุ่นจังเลย'},{t:'หมอกลง ยังไม่แน่ใจเลย',a:'owl',v:'fog',short:'หมอกบางๆ',r:'ยังไม่แน่ใจก็ไม่เป็นไรเลย ไปด้วยกันก่อนนะ'}]},
 {place:'ริมหน้าต่างรถไฟ',say:'พอรถไฟออก มีแสงดวงเล็กๆ ลอยตามมา มูมู่บอกว่านั่นคือเรื่องดีๆ ของปีนี้',q:'ปีนี้มีเรื่องไหนที่นึกถึงทีไรก็ยังยิ้มได้',multi:2,why:'เริ่มจากเรื่องดีก่อนลงลึก',see:'เลือกแล้วแสงลอยขึ้นมานอกหน้าต่าง และไปแขวนบนต้นไม้ในฉากทะเลสาบ',
  o:[{t:'ได้หัวเราะกับคนที่อยู่ด้วยแล้วสบายใจ',a:'owl',r:'แค่ฟังเราก็ยิ้มตามแล้ว'},{t:'ทำบางอย่างสำเร็จ แม้จะเป็นเรื่องเล็กๆ',a:'ibex',r:'ไม่ว่าจะเรื่องไหน เธอก็ทำได้จริงๆ นะ'},{t:'ได้ไปในที่ที่อยากไป',a:'fox',r:'ได้ไปแล้ว! ตื่นเต้นตามไปด้วยเลย'},{t:'มีคนใจดีกับเราในวันที่ไม่ไหว',a:'swan',r:'ดีจังที่วันนั้นมีเขาอยู่'},{t:'วันธรรมดาที่ไม่มีอะไรต้องกังวล',a:'bear',r:'วันสบายๆ แบบนี้แหละ ดีที่สุดแล้ว'},{t:'ยังนึกไม่ออก',none:1,r:'นึกไม่ออกก็ไม่เป็นไรเลย นั่งดูวิวกับเราก่อนนะ'}]},
 {place:'ชั้นวางกระเป๋า',say:'"อึ้บ... ใบนี้แน่นเอี๊ยดเลย" มูมู่ยกกระเป๋าขึ้นวางบนเบาะ',q:'ในกระเป๋าปีนี้ มีเรื่องอะไรอยู่บ้าง',r0:'กระเป๋าแน่นเลย ปีนี้เจอมาหลายเรื่องเลยเนอะ',multi:3,btn:'ติดป้ายกระเป๋า',why:'ให้เห็นว่าแบกอะไรอยู่',see:'เลือกหนึ่งอย่าง ป้ายบนกระเป๋าเพิ่มหนึ่งใบ และกลับมาอีกครั้งหน้าเตาผิง',
  o:[{t:'ความคาดหวังของคนอื่น',a:'swan',r:'มีคนหวังกับเธอเยอะเลย ปีนี้เหนื่อยบ้างไหม'},{t:'ความคาดหวังที่มีต่อตัวเอง',a:'ibex',r:'เธอตั้งใจกับตัวเองมากจริงๆ แค่นี้ก็ดีมากแล้วนะ'},{t:'เรื่องงาน เรื่องเรียน หรือเรื่องเงิน',a:'bear',r:'เรื่องพวกนี้ไม่มีวันหยุดเลยเนอะ ปีนี้เธอผ่านมาเยอะจริงๆ'},{t:'ความสัมพันธ์กับครอบครัว เพื่อน หรือคนรัก',a:'owl',r:'เธอรักเขามากๆ เลย อย่าลืมรักตัวเองด้วยนะ'},{t:'ปีนี้กระเป๋าเบามาก',none:1,r:'ตัวเบาสบายเลย! ดีจัง ขอให้เป็นแบบนี้ไปนานๆ นะ'}]},
 {place:'ในอุโมงค์',say:'พอมีแสง ก็เห็นใครคนหนึ่งในกระจก เขาดูคล้ายเธอมาก',q:'ถ้าคนใกล้ตัวใช้ชีวิตแบบเธอมาทั้งปี อยากบอกเขาว่าอะไร',multi:2,why:'เรามักใจดีกับคนอื่นมากกว่าตัวเอง ข้อนี้ให้ลองมองตัวเองจากข้างนอก',see:'เงาในกระจกคือคนที่กำลังจะได้ยินคำนั้น',
  o:[{t:'พักบ้างนะ',a:'bear',r:'เธอก็ด้วยนะ พักบ้าง เหนื่อยมาทั้งปีแล้ว'},{t:'ภูมิใจในตัวเธอนะ',a:'ibex',r:'ใช่ไหมล่ะ! เธอก็เก่งมากๆ เลยนะ ฉันก็ภูมิใจในตัวเธอ'},{t:'ออกมาจากตรงนั้นได้แล้ว',safe:1,a:'swan',r:'อื้ม ออกมากันเถอะ ฉันอยู่ข้างเธอนะ'},{t:'มาถูกทางแล้ว ไปต่อเลย',a:'fox',r:'ไปกันต่ออ!'}]},
 {place:'ต้นไม้ริมทะเลสาบ',say:'แสงที่ลอยตามมาไปอยู่บนต้นไม้แล้ว เหลือดาวบนยอดที่ยังมืด "ดวงนี้ของเธอ" มูมู่บอก',alt:'มูมู่แขวนไฟไว้ให้ทั้งต้น เหลือดาวบนยอดที่ยังมืด "ดวงนี้ของเธอ"',q:'ปีนี้รู้สึกเป็นตัวเองที่สุดตอนไหน',multi:2,why:'พักจากเรื่องหนัก กลับมาหาตัวเองในแบบที่ชอบ',see:'ตอบแล้วดาวบนยอดต้นสว่างขึ้น',
  o:[{t:'ตอนอยู่คนเดียว',a:'bear',r:'อยู่กับตัวเองนี่สบายใจที่สุดเลยเนอะ'},{t:'ตอนอยู่กับบางคน',a:'owl',r:'มีคนที่อยู่ด้วยแล้วเป็นตัวเองได้เต็มที่ ดีมากๆ เลยเนอะ'},{t:'ตอนทำสิ่งที่ชอบ',a:'ibex',r:'แค่พูดถึงสิ่งที่ชอบ ตาเธอก็เป็นประกายแล้ว!'},{t:'ตอนได้ทำสิ่งใหม่',a:'fox',r:'สนุกใช่ไหมล่ะ! ได้เจอตัวเองในมุมใหม่ๆ ด้วย'},{t:'ตอนที่กล้าพูดหรือกล้าปฏิเสธ',a:'swan',r:'เริ่ดมาก! พูดออกไปแล้วโล่งเลยใช่ไหม'},{t:'นึกไม่ออกเลย',none:1,r:'นึกไม่ออกก็ไม่เป็นไรนะ เธอแบบตอนนี้ก็ดีอยู่แล้ว'}]},
 {place:'สถานีโบสถ์กลางป่าสน',say:'รถไฟจอดที่สถานีโบสถ์ ที่นั่งข้างเธอยังว่าง "ขอนั่งด้วยได้ไหม" มูมู่ถาม',q:'คำไหนที่รอฟัง แต่ยังไม่มีใครพูดกับเธอ',multi:2,why:'ให้ได้ยินคำที่รอ จากใครสักคนจริงๆ ในตอนนั้น',see:'มูมู่มานั่งที่ว่าง แล้วพูดคำนั้นให้ฟัง',
  o:[{t:'เก่งมากแล้วนะ',a:'ibex',r:'เธอเก่งที่สุดเลยนะ! บอกตัวเองบ่อยๆ ได้เลย'},{t:'ขอบคุณนะ',a:'owl',r:'ขอบคุณสำหรับทุกๆ อย่างที่เธอทำเลยนะ'},{t:'ขอโทษนะ',a:'swan',r:'ขอโทษนะ เธอไม่ควรต้องรอคำนี้นานขนาดนี้เลย'},{t:'ฉันอยู่ตรงนี้นะ',a:'bear',r:'ฉันอยู่ตรงนี้นะ ไม่ไปไหน นั่งไปด้วยกันจนสุดทางเลย'},{t:'ปีนี้ได้ยินครบแล้ว',none:1,r:'ดีจัง! เธอสมควรได้ยินทุกคำเลย'}]},
 {place:'กระท่อมกลางหิมะ',say:'รถไฟจอดพัก มูมู่ชวนมาผิงไฟ "เตานี้ไฟแรงหรือเบา แล้วแต่ใจคนมานั่งนะ"',q:'ปีนี้เธอคิดว่าได้ใช้ชีวิตขนาดไหน',why:'คำถามหลักของทั้งเกม ไม่คิดคะแนนและไม่ขึ้นบนการ์ด',see:'ไฟในเตาแรงหรือเบาตามคำตอบ แต่ไม่ดับ',
  o:[{t:'เต็มที่เลย',fire:1.35,r:'ปีนี้คุ้มมากใช่ไหมล่ะ ขอบคุณที่เธอใช้ชีวิตได้เต็มที่ขนาดนี้นะ'},{t:'เต็มที่เป็นบางช่วง',fire:1.1,r:'ช่วงที่เต็มที่ เธอก็เต็มที่จริงๆ นะ แค่นั้นก็สุดยอดแล้ว'},{t:'น้อยกว่าที่อยาก เพราะใช้ไปเพื่อคนอื่น',fire:.8,r:'เธอให้คนอื่นไปเยอะมากเลย ช่วงนี้ขอเป็นเวลาของเธอบ้างนะ'},{t:'แค่ผ่านไปวันๆ',fire:.58,care:1,r:'แค่ผ่านแต่ละวันมาได้ก็ใช้แรงเยอะเหมือนกันนะ'},{t:'แค่รอดมาได้ก็สุดแรงแล้ว',fire:.46,care:1,r:'สุดแรงแล้วจริงๆ เนอะ ดีใจที่เธออยู่ตรงนี้นะ'}]},
 {place:'เปิดกระเป๋าหน้าเตาผิง',say:'มูมู่ดูของในกระเป๋า แล้วถามเบาๆ',q:'ที่ยังไม่วางลงสักที เป็นเพราะอะไร',multi:2,carry:1,why:'เข้าใจว่าทำไมยังถืออยู่ ก่อนถามว่าอยากวางไหม',see:'กระเป๋าใบเดิมกลับมา พร้อมป้ายเท่าที่เลือกไว้',
  o:[{t:'กลัวคนอื่นหรือตัวเองผิดหวัง',r:'เธอใส่ใจมากจริงๆ นะ ใจดีกับคนอื่นแล้ว ใจดีกับตัวเองด้วยน้า'},{t:'กลัวว่าที่ทำมาจะเสียเปล่า',r:'ทุ่มเทมาขนาดนี้ เสียดายก็ไม่แปลกเลยนะ'},{t:'มีคนหรือภาระที่ยังต้องดูแล',r:'เธอรับผิดชอบมาตลอดเลย วันไหนเหนื่อย อย่าลืมใจดีกับตัวเองเยอะๆ นะ'},{t:'ยังรัก ยังหวัง เลยเลือกถือไว้',r:'ยังรัก ยังหวังอยู่ ก็ไม่ผิดเลยนะ<br>เป็นกำลังใจให้เสมอนะ'},{t:'ถือจนชิน ลืมไปว่าวางได้',r:'ถือมานานจนชินเลยเนอะ ลองวางลงสักแป๊บนึงดูไหม'}]},
 {place:'หน้าเตาผิง',say:'มูมู่เก็บที่ว่างหน้าเตาไว้ให้ "วางตรงนี้ได้เลย"',q:'คืนนี้อยากวางอะไรลงบ้าง',multi:4,btn:'วางลงตรงนี้',carry:1,bag:1,none:'ยังไม่พร้อมวางอะไรเลย',why:'ได้ปล่อยของจากข้อ 3 และมีสิทธิ์ตอบว่ายังไม่พร้อม',see:'ของที่เลือกถูกหยิบออกจากกระเป๋าไปวางหน้าเตา ไฟอุ่นขึ้น',rs:['ใครจะหวังยังไงก็ปล่อยเขาไปก่อน เธอไปตามจังหวะของเธอเลย', 'ไม่ต้องเป๊ะทุกอย่างก็ได้ ปล่อยไหลไปบ้าง เดี๋ยวก็ดีเอง', 'พักเลย หลังปีใหม่ค่อยว่ากัน', 'รักคนอื่นมาเยอะแล้ว คราวนี้กลับมารักตัวเองบ้างนะ'],r0:'วางหมดนี่เลย! โล่งขึ้นบ้างไหม',r1:'ยังไม่พร้อมก็ไม่เป็นไรเลย แต่ถ้าวันไหนไม่ไหว ลองค่อยๆ ปล่อยดูนะ',o:[]},
 {place:'โกโก้แก้วสุดท้าย',say:'มูมู่ยกแก้วโกโก้ขึ้น "แก้วนี้ให้ตัวเธอเอง"',q:'ก่อนออกเดินทางต่อ อยากขอบคุณตัวเองเรื่องไหน',multi:2,btn:'ชนแก้ว',why:'หลังวางเรื่องหนัก ให้หันมาเห็นสิ่งดีที่ตัวเองทำไว้',see:'ตอบแล้วกระต่ายกับมูมู่ยกแก้วขึ้นพร้อมกัน',
  o:[{t:'ที่ไม่ยอมแพ้ แม้จะช้า',a:'ibex',r:'ช้าหน่อยก็ไม่เป็นไรเลย เดินมาไกลขนาดนี้แล้ว เก่งมากเลย!'},{t:'ที่ยอมพักเมื่อไม่ไหว',a:'bear',r:'เดินบ้าง พักบ้าง ขอบคุณที่ดูแลตัวเองนะ'},{t:'ที่กล้าเริ่มอะไรใหม่',a:'fox',r:'ลองของใหม่แล้วเริ่มสนุกใช่ไหมล่ะ ไว้ลองอะไรใหม่ๆ อีกเยอะๆ นะ'},{t:'ที่กล้าเดินออกมา',a:'fox',r:'เธอกำลังจะสบายใจขึ้นเรื่อยๆ กับเส้นทางใหม่นะ ขอบคุณที่กล้าเลือกเดินออกมานะ'},{t:'ที่ใจดีกับตัวเอง',a:'swan',r:'ดีจังเลย! ปีหน้าก็ใจดีกับตัวเองแบบนี้ต่อไปนะ'}]},
 {place:'ท่าน้ำสุดราง',say:'สุดรางเป็นท่าน้ำ มีของขวัญวางอยู่กล่องหนึ่ง เขียนว่า "จากเธอ ถึงเธอ"',q:'ปีหน้า อยากให้อะไรเป็นของขวัญตัวเองมากที่สุด',why:'จบด้วยสิ่งที่อยากให้ตัวเอง ไม่ใช่เป้าหมายที่ต้องทำให้ได้',see:'ตอบแล้วกล่องของขวัญเปิดออก และคำตอบขึ้นบนการ์ด',
  o:[{t:'ความกล้า',a:'fox',short:'ความกล้า',r:'ปีหน้าลุยเลย! กลัวนิดหน่อยก็ไม่เป็นไร เธอทำได้แน่นอน'},{t:'ความใจดีกับตัวเอง',a:'swan',short:'ใจดีกับตัวเอง',r:'พลาดก็ไม่เป็นไรนะ เริ่มใหม่ได้เสมอ<br>วันไหนเหนื่อย กอดตัวเองแน่นๆ นะ'},{t:'เวลาพักแบบไม่รู้สึกผิด',a:'bear',short:'เวลาพัก',r:'พักให้เต็มที่เลย! ชาร์จแบตให้เต็มจะได้มีแรงเดินต่อ'},{t:'เวลากับคนที่รัก',a:'owl',short:'เวลากับคนที่รัก',r:'ใช้เวลาด้วยกันให้คุ้มค่าที่สุดไปเลยนะ'},{t:'ความมั่นคงในชีวิต',a:'ibex',short:'ความมั่นคง',r:'ขอให้ปีหน้ามั่นคงขึ้นนะ ค่อยๆ ไป เธอวางรากฐานไว้ดีแล้ว'},{t:'ความสนุกในชีวิต',a:'fox',short:'ความสนุก',r:'ปีหน้าสนุกแน่!<br>อยากไปไหน อยากลองอะไร จัดเลย'}]}
];
const A={
 bear:{n:'หมีจำศีล',s:'รู้ว่าเมื่อไหร่ควรพัก',d:'หมีจำศีลไม่ใช่เพราะขี้เกียจ แต่เพราะรู้ว่าต้องเก็บแรงไว้ ปีหน้าเธอก็พักได้เหมือนกันนะ ไม่ต้องรอให้หมดแรงก่อน',m:'ปีหน้าพักให้เยอะขึ้นนะ'},
 fox:{n:'จิ้งจอกกลางหิมะ',s:'ไม่แน่ใจ แต่ก็กล้าลอง',d:'จิ้งจอกกระโดดลงหิมะ ทั้งที่มองไม่เห็นว่ามีอะไรอยู่ข้างใต้ เธอก็เหมือนกัน ไม่แน่ใจก็ยังกล้าลอง พลาดบ้างก็ลุกขึ้นมาลองใหม่',m:'กล้าลองแบบนี้ต่อไปนะ'},
 ibex:{n:'แพะภูเขา',s:'ค่อยๆ ไป แต่ไปถึง',d:'แพะภูเขาปีนหน้าผาทีละก้าว ปีนี้ทางของเธอก็ชันกว่าที่คนอื่นเห็น ลองหันกลับไปดูบ้างนะ ว่าปีนมาสูงแค่ไหนแล้ว',m:'มาไกลมากแล้ว เก่งมาก'},
 owl:{n:'นกฮูกกลางคืน',s:'ใส่ใจเรื่องเล็กๆ ของทุกคน',d:'นกฮูกได้ยินเสียงเบาๆ ที่คนอื่นไม่ทันฟัง เธอก็ใส่ใจคนรอบตัวแบบนั้น ปีหน้าขอให้มีคนตั้งใจฟังเธอบ้างนะ',m:'ปีหน้าเล่าให้คนอื่นฟังบ้างนะ'},
 swan:{n:'หงส์ทะเลสาบ',s:'ข้างนอกดูนิ่ง ข้างในสู้สุดๆ',d:'หงส์ดูลอยนิ่งๆ แต่ใต้น้ำพายอยู่ตลอด ใครๆ ก็คิดว่าเธอไหว มีแต่เธอที่รู้ว่าเหนื่อยแค่ไหน ปีหน้าไม่ต้องไหวทุกวันก็ได้นะ',m:'ไม่ต้องไหวทุกวันก็ได้นะ'}};
// ---------- journey
const ST=[{k:'cover',s:'platform'},{k:'q',s:'platform',q:0},{k:'t',s:'travel',h:'ปู๊น ปู๊น',p:'ข้างนอกเป็นอากาศแบบปีของเธอเลย ลองมองดูสิ'},{k:'q',s:'cabin',q:1},{k:'q',s:'cabin',q:2},{k:'t',s:'enter',auto:6400,h:'ข้างหน้าเป็นอุโมงค์',p:'"จับดีๆ นะ เดี๋ยวจะมืดสักพัก" มูมู่บอก',b:'เข้าอุโมงค์'},{k:'lamp',s:'tunnel'},{k:'q',s:'tunnel',q:3},{k:'t',s:'exit',h:'ออกจากอุโมงค์แล้ว',p:'ข้างหน้าเป็นทะเลสาบ มีต้นคริสต์มาสต้นใหญ่อยู่ริมน้ำ'},{k:'q',s:'lake',q:4},{k:'q',s:'church',q:5},{k:'q',s:'hut',q:6},{k:'open',s:'open',carry:1},{k:'q',s:'hut',q:7},{k:'q',s:'hut',q:8},{k:'q',s:'hut',q:9},{k:'q',s:'boat',q:10},{k:'reveal',s:'boat'},{k:'end',s:'boat'}];
const fresh=()=>({v:10,i:0,r:0,a:{},lit:0,msg:null});
let G=fresh(),pick=[],t0=0,vis={},timer=0,cardBlob=null,vid=null,CL=null,gen=0;
const BAG=2,LIGHT=4; // question that fills the suitcase, and its "nothing heavy" answer
const light=a=>(a[BAG]||[])[0]===LIGHT,bagOf=a=>a[BAG]&&!light(a)?a[BAG]:a[BAG]?[]:[0,2,3];
const optsOf=(a,q)=>Q[q].bag?[...bagOf(a).map(i=>({t:Q[BAG].o[i].t,r:Q[q].rs[i],item:i})),{t:Q[q].none,none:1,r:Q[q].r1}]:Q[q].o,opts=q=>optsOf(G.a,q);
const picked=(a,q)=>(a[q]||[]).map(i=>optsOf(a,q)[i]).filter(Boolean);
function winner(){const s=Object.fromEntries(Object.entries(HEAD)); // small head starts even out how often each animal appears
  for(const k in G.a){const L=picked(G.a,k);for(const o of L)if(o.a)s[o.a]+=(k==BAG?1:k==10?1.1:1)/L.length}return Object.keys(s).sort((x,y)=>s[y]-s[x])[0]}
const HEAD={bear:0.09,fox:0,ibex:0.1,owl:0.6,swan:0.6};
const panel=$('#panel'),phone=$('#phone');
function go(i,r=0){gen++;clearTimeout(timer);G.i=Math.max(0,Math.min(ST.length-1,i));G.r=r;pick=[];render()}
// with an empty suitcase, the two questions about carrying are left out
const step=(i,d)=>{i+=d;while(ST[i]&&(ST[i].carry||ST[i].k==='q'&&Q[ST[i].q].carry)&&light(G.a))i+=d;return i};
const next=()=>go(step(G.i,1)),SKIP=[3,5,6,7,9,10];
// ---------- Mumu's letter: written from the player's own answers, nothing leaves the page
const LT={
 w:['เธอบอกว่าปีนี้เหมือนหิมะโปรยเบาๆ ดูเรียบๆ แต่ก็สวยในแบบของมัน','เธอบอกว่าปีนี้เหมือนพายุหิมะ ตอนเจอกันที่ชานชาลา หิมะยังเกาะโค้ตเธออยู่เลย แต่เธอก็มาถึงนะ','เธอบอกว่าปีนี้เหมือนแดดหลังหิมะตก อุ่นๆ กำลังดีเลย','เธอบอกว่าปีนี้เหมือนหมอกลง ยังไม่ต้องเห็นทางทั้งหมดก็ได้นะ ไปทีละนิดก็พอ'],
 d:['ไม่ต้องกลับมาเอาก็ได้นะ','ที่ทำมาทั้งปีก็ดีพอแล้ว','พรุ่งนี้ค่อยจัดการต่อ คืนนี้พักก่อน','วางเรื่องหนักใจลง ไม่ได้แปลว่าเลิกรักใครนะ'],
 k:['เธอบอกว่าปีนี้ใช้ชีวิตเต็มที่ ดีใจด้วยจริงๆ','เธอบอกว่าปีนี้ใช้ชีวิตเต็มที่เป็นบางช่วง แค่นี้ก็ดีแล้วนะ ไม่มีใครเต็มที่ได้ทุกวันหรอก','เธอบอกว่าปีนี้ใช้ชีวิตเพื่อคนอื่นเยอะ ปีหน้าแบ่งเวลาให้ตัวเองบ้างนะ ไม่ได้เห็นแก่ตัวเลย'],
 care:['เธอบอกว่าปีนี้แค่ผ่านไปวันๆ','เธอบอกว่าแค่รอดมาได้ก็สุดแรงแล้ว'],
 care2:'ขอบคุณที่บอกเรา ไม่ต้องผ่านเรื่องนี้คนเดียวนะ ลองเล่าให้คนที่ไว้ใจฟัง หรือโทร <a href="tel:1323">1323</a> สายด่วนสุขภาพจิตก็ได้',
 c:['ปีหน้าขอให้เธอกล้าเลือกสิ่งที่อยากได้จริงๆ','ปีหน้าขอให้เธอใจดีกับตัวเอง เหมือนที่ใจดีกับคนอื่น','ปีหน้าขอให้เธอได้พัก โดยไม่ต้องรู้สึกผิด','ปีหน้าขอให้เธอมีเวลาอยู่กับคนที่รัก แบบไม่ต้องรีบไปไหน','ปีหน้าขอให้ชีวิตเธอค่อยๆ มั่นคงขึ้น ในแบบที่เธอต้องการ','ปีหน้าขอให้เธอได้หัวเราะเยอะๆ และได้ลองทุกอย่างที่อยากลอง']};
const and=L=>L.length>1?L.slice(0,-1).join(' ')+' และ'+L[L.length-1]:L[0]||'';
function letter(a,k){const n=q=>(a[q]||[0])[0],P=q=>picked(a,q).filter(o=>!o.none).map(o=>o.t),down=picked(a,8).filter(o=>!o.none),smile=P(1),bag=P(BAG),me=P(4),word=P(5),thank=P(9),qt=L=>L.map(x=>`"${x}"`).join(' และ ');
  const out=[`${LT.w[n(0)]}${smile.length?` แล้วก็ยังมีเรื่องที่นึกถึงแล้วยิ้มได้ ${smile.length>1?'ทั้ง':'อย่าง'}${and(smile)}`:''}`];
  out.push(`${bag.length?`ในกระเป๋าปีนี้ของเธอมี${and(bag)}`:'ปีนี้กระเป๋าเธอเบามาก ดีใจด้วยนะ'}${P(3).length?` ตอนอยู่ในอุโมงค์ เธออยากบอกคนที่ใช้ชีวิตเหมือนเธอว่า ${qt(P(3))} เราว่าเธอเองก็ควรได้ยินคำนี้เหมือนกัน`:''}`);
  if(bag.length)out.push(down.length?`คืนนี้เธอวาง${and(down.map(o=>o.t))}ลงแล้ว ${LT.d[down.some(o=>o.item===3)?3:down[0].item]}`:'คืนนี้เธอยังไม่พร้อมวางอะไรลง ไม่เป็นไรเลย ไว้พร้อมเมื่อไหร่ค่อยวาง');
  out.push(A[k].d);
  out.push(`${me.length?`จำไว้นะ ว่าเธอเป็นตัวเองที่สุด${and(me)} ปีหน้าหาเวลาแบบนั้นให้ตัวเองบ่อยๆ`:'ถ้ายังนึกไม่ออกว่าเป็นตัวเองที่สุดตอนไหน ไม่ต้องรีบหาคำตอบนะ'}${word.length?` ส่วนคำที่เธอรอฟัง เราขอพูดอีกที ${qt(word)}`:''}`);
  if(a[6]?.length!==0)out.push(n(6)>2?`${LT.care[n(6)-3]} ${LT.care2}`:LT.k[n(6)]);
  out.push(`${thank.length?`อย่าลืมขอบคุณตัวเองด้วย ${and(thank)} `:''}${LT.c[n(10)]??'ปีหน้าขอให้เธอได้เจอเรื่องดีๆ ในแบบของเธอเองนะ'} ขอบคุณที่นั่งรถไฟมาด้วยกันนะ`);return out}
const letterHTML=(a,k)=>`<div class="letter"><p>ถึงเธอ</p>${letter(a,k).map(p=>`<p>${p}</p>`).join('')}<p class="sig">มูมู่ นายตรวจตั๋ว</p></div>`;
const LOG=['อากาศปีนี้','เรื่องที่ยังยิ้มได้','ในกระเป๋า','อยากบอกคนใกล้ตัวว่า','เป็นตัวเองที่สุด','คำที่รอฟัง','ได้ใช้ชีวิต','ที่ยังไม่ได้วาง เพราะ','วางไว้หน้าเตาผิง','ขอบคุณตัวเอง','ของขวัญปีหน้า'];
const log=()=>`<details><summary>ดูคำตอบทั้งหมดของฉัน</summary><p class="note" style="margin-top:0">เห็นแค่เธอคนเดียว ไม่อยู่บนการ์ด</p><dl class="log">${LOG.map((l,q)=>{const L=picked(G.a,q);return L.length?`<dt>${l}</dt><dd>${L.map(o=>o.t).join(', ')}</dd>`:''}).join('')}</dl></details>`;
const IN=[['ความคาดหวังของคนอื่น','จดหมายจากคนอื่นทั้งปึก ทุกฉบับขึ้นต้นว่า "เธอน่าจะ..."'],['ความคาดหวังที่มีต่อตัวเอง','สมุดเป้าหมายของเธอ ติ๊กครบแล้วยังเขียนต่อว่า "ยังไม่พอ"'],['งาน เรียน หรือเงิน','เอกสารกับบิลปึกใหญ่ จัดการไปแล้ว ก็มีมาใหม่ทุกที'],['ความสัมพันธ์','รูปถ่ายใบเดิม มุมยับหมดแล้ว เพราะหยิบมาดูบ่อย']];
function openPanel(){const T=bagOf(G.a),n=vis.sel;if(vis.open==null)return `<p class="say">มูมู่ยกกระเป๋ามาวางตรงหน้า ตั้งแต่ขึ้นรถไฟมายังไม่ได้เปิดเลย</p><h2>จำกระเป๋าใบนี้ได้ไหม</h2><button class="go" id="unzip">เปิดกระเป๋า</button>`;
  return `<p class="say">${n==null?'เรื่องทั้งปีของเธอ อยู่ในนี้หมดเลย':IN[n][0]}</p><h2>${n==null?'แตะดูทีละชิ้นได้นะ':IN[n][1]}</h2><div class="opts ${T.length>1?'two':''}">${T.map(k=>`<button class="o" data-item="${k}" aria-pressed="${k===n}">${IN[k][0]}</button>`).join('')}</div><button class="go" data-next ${vis.seen.size?'':'disabled'} style="margin-top:16px">${vis.seen.size?'ไปต่อ':'แตะดูสักชิ้นก่อน'}</button>`}
function unzip(){if(vis.open!=null)return;vis.open=now();sfx('thud');panel.innerHTML='<p class="say">แกร๊ก...</p>';timer=setTimeout(()=>{panel.innerHTML=openPanel()},still?100:1700)}
function look(k){if(vis.open==null||now()-vis.open<1.5)return;vis.sel=k;vis.selAt=now();vis.seen.add(k);sfx('pop');panel.innerHTML=openPanel()}
// shows the second reply; returns true if there was one still waiting
// Thai has no spaces between words and browsers sometimes split one (เนอ|ะ), so replies break only between phrases.
// A phrase wider than the screen may still wrap, but never inside its closing words.
const phrases=s=>s.replace(/ทุกๆ |ๆ (?=[^ ]{1,8}(?: |$))/g,m=>m.slice(0,-1)+'\u00a0').split(/( |<br>)/).map(p=>p===' '||p==='<br>'?p:`<span class="nb">${p.replace(/คราวนี้|ช่วงนี้/,'<span class="nb">$&</span>').replace(/(ใช่ไหม|ใหม่|เลย|ด้วย|บ้าง|ขนาดนี้)?(เนอะ|นะ|ไหม|ล่ะ)(["!]*)$/,'<span class="nb">$&</span>')}</span>`).join('');
const fit=()=>{const q=$('#qt');if(q)for(const n of q.querySelectorAll('p>.nb'))if(n.offsetWidth>q.clientWidth)n.classList.remove('nb')};
function second(){const P=document.querySelectorAll('#qt p');if(P.length<2||P[1].classList.contains('on'))return false;clearTimeout(timer);P[0].classList.remove('on');P[1].classList.add('on');document.querySelectorAll('.dots i').forEach((d,i)=>d.classList.toggle('on',i===1));hop.m=now();sfx('pop');return true}
const KEY='last-train-2026';let left=null;try{left=JSON.parse(localStorage.getItem(KEY))}catch{}if(!left||left.v!==10||!ST[left.i]||!left.i)left=null;
const keep=()=>{if(!G.i)return;left=null;try{ST[G.i].k==='end'?localStorage.removeItem(KEY):localStorage.setItem(KEY,JSON.stringify(G))}catch{}};
function render(){keep();
  const s=ST[G.i],end=s.k==='end';phone.classList.toggle('end',end);
  const down=G.a[8]&&(s.q>8||(s.q===8&&G.r))?picked(G.a,8).filter(o=>!o.none).map(o=>o.item):[],past=s.q>=6&&G.a[6]?.length&&(s.q>6||G.r);
  vis={w:G.a[0]?Q[0].o[G.a[0][0]].v:'calm',q:s.q,ans:G.r,at:now(),lit:G.lit||s.q===3,
    smile:s.q>1||G.r?picked(G.a,1).filter(o=>!o.none).map(o=>Q[1].o.indexOf(o)):[],star:s.q===4&&G.r?(picked(G.a,4)[0]?.none?.35:1):0,
    tags:s.q===2&&!G.r?[]:bagOf(G.a),empty:s.q>=2&&light(G.a)&&(s.q>2||!!G.r),down,open:null,sel:null,seen:new Set(),life:past?Q[6].o[G.a[6][0]].fire+(down.length?.2:0):1};
  if(s.k==='reveal'||end){vis.ani=winner();vis.rvAt=now()}
  const p=Math.min(1,G.i/(ST.length-2));$('#rail i').style.width=$('#rail b').style.left=p*100+'%';
  $('#back').style.visibility=$('#trip').style.visibility=G.i?'visible':'hidden';$('#rail').setAttribute('aria-valuenow',Math.round(p*100));mood(s.s);
  let h='';
  if(s.k==='cover'&&left)h=`<h1>รถไฟเที่ยวสุดท้ายของปี</h1><p class="big" style="margin-top:8px">เธอนั่งค้างไว้กลางทาง อยากไปต่อไหม</p><button class="go" id="resume">นั่งต่อ</button><button class="lite" id="start">เริ่มใหม่</button>`;
  else if(s.k==='cover')h=`<h1>รถไฟเที่ยวสุดท้ายของปี</h1><p class="big" style="margin-top:8px">คืนสุดท้ายของปี ขึ้นรถไฟไปย้อนดูปีนี้ด้วยกัน สุดทางมีใครบางคนรอเจอเธออยู่</p><button class="go" id="start">ขึ้นรถไฟ</button><p class="note" style="text-align:center">มีเพลงด้วย เปิดเสียงไว้นะ</p>`;
  else if(s.k==='t')h=`<h2>${s.h}</h2><p class="big">${s.p}</p><button class="go" data-next>${s.b||'นั่งต่อ'}</button>`;
  else if(s.k==='open')h=openPanel();
  else if(s.k==='lamp')h=`<p class="say">รถไฟเข้าอุโมงค์แล้ว มืดจนมองไม่เห็นอะไรเลย</p><h2>มีตะเกียงวางอยู่ข้างๆ</h2><button class="go" id="light">จุดตะเกียง</button>`;
  else if(s.k==='q'){const q=Q[s.q],o=opts(s.q),n=o.length-(o[o.length-1].none?1:0);
    if(!G.r)h=`<p class="say">${s.q===4&&!vis.smile.length?q.alt:q.say}</p><h2>${q.q}</h2>${q.multi&&n>1?`<p class="note" style="margin-top:2px">${q.multi>=n?'เลือกได้มากกว่าหนึ่งข้อ':`เลือกได้ไม่เกิน ${q.multi} ข้อ`}</p>`:''}<div class="opts ${o.length>2?'two':''}">${o.map((x,i)=>`<button class="o" data-o="${i}" ${q.multi?'aria-pressed="false"':''}>${x.t}</button>`).join('')}</div>${q.multi?`<button class="go" id="pack" disabled>${q.btn||'ตอบแบบนี้'}</button>`:''}${SKIP.includes(s.q)?'<button class="lite" id="skip" style="margin:2px 0 -8px">ขอข้ามข้อนี้</button>':''}`;
    else{const L=picked(G.a,s.q),R=[...new Set((L.length?L:[o[0]]).map(x=>x.r))].slice(0,2);if(q.r0&&L.length>2)R.splice(0,9,q.r0);const m='"';h=`<p class="say">${s.q===5?'มูมู่นั่งลงข้างๆ แล้วบอกว่า':s.q===3?'คนในกระจกตอบกลับมาว่า':q.place}</p><div class="quote" id="qt">${R.map((x,i)=>`<p class="${i?'':'on'}">${phrases(m+x+m)}</p>`).join('')}</div>${R.length>1?'<div class="dots" aria-hidden="true"><i class="on"></i><i></i></div>':''}${L.some(x=>x.care)?'<p class="note">ถ้าอยากคุยกับใครสักคน สายด่วนสุขภาพจิต โทร <a href="tel:1323">1323</a></p>':''}${L.some(x=>x.safe)?'<p class="note">ถ้าตรงนั้นไม่ปลอดภัย โทร <a href="tel:1300">1300</a> ได้ตลอด 24 ชั่วโมง</p>':''}<button class="go" data-next>${s.q===10?'ก้มดูเงาในน้ำ':'ไปต่อ'}</button>`;if(R.length>1)timer=setTimeout(second,2400+R[0].length*42)}}
  else if(s.k==='reveal')h=`<p class="say">เที่ยงคืนพอดี</p><h2>เอ๊ะ เงาในน้ำไม่ใช่กระต่ายนี่นา</h2><button class="go" data-next>ดูตัวเองในปีนี้</button>`;
  else{const a=A[winner()];if(G.msg==null)G.msg=a.m;
    h=`<p class="say" style="text-align:center">ตัวเธอในปีนี้คือ</p><h1 style="text-align:center">${a.n}</h1><canvas id="card" width="540" height="960" role="img" aria-label="การ์ดตั๋วรถไฟของคุณ: ${a.n} หิมะตกและมีพลุ"></canvas><button class="go" id="story" disabled>กำลังเตรียมวิดีโอ</button><p id="toast" role="status">กดแล้วเลือก Instagram จากนั้นแตะ สตอรี่</p><div class="opts two" style="margin-top:8px"><button class="o" id="svid" style="text-align:center" disabled>บันทึกวิดีโอ</button><button class="o" id="spic" style="text-align:center">บันทึกรูปนิ่ง</button></div><button class="lite" id="copy" style="width:100%;margin-top:8px">คัดลอกลิงก์เกม ไว้แปะในสตอรี่</button>
    <h2 style="margin-top:20px">จดหมายจากมูมู่</h2>${letterHTML(G.a,winner())}
    ${log()}<label for="msg" style="display:block;margin-top:20px;font-weight:700">แก้ข้อความบนการ์ด <span id="cnt" class="note">${G.msg.length}/44</span></label><input id="msg" maxlength="44" value="${esc(G.msg)}" autocomplete="off"><p class="note">บนการ์ดมีแค่ตัวละคร อากาศ ของขวัญปีหน้า และข้อความนี้ คำตอบเก็บไว้ในเครื่องของเธอเท่านั้น และลบเองเมื่อเล่นจบ เกมนี้เล่นเพื่อทบทวนตัวเอง ไม่ใช่แบบทดสอบทางจิตวิทยา</p><button class="lite" id="again">นั่งรถไฟอีกรอบ</button>`}
  panel.innerHTML=h;fit();panel.scrollTop=0;if(end){hit('finish');makeCard()}else if(cw){setTimeout(warm,450)}if(s.auto&&!still)timer=setTimeout(next,s.auto);
}
panel.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=ST[G.i];
  if(b.id==='resume'){audio();sfx('whistle');G=left;go(G.i,G.r)}
  else if(b.id==='start'){hit('play');audio();sfx('whistle');G=fresh();go(1)}
  else if('next'in b.dataset){if(second())return;sfx('pop');next()}
  else if(b.id==='light')ignite();else if(b.id==='unzip')unzip();else if(b.dataset.item!=null)look(+b.dataset.item)
  else if(b.dataset.o!=null){sfx('pop');const i=+b.dataset.o,q=Q[s.q];
    if(q.multi){const O=opts(s.q);if(pick.includes(i))pick=pick.filter(x=>x!==i);else if(O[i].none)pick=[i];else{pick=pick.filter(x=>!O[x].none);pick.push(i);if(pick.length>q.multi)pick.shift()}
      panel.querySelectorAll('.o').forEach((n,j)=>n.setAttribute('aria-pressed',pick.includes(j)));$('#pack').disabled=!pick.length;const real=pick.filter(x=>!O[x].none);if(s.q===1)vis.smile=real;if(s.q===2){vis.tags=real;vis.empty=pick.length&&!real.length;hop.k=now()}}
    else{G.a[s.q]=[i];hop.b=now();go(G.i,1)}}
  else if(b.id==='skip'){sfx('pop');G.a[s.q]=[];next()}
  else if(b.id==='pack'){G.a[s.q]=[...pick].sort((x,y)=>x-y);if(s.q===BAG){delete G.a[7];delete G.a[8]}sfx(s.q===2||s.q===8?'thud':s.q===1||s.q===4||s.q===9?'light':'pop');hop.b=now();if(s.q===9||s.q===5)hop.m=now();go(G.i,1)}
  else if(b.id==='story'){hit('share');story()}else if(b.id==='svid'){hit('save');save(vid,'last-train-2026.mp4','วิดีโอ')}else if(b.id==='spic'){hit('save');save(cardBlob,'last-train-2026.png','รูป')}
  else if(b.id==='copy'){hit('copy-link');(navigator.clipboard?.writeText('https://'+SITE)||Promise.reject()).then(()=>{b.textContent='คัดลอกแล้ว ใช้สติกเกอร์ลิงก์ใน IG แล้ววางได้เลย'},()=>{b.textContent='https://'+SITE;getSelection().selectAllChildren(b)})}
  else if(b.id==='again'){G=fresh();go(0)}});
panel.addEventListener('input',e=>{if(e.target.id==='msg'){$('#cnt').textContent=`${e.target.value.length}/44`;G.msg=e.target.value;clearTimeout(timer);timer=setTimeout(makeCard,700)}});
$('#back').onclick=()=>{if(G.r)go(G.i);else{const j=step(G.i,-1);if(ST[j].k==='lamp')G.lit=0;go(j,0)}};
// ---------- counting visits: GoatCounter, public site only (index.html loads it). Sends the step's name, never an answer or a result
// Every step carries where the visit came from (play/resting-nest-bio), so each source has its own funnel.
// Source: our own tagged links first, then the tag Instagram may add to a link in someone's bio, else direct.
const src=(()=>{const p=new URLSearchParams(location.search),m=p.get('utm_medium');let s=p.get('utm_campaign')==='resting.nest'&&/^(bio|story)$/.test(m)?'resting-nest-'+m:p.get('utm_content')==='link_in_bio'?'other-bio':'';
  try{if(s)sessionStorage.setItem('src',s);else s=sessionStorage.getItem('src')||''}catch{}return s||'direct'})();
const hit=step=>window.tally?.(`${step}/${src}`);
if(/utm_/.test(location.search)){hit('open'); // the tag is then taken off the address, so a link copied from the browser doesn't count as the bio again
  setTimeout(()=>{try{history.replaceState(null,'',location.pathname)}catch{}},4000)}
// ---------- stage
const now=()=>performance.now()/1000,hop={m:-9,b:-9},cv=$('#cv'),cx=cv.getContext('2d');
const jump=t=>{const u=(now()-t)*2.6;return u<1?Math.sin(u*Math.PI)*16:0};
let cw=0,ch=0,sc=1,ox=0,oy=0,last=0;
function size(){const r=$('#stage').getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(!r.width)return;cw=r.width;ch=r.height;cv.width=cw*d;cv.height=ch*d;sc=Math.max(cw/W,ch/H);ox=(cw-W*sc)/2;oy=ch-H*sc;cx.setTransform(d*sc,0,0,d*sc,ox*d,oy*d);last=0}
const ro=new ResizeObserver(size);ro.observe($('#stage'));
function ignite(){if(vis.litAt!=null)return;vis.litAt=now();sfx('light');panel.innerHTML='<p class="say">ติดแล้ว</p><p class="quote">ค่อยๆ สว่างนะ ไม่ต้องรีบ</p>';timer=setTimeout(()=>{G.lit=1;next()},still?1200:6000)}
function pet(){hop.c=now()}
// paint the next scene ahead of time so moving on never stutters
const warm=()=>{const n=ST[step(G.i,1)];if(!n||n.k==='end')return;const c=document.createElement('canvas');c.width=W;c.height=H;SC[n.s](c.getContext('2d'),1.3,{w:vis.w,at:0,lit:1,q:n.q,smile:[],tags:bagOf(G.a),down:[],life:1,open:n.k==='open'?-9:null})};
function frame(ms){requestAnimationFrame(frame);if(!cw||ms-last<(still?400:32)||ST[G.i].k==='end'){if(ST[G.i].k==='end'&&CL&&ms-last>=(still?1e9:32)){last=ms;const n=$('#card');if(n){const c=n.getContext('2d');c.setTransform(.5,0,0,.5,0,0);drawCard(c,CL,ms/1000)}}return}last=ms;const t=now();
  vis.hop=jump(hop.m);vis.hop2=jump(hop.b);vis.pet=t-(hop.c??-9);vis.bump=jump(hop.k??-9);if(vis.rvAt){vis.pan=(t-vis.rvAt)/1.4;vis.rv=Math.max(0,Math.min(1,(t-vis.rvAt-2.4)/1.6));vis.done=1}
  cx.save();SC[ST[G.i].s](cx,still?1.3:t,vis);cx.restore()}
cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left-ox)/sc,y=(e.clientY-r.top-oy)/sc,s=ST[G.i];
  if(s.k==='open'){if(vis.open==null)return unzip();const T=bagOf(G.a),i=T.map((k,i)=>Math.abs(x-OPENX(T.length,i))).reduce((m,d,i,L)=>d<L[m]?i:m,0);return y>90&&look(T[i])}
  if(s.k==='lamp')return ignite()
  if(s.s==='hut'&&x>146&&x<226&&y>366)return pet();
  if(x>205&&y>280){hop.m=now();sfx('squeak')}else if(y>280){hop.b=now();sfx('pop')}});
// ---------- score: soft organ flutes, distant voices and a large stone room; the piano is only a shadow. Written in the page (no licensed track).
// Each weather has its own chords and touch; a change waits for the next bar and the layers cross-fade.
const f=m=>440*2**((m-69)/12);
const MU={ // c: [bass, four pad notes]; m: eight half-beats per bar; bar = seconds per bar
 calm:{bar:4.6,tone:1500,pad:.5,wind:.05,c:[[38,54,57,61,66],[35,54,57,62,66],[43,54,59,62,66],[45,55,59,62,64]],m:[[78,0,0,76,0,0,73,0],[74,0,0,0,69,0,0,0],[71,0,74,0,0,78,0,0],[76,0,0,0,0,0,0,0],[73,0,0,76,0,0,81,0],[78,0,0,0,74,0,0,0],[79,0,78,0,0,74,0,0],[71,0,0,0,0,0,0,0]]},
 storm:{bar:5.2,tone:900,pad:.6,wind:.24,c:[[35,50,54,57,62],[31,50,55,59,62],[40,50,55,59,64],[42,52,57,61,64]],m:[[66,0,0,0,0,0,62,0],[0,0,0,59,0,0,0,0],[64,0,0,0,67,0,0,0],[61,0,0,0,0,0,0,0],[66,0,0,69,0,0,0,0],[67,0,0,0,62,0,0,0],[64,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0]]},
 sun:{bar:4,tone:2300,pad:.36,wind:.02,c:[[43,54,59,62,69],[38,54,57,61,66],[40,55,59,62,66],[45,57,61,64,66]],m:[[78,0,74,0,81,0,0,78],[0,0,76,0,73,0,0,0],[74,0,79,0,0,78,0,74],[76,0,0,0,69,0,0,0],[83,0,0,81,0,78,0,0],[81,0,78,0,0,73,0,0],[79,0,0,78,0,74,0,71],[73,0,0,0,0,0,0,0]]},
 fog:{bar:5.6,tone:1050,pad:.95,wind:.14,c:[[40,54,59,62,66],[45,55,59,62,67],[38,55,57,64,66],[43,57,59,62,66]],m:[[0,0,78,0,0,0,0,0],[74,0,0,0,0,0,0,0],[0,0,0,0,76,0,0,0],[0,0,0,0,0,0,0,0],[0,0,71,0,0,0,74,0],[0,0,0,0,0,0,0,0],[73,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0]]}};
let ac,E,quiet=false,scene='platform';
const LV=matchMedia('(pointer:coarse)').matches?1.5:.75; // phone speakers lose the low notes, so play louder there
function engine(C){const N=(t,v)=>{const g=C.createGain();g.gain.value=v;g.connect(t);return g};
  const out=C.createGain();out.gain.value=quiet?0:LV;const lim=C.createDynamicsCompressor();lim.threshold.value=-14;lim.ratio.value=5;out.connect(lim);lim.connect(C.destination);
  const lp=C.createBiquadFilter();lp.type='lowpass';lp.frequency.value=3200;lp.connect(out);
  const n=C.sampleRate*5.5|0,ir=C.createBuffer(2,n,C.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);let y=0;for(let i=0;i<n;i++){const u=i/n;y+=((Math.random()*2-1)-y)*(.5-.42*u);d[i]=y*Math.min(1,i/900)*(1-u)**2.8}}
  const rv=C.createConvolver();rv.buffer=ir;rv.connect(lp);const dry=N(lp,.45),wet=N(rv,.95),bus=C.createGain();bus.connect(dry);bus.connect(wet);
  const pf=C.createBiquadFilter();pf.type='lowpass';pf.frequency.value=520;pf.Q.value=.3;const pad=N(pf,.5);pf.connect(dry);pf.connect(wet);
  const nb=C.createBuffer(1,C.sampleRate*4,C.sampleRate),x=nb.getChannelData(0);let b=0;for(let i=0;i<x.length;i++){b=b*.97+(Math.random()*2-1)*.03;x[i]=b*5}for(let i=0;i<9000;i++){const u=i/9000;x[i]=x[i]*u+x[x.length-9000+i]*(1-u)}
  const loop=(fr,q,v)=>{const s=C.createBufferSource(),w=C.createBiquadFilter(),a=N(out,v);s.buffer=nb;s.loop=true;s.loopEnd=(x.length-9000)/C.sampleRate;w.type='bandpass';w.frequency.value=fr;w.Q.value=q;s.connect(w);w.connect(a);s.start();return a};
  const wind=loop(420,.7,.03),hush=loop(150,.5,.02);
  const lfo=C.createOscillator(),lg=N(wind.gain,.012);lfo.frequency.value=.09;lfo.connect(lg);lfo.start();
  return{C,out,lp,bus,pad,wind,hush,nb,i:0,t:C.currentTime+.4}}
function piano(e,m,t,v,tone,d=4.2){const C=e.C,w=C.createBiquadFilter(),a=C.createGain();w.type='lowpass';w.frequency.setValueAtTime(tone*(1+v*2),t);w.frequency.exponentialRampToValueAtTime(tone*.45,t+1.6);w.connect(a);a.connect(e.bus);
  a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(v,t+.018);a.gain.exponentialRampToValueAtTime(v*.32,t+.7);a.gain.exponentialRampToValueAtTime(.0001,t+d);
  for(const[k,g,dt]of[[1,.75,-2],[1,.45,3],[2,.2,1],[3,.07,0]]){const o=C.createOscillator(),q=C.createGain();o.type=k===1?'triangle':'sine';o.frequency.value=f(m)*k;o.detune.value=dt;q.gain.value=g;o.connect(q);q.connect(w);o.start(t);o.stop(t+d+.1)}}
function organ(e,m,t,v,d){const C=e.C,a=C.createGain(),vb=C.createOscillator(),vg=C.createGain();a.connect(e.bus);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(v,t+Math.min(.45,d*.3));a.gain.setTargetAtTime(v*.8,t+.5,.8);a.gain.setTargetAtTime(0,t+d,.55);vb.frequency.value=4.2;vg.gain.value=2.5;vb.connect(vg);vb.start(t);vb.stop(t+d+3);
  for(const[k,g]of[[1,1],[2,.22],[3,.05],[4,.05]]){const o=C.createOscillator(),q=C.createGain();o.frequency.value=f(m)*k;vg.connect(o.detune);q.gain.value=g;o.connect(q);q.connect(a);o.start(t);o.stop(t+d+3)}}
function voices(e,m,t,L,v){const C=e.C,a=C.createGain();a.connect(e.bus);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(v,t+L*.5);a.gain.linearRampToValueAtTime(0,t+L*1.5);const F1=[[430,5,1],[820,7,.5],[2300,9,.06]].map(([fr,q,g])=>{const b=C.createBiquadFilter(),w=C.createGain();b.type='bandpass';b.frequency.value=fr;b.Q.value=q;w.gain.value=g;b.connect(w);w.connect(a);return b});for(const dt of[-9,0,8]){const o=C.createOscillator();o.type='sawtooth';o.frequency.value=f(m);o.detune.value=dt;for(const b of F1)o.connect(b);o.start(t);o.stop(t+L*1.55)}}
function bell(e,m,t,v){const C=e.C;for(const[k,g,d]of[[1,1,5],[2,.4,3.5],[2.99,.2,2],[4.2,.08,1.2]]){const o=C.createOscillator(),a=C.createGain();o.frequency.value=f(m)*k;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(v*g,t+.012);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a);a.connect(e.bus);o.start(t);o.stop(t+d+.1)}}
function padn(e,m,t,L,v){const C=e.C,a=C.createGain();a.connect(e.pad);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(v,t+L*.42);a.gain.setValueAtTime(v,t+L*.8);a.gain.linearRampToValueAtTime(0,t+L*1.45);for(const dt of[-6,5]){const o=C.createOscillator();o.type='sawtooth';o.frequency.value=f(m);o.detune.value=dt;o.connect(a);o.start(t);o.stop(t+L*1.5)}}
function noise(e,t,d,fr,v,q=1){const C=e.C,s=C.createBufferSource(),b=C.createBiquadFilter(),a=C.createGain();s.buffer=e.nb;s.playbackRate.value=3;b.type='bandpass';b.frequency.value=fr;b.Q.value=q;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(v,t+.008);a.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b);b.connect(a);a.connect(e.out);s.start(t,Math.random()*2,d+.1)}
function bar(e,wx,sc){const M=MU[wx]||MU.calm,B=M.bar,t=e.t,i=e.i%8,c=M.c[i%4],h=()=>(Math.random()-.5)*.03;
  e.pad.gain.setTargetAtTime(M.pad*(sc==='hut'?1.15:1),t,2.5);e.wind.gain.setTargetAtTime(M.wind*(/hut|cabin|church/.test(sc)?.35:sc==='tunnel'?.2:1),t,2);
  if(!e.sfxOnly){
  for(const n of c.slice(1))padn(e,n,t,B,.05);padn(e,c[0]+12,t,B,.05);
  organ(e,c[0]+12,t,.075,B*.95);organ(e,c[1],t+.1,.022,B*.9);organ(e,c[3],t+.15,.018,B*.9);
  if(wx!=='storm'||i%2)for(const n of[c[2],c[4]])voices(e,n,t,B,wx==='fog'?.085:.1);
  M.m[i].forEach((n,k)=>{if(!n)return;let q=1;while(q<8&&!M.m[i][k+q])q++;const T=t+B*k/8+.03+h()*.5;organ(e,n,T,.036,Math.min(2.6,B*q/8));piano(e,n-12,T+.02,.014,M.tone*.45,3)});
  if(i===0||(i===4&&wx!=='storm'))bell(e,c[4]+12,t+B*.02,wx==='sun'?.022:.016);
  }
  if(/travel|enter|exit|cabin|tunnel|church/.test(sc))for(let k=0;k<4;k++)for(const q of[0,.17])noise(e,t+B*k/4+q,.13,130,.055,1.2);
  if(sc==='hut'||sc==='open')for(let k=0;k<11;k++)noise(e,t+Math.random()*B,.02+Math.random()*.03,1500+Math.random()*2200,.05+Math.random()*.12,2);
  e.t+=B;e.i++}
const wx=()=>ST[G.i].k==='reveal'||ST[G.i].k==='end'?'calm':vis.w||'calm';
// Phones treat Web Audio as a ringtone (the silent switch mutes it) but an <audio> file as media, so the music is a file.
const song=new Audio();song.loop=true;song.preload='auto';song.setAttribute('playsinline','');let track='',fade=0,noFile=false;
const cue=()=>{if(noFile||!ac)return;const n=wx();if(n!==track){track=n;clearInterval(fade);song.src=`music-${n}.mp3`;song.volume=0;fade=setInterval(()=>{song.volume=Math.min(.85,song.volume+.05);if(song.volume>=.85)clearInterval(fade)},90)}
  if(quiet||document.hidden)song.pause();else if(song.paused)song.play().catch(e=>{if(e.name==='NotSupportedError')lost()})};
const lost=()=>{noFile=true;if(E)E.sfxOnly=false};song.addEventListener('error',()=>{if(song.src)lost()});
const loud=()=>{try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}};
function audio(){loud();if(ac){ac.resume();cue();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();ac.resume();cue();E=engine(ac);E.sfxOnly=!noFile;mood(scene);setInterval(()=>{if(ac.state!=='running')return;if(E.t<ac.currentTime-.5)E.t=ac.currentTime+.1;if(E.t<ac.currentTime+.5)bar(E,wx(),scene)},120)}
function mood(s){scene=s;if(E)E.lp.frequency.setTargetAtTime({tunnel:900,enter:1500,hut:2300,open:2300}[s]||3200,ac.currentTime,1.2)}
function sfx(k){if(!E)return;const t=ac.currentTime+.01;if(k==='pop')piano(E,62,t,.03,800,.7);if(k==='thud')noise(E,t,.25,110,.7);if(k==='light'){noise(E,t,.12,2600,.1,2);noise(E,t+.35,.2,1900,.08,2);[50,57,62,66,69].forEach((m,i)=>organ(E,m,t+.9+i*.75,.022,4.2-i*.4))}if(k==='squeak')[[83,0],[86,.09]].forEach(([m,d])=>piano(E,m,t+d,.07,2200,.35));if(k==='whistle')for(const[d,l]of[[0,.5],[.7,1.3]])for(const m of[62,65,69])padn(E,m+5,t+d,l,.09)}
$('#mute').onclick=e=>{quiet=!quiet;audio();if(E)E.out.gain.setTargetAtTime(quiet?0:LV,ac.currentTime,.05);const b=$('#mute');b.setAttribute('aria-pressed',quiet);b.setAttribute('aria-label',quiet?'เปิดเสียง':'ปิดเสียง');$('#wave').setAttribute('d',quiet?'M16 9l6 6M22 9l-6 6':'M17 9c1.5 2 1.5 4 0 6M19.5 6.5c3 3.5 3 7.5 0 11')};
document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden){ac.suspend();song.pause()}else{ac.resume();loud();cue()}});
// a call, a share sheet or an in-app browser can stop the sound: the next touch brings it back
for(const e of['touchend','click'])document.addEventListener(e,()=>{if(!ac||document.hidden)return;if(ac.state!=='running'){loud();ac.resume()}cue()},{passive:true});
// ---------- story card, 1080 x 1920, content kept clear of Instagram's top and bottom bars
// Text on the card is centred by hand: some iPhones ignore textAlign on a canvas (and may report no width),
// so the width comes from the page itself and every line is drawn from its left edge.
const ruler=document.createElement('span');ruler.style.cssText='position:absolute;left:-9999px;top:0;white-space:pre;visibility:hidden;line-height:1;letter-spacing:0;-webkit-text-size-adjust:none;text-size-adjust:none';document.body.append(ruler);
const wide=(g,s)=>{ruler.style.font=g.font;ruler.style.lineHeight=1;ruler.textContent=s;return ruler.getBoundingClientRect().width||g.measureText(s).width};
function wrap(g,s,w){const seg=window.Intl&&Intl.Segmenter?[...new Intl.Segmenter('th',{granularity:'word'}).segment(s)].map(x=>x.segment):s.split(/(?<=\s)/);const out=[''];for(const q of seg){const l=out[out.length-1]+q;if(wide(g,l)>w&&out[out.length-1])out.push(q.trimStart());else out[out.length-1]=l}return out}
const PW=80,PY=210,PC=930,PIC=new Path2D(bx(PW+26,PY+26,868,PC-PY-46,28)),inPic=(g,fn)=>{g.save();g.clip(PIC);g.translate(PW+26,PY-40);g.scale(868/W,868/W);fn(g);g.restore()};
const sheet=()=>{const c=document.createElement('canvas');c.width=1080;c.height=1920;return[c,c.getContext('2d')]};
const SITE='last-train-2026.vercel.app',FOOT=1614;
function cardLayers(a){const x=PW,y=PY,w=920,h=1326,cut=PC,[bg,b]=sheet(),[tk,g]=sheet(),[fg,f]=sheet(),Tx=(s,x,y,z,w=600,co='#2b2740')=>{g.font=`${w} ${z}px "Noto Serif Thai",Thonburi,serif`;g.fillStyle=co;g.textAlign='left';g.fillText(s,x-wide(g,s)/2,y)};
  R=mul(5);b.scale(1080/W,1080/W);sky(b,SK.night,W,694);stars(b,W,694,60);
  g.save();g.shadowColor='#2a254d88';g.shadowBlur=50;g.shadowOffsetY=16;g.fillStyle='#fbf1e2';g.fill(new Path2D(bx(x,y,w,h,44)));g.restore();
  inPic(g,g=>{im(g,L('skynight',c=>{sky(c,SK.night);stars(c,W,H)}));im(g,L('hall',hall));im(g,L('lk',lake,780,560),0,0,780,560)});
  inPic(f,g=>{im(g,L('ice',c=>P(c,'M-4,318 Q195,298 394,318 L394,440 L-4,440 Z','#e6e8f3',{an:-.05,line:0,lo:'#8f9cc4'})));put(g,'hare',a==='swan'?300:262,330,.98,1,{still:1,flip:1});put(g,a,a==='swan'?132:142,330,1.28,1,{still:1})});
  g.fillStyle='#33276f';for(const q of[x,x+w]){g.beginPath();g.arc(q,cut+24,26,0,7);g.fill()}g.strokeStyle='#d9b9a8';g.lineWidth=5;g.setLineDash([4,18]);g.lineCap='round';g.beginPath();g.moveTo(x+50,cut+24);g.lineTo(x+w-50,cut+24);g.stroke();g.setLineDash([]);
  Tx('ตั๋วเที่ยวสุดท้ายของปี 2026',540,cut+84,34,600,'#785f5f');Tx(A[a].n,540,cut+186,84,700,'#b2473e');Tx(A[a].s,540,cut+268,36,600);
  g.font='700 46px "Noto Serif Thai",serif';const ln=wrap(g,G.msg||A[a].m,780).slice(0,2);g.fillStyle='#f4dcc2';g.fill(new Path2D(bx(x+50,cut+302,w-100,140,26)));ln.forEach((s,i)=>Tx(s,540,cut+(ln.length>1?361:388)+i*58,46,700));
  const w0=Q[0].o[(G.a[0]||[0])[0]].short,w7=Q[10].o[(G.a[10]||[0])[0]]?.short;for(const[q,s,v]of w7?[[334,'อากาศปีนี้',w0],[746,'ของขวัญปีหน้า',w7]]:[[540,'อากาศปีนี้',w0]]){Tx(s,q,cut+500,30,500,'#785f5f');Tx(v,q,cut+554,40,700)}
  g.shadowColor='#1a1440';g.shadowBlur=22;for(let i=0;i<3;i++){Tx('แล้วปีนี้ของเธอล่ะ เป็นยังไงบ้าง',540,FOOT,44,700,'#fff6ea');Tx('ลองดูได้ที่ '+SITE,540,FOOT+62,38,600,'#ffdf9e')}g.shadowBlur=0;return{bg,tk,fg}}
function drawCard(g,l,t){g.drawImage(l.bg,0,0);g.save();g.scale(1080/W,1080/W);weather(g,'calm',t,0,0,W,694);weather(g,'sun0',t+31,0,0,W,694);g.restore();g.drawImage(l.tk,0,0);inPic(g,g=>fire(g,t));g.drawImage(l.fg,0,0);inPic(g,g=>weather(g,'calm',t+9,0,24,W,320))}
const say=s=>{const n=$('#toast');if(n)n.innerHTML=s};
function makeCard(){const id=++gen;vid=cardBlob=null;CL=cardLayers(winner());last=0;const[c,g]=sheet();drawCard(g,CL,POSTER);const n=$('#card');if(n){const k=n.getContext('2d');k.setTransform(.5,0,0,.5,0,0);k.drawImage(c,0,0)}c.toBlob(b=>{if(id===gen)cardBlob=b},'image/png');
  const B=$('#story'),V=$('#svid');B.disabled=V.disabled=true;B.textContent='กำลังเตรียมวิดีโอ';
  const T=setTimeout(async()=>{let v=null;try{v=await film(CL,id,p=>{if(id===gen)$('#story').textContent=`กำลังเตรียมวิดีโอ ${p}%`})}catch(e){console.log('film',e&&e.message)}if(id!==gen)return;vid=v;$('#story').disabled=false;$('#svid').disabled=!v;$('#story').textContent=v?'แชร์ลง IG Story':'แชร์รูปลง IG Story'},250)}
// six seconds, 1080 x 1920, 30 fps, H.264: written frame by frame so a slow phone still gets a smooth clip
const FPS=30,SEC=6,POSTER=4.2;
async function film(l,id,prog){const[c,g]=sheet(),N=FPS*SEC,base={width:1080,height:1920,bitrate:8e6,framerate:FPS};
  if(window.VideoEncoder&&window.Mp4Muxer){let cfg=null;for(const codec of['avc1.640028','avc1.4d0028','avc1.42e028'])try{const s=await VideoEncoder.isConfigSupported({...base,codec});if(s.supported){cfg={...base,codec};break}}catch{}
    if(cfg){const m=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:1080,height:1920,frameRate:FPS},fastStart:'in-memory'});let err=null;const e=new VideoEncoder({output:(k,meta)=>m.addVideoChunk(k,meta),error:x=>err=x});e.configure(cfg);
      for(let i=0;i<N;i++){if(id!==gen){e.close();return null}if(err)throw err;drawCard(g,l,3+i/FPS);const f=new VideoFrame(c,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});e.encode(f,{keyFrame:i%FPS===0});f.close();if(i%6===5)prog(Math.round(i/N*100));do await new Promise(r=>setTimeout(r));while(e.encodeQueueSize>4)}
      await e.flush();if(err)throw err;m.finalize();return new Blob([m.target.buffer],{type:'video/mp4'})}}
  if(window.MediaRecorder&&c.captureStream&&MediaRecorder.isTypeSupported('video/mp4')){drawCard(g,l,3);const rec=new MediaRecorder(c.captureStream(FPS),{mimeType:'video/mp4',videoBitsPerSecond:8e6}),out=[];rec.ondataavailable=e=>out.push(e.data);const end=new Promise(r=>rec.onstop=r);rec.start();const s=performance.now();for(;;){const u=(performance.now()-s)/1000;if(u>=SEC||id!==gen)break;drawCard(g,l,3+u);prog(Math.round(u/SEC*100));await new Promise(r=>requestAnimationFrame(r))}rec.stop();await end;return id===gen?new Blob(out,{type:'video/mp4'}):null}
  return null}
let dl=null;const inClaude=!!window.claude;try{window.claude?.use?.('downloads').then(d=>dl=d).catch(()=>{})}catch{}
const IN_APP=/Instagram|FBAN|FBAV|FB_IAB|Line\//i.test(navigator.userAgent);
function hold(what){if(!cardBlob)return say('รอแป๊บนึงนะ กำลังวาดอยู่');const u=URL.createObjectURL(cardBlob),d=document.createElement('div');d.id='hold';d.setAttribute('role','dialog');d.setAttribute('aria-label','บันทึกรูปการ์ด');
  d.innerHTML=`<p><strong>กดค้างที่รูป แล้วเลือกบันทึก</strong>${what==='วิดีโอ'?'<br><small>ถ้าอยากได้แบบวิดีโอ ให้เปิดเกมใน Safari หรือ Chrome</small>':''}</p><img alt="การ์ดตั๋วรถไฟของเธอ" src="${u}"><button class="go">กลับไปที่เกม</button>`;d.querySelector('button').onclick=()=>{d.remove();URL.revokeObjectURL(u)};document.body.append(d);d.querySelector('button').focus()}
async function save(b,name,what){if(!b)return say('รอแป๊บนึงนะ กำลังวาดอยู่');
  if(dl){try{await dl.save({filename:name,data:b});say(`บันทึก${what}แล้ว`);return true}catch(e){say(e&&e.code==='declined'?'ยังไม่ได้บันทึก กดอีกครั้งได้เลย':'บันทึกจากหน้านี้ไม่ได้ ลองเปิดในเบราว์เซอร์นะ');return false}}
  if(inClaude){say('หน้านี้บันทึกไฟล์ให้ไม่ได้ ลองเปิดในเบราว์เซอร์นะ');return false}
  if(IN_APP){hold(what);return false}
  const u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download=name;document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);say(`บันทึก${what}แล้ว`);return true}
async function story(){const v=vid||cardBlob;if(!v)return say('รอแป๊บนึงนะ กำลังวาดอยู่');const name=vid?'last-train-2026.mp4':'last-train-2026.png',file=new File([v],name,{type:vid?'video/mp4':'image/png'});
  if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});hit('shared');return}catch(e){if(e.name==='AbortError')return}}
  // no share sheet here: save the clip, then hand over to Instagram's story camera where links to apps work
  if(await save(v,name,vid?'วิดีโอ':'รูป'))say(inClaude?'บันทึกวิดีโอแล้ว หน้าทดลองนี้เปิด Instagram ให้ไม่ได้ เปิดแอปแล้วเลือกคลิปนี้ลงสตอรี่ได้เลย':/iPhone|iPad|Android/i.test(navigator.userAgent)?'บันทึกแล้ว <a href="instagram://story-camera">เปิดสตอรี่ใน Instagram</a> แล้วเลือกคลิปล่าสุด':'บันทึกแล้ว ส่งเข้ามือถือแล้วลงสตอรี่ได้เลย')}
// ---------- start
const boot=d=>{if(d&&d.G&&d.G.v===10&&ST[d.G.i])G=d.G;size();render();requestAnimationFrame(frame);0};
const fonts=Promise.race([Promise.all(['500','600','700'].map(w=>document.fonts.load(w+' 20px "Noto Serif Thai"','รถไฟ Halls'))).catch(()=>{}),new Promise(r=>setTimeout(r,2500))]);
const hot=window.claude?.hot;hot?.snapshot?.(()=>({G}));render();
fonts.then(()=>hot?.ready?hot.ready(boot):boot(hot?.data));
}
