/* =========================================================
   ตัวแปรพื้นฐานและชุดข้อมูลตัวละคร / ฉาก / คำถาม
   ========================================================= */
const $ = id => document.getElementById(id);
const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const B = ['DGA', 'DGD', 'IGD', 'AFX', 'DEN'];

const SV = 'width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const SP = '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/>';
const VI = `<svg ${SV}>${SP}<path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/></svg>`;
const XI = `<svg ${SV}>${SP}<line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/></svg>`;
$('btnSound').innerHTML = XI;

const RES = {
  DGA: {
    c: 'Digital Arts', h: 190, t: 'นักรังสรรค์จินตนาการ',
    img: 'Card/FULLCard_DGA.PNG',
    b: 'ภาพวาดของเธอคือสีแรกที่ย้อมเมืองให้กลับมามีชีวิต ทุกคนเงยหน้ามองแล้วพูดตรงกันว่า “นี่แหละโลกที่เราเคยฝันถึง”',
    tr: ['จินตนาการสูง', 'ช่างสังเกต', 'เล่าเรื่องด้วยภาพ'],
    cr: ['Illustrator', 'Concept Artist', 'Character Designer', 'Webtoon / Comic Artist', 'Storyboard Artist', 'Background Artist']
  },
  DGD: {
    c: 'Digital Graphic Design', h: 340, t: 'นักสร้างอัตลักษณ์แห่งธานี',
    img: 'Card/FULLCard_DGD.PNG',
    b: 'ภาพลักษณ์ใหม่ที่เธอออกแบบทำให้ทั้งเมืองมีหน้าตาเป็นของตัวเอง ไม่มีใครสับสนอีกแล้วว่าที่นี่คือที่ไหน',
    tr: ['สายตาจัดวางดี', 'รักความเป็นระเบียบ', 'สื่อสารด้วยดีไซน์'],
    cr: ['Graphic Designer', 'Brand Identity Designer', 'Art Director', 'UI Designer', 'Packaging Designer', 'Editorial Designer']
  },
  IGD: {
    c: 'Interactive and Game Design', h: 145, t: 'นักสร้างเป้าหมายแห่งเกม',
    img: 'Card/FULLCard_IGD.PNG',
    b: 'ทั้งเมืองกลายเป็นสนามเล่นของเธอ ทุกคนหัวเราะ ตื่นเต้น และไม่มีใครอยากให้เกมจบ',
    tr: ['คิดเป็นระบบ', 'ชอบทดลอง', 'ทำให้คนมีส่วนร่วม'],
    cr: ['Game Designer', 'Level Designer', 'Game Artist', 'UI/UX Designer for Games', 'VR / AR Designer', 'Game Producer']
  },
  AFX: {
    c: 'Computer Animation and Visual Effects', h: 285, t: 'ผู้มอบชีวิตแด่ภาพ',
    img: 'Card/FULLCard_AFX.PNG',
    b: 'ภาพเคลื่อนไหวของเธอทำให้ท้องฟ้าสว่างวาบ ไม่มีใครเชื่อว่าทั้งหมดนี้เป็นฝีมือคนคนเดียว',
    tr: ['ทำให้ภาพมีชีวิต', 'ละเอียดเรื่องภาพ', 'มองเห็นสิ่งที่ยังไม่มี'],
    cr: ['3D Animator', '3D Modeler', 'VFX Artist', 'Compositor', 'Rigging Artist', 'Lighting Artist']
  },
  DEN: {
    c: 'Digital Entertainment', h: 32, t: 'ผู้รวมใจให้เป็นหนึ่ง',
    img: 'Card/FULLCard_DEN.PNG',
    b: 'เธอไม่ได้ขึ้นเวทีคนเดียว เธอทำให้ทั้งเมืองได้ขึ้นเวทีไปพร้อมกัน',
    tr: ['เชื่อมคนเก่ง', 'เล่าเรื่องดึงดูด', 'คุมบรรยากาศ'],
    cr: ['Content Creator', 'Event / Show Producer', 'Streaming Producer', 'VTuber / Virtual Talent Producer', 'Entertainment Marketer', 'Social Media Manager']
  }
};

const HY = {
  'DGA+DGD': 'นักออกแบบที่เล่าเรื่องด้วยภาพวาด',
  'AFX+DGD': 'นักออกแบบที่ทำให้ภาพขยับ',
  'DGD+IGD': 'นักออกแบบประสบการณ์',
  'DEN+DGD': 'นักออกแบบที่เล่าเรื่องเก่ง',
  'AFX+DGA': 'นักวาดที่ทำให้ภาพมีชีวิต',
  'DGA+IGD': 'นักวาดโลกของเกม',
  'DEN+DGA': 'ครีเอเตอร์สายวาด',
  'AFX+IGD': 'นักสร้างโลกเสมือนจริง',
  'AFX+DEN': 'นักเล่าเรื่องด้วยภาพยนตร์',
  'DEN+IGD': 'นักสร้างสนามเล่นให้คนมารวมกัน'
};

const CH = [
  ['ตื่นขึ้นในป่าไร้สี', 'เธอตื่นขึ้นมาท่ามกลางซุ้มไม้ยักษ์อันเงียบงัน ทุกอย่างรอบตัวเป็นสีเทา มีเพียงดวงไฟเล็ก ๆ ลอยนำทางสู่เมืองเบื้องหน้า'],
  ['ก้าวแรกสู่ Imagine City', 'พ้นแนวป่าออกมา เมืองบนเนินเขาปรากฏตรงหน้า แต่มันกำลังซีดจาง และชาวเมืองต่างต้องการความช่วยเหลือ'],
  ['ย่านของเธอ', 'ดวงไฟพาเธอเดินลึกเข้าไปในย่านที่ใกล้ตัวเธอที่สุด'],
  ['เพื่อนร่วมทาง', 'ประตูหินเปิดออก และเธอไม่ได้เดินต่อคนเดียวอีกแล้ว'],
  ['คืนเทศกาล', 'ฟ้ามืดลงแล้ว ไฟทั่วเมืองเริ่มติด เหลือแค่เวทีใหญ่ที่ยังว่างอยู่']
];

const SC = [
  { ch: 0, l: 'ตื่นขึ้นมาในป่าแปลกตา', q: 'ดวงไฟลอยมาใกล้ ๆ แล้วกระซิบว่า “เหลือเวลาถึงคืนนี้เท่านั้นนะ ช่วยเมืองที่อยู่พ้นป่านี้ออกไปที” สิ่งแรกที่เธอทำคือ…', o: ['หยิบชอล์กขึ้นมาวาดสัญลักษณ์ลงบนเปลือกไม้', 'จัดเรียงกิ่งไม้และป้ายบอกทางที่ล้มอยู่ให้อ่านง่ายขึ้น', 'ถามดวงไฟว่าเส้นทางนี้มีกติกาอะไร แล้วจะผ่านไปได้ยังไง', 'ลองแตะใบไม้และละอองรอบตัวเบา ๆ ว่าทำไมทุกอย่างถึงหยุดนิ่ง', 'ตะโกนส่งเสียงเรียกเผื่อมีนักเดินทางคนอื่นหลงอยู่ในป่าเหมือนกัน'] },
  { ch: 0, l: 'ของติดตัวก่อนออกเดินทาง', q: 'ใต้ซุ้มต้นไม้ใหญ่มีของวางอยู่ห้าชิ้น ดวงไฟบอกว่าพกไปได้แค่ชิ้นเดียว เธอเลือกหยิบ…', o: ['สมุดสเก็ตช์ที่วาดได้ไม่มีวันหมดหน้า', 'ชุดสีกับตัวอักษรวิเศษที่ทำให้อะไรก็ดูเข้าที่เข้าทาง', 'ตลับเกมเก่า ๆ ที่ยังไม่มีใครรู้วิธีเล่น', 'กล้องฟิล์มที่ถ่ายแล้วภาพเคลื่อนไหวได้', 'ไมโครโฟนที่เสียงดังก้องไปถึงในเมือง'] },
  { ch: 0, l: 'ทางแยกหน้าประตูเมือง', q: 'สุดทางเดินป่ามีถนนแยกเข้าเมืองห้าสาย กลิ่นกับเสียงไม่เหมือนกัน เธอเดินเข้าสายไหนก่อน?', o: ['สายที่ผนังทั้งสองข้างเต็มไปด้วยภาพวาด', 'สายที่เต็มไปด้วยป้ายร้านและโลโก้', 'สายที่มีเสียงเกมกับแสงไฟหลากสี', 'สายที่มีเสียงเครื่องฉายหนังกับควันเอฟเฟกต์', 'สายที่มีเสียงเพลงและผู้คนมายืนรวมกัน'] },
  { ch: 1, l: 'สะพานที่พังครึ่งหนึ่ง', q: 'เมื่อก้าวเข้าสู่เมือง สะพานข้ามลำธารพังไปครึ่งทาง ฝั่งโน้นมีคนรออยู่ เธอจะข้ามไปยังไง?', o: ['วาดสะพานขึ้นมาใหม่ด้วยเส้นและสีในแบบของเธอ', 'ทำป้ายเตือนกับป้ายบอกทางอ้อม ให้ทุกคนเดินตามได้โดยไม่งง', 'ไขกลไกของสะพานให้กลับมาทำงานอีกครั้ง', 'ทำภาพสะพานที่ค่อย ๆ ประกอบตัวเองขึ้นมาให้ทุกคนเห็น', 'ชวนชาวเมืองมาช่วยกันซ่อม แล้วจัดเป็นงานฉลองเล็ก ๆ'] },
  { ch: 1, l: 'เด็กน้อยร้องไห้', q: 'เด็กคนหนึ่งนั่งร้องไห้อยู่ข้างทาง เธอบอกว่าตัวการ์ตูนที่รักที่สุดหายไปจากเมืองแล้ว เธอช่วยหนูน้อยยังไง?', o: ['วาดตัวการ์ตูนตัวนั้นขึ้นมาใหม่ให้', 'ทำสติกเกอร์ โปสเตอร์ และของที่ระลึกให้เธอเก็บไว้', 'สร้างเกมเล็ก ๆ ให้เธอได้เล่นกับตัวการ์ตูนตัวนั้น', 'ทำให้ตัวการ์ตูนมีชีวิตขึ้นมา เดินและพูดกับเธอได้', 'ชวนเด็ก ๆ คนอื่นมานั่งล้อมวงฟังเรื่องของตัวการ์ตูนตัวนั้น'] },
  { ch: 1, l: 'ร้านเก่าแก่ที่ใกล้ปิด', q: 'เจ้าของร้านเก่าแก่เล่าว่าไม่มีใครรู้จักร้านเขาแล้ว เธอตอบเขาว่า…', o: ['“หนูจะวาดภาพให้ร้านนี้มีเอกลักษณ์ไม่เหมือนใคร”', '“หนูจะทำแบรนด์ใหม่ให้ ตั้งแต่โลโก้ไปจนถึงป้ายหน้าร้าน”', '“หนูจะทำให้การเดินเข้าร้านเป็นเหมือนเล่นเกมสนุก ๆ”', '“หนูจะทำคลิปแนะนำร้านที่ดูแล้วขนลุก”', '“หนูจะจัดงานแล้วช่วยโปรโมต ให้คนแห่กันมา”'] },
  { ch: 2, l: 'ด่านทดสอบหน้าประตูหินผา', q: 'ไม่ว่าเธอจะเดินมาจากย่านไหน ทุกคนต้องเจอประตูหินบานใหญ่ก่อนไปต่อ ประตูถามว่า “เธอพร้อมฝึกอะไรทุกวัน?”', o: ['วาดรูปและสังเกตโลกรอบตัวให้ละเอียดขึ้น', 'จัดองค์ประกอบ สี และตัวอักษรให้ลงตัว', 'คิดเป็นระบบ เป็นขั้นเป็นตอน', 'ทำให้ภาพเคลื่อนไหวและดูสมจริง', 'พูด เล่าเรื่อง และประสานคนให้ไปทางเดียวกัน'] },
  { ch: 3, l: 'เจอเพื่อนสี่คน', q: 'ที่ลานน้ำพุ เธอเจอนักเดินทางอีกสี่คน แต่ละคนมีของที่ตัวเองยังทำไม่ได้ เธอเลือกเป็นคนที่…', o: ['ช่วยวาดภาพให้ทุกคนเห็นตรงกัน', 'ทำไกด์ให้ทุกอย่างดูลงตัวและเป็นระเบียบ', 'คิดวิธีให้ทุกคนทำงานด้วยกันแล้วสนุก', 'ทำตัวอย่างสั้น ๆ ให้เห็นว่าแผนจะออกมาหน้าตาเป็นยังไง', 'เป็นคนกลางที่ทำให้ทุกคนอยากเดินต่อไปด้วยกัน'] },
  { ch: 3, l: 'เพื่อนเห็นไม่ตรงกัน', q: 'กลางทางมีสองแยก ทีมเถียงกันว่าจะไปทางไหน เธอทำอะไร?', o: ['วาดแผนที่ให้เห็นภาพว่าแต่ละทางไปไหนบ้าง', 'ทำตารางเปรียบเทียบให้ตัดสินใจง่ายขึ้น', 'เสนอให้ลองไปทั้งสองทางแล้วดูผลลัพธ์', 'ทำภาพจำลองให้เห็นว่าปลายทางของแต่ละทางเป็นยังไง', 'ฟังทุกคนก่อน แล้วหาจุดที่ทุกคนรับได้'] },
  { ch: 4, l: 'ขึ้นเวที', q: 'เวทีว่างเปล่ากำลังรอเธออยู่ ไฮไลต์ที่เธออยากมอบให้ทั้งเมืองคือ…', o: ['ภาพวาดขนาดยักษ์ที่คนทั้งเมืองเงยหน้ามอง', 'ภาพลักษณ์ใหม่ของเมือง ที่ทำให้ทุกมุมดูมีสไตล์เดียวกัน', 'เกมที่คนทั้งเมืองเข้ามาเล่นพร้อมกัน', 'โชว์ภาพเคลื่อนไหวกับเอฟเฟกต์ที่ทำให้ทั้งลานตะลึง', 'การแสดงสดที่ทุกคนมีส่วนร่วมได้'] },
  { ch: 4, l: 'สีกลับมาแล้ว', q: 'เมื่อสีค่อย ๆ กลับมาทั่วเมือง ผู้คนหันมามองเธอ เธออยากให้พวกเขาจำเธอว่าเป็นใคร?', o: ['คนที่ให้กำเนิดตัวละครที่ทุกคนรัก', 'คนที่ทำให้เมืองนี้ดูดีและมีเอกลักษณ์', 'คนที่สร้างโลกให้ทุกคนได้เข้ามาเล่น', 'คนที่ทำให้สิ่งที่ดูเป็นไปไม่ได้กลายเป็นจริง', 'คนที่ทำให้ทุกคนมารวมกันได้'] }
];

const HD = {
  DGA: { n: 'ตรอกจินตนาการ', w: 'ศิลปินสูงวัยคนหนึ่งยื่นขวดสีวิเศษให้ แล้วถามว่า “เธออยากเป็นคนแบบไหนในเมืองนี้?”', o: [['คนที่สร้างตัวละครให้ทั้งโลกจำได้', 'Character Designer'], ['คนที่วาดโลกและฉากหลังให้เรื่องเล่ามีชีวิต', 'Concept Artist / Background Artist'], ['คนที่เล่าเรื่องด้วยภาพหลายช่อง', 'Webtoon / Comic / Storyboard Artist'], ['คนที่ทำให้ภาพวาดกลายเป็นสินค้าหรือของสะสม', 'Illustrator / Art Toy / Sticker Creator']] },
  DGD: { n: 'ถนนเอกลักษณ์', w: 'นักออกแบบคนหนึ่งยืนอยู่หน้าร้านที่ป้ายยังว่างเปล่า แล้วถามว่า “ถ้าได้ฝากลายเซ็นไว้ที่ไหนสักแห่งในเมืองนี้ เธออยากให้เป็นที่ไหน?”', o: [['ป้ายและโลโก้ที่ทุกคนเห็นทุกวัน', 'Brand Identity Designer'], ['หน้าจอแอปและเว็บไซต์ของเมือง', 'UI Designer'], ['กล่องและแพ็กเกจที่ใคร ๆ ก็อยากเก็บ', 'Packaging Designer'], ['โปสเตอร์ใหญ่กลางเมืองที่คนเดินผ่านแล้วต้องหันมอง', 'Art Director / Key Visual Designer']] },
  IGD: { n: 'สนามแห่งการเล่น', w: 'หัวหน้าสนามเกมเดินมาหา แล้วถามว่า “เกมของเธอจะเริ่มจากอะไร?”', o: [['คิดกติกาและระบบให้คนเล่นแล้วติดใจ', 'Game Designer / Level Designer'], ['ออกแบบฉากและตัวละครในเกม', 'Game Artist'], ['สร้างโลกเสมือนที่เดินเข้าไปได้จริง', 'VR / AR Designer'], ['ดูแลทีมให้เกมไปถึงมือผู้เล่นได้', 'Game Producer']] },
  AFX: { n: 'กำแพงแห่งเรื่องราว', w: 'ผู้กำกับลึกลับคนหนึ่งยื่นสคริปต์มาให้ แล้วถามว่า “เธออยากคุมฉากไหนของหนังเรื่องนี้?”', o: [['ตัวละครที่ขยับเหมือนมีชีวิตจริง', '3D Animator / Rigging Artist'], ['ของและตัวละครที่ปั้นขึ้นมาจากความว่างเปล่า', '3D Modeler / Texture Artist'], ['ระเบิด ไฟ น้ำ ควัน ที่ทำให้คนดูตกใจ', 'VFX Artist'], ['การรวมทุกชั้นภาพให้ดูเหมือนถ่ายจริงชิ้นเดียว', 'Compositor']] },
  DEN: { n: 'เวทีแห่งตัวตน', w: 'พิธีกรประจำเมืองยื่นไมค์มาให้ แล้วถามว่า “บทบาทไหนทำให้เธอใจเต้นแรงที่สุด?”', o: [['คนคิดรายการและคอนเทนต์ที่ทุกคนรอดูทุกสัปดาห์', 'Content Creator / Scriptwriter'], ['คนจัดงานที่ทำให้คนนับพันได้ประสบการณ์เดียวกัน', 'Event / Show Producer'], ['คนเบื้องหลังตัวตนเสมือนและสตรีมเมอร์', 'Virtual Talent / Streaming Producer'], ['คนที่ทำให้ชุมชนแฟนคลับเติบโต', 'Entertainment Marketer / Community Manager']] }
};

const SCENE_BG = {
  forest: 'image/forest.jpeg',
  forest_gate: 'image/forest_gate.jpeg',
  city: 'image/city.jpeg',
  city_street: 'image/city_street.jpeg',
  alley_DGA: 'image/alley.jpeg',
  alley_DGD: 'image/alley.jpeg',
  alley_IGD: 'image/alley.jpeg',
  alley_AFX: 'image/alley.jpeg',
  alley_DEN: 'image/alley.jpeg',
  stone_gate: 'image/stone_gate.jpeg',
  fountain: 'image/fountain.jpeg',
  stage: 'image/festival_stage.jpeg'
};

const SCENE_TIME_MOOD = {
  forest: 'radial-gradient(circle at 50% 20%, rgba(145, 185, 235, 0.34), rgba(14, 22, 46, 0.56))',
  forest_gate: 'radial-gradient(circle at 50% 25%, rgba(175, 205, 240, 0.36), rgba(20, 28, 52, 0.48))',
  city: 'radial-gradient(circle at 65% 20%, rgba(215, 230, 248, 0.32), rgba(28, 36, 62, 0.46))',
  city_street: 'radial-gradient(circle at 60% 22%, rgba(255, 218, 140, 0.44), rgba(48, 58, 92, 0.28))',
  alley_DGA: 'radial-gradient(circle at 50% 18%, rgba(175, 238, 255, 0.38), rgba(28, 48, 76, 0.24))',
  alley_DGD: 'radial-gradient(circle at 50% 18%, rgba(255, 195, 225, 0.38), rgba(54, 32, 60, 0.24))',
  alley_IGD: 'radial-gradient(circle at 50% 18%, rgba(180, 255, 210, 0.38), rgba(24, 52, 48, 0.24))',
  alley_AFX: 'radial-gradient(circle at 50% 18%, rgba(215, 190, 255, 0.40), rgba(40, 28, 68, 0.26))',
  alley_DEN: 'radial-gradient(circle at 50% 18%, rgba(255, 225, 175, 0.40), rgba(60, 42, 28, 0.24))',
  stone_gate: 'radial-gradient(circle at 50% 25%, rgba(255, 198, 130, 0.42), rgba(36, 32, 56, 0.34))',
  fountain: 'linear-gradient(180deg, rgba(255, 142, 92, 0.48) 0%, rgba(228, 118, 162, 0.38) 55%, rgba(38, 28, 64, 0.42))',
  stage: 'radial-gradient(circle at 50% 30%, rgba(255, 215, 120, 0.38), rgba(18, 24, 62, 0.54))'
};

function getSceneKey(it) {
  if (typeof it === 'object' && it.h) return 'alley_' + it.h;
  if (it <= 1) return 'forest';
  if (it === 2) return 'forest_gate';
  if (it === 3) return 'city';
  if (it <= 5) return 'city_street';
  if (it === 6) return 'stone_gate';
  if (it <= 8) return 'fountain';
  return 'stage';
}

let currentSceneKey = 'forest';
let currentBgUrl = 'image/forest.jpeg', activeSlot = 'a';
let currentFilterCss = 'grayscale(100%) saturate(70%) brightness(0.88)';

function setSceneEnvironment(key) {
  currentSceneKey = key;
  setAudioMood(key);

  const tintEl = $('timeTint');
  if (tintEl && SCENE_TIME_MOOD[key]) {
    tintEl.style.background = SCENE_TIME_MOOD[key];
  }

  const url = SCENE_BG[key];
  if (!url || url === currentBgUrl) return;

  const probe = new Image();
  probe.onload = () => {
    currentBgUrl = url;
    const nextSlot = activeSlot === 'a' ? 'b' : 'a';
    const nextEl = $('bg-' + nextSlot);
    const currEl = $('bg-' + activeSlot);

    nextEl.style.backgroundImage = `url('${url}')`;
    nextEl.style.filter = currEl.style.filter || currentFilterCss;

    requestAnimationFrame(() => {
      nextEl.classList.add('active');
      currEl.classList.remove('active');
      activeSlot = nextSlot;
      requestAnimationFrame(() => {
        nextEl.style.filter = currentFilterCss;
      });
    });
  };
  probe.src = url;
}

let Q, idx = 0, scores = { DGA: 0, DGD: 0, IGD: 0, AFX: 0, DEN: 0 }, picks = [], carr = {}, historyLog = [], lastCh, lastRes, locked = false, prog = 0, progShown = 0, hueNow = 215, windBoost = 0;
let cityCutscenePlayed = false;

const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]] } return a };
const rec = b => picks.map(p => p.b).lastIndexOf(b);
const rank = fin => { const l = fin ? (picks.find(p => p.n === 10) || {}).b : null; return B.slice().sort((x, y) => scores[y] - scores[x] || (y === l) - (x === l) || rec(y) - rec(x)) };
const chOf = it => typeof it === 'number' ? SC[it].ch : 2;

function show(id) {
  document.querySelectorAll('.screen').forEach(e => e.classList.remove('active', 'show'));
  const t = $(id); t.classList.add('active'); requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('show')));
}

/* ---------- รอบเปิดเกมครั้งแรก: แตะไพ่เพื่อเปิดวงแหวนเวทมนตร์และแสงสีขาวสว่างวาบเต็มจอแบบนุ่มนวล ---------- */
function playPrologue() {
  const prologue = $('s-prologue');
  const portal = $('tarotPortal');
  const flash = $('whiteFlash');
  prologue.classList.remove('is-replay', 'fading-to-forest');
  portal.classList.remove('is-replay', 'activated');

  $('pLine1').textContent = '“มากับเราเถอะ...”';
  $('pLine2').textContent = '“คุณคือผู้ถูกเลือก ให้มากอบกู้เมืองของเรา”';
  $('portalHint').textContent = 'แตะที่ไพ่เพื่อตอบรับเสียงเรียก...';

  show('s-prologue');

  portal.onclick = () => {
    if (portal.classList.contains('activated')) return;
    portal.classList.add('activated');
    fanfare();
    burst(innerWidth / 2, innerHeight / 2, 54);
    windBoost = 2.0;

    setTimeout(() => {
      flash.style.background = '#ffffff';
      flash.classList.remove('flash-out', 'slow-out');
      flash.classList.add('flash-in', 'slow-in');
    }, 2200);

    setTimeout(() => {
      prologue.classList.remove('fading-to-forest');
      start();

      requestAnimationFrame(() => {
        flash.classList.remove('flash-in', 'slow-in');
        flash.classList.add('flash-out', 'slow-out');
        setTimeout(() => flash.classList.remove('slow-out'), 3900);
      });
    }, 4600);
  };
}

function playCutscene({ sceneKey, colorPct, hue, tag, title, body, btnText, flashTint, onContinue }) {
  const flash = $('whiteFlash');
  flash.style.background = flashTint || 'radial-gradient(circle at 50% 45%, #ffffff 0%, rgba(255, 253, 245, 0.97) 60%, rgba(235, 244, 255, 0.94) 100%)';

  flash.classList.remove('flash-out', 'slow-out');
  flash.classList.add('flash-in');
  windBoost = 2.0;

  setTimeout(() => {
    setSceneEnvironment(sceneKey);
    if (colorPct != null) setColor(colorPct, hue);

    $('csTag').textContent = tag;
    $('csTitle').textContent = title;
    $('csBody').textContent = body;
    $('btnCs').textContent = btnText;
    $('btnCs').onclick = () => {
      chime(idx + 1);
      onContinue();
    };

    show('s-cutscene');
    burst(innerWidth / 2, innerHeight * 0.42, 34);

    requestAnimationFrame(() => {
      flash.classList.remove('flash-in');
      flash.classList.add('flash-out');
    });
  }, 1200);
}

function setColor(p, hue) {
  const ratio = Math.max(0, Math.min(1, p / 100));
  const colorAmount = Math.pow(ratio, 1.2) * 100;
  prog = colorAmount / 100;

  const gray = Math.max(0, 100 - colorAmount).toFixed(1);
  const sat = (75 + colorAmount * 0.45).toFixed(1);
  const bright = (0.88 + colorAmount * 0.0012).toFixed(3);

  currentFilterCss = `grayscale(${gray}%) saturate(${sat}%) brightness(${bright})`;
  $('bg-a').style.filter = currentFilterCss;
  $('bg-b').style.filter = currentFilterCss;

  if (hue != null) { document.documentElement.style.setProperty('--h', hue); hueNow = hue }
}

function start() {
  stopResultFireworks();
  Q = [0, 1, 2, 3, 4, 5, 'H', 6, 7, 8, 9, 10];
  idx = 0; lastCh = -1; locked = false;
  cityCutscenePlayed = false;
  carr = {}; picks = []; historyLog = [];
  scores = { DGA: 0, DGD: 0, IGD: 0, AFX: 0, DEN: 0 };
  hoverBranch = null;
  windBoost = 1.5;
  setSceneEnvironment('forest');
  setColor(0, 215);
  next();
}

function next() {
  if (idx >= Q.length) {
    setSceneEnvironment('stage');
    setColor(94);
    return show('s-pass');
  }
  if (Q[idx] === 'H') {
    const r = rank(0), h = [r[0]];
    if (scores[r[0]] - scores[r[1]] <= 1) h.push(r[1]);
    Q.splice(idx, 1, ...h.map(x => ({ h: x })));
  }
  const ch = chOf(Q[idx]);

  if (ch === 1 && !cityCutscenePlayed) {
    cityCutscenePlayed = true;
    lastCh = 1;
    return playCutscene({
      sceneKey: 'city',
      colorPct: 16,
      tag: 'ENTERING IMAGINE CITY',
      title: 'ก้าวแรกสู่ Imagine City',
      body: 'แสงสีขาวสว่างวาบเมื่อเธอก้าวพ้นแนวป่าโบราณ... หมอกจางลง เผยให้เห็นหอคอย สะพานหิน และตรอกซอยของเมืองเวทมนตร์บนเนินเขาที่กำลังรอให้เธอปลุกสีสันให้ตื่นขึ้นอีกครั้ง',
      btnText: 'ก้าวเข้าสู่ตัวเมือง',
      onContinue: () => load()
    });
  }

  setSceneEnvironment(getSceneKey(Q[idx]));

  if (ch === lastCh) return load();
  lastCh = ch; const c = CH[ch];
  $('chNo').style.display = 'none';
  $('chTitle').textContent = c[0];
  $('chIntro').textContent = c[1];
  windBoost = 1.4;
  show('s-chapter');
}

function load() {
  const it = Q[idx], hood = typeof it !== 'number';
  let q, say, opts;
  if (hood) {
    const d = HD[it.h];
    q = d.w;
    say = d.n;
    opts = d.o.map(([t, c]) => ({ t, c, b: it.h }));
  } else {
    const s = SC[it];
    q = s.q;
    say = s.l;
    opts = s.o.map((t, i) => ({ t, b: B[i] }));
  }

  $('sceneLabel').textContent = say;
  $('qText').textContent = q;

  const backBtn = $('btnBack');
  if (backBtn) backBtn.classList.toggle('hidden', idx === 0);

  const box = $('opts'); box.innerHTML = '';
  shuf(opts).forEach((o, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'opt';
    b.style.animationDelay = i * .06 + 's';
    const s = document.createElement('span'); s.textContent = o.t;
    b.append(s);

    b.addEventListener('mouseenter', () => {
      tick();
      const rect = b.getBoundingClientRect();
      orbTarget = { x: rect.left - 16, y: rect.top + rect.height / 2, hovering: true };
      hoverBranch = o.b;
    });
    b.addEventListener('mouseleave', () => {
      orbTarget = null;
      hoverBranch = null;
    });

    b.addEventListener('click', e => pick(b, it, o, e));
    box.appendChild(b);
  });
  show('s-quiz');
}

function pick(btn, it, o, e) {
  if (locked) return;
  locked = true;
  orbTarget = null;
  hoverBranch = null;
  windBoost = 1.2;

  historyLog.push({
    idx,
    QSnapshot: [...Q],
    scoresSnapshot: { ...scores },
    picksSnapshot: [...picks],
    carrSnapshot: JSON.parse(JSON.stringify(carr)),
    hueBefore: hueNow
  });

  if (typeof it === 'number') {
    scores[o.b] = (scores[o.b] || 0) + 1;
    picks.push({ n: it, b: o.b, t: o.t, l: SC[it].l });
  } else {
    (carr[o.b] = carr[o.b] || []).push(o.c);
  }

  btn.classList.add('picked');
  const r = btn.getBoundingClientRect();
  const bx = e.clientX || r.left + 40;
  const by = e.clientY || r.top + 20;
  wisp.x = bx; wisp.y = by;
  burst(bx, by, 26);
  chime(idx);
  idx++;

  const colorPct = idx <= 3 ? idx * 6 : 38 + ((idx - 3) / (Q.length - 2)) * 62;
  setColor(colorPct, RES[o.b].h);
  setTimeout(() => { locked = false; next() }, 450);
}

function goBack() {
  if (locked || historyLog.length === 0) return;
  const prev = historyLog.pop();
  idx = prev.idx;
  Q = prev.QSnapshot;
  scores = prev.scoresSnapshot;
  picks = prev.picksSnapshot;
  carr = prev.carrSnapshot;

  setSceneEnvironment(getSceneKey(Q[idx]));
  const colorPct = idx <= 3 ? idx * 6 : 38 + ((idx - 3) / (Q.length - 2)) * 62;
  setColor(colorPct, prev.hueBefore);
  load();
}

function triggerFinaleCutscene() {
  const nick = $('nick').value.trim().slice(0, 20);
  const r = rank(1), a = r[0], R = RES[a];
  fanfare();
  for (let i = 0; i < 6; i++) {
    setTimeout(() => burst(Math.random() * innerWidth, Math.random() * innerHeight * 0.65, 24), i * 180);
  }

  playCutscene({
    sceneKey: 'stage',
    colorPct: 100,
    hue: R.h,
    tag: 'THE COLORS HAVE RETURNED',
    title: 'สีสันกลับคืนสู่ Imagine City แล้ว!',
    body: `${nick ? `ทันทีที่ “${nick}” ก้าวขึ้นสู่ใจกลางเวที ` : 'ทันทีที่เธอก้าวขึ้นสู่ใจกลางเวที '}ประกายแสงแห่งจินตนาการก็พุ่งขึ้นสู่ท้องฟ้า ย้อมทุกตรอกซอยและผู้คนให้กลับมามีชีวิตชีวาอีกครั้ง... คืนสุดท้ายได้จบลงอย่างสมบูรณ์ และเมืองนี้กำลังจะจดจำตัวตนของเธอตลอดไป`,
    btnText: 'เปิดเผยตัวตนและสายของเธอ',
    flashTint: `radial-gradient(circle at 50% 45%, #ffffff 0%, hsla(${R.h}, 95%, 92%, 0.96) 65%, rgba(255, 250, 240, 0.94) 100%)`,
    onContinue: () => finish()
  });
}

let cardState = 'cover';

function setCardState(state) {
  cardState = state;
  const card = $('tarotCard');
  const promptText = $('flipPromptText');
  const actions = $('resultActions');
  const saveLabel = $('btnSaveLabel');

  card.classList.remove('is-front', 'is-back');
  if (state === 'front') {
    card.classList.add('is-front');
    promptText.textContent = 'แตะที่ไพ่เพื่อพลิกดูคำอธิบายหลังไพ่';
    actions.classList.remove('hidden');
    if (saveLabel) saveLabel.textContent = 'บันทึกการ์ดด้านหน้า';
  } else if (state === 'back') {
    card.classList.add('is-back');
    promptText.textContent = 'แตะที่ไพ่เพื่อพลิกกลับไปดูรูปการ์ดเต็ม';
    actions.classList.remove('hidden');
    if (saveLabel) saveLabel.textContent = 'บันทึกการ์ดข้อมูล';
  } else {
    promptText.textContent = 'แตะที่ไพ่เพื่อเปิดเผยตัวตนของเธอ';
    actions.classList.add('hidden');
  }
}

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let currY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currY);
      line = words[i] + ' ';
      currY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currY);
  return currY + lineHeight;
}

function saveCardImage() {
  if (!lastRes) return;

  if (cardState === 'back') {
    $('shareMsg').textContent = 'กำลังสร้างภาพการ์ดข้อมูล...';
    const canvas = document.createElement('canvas');
    canvas.width = 1000;
    canvas.height = 1625;
    const ctx = canvas.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, 0, 1625);
    bg.addColorStop(0, '#161b33');
    bg.addColorStop(1, '#0d1020');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1000, 1625);

    const aura = ctx.createRadialGradient(500, 320, 40, 500, 320, 620);
    aura.addColorStop(0, `hsla(${lastRes.hue}, 85%, 65%, 0.24)`);
    aura.addColorStop(1, 'transparent');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, 1000, 1625);

    ctx.strokeStyle = '#e6c678';
    ctx.lineWidth = 6;
    ctx.strokeRect(36, 36, 928, 1553);
    ctx.strokeStyle = 'rgba(230, 198, 120, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(54, 54, 892, 1517);

    ctx.textAlign = 'center';
    let y = 135;

    if (lastRes.nick) {
      ctx.font = '700 34px "Anuphan", "Prompt", sans-serif';
      ctx.fillStyle = '#ffe28a';
      ctx.fillText(`นักเดินทาง ${lastRes.nick}`, 500, y);
      y += 46;
    }

    ctx.font = '600 24px "Anuphan", monospace';
    ctx.fillStyle = '#c8c3d8';
    ctx.fillText(lastRes.code, 500, y);
    y += 66;

    ctx.font = '700 54px "Anuphan", "Prompt", sans-serif';
    ctx.fillStyle = `hsl(${lastRes.hue}, 95%, 82%)`;
    ctx.fillText(lastRes.title, 500, y);
    y += 58;

    ctx.font = '400 28px "Prompt", sans-serif';
    ctx.fillStyle = '#f4f1fa';
    y = drawWrappedText(ctx, lastRes.desc, 500, y, 800, 44);
    y += 14;

    ctx.font = '500 24px "Prompt", sans-serif';
    ctx.fillStyle = `hsl(${lastRes.hue}, 90%, 84%)`;
    ctx.fillText(lastRes.traits.join('   •   '), 500, y);
    y += 52;

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(120, y);
    ctx.lineTo(880, y);
    ctx.stroke();
    y += 56;

    ctx.font = '600 26px "Anuphan", sans-serif';
    ctx.fillStyle = '#f3d991';
    ctx.fillText('ร่องรอยที่เธอทิ้งไว้ตลอดทาง', 500, y);
    y += 42;

    lastRes.traces.forEach(item => {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.fillRect(100, y - 26, 800, 96);
      ctx.textAlign = 'left';
      ctx.font = '600 21px "Anuphan", sans-serif';
      ctx.fillStyle = '#ffe28a';
      ctx.fillText(item.l, 130, y + 6);
      ctx.font = '400 24px "Prompt", sans-serif';
      ctx.fillStyle = '#ffffff';
      const shortTxt = item.t.length > 46 ? item.t.slice(0, 45) + '...' : item.t;
      ctx.fillText(shortTxt, 130, y + 44);
      y += 114;
    });

    ctx.textAlign = 'center';
    y += 18;

    ctx.font = '600 26px "Anuphan", sans-serif';
    ctx.fillStyle = '#f3d991';
    ctx.fillText('อาชีพที่ใกล้ตัวเธอ', 500, y);
    y += 44;
    ctx.font = '400 24px "Prompt", sans-serif';
    ctx.fillStyle = '#ffffff';
    y = drawWrappedText(ctx, lastRes.careers.join('  •  '), 500, y, 820, 38);
    y += 30;

    ctx.font = '600 26px "Anuphan", sans-serif';
    ctx.fillStyle = '#f3d991';
    ctx.fillText('เรียนได้ที่ SDM', 500, y);
    y += 44;
    ctx.font = '600 26px "Prompt", sans-serif';
    ctx.fillStyle = '#fffdf9';
    lastRes.majorsList.forEach(maj => {
      ctx.fillText(maj, 500, y);
      y += 38;
    });

    ctx.font = '600 20px "Anuphan", sans-serif';
    ctx.fillStyle = 'rgba(243, 240, 250, 0.55)';
    ctx.fillText('IMAGINE DESIGN EVENT  ·  SDM', 500, 1535);

    canvas.toBlob(blob => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ImagineCity_Info_${lastRes.code.replace(/\s*\+\s*/g, '_')}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      $('shareMsg').textContent = 'บันทึกการ์ดข้อมูลลงเครื่องเรียบร้อยแล้ว';
    }, 'image/png');
    return;
  }

  $('shareMsg').textContent = 'กำลังสร้างไฟล์รูปการ์ด...';
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1000;
    canvas.height = 1625;
    const ctx = canvas.getContext('2d');

    const bgGrad = ctx.createLinearGradient(0, 0, 0, 1625);
    bgGrad.addColorStop(0, `hsl(${lastRes.hue}, 42%, 24%)`);
    bgGrad.addColorStop(1, '#14182a');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1000, 1625);

    const glow = ctx.createRadialGradient(500, 620, 40, 500, 620, 650);
    glow.addColorStop(0, `hsla(${lastRes.hue}, 92%, 74%, 0.55)`);
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1000, 1625);

    ctx.drawImage(img, 0, 0, 1000, 1625);

    canvas.toBlob(blob => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ImagineCity_Card_${lastRes.code.replace(/\s*\+\s*/g, '_')}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      $('shareMsg').textContent = 'บันทึกการ์ดด้านหน้าลงเครื่องเรียบร้อยแล้ว';
    }, 'image/png');
  };
  img.onerror = () => {
    $('shareMsg').textContent = 'ไม่สามารถบันทึกรูปได้ ลองแคปหน้าจอแทน';
  };
  img.src = lastRes.img;
}

function finish() {
  const nick = $('nick').value.trim().slice(0, 20);
  const r = rank(1), a = r[0], b2 = r[1], hyb = scores[a] - scores[b2] <= 1, P = hyb ? [a, b2] : [a], R = RES[a], S = hyb ? RES[b2] : null;
  const title = hyb ? HY[[a, b2].sort().join('+')] : R.t;
  const spread = (l, n) => l.length <= n ? l : Array.from({ length: n }, (_, i) => l[Math.round(i * (l.length - 1) / (n - 1 || 1))]);

  const tr = [
    ...spread(picks.filter(p => p.b === a), hyb ? 2 : 3),
    ...(hyb ? spread(picks.filter(p => p.b === b2), 1) : [])
  ].sort((x, y) => x.n - y.n);

  const cars = (x, n) => [...new Set([...(carr[x] || []), ...RES[x].cr])].slice(0, n);
  const chip = t => `<span>${esc(t)}</span>`;

  const traitsList = [...R.tr.slice(0, hyb ? 2 : 3), ...(S ? S.tr.slice(0, 1) : [])];
  const careersList = P.flatMap((x, i) => cars(x, i ? 2 : hyb ? 2 : 4));

  const majorsList = P.map(x => 'สาขา ' + RES[x].c);
  const majorsHtml = majorsList.map(m => `<div>${esc(m)}</div>`).join('');

  lastRes = {
    nick,
    title,
    code: P.join(' + '),
    img: R.img,
    hue: R.h,
    desc: R.b,
    traits: traitsList,
    traces: tr,
    careers: careersList,
    majorsList
  };

  $('tarotFront').innerHTML = `<img src="${esc(R.img)}" alt="${esc(title)}" class="full-card-img" onerror="this.src='Card/Template.PNG'">`;

  $('tarotBack').innerHTML = `
    <div class="tb-head">
      ${nick ? `<div class="nm">นักเดินทาง ${esc(nick)}</div>` : ''}
      <div class="code">${P.join(' + ')}</div>
      <h2>${esc(title)}</h2>
      <p class="tb-desc">${esc(R.b)}</p>
      <div class="tb-chips">${traitsList.map(chip).join('')}</div>
    </div>

    <div class="tb-sec">
      <h3>ร่องรอยที่เธอทิ้งไว้ตลอดทาง</h3>
      <ul class="tb-tr">${tr.map(p => `<li><b>${esc(p.l)}</b>${esc(p.t)}</li>`).join('')}</ul>
    </div>

    <div class="tb-sec">
      <h3>อาชีพที่ใกล้ตัวเธอ</h3>
      <div class="tb-chips">${careersList.map(chip).join('')}</div>
    </div>

    <div class="tb-sec">
      <h3>เรียนได้ที่ SDM</h3>
      <div class="tb-maj">${majorsHtml}</div>
    </div>

    <div class="tb-wm">IMAGINE DESIGN EVENT · SDM</div>
  `;

  setCardState('cover');
  setSceneEnvironment('stage');
  setColor(100, R.h);
  $('shareMsg').textContent = 'แตะที่ไพ่เพื่อพลิกดูหน้า-หลังได้ตลอดเวลา';
  show('s-result');
  startResultFireworks(R.h);

  const handleFlip = () => {
    if (isRestarting) return;
    if (cardState === 'cover') {
      fanfare();
      burst(innerWidth / 2, innerHeight * 0.45, 42);
      launchFirework(W * 0.3, H * 0.22, R.h);
      launchFirework(W * 0.7, H * 0.22, R.h + 40);
      setCardState('front');
    } else if (cardState === 'front') {
      chime(3);
      setCardState('back');
    } else {
      chime(1);
      setCardState('front');
    }
  };

  $('tarotStage').onclick = handleFlip;
  $('btnSaveCard').onclick = (e) => {
    e.stopPropagation();
    saveCardImage();
  };
}

let isRestarting = false;

function restart() {
  if (isRestarting) return;
  isRestarting = true;
  stopResultFireworks();

  const resultScreen = $('s-result');
  const flash = $('whiteFlash');

  // 1. พลิกการ์ดกลับ + หมุน 360° + หมุนวนทวนเข็มนาฬิกา
  setCardState('cover');
  resultScreen.classList.add('rewinding');
  rewindChime();
  windBoost = -3.8;
  burst(innerWidth / 2, innerHeight * 0.45, 50);

  // 2. ค่อย ๆ ดึงสีกลับสู่ขาวดำและเปิดม่านหมอกย้อนเวลา
  setTimeout(() => {
    flash.style.background = 'radial-gradient(circle at 50% 45%, rgba(215, 228, 255, 0.94) 0%, rgba(20, 28, 52, 0.98) 82%)';
    flash.classList.remove('flash-out', 'slow-out');
    flash.classList.add('flash-in', 'slow-in');
    setColor(0, 215);
  }, 2350);

  // 3. เข้าสู่หน้าเนื้อหาบทที่ 1 ทันทีหลังม่านหมอกปิดสนิท
  setTimeout(() => {
    $('nick').value = '';
    resultScreen.classList.remove('rewinding');
    start();

    requestAnimationFrame(() => {
      flash.classList.remove('flash-in', 'slow-in');
      flash.classList.add('flash-out', 'slow-out');
      setTimeout(() => flash.classList.remove('slow-out'), 3900);
    });

    setTimeout(() => {
      isRestarting = false;
    }, 1800);
  }, 3950);
}

$('btnCh').onclick = () => load();
$('btnBack').onclick = goBack;
$('btnBackPass').onclick = goBack;
$('btnPass').onclick = triggerFinaleCutscene;
$('nick').addEventListener('keydown', e => { if (e.key === 'Enter') triggerFinaleCutscene() });

/* ---------- Dynamic Scene Soundtrack ---------- */
let ac, master, lpFilter, noiseGainNode, muted = true, loopTimer = null, lastTick = 0, musicStep = 0;
const midiToFreq = m => 440 * Math.pow(2, (m - 69) / 12);

const SCENE_AUDIO = {
  forest: {
    tempo: 3600, filter: 650, noise: 0.11, wave: 'sine', melWave: 'sine',
    chords: [[50, 57, 60, 64, 69], [48, 55, 59, 62, 67], [45, 52, 57, 60, 64], [47, 54, 57, 62, 66]],
    melody: [74, 76, 79, 81, 84, 86]
  },
  forest_gate: {
    tempo: 3400, filter: 740, noise: 0.09, wave: 'sine', melWave: 'triangle',
    chords: [[50, 57, 62, 65, 69], [52, 59, 64, 67, 71], [53, 60, 64, 67, 72], [55, 62, 67, 71, 74]],
    melody: [76, 79, 81, 83, 86, 88]
  },
  city: {
    tempo: 3000, filter: 920, noise: 0.06, wave: 'triangle', melWave: 'sine',
    chords: [[53, 60, 64, 67, 71], [52, 59, 62, 67, 71], [50, 57, 60, 64, 67], [48, 55, 59, 62, 67]],
    melody: [72, 74, 76, 79, 81, 84, 88]
  },
  city_street: {
    tempo: 2800, filter: 1000, noise: 0.05, wave: 'triangle', melWave: 'sine',
    chords: [[55, 62, 67, 71, 74], [52, 59, 64, 67, 71], [53, 60, 64, 69, 72], [50, 57, 62, 65, 69]],
    melody: [74, 76, 79, 81, 83, 86]
  },
  alley_DGA: {
    tempo: 3100, filter: 950, noise: 0.05, wave: 'sine', melWave: 'sine',
    chords: [[53, 60, 64, 69, 72], [55, 62, 66, 69, 74], [52, 59, 64, 67, 71], [48, 55, 60, 64, 67]],
    melody: [76, 79, 83, 84, 88, 91]
  },
  alley_DGD: {
    tempo: 2900, filter: 1100, noise: 0.04, wave: 'triangle', melWave: 'sine',
    chords: [[52, 59, 64, 66, 71], [50, 57, 62, 66, 69], [48, 55, 60, 64, 67], [55, 62, 67, 71, 74]],
    melody: [74, 78, 81, 83, 86, 90]
  },
  alley_IGD: {
    tempo: 2600, filter: 1250, noise: 0.04, wave: 'triangle', melWave: 'square',
    chords: [[48, 55, 60, 64, 67], [53, 60, 65, 69, 72], [55, 62, 67, 71, 74], [52, 59, 64, 67, 71]],
    melody: [72, 76, 79, 84, 86, 88]
  },
  alley_AFX: {
    tempo: 3300, filter: 850, noise: 0.07, wave: 'sine', melWave: 'triangle',
    chords: [[45, 52, 57, 60, 64], [48, 55, 60, 64, 67], [50, 57, 62, 65, 69], [52, 59, 64, 68, 71]],
    melody: [72, 76, 77, 81, 83, 88]
  },
  alley_DEN: {
    tempo: 2650, filter: 1150, noise: 0.05, wave: 'triangle', melWave: 'triangle',
    chords: [[53, 60, 65, 69, 72], [55, 62, 67, 71, 74], [52, 59, 64, 67, 71], [48, 55, 60, 64, 67]],
    melody: [72, 74, 77, 79, 81, 84, 86]
  },
  stone_gate: {
    tempo: 3700, filter: 620, noise: 0.10, wave: 'sine', melWave: 'sine',
    chords: [[45, 52, 57, 60, 67], [43, 50, 55, 59, 65], [41, 48, 53, 57, 64], [45, 52, 57, 60, 64]],
    melody: [69, 72, 74, 76, 79, 81]
  },
  fountain: {
    tempo: 2950, filter: 1050, noise: 0.06, wave: 'sine', melWave: 'sine',
    chords: [[53, 60, 64, 67, 71], [55, 62, 66, 69, 74], [52, 59, 64, 67, 71], [57, 64, 67, 71, 76]],
    melody: [76, 79, 81, 83, 86, 88, 91]
  },
  stage: {
    tempo: 2550, filter: 1350, noise: 0.04, wave: 'triangle', melWave: 'sine',
    chords: [[48, 55, 60, 64, 67, 71], [53, 60, 65, 69, 72, 76], [55, 62, 67, 71, 74, 79], [48, 55, 60, 64, 67, 72]],
    melody: [72, 76, 79, 83, 84, 88, 91]
  }
};

function getCurrentAudioCfg() {
  return SCENE_AUDIO[currentSceneKey] || SCENE_AUDIO.forest;
}

function setAudioMood(key) {
  if (!ac) return;
  const cfg = SCENE_AUDIO[key] || SCENE_AUDIO.forest;
  const now = ac.currentTime;
  if (lpFilter) {
    lpFilter.frequency.cancelScheduledValues(now);
    lpFilter.frequency.linearRampToValueAtTime(cfg.filter, now + 1.2);
  }
  if (noiseGainNode) {
    noiseGainNode.gain.cancelScheduledValues(now);
    noiseGainNode.gain.linearRampToValueAtTime(cfg.noise, now + 1.2);
  }
}

function scheduleNextBar() {
  if (loopTimer) clearTimeout(loopTimer);
  if (!ac) return;
  const cfg = getCurrentAudioCfg();

  if (!muted) {
    const now = ac.currentTime;
    const chord = cfg.chords[musicStep % cfg.chords.length];
    const durSec = cfg.tempo / 1000;

    chord.forEach((m, idx) => {
      const t = now + idx * 0.065;
      const osc = ac.createOscillator();
      const sub = ac.createOscillator();
      const g = ac.createGain();

      osc.type = cfg.wave;
      sub.type = 'sine';
      osc.frequency.value = midiToFreq(m);
      sub.frequency.value = midiToFreq(m - 12);
      osc.detune.value = (Math.random() - 0.5) * 9;

      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.075, t + 0.09);
      g.gain.exponentialRampToValueAtTime(0.012, t + durSec * 0.85);
      g.gain.linearRampToValueAtTime(0.0001, t + durSec + 0.2);

      osc.connect(g); sub.connect(g); g.connect(master);
      osc.start(t); sub.start(t);
      osc.stop(t + durSec + 0.3); sub.stop(t + durSec + 0.3);
    });

    const melNote = cfg.melody[(musicStep * 2 + (musicStep % 3)) % cfg.melody.length];
    const mt = now + durSec * 0.48;
    const mOsc = ac.createOscillator();
    const mGain = ac.createGain();
    mOsc.type = cfg.melWave;
    mOsc.frequency.value = midiToFreq(melNote);
    const melVol = cfg.melWave === 'square' ? 0.025 : 0.055;
    mGain.gain.setValueAtTime(0.0001, mt);
    mGain.gain.linearRampToValueAtTime(melVol, mt + 0.05);
    mGain.gain.exponentialRampToValueAtTime(0.0001, mt + durSec * 0.55);
    mOsc.connect(mGain); mGain.connect(master);
    mOsc.start(mt); mOsc.stop(mt + durSec * 0.6);

    musicStep++;
  }

  loopTimer = setTimeout(scheduleNextBar, cfg.tempo);
}

function initAudio() {
  if (ac) return;
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain();
    master.gain.value = 0;

    lpFilter = ac.createBiquadFilter();
    lpFilter.type = 'lowpass';
    lpFilter.frequency.value = getCurrentAudioCfg().filter;
    master.connect(lpFilter);
    lpFilter.connect(ac.destination);

    const bufSize = ac.sampleRate * 3;
    const noiseBuf = ac.createBuffer(1, bufSize, ac.sampleRate);
    const data = noiseBuf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.02) * 0.12;
    }
    const noise = ac.createBufferSource();
    noise.buffer = noiseBuf;
    noise.loop = true;
    noiseGainNode = ac.createGain();
    noiseGainNode.gain.value = getCurrentAudioCfg().noise;
    noise.connect(noiseGainNode);
    noiseGainNode.connect(master);
    noise.start();
  } catch (e) { ac = null }
}

function playBell(midi, delay, dur, vol) {
  if (!ac || muted) return;
  const t = ac.currentTime + delay;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = getCurrentAudioCfg().melWave === 'square' ? 'triangle' : 'sine';
  o.frequency.value = midiToFreq(midi);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(ac.destination);
  o.start(t); o.stop(t + dur + 0.05);
}

const chime = i => {
  const scale = getCurrentAudioCfg().melody;
  playBell(scale[i % scale.length], 0, 1.1, 0.12);
  playBell(scale[(i + 2) % scale.length], 0.1, 1.2, 0.08);
};
const tick = () => {
  const t = performance.now();
  if (t - lastTick < 110) return;
  lastTick = t;
  const scale = getCurrentAudioCfg().melody;
  playBell(scale[Math.floor(Math.random() * scale.length)] + 12, 0, 0.25, 0.03);
};
const fanfare = () => [72, 76, 79, 83, 84].forEach((m, i) => playBell(m, i * 0.13, 1.6, 0.1));

/* เสียงโน้ตย้อนเวลา (rewindChime): ไล่โน้ตจากสูงลงต่ำแบบย้อนเข็มนาฬิกา */
function rewindChime() {
  if (!ac || muted) return;
  const notes = [88, 84, 83, 79, 76, 74, 72, 67];
  notes.forEach((m, i) => {
    const t = ac.currentTime + i * 0.14;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(midiToFreq(m + 0.35), t);
    o.frequency.exponentialRampToValueAtTime(midiToFreq(m), t + 0.18);

    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.11, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);

    o.connect(g);
    g.connect(ac.destination);
    o.start(t);
    o.stop(t + 0.9);
  });
}

$('btnSound').onclick = async () => {
  initAudio(); if (!ac) return;
  if (ac.state === 'suspended') await ac.resume();
  muted = !muted;
  master.gain.cancelScheduledValues(ac.currentTime);
  master.gain.setValueAtTime(master.gain.value, ac.currentTime);
  master.gain.linearRampToValueAtTime(muted ? 0 : 1, ac.currentTime + 0.6);
  $('btnSound').innerHTML = muted ? XI : VI;
  if (!muted) scheduleNextBar();
};

$('btnStart').onclick = async () => {
  initAudio();
  if (ac) {
    if (ac.state === 'suspended') await ac.resume();
    muted = false;
    master.gain.cancelScheduledValues(ac.currentTime);
    master.gain.setValueAtTime(master.gain.value, ac.currentTime);
    master.gain.linearRampToValueAtTime(1, ac.currentTime + 1.0);
    $('btnSound').innerHTML = VI;
    scheduleNextBar();
  }
  chime(0);
  playPrologue();
};
$('btnReplay').onclick = restart;

/* ---------- Canvas: แอนิเมชันสไตล์อนิเมะ + ลูกไฟลอยด้านหน้าข้อความ + พลุหน้าผลลัพธ์ ---------- */
const cv = $('fx'), cx = cv.getContext('2d');
let W, H, parts = [], petals = [], fireworks = [], fwTimer = null;
let wisp = { x: innerWidth / 2, y: innerHeight * 0.25, vx: 0, vy: 0, trail: [], hue: 215, sat: 0 };
let orbTarget = null;
let hoverBranch = null;
let mx = -99, my = -99, mouseActiveTimer = 0;

function layout() {
  const d = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  cv.width = W * d; cv.height = H * d;
  cx.setTransform(d, 0, 0, d, 0, 0);

  parts = parts.filter(p => !p.fly);
  for (let i = 0; i < 36; i++) {
    parts.push({
      fly: 1,
      x: Math.random() * W,
      y: Math.random() * H,
      vx: 0, vy: 0,
      a: Math.random() * 6.28,
      s: 1.2 + Math.random() * 2.2,
      h: Math.random() * 360
    });
  }

  petals = [];
  const petalCount = W < 600 ? 18 : 28;
  for (let i = 0; i < petalCount; i++) {
    petals.push({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: 0.7 + Math.random() * 1.1,
      vy: 0.35 + Math.random() * 0.75,
      size: 4 + Math.random() * 5.5,
      rot: Math.random() * 6.28,
      rotSpeed: (Math.random() - 0.5) * 0.035,
      swayOffset: Math.random() * 6.28,
      type: Math.random() > 0.45 ? 'petal' : 'leaf'
    });
  }
}

function burst(x, y, n) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28, v = 0.8 + Math.random() * 3.4;
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.5, life: 1, s: 1.8 + Math.random() * 2.5, h: wisp.hue + Math.random() * 90 });
  }
}

function launchFirework(targetX, targetY, baseHue) {
  const startX = targetX + (Math.random() - 0.5) * 140;
  const startY = H + 10;
  const hue = baseHue != null ? baseHue : wisp.hue;
  fireworks.push({
    phase: 'rocket',
    x: startX,
    y: startY,
    tx: targetX,
    ty: targetY,
    vx: (targetX - startX) * 0.035,
    vy: (targetY - startY) * 0.035,
    hue: hue + (Math.random() - 0.5) * 40,
    trail: []
  });
}

function explodeFirework(fw) {
  const count = 46;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
    const speed = 1.6 + Math.random() * 4.2;
    fireworks.push({
      phase: 'spark',
      x: fw.x,
      y: fw.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: 0.013 + Math.random() * 0.01,
      size: 1.8 + Math.random() * 1.8,
      hue: fw.hue + (Math.random() - 0.5) * 50
    });
  }
}

function updateAndDrawFireworks() {
  for (let i = fireworks.length - 1; i >= 0; i--) {
    const f = fireworks[i];
    if (f.phase === 'rocket') {
      f.trail.push({ x: f.x, y: f.y });
      if (f.trail.length > 8) f.trail.shift();

      f.x += f.vx;
      f.y += f.vy;

      for (let j = 0; j < f.trail.length; j++) {
        const pt = f.trail[j];
        const ratio = (j + 1) / f.trail.length;
        cx.fillStyle = `hsla(${f.hue % 360}, 95%, 78%, ${ratio * 0.65})`;
        cx.beginPath();
        cx.arc(pt.x, pt.y, 2.2 * ratio, 0, Math.PI * 2);
        cx.fill();
      }

      if (Math.hypot(f.tx - f.x, f.ty - f.y) < 18 || f.y <= f.ty) {
        explodeFirework(f);
        fireworks.splice(i, 1);
      }
    } else {
      f.vx *= 0.96;
      f.vy = f.vy * 0.96 + 0.055;
      f.x += f.vx;
      f.y += f.vy;
      f.alpha -= f.decay;

      if (f.alpha <= 0) {
        fireworks.splice(i, 1);
        continue;
      }

      cx.fillStyle = `hsla(${f.hue % 360}, 95%, 75%, ${f.alpha})`;
      cx.beginPath();
      cx.arc(f.x, f.y, f.size * f.alpha + 0.4, 0, Math.PI * 2);
      cx.fill();
    }
  }
}

function startResultFireworks(hue) {
  stopResultFireworks();
  launchFirework(W * 0.25, H * 0.26, hue);
  setTimeout(() => launchFirework(W * 0.75, H * 0.24, hue + 30), 260);
  setTimeout(() => launchFirework(W * 0.5, H * 0.18, hue - 25), 520);

  fwTimer = setInterval(() => {
    const rx = W * (0.18 + Math.random() * 0.64);
    const ry = H * (0.15 + Math.random() * 0.28);
    launchFirework(rx, ry, hue);
  }, 1800);
}

function stopResultFireworks() {
  if (fwTimer) {
    clearInterval(fwTimer);
    fwTimer = null;
  }
  fireworks = [];
}

addEventListener('pointermove', e => {
  if ($('s-result').classList.contains('active')) return;

  mx = e.clientX; my = e.clientY;
  mouseActiveTimer = 75;
  if (Math.random() < 0.38) {
    parts.push({ x: mx, y: my, vx: (Math.random() - .5) * .6, vy: (Math.random() - .5) * .6 + .2, life: .75, s: 1.4 + Math.random() * 1.6, h: wisp.hue + Math.random() * 80 });
    if (parts.length > 340) parts.splice(36, 40);
  }
});

function drawAnimePetals(t) {
  windBoost *= 0.96;
  const gust = Math.sin(t / 2200) * 0.45 + windBoost;

  for (let i = 0; i < petals.length; i++) {
    const p = petals[i];
    p.x += p.vx + gust * 0.8;
    p.y += p.vy + Math.sin(t / 900 + p.swayOffset) * 0.35;
    p.rot += p.rotSpeed + gust * 0.01;

    if (p.x > W + 20) { p.x = -20; p.y = Math.random() * H; }
    if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }

    cx.save();
    cx.translate(p.x, p.y);
    cx.rotate(p.rot);
    cx.scale(1, 0.55 + Math.abs(Math.sin(t / 600 + p.swayOffset)) * 0.45);

    const sat = 15 + progShown * 75;
    if (p.type === 'petal') {
      cx.fillStyle = `hsla(${345 + Math.sin(p.swayOffset) * 15}, ${sat}%, 86%, 0.72)`;
    } else {
      cx.fillStyle = `hsla(${115 + Math.sin(p.swayOffset) * 20}, ${sat}%, 72%, 0.65)`;
    }

    cx.beginPath();
    cx.moveTo(0, -p.size);
    cx.quadraticCurveTo(p.size * 0.85, 0, 0, p.size);
    cx.quadraticCurveTo(-p.size * 0.85, 0, 0, -p.size);
    cx.fill();
    cx.restore();
  }
}

function drawEvolvingWisp(t, stage, branch, secondBranch, isHybrid) {
  const pulse = 1 + Math.sin(t / 420) * 0.08;
  const baseR = (11 + stage * 4) * pulse;

  for (let i = 0; i < wisp.trail.length; i++) {
    const pt = wisp.trail[i];
    const ratio = i / wisp.trail.length;
    cx.fillStyle = `hsla(${wisp.hue}, ${wisp.sat}%, 72%, ${ratio * 0.32})`;
    cx.beginPath();
    cx.arc(pt.x, pt.y, baseR * ratio * 0.82, 0, 6.28);
    cx.fill();
  }

  cx.save();
  cx.translate(wisp.x, wisp.y);

  const grad = cx.createRadialGradient(0, 0, 1, 0, 0, baseR * 2.6);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.3, `hsla(${wisp.hue}, ${wisp.sat}%, 74%, 0.9)`);
  grad.addColorStop(0.65, `hsla(${isHybrid && secondBranch ? RES[secondBranch].h : wisp.hue}, ${wisp.sat}%, 60%, 0.35)`);
  grad.addColorStop(1, 'transparent');
  cx.fillStyle = grad;
  cx.beginPath();
  cx.arc(0, 0, baseR * 2.6, 0, 6.28);
  cx.fill();

  if (stage >= 1 && branch) {
    cx.strokeStyle = `hsla(${wisp.hue}, 95%, 80%, ${0.45 + stage * 0.25})`;
    cx.fillStyle = `hsla(${wisp.hue}, 95%, 82%, ${0.65 + stage * 0.2})`;
    cx.lineWidth = 1.6;

    if (branch === 'DGA') {
      const count = stage === 1 ? 3 : 5;
      for (let i = 0; i < count; i++) {
        const ang = t / 850 + (i * Math.PI * 2) / count;
        const dist = baseR * 1.45 + Math.sin(t / 450 + i) * 3;
        cx.beginPath();
        cx.arc(Math.cos(ang) * dist, Math.sin(ang) * dist, 2.5 + stage * 0.8, 0, 6.28);
        cx.fill();
      }
      if (stage >= 2) {
        cx.beginPath();
        cx.ellipse(-baseR * 1.3, -4, 9, 3.5, -0.5 + Math.sin(t / 350) * 0.2, 0, 6.28);
        cx.ellipse(baseR * 1.3, -4, 9, 3.5, 0.5 - Math.sin(t / 350) * 0.2, 0, 6.28);
        cx.stroke();
      }
    } else if (branch === 'DGD') {
      cx.save();
      cx.rotate(t / 1400);
      const s = baseR * 1.35;
      cx.strokeRect(-s, -s, s * 2, s * 2);
      if (stage >= 2) {
        cx.rotate(Math.PI / 4);
        cx.strokeRect(-s * 0.9, -s * 0.9, s * 1.8, s * 1.8);
      }
      cx.restore();
    } else if (branch === 'IGD') {
      const pxCount = stage === 1 ? 4 : 6;
      for (let i = 0; i < pxCount; i++) {
        const ang = -t / 750 + (i * Math.PI * 2) / pxCount;
        const dist = baseR * 1.5;
        cx.fillRect(Math.cos(ang) * dist - 2.5, Math.sin(ang) * dist - 2.5, 5, 5);
      }
      if (stage >= 2) {
        cx.beginPath();
        cx.moveTo(0, -baseR * 1.9);
        cx.lineTo(5, -baseR * 1.4);
        cx.lineTo(0, -baseR * 1.1);
        cx.lineTo(-5, -baseR * 1.4);
        cx.closePath();
        cx.fill();
      }
    } else if (branch === 'AFX') {
      cx.save();
      cx.rotate(t / 950);
      cx.beginPath();
      cx.ellipse(0, 0, baseR * 1.85, baseR * 0.65, 0.4, 0, 6.28);
      cx.stroke();
      if (stage >= 2) {
        cx.beginPath();
        cx.ellipse(0, 0, baseR * 1.85, baseR * 0.65, -0.4, 0, 6.28);
        cx.stroke();
      }
      cx.restore();
    } else if (branch === 'DEN') {
      const bars = stage === 1 ? 6 : 10;
      for (let i = 0; i < bars; i++) {
        const ang = (i * Math.PI * 2) / bars + t / 1800;
        const wave = Math.abs(Math.sin(t / 280 + i * 1.3)) * (6 + stage * 4);
        const r1 = baseR * 1.25;
        const r2 = r1 + wave;
        cx.beginPath();
        cx.moveTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
        cx.lineTo(Math.cos(ang) * r2, Math.sin(ang) * r2);
        cx.stroke();
      }
    }
  }

  cx.fillStyle = '#ffffff';
  cx.beginPath();
  cx.arc(0, 0, baseR * 0.48, 0, 6.28);
  cx.fill();

  cx.restore();
}

function frame(t) {
  progShown += (prog - progShown) * 0.04;
  cx.clearRect(0, 0, W, H);

  cx.globalCompositeOperation = 'source-over';
  drawAnimePetals(t);

  cx.globalCompositeOperation = 'lighter';

  const isResultScreen = $('s-result').classList.contains('active');

  const r = rank(0);
  const topBranch = picks.length > 0 ? r[0] : null;
  const secondBranch = picks.length > 1 ? r[1] : null;
  const isHybrid = topBranch && secondBranch && (scores[topBranch] - scores[secondBranch] <= 1) && idx >= 4;
  const stage = idx < 2 ? 0 : idx < 6 ? 1 : 2;

  const activeBranch = hoverBranch || topBranch;
  const targetHue = activeBranch ? RES[activeBranch].h : 215;
  const targetSat = activeBranch ? 92 : 12;
  wisp.hue += (targetHue - wisp.hue) * 0.06;
  wisp.sat += (targetSat - wisp.sat) * 0.06;

  if (!isResultScreen) {
    let tx, ty;
    if (orbTarget) {
      tx = orbTarget.x + Math.sin(t / 550) * 4;
      ty = orbTarget.y + Math.cos(t / 500) * 5;
    } else if (mouseActiveTimer > 0 && mx > 0) {
      mouseActiveTimer--;
      tx = mx + 26 + Math.sin(t / 700) * 14;
      ty = my - 24 + Math.cos(t / 650) * 14;
    } else {
      const spanX = Math.min(W * 0.34, 240);
      const spanY = Math.min(H * 0.16, 110);
      tx = W / 2 + Math.sin(t / 1900) * spanX + Math.cos(t / 1100) * 28;
      ty = H * 0.34 + Math.sin(t / 1350) * spanY + Math.cos(t / 950) * 18;
    }

    wisp.vx = (wisp.vx + (tx - wisp.x) * 0.015) * 0.90;
    wisp.vy = (wisp.vy + (ty - wisp.y) * 0.015) * 0.90;
    wisp.x += wisp.vx;
    wisp.y += wisp.vy;

    wisp.trail.push({ x: wisp.x, y: wisp.y });
    if (wisp.trail.length > 22) wisp.trail.shift();
  } else {
    wisp.trail = [];
  }

  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    if (p.fly) {
      p.a += (Math.random() - .5) * .25;
      p.vx += Math.cos(p.a) * .018 + 0.008;
      p.vy += Math.sin(p.a) * .018 - 0.004;
      p.vx *= .97; p.vy *= .97; p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0; if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      const al = .32 + Math.sin(t / 550 + p.h) * .28;
      cx.fillStyle = `hsla(${(wisp.hue + p.h / 4) % 360},${20 + progShown * 80}%,82%,${al})`;
      cx.beginPath(); cx.arc(p.x, p.y, p.s, 0, 6.28); cx.fill();
    } else {
      p.x += p.vx; p.y += p.vy; p.vy += .03; p.life -= .018;
      if (p.life <= 0) { parts.splice(i, 1); continue }
      cx.fillStyle = `hsla(${p.h % 360},${30 + progShown * 70}%,75%,${p.life})`;
      cx.beginPath(); cx.arc(p.x, p.y, p.s * p.life + .4, 0, 6.28); cx.fill();
    }
  }

  updateAndDrawFireworks();

  if (!isResultScreen) {
    drawEvolvingWisp(t, stage, activeBranch, secondBranch, isHybrid);
  }

  cx.globalCompositeOperation = 'source-over';
  requestAnimationFrame(frame);
}

addEventListener('resize', layout);
layout();
setSceneEnvironment('forest');
setColor(0, 215);
requestAnimationFrame(frame);