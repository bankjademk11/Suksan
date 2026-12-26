/* ==========================================================================
   SukSan Story v2 — 9 Themes (incl. 2 Christmas!), 6 Distinct Motion Engines,
   4 Occasions, Real Snow/Petals/Sparkles Canvas FX, 3 Web Audio Soundtracks
   ========================================================================== */

(() => {
  "use strict";

  const MAX_PHOTOS = 12;

  // -------------------------------------------------------------------------
  // 1. i18n (Thai / Lao / English)
  // -------------------------------------------------------------------------
  const I18N = {
    th: {
      brandSub: "บอร์ดสตอรี่ความทรงจำ HTML5",
      musicOff: "เปิดเพลง",
      musicOn: "กำลังเล่น",
      createBtnShort: "สร้างสตอรี่",
      tabEdit: "จัดการรูป & เรื่องราว",
      tabBoard: "ดูตัวอย่างบอร์ด",
      stepOccasion: "เลือกโอกาส / เทศกาล",
      stepGallery: "เลือกรูปความทรงจำ",
      dropTitle: "เพิ่มรูปภาพจากแกลเลอรี (เลือกได้หลายรูป)",
      dropHint: "สูงสุด 12 รูป · คลิกหรือลากวางที่นี่",
      loadDemo: "ใช้รูปตัวอย่าง",
      clearPhotos: "ล้างทั้งหมด",
      stepTheme: "เทมเพลตบรรยากาศ (9 ธีม)",
      stepMotion: "แอนิเมชัน เอฟเฟกต์ & เพลง",
      labelAnim: "สไตล์การเปลี่ยนฉาก (6 แบบไม่ซ้ำ)",
      labelParticle: "เอฟเฟกต์ลอยบนฉาก",
      labelMusic: "เพลงประกอบ",
      labelSpeed: "ความเร็วสไลด์",
      stepStory: "ข้อความบนบอร์ด",
      labelStoryTitle: "ชื่อเรื่องราว / สตอรี่",
      labelTo: "ถึง (ชื่อผู้รับ)",
      labelFrom: "จาก (ชื่อผู้ส่ง)",
      labelClosing: "คำอวยพรปิดท้ายบนบอร์ด",
      stepCreate: "สร้างการ์ดสตอรี่ HTML5",
      createBtn: "Create & เล่นสตอรี่เต็มจอ",
      exportHtml: "ดาวน์โหลดเป็นไฟล์ HTML5 (.html)",
      exportNote: "ฝังรูปความทรงจำ ธีม แอนิเมชัน เอฟเฟกต์ และเพลงทั้งหมดลงในไฟล์ .html เดียว เปิดเล่นได้ทันทีแม้ไม่มีอินเทอร์เน็ต",
      cardTo: "แด่",
      cardFrom: "จาก",
      playStoryNow: "กด Create เพื่อเล่นแอนิเมชันเต็มจอ",
      stageHint: "ลองเปลี่ยนธีม แอนิเมชัน หรือเอฟเฟกต์หิมะทางซ้าย แล้วกด Create เพื่อชมของจริง",
      captionPlaceholder: "คำบรรยายสั้นๆ...",
      datePlaceholder: "เดือน / ปี",
      replayBtn: "ดูอีกครั้ง",
      closeBtn: "กลับไปแก้ไข",
      toastNeedPhoto: "กรุณาเลือกรูปภาพอย่างน้อย 1 รูปก่อนครับ",
      toastAdded: "เพิ่มรูปความทรงจำเรียบร้อยแล้ว",
      toastExported: "ดาวน์โหลดไฟล์ HTML5 (.html) เรียบร้อยแล้ว!",
      toastExporting: "กำลังประกอบไฟล์ HTML5 พร้อมรูปภาพทั้งหมด...",
      particles: { auto: "อัตโนมัติ", snow: "หิมะตก", gold: "ละอองทอง", petals: "กลีบดอกไม้", sparkles: "ประกายดาว", none: "ปิด" },
      tracks: { jingle: "กระดิ่งคริสต์มาส", box: "กล่องดนตรีปีใหม่", piano: "เปียโนอบอุ่น", off: "ปิดเพลง" },
      speeds: { fast: "เร็ว (3.2 วิ)", normal: "ปกติ (4.8 วิ)", slow: "ช้าซึ้ง (6.5 วิ)" },
      demoMemories: [
        { src: "assets/demo-mountain.jpg", date: "ก.พ. 2026", caption: "เช้าหมอกจางๆ เหนือขุนเขาวังเวียง" },
        { src: "assets/demo-cafe.jpg", date: "มี.ค. 2026", caption: "กาแฟเย็นริมโขงยามบ่ายที่แสนสงบ" },
        { src: "assets/demo-toast.jpg", date: "ส.ค. 2026", caption: "มื้อค่ำและเสียงหัวเราะของพวกเรา" },
        { src: "assets/demo-sparklers.jpg", date: "ธ.ค. 2026", caption: "คืนคริสต์มาสและประกายไฟเย็นสู่ปีใหม่" },
      ],
    },
    lo: {
      brandSub: "ບອຣ໌ດສະຕໍຣີຄວາມຊົງຈຳ HTML5",
      musicOff: "ເປີດເພງ",
      musicOn: "ກຳລັງຫຼິ້ນ",
      createBtnShort: "ສ້າງສະຕໍຣີ",
      tabEdit: "ຈັດການຮູບ & ເລື່ອງລາວ",
      tabBoard: "ເບິ່ງຕົວຢ່າງບອຣ໌ດ",
      stepOccasion: "ເລືອກໂອກາດ / ເທດສະການ",
      stepGallery: "ເລືອກຮູບຄວາມຊົງຈຳ",
      dropTitle: "ເພີ່ມຮູບພາບຈາກແກລເລີຣີ (ເລືອກໄດ້ຫຼາຍຮູບ)",
      dropHint: "ສູງສຸດ 12 ຮູບ · ກົດ ຫຼື ລາກວາງທີ່ນີ້",
      loadDemo: "ໃຊ້ຮູບຕົວຢ່າງ",
      clearPhotos: "ລຶບທັງໝົດ",
      stepTheme: "ເທມເພລດບັນຍາກາດ (9 ທີມ)",
      stepMotion: "ແອນິເມຊັນ ເອັບເຟັກ & ເພງ",
      labelAnim: "ສະໄຕລ໌ການປ່ຽນສາກ (6 ແບບ)",
      labelParticle: "ເອັບເຟັກລອຍເທິງສາກ",
      labelMusic: "ເພງປະກອບ",
      labelSpeed: "ຄວາມໄວສະໄລດ໌",
      stepStory: "ຂໍ້ຄວາມເທິງບອຣ໌ດ",
      labelStoryTitle: "ຊື່ເລື່ອງລາວ / ສະຕໍຣີ",
      labelTo: "ເຖິງ (ຊື່ຜູ້ຮັບ)",
      labelFrom: "ຈາກ (ຊື່ຜູ້ສົ່ງ)",
      labelClosing: "ຄຳອວຍພອນປິດທ້າຍເທິງບອຣ໌ດ",
      stepCreate: "ສ້າງກາດສະຕໍຣີ HTML5",
      createBtn: "Create & ຫຼິ້ນສະຕໍຣີເຕັມຈໍ",
      exportHtml: "ດາວໂຫຼດເປັນໄຟລ໌ HTML5 (.html)",
      exportNote: "ຝັງຮູບຄວາມຊົງຈຳ ທີມ ແອນິເມຊັນ ເອັບເຟັກ ແລະ ເພງທັງໝົດລົງໃນໄຟລ໌ .html ດຽວ ເປີດຫຼິ້ນໄດ້ແມ້ບໍ່ມີອິນເຕີເນັດ",
      cardTo: "ແດ່",
      cardFrom: "ຈາກ",
      playStoryNow: "ກົດ Create ເພື່ອຫຼິ້ນແອນິເມຊັນເຕັມຈໍ",
      stageHint: "ລອງປ່ຽນທີມ ແອນິເມຊັນ ຫຼື ຫິມະຕົກທາງຊ້າຍ ແລ້ວກົດ Create ເພື່ອເບິ່ງຂອງຈິງ",
      captionPlaceholder: "ຄຳບັນຍາຍສັ້ນໆ...",
      datePlaceholder: "ເດືອນ / ປີ",
      replayBtn: "ເບິ່ງອີກຄັ້ງ",
      closeBtn: "ກັບໄປແກ້ໄຂ",
      toastNeedPhoto: "ກະລຸນາເລືອກຮູບພາບຢ່າງໜ້ອຍ 1 ຮູບກ່ອນ",
      toastAdded: "ເພີ່ມຮູບຄວາມຊົງຈຳຮຽບຮ້ອຍແລ້ວ",
      toastExported: "ດາວໂຫຼດໄຟລ໌ HTML5 (.html) ຮຽບຮ້ອຍແລ້ວ!",
      toastExporting: "ກຳລັງສ້າງໄຟລ໌ HTML5 ພ້ອມຮູບພາບທັງໝົດ...",
      particles: { auto: "ອັດຕະໂນມັດ", snow: "ຫິມະຕົກ", gold: "ລະອອງທອງ", petals: "ກີບດອກໄມ້", sparkles: "ປະກາຍດາວ", none: "ປິດ" },
      tracks: { jingle: "ກະດິ່ງຄຣິດສະມາດ", box: "ກ່ອງດົນຕີປີໃໝ່", piano: "ເປຍໂນອົບອຸ່ນ", off: "ປິດເພງ" },
      speeds: { fast: "ໄວ (3.2 ວິ)", normal: "ປົກກະຕິ (4.8 ວິ)", slow: "ຊ້າຊຶ້ງ (6.5 ວິ)" },
      demoMemories: [
        { src: "assets/demo-mountain.jpg", date: "ກ.ພ. 2026", caption: "ເຊົ້າໝອກບາງໆ ເໜືອຂຸນເຂົາວັງວຽງ" },
        { src: "assets/demo-cafe.jpg", date: "ມີ.ນ. 2026", caption: "ກາເຟເຢັນແຄມຂອງຍາມບ່າຍທີ່ສະຫງົບ" },
        { src: "assets/demo-toast.jpg", date: "ສ.ຫ. 2026", caption: "ຄາບເຂົ້າແລງ ແລະ ສຽງຫົວຂອງພວກເຮົາ" },
        { src: "assets/demo-sparklers.jpg", date: "ທ.ວ. 2026", caption: "ຄືນຄຣິດສະມາດ ແລະ ປະກາຍໄຟສູ່ປີໃໝ່" },
      ],
    },
    en: {
      brandSub: "HTML5 Memory Story Board",
      musicOff: "Music",
      musicOn: "Playing",
      createBtnShort: "Create Story",
      tabEdit: "Photos & Story",
      tabBoard: "Preview Board",
      stepOccasion: "Occasion / Holiday",
      stepGallery: "Pick Your Memories",
      dropTitle: "Add photos from your gallery (multi-select)",
      dropHint: "Up to 12 photos · Click or drag & drop",
      loadDemo: "Load Demo",
      clearPhotos: "Clear All",
      stepTheme: "Backdrop Themes (9)",
      stepMotion: "Motion, FX & Music",
      labelAnim: "Slide Style (6 Distinct Modes)",
      labelParticle: "Ambient Overlay",
      labelMusic: "Soundtrack",
      labelSpeed: "Slide Pace",
      stepStory: "Story Copy",
      labelStoryTitle: "Story Headline",
      labelTo: "To",
      labelFrom: "From",
      labelClosing: "Closing Note on Final Board",
      stepCreate: "Create HTML5 Story Card",
      createBtn: "Create & Play Full Story",
      exportHtml: "Download Standalone HTML5 (.html)",
      exportNote: "Embeds all photos, chosen theme, animations, particles, and soundtrack inside one offline-ready .html file.",
      cardTo: "For",
      cardFrom: "From",
      playStoryNow: "Click Create to play the full animation",
      stageHint: "Try switching Christmas themes, 3D Postcard flip, or falling snow, then click Create.",
      captionPlaceholder: "Short caption...",
      datePlaceholder: "Month / Year",
      replayBtn: "Replay",
      closeBtn: "Back to Editor",
      toastNeedPhoto: "Please add at least 1 photo first.",
      toastAdded: "Photos added to your memory story.",
      toastExported: "Standalone HTML5 file downloaded!",
      toastExporting: "Bundling your animated HTML5 file...",
      particles: { auto: "Auto", snow: "Snow", gold: "Gold Dust", petals: "Petals", sparkles: "Sparkles", none: "Off" },
      tracks: { jingle: "Christmas Bells", box: "New Year Box", piano: "Warm Piano", off: "Muted" },
      speeds: { fast: "Fast (3.2s)", normal: "Normal (4.8s)", slow: "Relaxed (6.5s)" },
      demoMemories: [
        { src: "assets/demo-mountain.jpg", date: "Feb 2026", caption: "Golden sunrise above misty Laos mountains" },
        { src: "assets/demo-cafe.jpg", date: "Mar 2026", caption: "Quiet iced coffees by the river at dusk" },
        { src: "assets/demo-toast.jpg", date: "Aug 2026", caption: "Warm rooftop dinners and endless laughter" },
        { src: "assets/demo-sparklers.jpg", date: "Dec 2026", caption: "Christmas lights and wishes into 2027" },
      ],
    },
  };

  // -------------------------------------------------------------------------
  // 2. Occasions (auto-configures matching theme, animation, FX, music!)
  // -------------------------------------------------------------------------
  const OCCASIONS = [
    {
      id: "xmas",
      tag: "DEC 2026 · XMAS",
      theme: "christmas-snow",
      anim: "snowglobe",
      particle: "snow",
      track: "jingle",
      names: { th: "คริสต์มาส 2026", lo: "ຄຣິດສະມາດ 2026", en: "Merry Christmas" },
      sub: { th: "หิมะ & กระดิ่งอบอุ่น", lo: "ຫິມະ & ກະດິ່ງອົບອຸ່ນ", en: "Snow & holiday bells" },
      title: { th: "สุขสันต์วันคริสต์มาส 2026", lo: "ສຸກສັນວັນຄຣິດສະມາດ 2026", en: "Merry Christmas 2026" },
      closing: {
        th: "ขอให้คริสต์มาสนี้เต็มไปด้วยไออุ่น เสียงหัวเราะ และคนรักอยู่รอบกาย ส่งความสุขต่อเนื่องไปถึงปี 2027 เลยนะ",
        lo: "ຂໍໃຫ້ຄຣິດສະມາດນີ້ເຕັມໄປດ້ວຍຄວາມອົບອຸ່ນ ສຽງຫົວ ແລະ ຄົນຮັກຢູ່ຮອບຂ້າງ ສົ່ງຄວາມສຸກໄປຮອດປີ 2027 ເດີ",
        en: "May your Christmas be filled with quiet warmth, shared laughter, and bright memories carrying into 2027.",
      },
    },
    {
      id: "newyear",
      tag: "2026 → 2027",
      theme: "vientiane-dusk",
      anim: "cinema",
      particle: "sparkles",
      track: "box",
      names: { th: "ปีใหม่ 2027", lo: "ປີໃໝ່ 2027", en: "New Year 2027" },
      sub: { th: "สรุปความทรงจำข้ามปี", lo: "ສະຫຼຸບຄວາມຊົງຈຳຂ້າມປີ", en: "Year-in-review story" },
      title: { th: "ความทรงจำดีๆ ของเราในปี 2026", lo: "ຄວາມຊົງຈຳດີໆ ຂອງພວກເຮົາໃນປີ 2026", en: "Our Favorite Moments of 2026" },
      closing: {
        th: "ขอบคุณสำหรับทุกช่วงเวลาและรอยยิ้มตลอดปี 2026 ขอให้ปี 2027 ของเราเต็มไปด้วยสุขภาพดีและเรื่องราวใหม่ๆ ที่น่าจดจำ",
        lo: "ຂອບໃຈສຳລັບທຸກຊ່ວງເວລາ ແລະ ຮອຍຍິ້ມຕະຫຼອດປີ 2026 ຂໍໃຫ້ປີ 2027 ເຕັມໄປດ້ວຍສຸຂະພາບດີ ແລະ ຄວາມສຸກ",
        en: "Thank you for every laugh and shared moment in 2026. Wishing us a gentle, joyful 2027 ahead.",
      },
    },
    {
      id: "celebrate",
      tag: "SPECIAL DAY",
      theme: "confetti",
      anim: "polaroid",
      particle: "gold",
      track: "piano",
      names: { th: "วันเกิด / ครบรอบ", lo: "ວັນເກີດ / ຄົບຮອບ", en: "Birthday / Love" },
      sub: { th: "ริบบิ้น & โพลารอยด์", lo: "ຣິບບິ້ນ & ໂພລາຣອຍ", en: "Ribbons & Polaroids" },
      title: { th: "แด่วันพิเศษของเรา", lo: "ແດ່ວັນພິເສດຂອງພວກເຮົາ", en: "Celebrating Your Special Day" },
      closing: {
        th: "ขอบคุณที่เข้ามาเป็นส่วนสำคัญในชีวิต ขอให้ทุกปีต่อจากนี้มีแต่ความสุข สุขภาพแข็งแรง และรอยยิ้มสดใสเสมอ",
        lo: "ຂອບໃຈທີ່ເຂົ້າມາເປັນສ່ວນສຳຄັນໃນຊີວິດ ຂໍໃຫ້ທຸກປີຕໍ່ຈາກນີ້ມີແຕ່ຄວາມສຸກ ແລະ ຮອຍຍິ້ມສະເໝີ",
        en: "Grateful for every memory we have made. Here is to many more bright chapters together.",
      },
    },
    {
      id: "travel",
      tag: "TRAVEL LOG",
      theme: "vintage-kraft",
      anim: "postcards",
      particle: "gold",
      track: "piano",
      names: { th: "บันทึกการเดินทาง", lo: "ບັນທຶກການເດີນທາງ", en: "Travel Journal" },
      sub: { th: "โปสการ์ด & ฟิล์มย้อนยุค", lo: "ໂປສກາດ & ຟິລ໌ມຍ້ອນຍຸກ", en: "Postcards & kraft" },
      title: { th: "บันทึกการเดินทางปี 2026", lo: "ບັນທຶກການເດີນທາງປີ 2026", en: "Our 2026 Travel Journal" },
      closing: {
        th: "ทุกเส้นทางที่มีกันคือความทรงจำที่มีค่าที่สุด รอทริปต่อไปในปี 2027 ด้วยกันนะ",
        lo: "ທຸກເສັ້ນທາງທີ່ມີກັນຄືຄວາມຊົງຈຳທີ່ມີຄ່າທີ່ສຸດ ລໍຖ້າທຣິບຕໍ່ໄປໃນປີ 2027 ນຳກັນເດີ",
        en: "Every mile felt brighter together. Ready for all the new journeys waiting in 2027.",
      },
    },
  ];

  // -------------------------------------------------------------------------
  // 3. 9 Unique Bespoke Themes (incl. 2 distinct Christmas themes!)
  // -------------------------------------------------------------------------
  const XMAS_HOLLY_SVG = `<svg viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M-8 10 C32 22 62 46 86 84" stroke="#4a6b48" stroke-width="4" stroke-linecap="round"/><path d="M10 2 C48 4 86 18 118 42" stroke="#365938" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="44" cy="24" rx="22" ry="9" transform="rotate(24 44 24)" fill="#2d5a3b"/><ellipse cx="66" cy="48" rx="18" ry="8" transform="rotate(42 66 48)" fill="#1f472d"/><ellipse cx="26" cy="52" rx="17" ry="7" transform="rotate(-14 26 52)" fill="#3b6e45"/><ellipse cx="82" cy="18" rx="18" ry="7" transform="rotate(-8 82 18)" fill="#2e5c3b"/><circle cx="38" cy="34" r="6" fill="#b82e2e"/><circle cx="49" cy="38" r="5.5" fill="#d13b3b"/><circle cx="42" cy="46" r="5" fill="#9c2424"/><circle cx="36" cy="32" r="1.6" fill="#ffcfcf"/><circle cx="47" cy="36" r="1.4" fill="#ffcfcf"/></svg>`;

  const THEMES = [
    { id: "christmas-snow", img: "assets/tpl-christmas-snow.jpg", badge: "XMAS", particle: "snow", names: { th: "หิมะคริสต์มาส", lo: "ຫິມະຄຣິດສະມາດ", en: "Xmas Snow" } },
    { id: "christmas-pine", img: "assets/tpl-emerald-silk.jpg", badge: "XMAS", particle: "snow", decor: "xmas", names: { th: "สนคริสต์มาส", lo: "ສົນຄຣິດສະມາດ", en: "Nordic Pine" } },
    { id: "confetti", img: "assets/tpl-confetti.jpg", particle: "sparkles", names: { th: "ริบบิ้นฉลอง", lo: "ຣິບບິ້ນສະຫຼອງ", en: "Celebration" } },
    { id: "vintage-kraft", img: "assets/tpl-vintage-kraft.jpg", particle: "gold", names: { th: "กระดาษคราฟต์", lo: "ກະດາດຄຣາຟຕ໌", en: "Vintage Kraft" } },
    { id: "vientiane-dusk", img: "assets/tpl-lantern.jpg", particle: "gold", names: { th: "โคมเวียงจันทน์", lo: "ໂຄມວຽງຈັນ", en: "Vientiane" } },
    { id: "midnight-film", img: "assets/tpl-midnight-fireworks.jpg", particle: "sparkles", names: { th: "พลุสีทอง", lo: "ພຸສີທອງ", en: "Midnight Gala" } },
    { id: "dokchampa", img: "assets/tpl-dokchampa.jpg", particle: "petals", names: { th: "ดอกจำปา", lo: "ດອກຈຳປາ", en: "Dok Champa" } },
    { id: "blush-diary", img: "assets/tpl-peach-blossom.jpg", particle: "petals", names: { th: "ไดอารี่กลีบพีช", lo: "ໄດອາຣີກີບດອກ", en: "Blush Diary" } },
    { id: "warm-linen", img: "assets/tpl-linen.jpg", particle: "gold", names: { th: "ลินินแสงเช้า", lo: "ລິນິນແສງເຊົ້າ", en: "Warm Linen" } },
  ];

  // -------------------------------------------------------------------------
  // 4. 6 Truly Distinct Motion Engines
  // -------------------------------------------------------------------------
  const ANIMS = [
    { id: "snowglobe", name: "Snowglobe Dream", sub: { th: "กรอบโค้งลอยตัว", lo: "ກອບໂຄ້ງລອຍຕົວ", en: "Floating arch" } },
    { id: "cinema", name: "Cinema Letterbox", sub: { th: "จอภาพยนตร์กว้าง", lo: "ຈໍຮູບເງົາກວ້າງ", en: "Widescreen film" } },
    { id: "polaroid", name: "Polaroid Drop", sub: { th: "ทิ้งตัวแบบสปริง", lo: "ຖິ້ມຕົວແບບສະປຣິງ", en: "Spring tape drop" } },
    { id: "postcards", name: "3D Postcard Flip", sub: { th: "พลิกการ์ด 3 มิติ", lo: "ພິກກາດ 3 ມິຕິ", en: "3D flip & stamp" } },
    { id: "filmreel", name: "35mm Film Reel", sub: { th: "ฟิล์มหนามเตยย้อนยุค", lo: "ຟິລ໌ມຍ້ອນຍຸກ", en: "Retro sprocket" } },
    { id: "editorial", name: "Magazine Spread", sub: { th: "จัดหน้านิตยสาร", lo: "ຈັດໜ້າວາລະສານ", en: "2-column print" } },
  ];

  // -------------------------------------------------------------------------
  // 5. State
  // -------------------------------------------------------------------------
  const state = {
    lang: "th",
    occasion: "xmas",
    theme: "christmas-snow",
    anim: "snowglobe",
    particle: "auto",
    track: "jingle",
    speed: "normal",
    title: OCCASIONS[0].title.th,
    to: "คนพิเศษของฉัน",
    from: "ด้วยความรัก",
    closing: OCCASIONS[0].closing.th,
    memories: I18N.th.demoMemories.map((m, i) => ({ id: `demo-${i}`, ...m, isDemo: true })),
    slideIndex: 0,
    paused: false,
    progress: 0,
    timerId: null,
  };

  const SPEED_MS = { fast: 3200, normal: 4800, slow: 6500 };
  const $ = (id) => document.getElementById(id);

  const el = {
    body: document.body,
    musicBtn: $("musicBtn"),
    playerMusicBtn: $("playerMusicBtn"),
    musicSelect: $("musicSelect"),
    speedSelect: $("speedSelect"),
    occasionGrid: $("occasionGrid"),
    themeGrid: $("themeGrid"),
    animGrid: $("animGrid"),
    particleChips: $("particleChips"),
    galleryDropzone: $("galleryDropzone"),
    galleryInput: $("galleryInput"),
    loadDemoBtn: $("loadDemoBtn"),
    clearPhotosBtn: $("clearPhotosBtn"),
    photoCountPill: $("photoCountPill"),
    memoryList: $("memoryList"),
    inputStoryTitle: $("inputStoryTitle"),
    inputTo: $("inputTo"),
    inputFrom: $("inputFrom"),
    inputClosing: $("inputClosing"),
    previewBgImg: $("previewBgImg"),
    previewDecor: $("previewDecor"),
    previewTag: $("previewTag"),
    previewAnimBadge: $("previewAnimBadge"),
    previewTitle: $("previewTitle"),
    previewTo: $("previewTo"),
    previewPinboard: $("previewPinboard"),
    createStoryTopBtn: $("createStoryTopBtn"),
    createStoryBtn: $("createStoryBtn"),
    stagePlayBtn: $("stagePlayBtn"),
    exportHtmlBtn: $("exportHtmlBtn"),
    playerExportBtn: $("playerExportBtn"),
    storyPlayer: $("storyPlayer"),
    playerBgImg: $("playerBgImg"),
    playerDecor: $("playerDecor"),
    ambientCanvas: $("ambientCanvas"),
    progressSegments: $("progressSegments"),
    playerOccasionTag: $("playerOccasionTag"),
    playerChapterLabel: $("playerChapterLabel"),
    playerPauseBtn: $("playerPauseBtn"),
    pauseIcon: $("pauseIcon"),
    playIcon: $("playIcon"),
    closePlayerBtn: $("closePlayerBtn"),
    prevZone: $("prevZone"),
    nextZone: $("nextZone"),
    playerStage: $("playerStage"),
    lightbox: $("lightbox"),
    lightboxImg: $("lightboxImg"),
    lightboxDate: $("lightboxDate"),
    lightboxCaption: $("lightboxCaption"),
    closeLightboxBtn: $("closeLightboxBtn"),
    toast: $("toast"),
  };

  // -------------------------------------------------------------------------
  // 6. 3 Distinct Web Audio Soundtracks (incl. Christmas Bells!)
  // -------------------------------------------------------------------------
  const Music = (() => {
    let ctx = null, playing = false, timer = null, step = 0;

    const TRACKS = {
      jingle: {
        tempo: 420,
        wave: "triangle",
        gain: 0.048,
        // Warm delicate music-box Jingle Bells motif
        notes: [
          659.25, 659.25, 659.25, 0, 659.25, 659.25, 659.25, 0,
          659.25, 783.99, 523.25, 587.33, 659.25, 0, 0, 0,
          698.46, 698.46, 698.46, 698.46, 698.46, 659.25, 659.25, 659.25,
          659.25, 587.33, 587.33, 659.25, 587.33, 0, 783.99, 0,
        ],
      },
      box: {
        tempo: 660,
        wave: "sine",
        gain: 0.052,
        notes: [
          261.63, 329.63, 392.0, 523.25, 493.88, 392.0, 329.63, 392.0,
          440.0, 523.25, 392.0, 329.63, 293.66, 329.63, 392.0, 261.63,
          392.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0, 329.63,
          293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 261.63, 0,
        ],
      },
      piano: {
        tempo: 880,
        wave: "sine",
        gain: 0.05,
        notes: [
          261.63, 392.0, 493.88, 392.0, 220.0, 329.63, 440.0, 329.63,
          174.61, 261.63, 349.23, 261.63, 196.0, 293.66, 392.0, 293.66,
        ],
      },
    };

    function ensure() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
      }
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    }

    function playNote(freq, cfg) {
      if (!freq || !ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = cfg.wave;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(cfg.gain, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.4);
    }

    function syncUI() {
      const t = I18N[state.lang];
      [el.musicBtn, el.playerMusicBtn].forEach((b) => {
        if (!b) return;
        b.setAttribute("aria-pressed", String(playing));
        const lbl = b.querySelector(".btn-label");
        if (lbl) lbl.textContent = playing ? t.musicOn : t.musicOff;
      });
    }

    function stop() {
      playing = false;
      clearInterval(timer);
      timer = null;
      syncUI();
    }

    function start() {
      if (state.track === "off") return;
      if (!ensure()) return;
      stop();
      playing = true;
      const cfg = TRACKS[state.track] || TRACKS.jingle;
      step = 0;
      playNote(cfg.notes[step % cfg.notes.length], cfg);
      step++;
      timer = setInterval(() => {
        if (!playing) return;
        const c = TRACKS[state.track];
        if (!c) { stop(); return; }
        playNote(c.notes[step % c.notes.length], c);
        step++;
      }, cfg.tempo);
      syncUI();
    }

    function toggle() {
      if (playing) stop();
      else {
        if (state.track === "off") { state.track = "jingle"; el.musicSelect.value = "jingle"; }
        start();
      }
    }

    function restartIfPlaying() {
      if (state.track === "off") stop();
      else if (playing) start();
    }

    return { toggle, syncUI, restartIfPlaying };
  })();

  // -------------------------------------------------------------------------
  // 7. Rich Ambient Particle Canvas (Snow, Petals, Gold Dust, Sparkles!)
  // -------------------------------------------------------------------------
  function activeParticleMode() {
    if (state.particle !== "auto") return state.particle;
    const th = THEMES.find((x) => x.id === state.theme);
    return th?.particle || "gold";
  }

  (() => {
    const canvas = el.ambientCanvas;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0;
    const items = [];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      if (!items.length) {
        for (let i = 0; i < 60; i++) {
          items.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 3.4 + 1.2,
            vx: (Math.random() - 0.5) * 0.6,
            vy: 0.4 + Math.random() * 1.1,
            phase: Math.random() * Math.PI * 2,
            rot: Math.random() * Math.PI,
            vr: (Math.random() - 0.5) * 0.03,
          });
        }
      }
    }

    function tick() {
      if (!el.storyPlayer.classList.contains("hidden")) {
        ctx.clearRect(0, 0, w, h);
        const mode = activeParticleMode();
        if (mode !== "none") {
          const isDark = ["christmas-pine", "vientiane-dusk", "midnight-film"].includes(state.theme);
          items.forEach((p, idx) => {
            p.phase += 0.025;
            p.rot += p.vr;
            if (mode === "snow") {
              p.y += p.vy * 0.85;
              p.x += Math.sin(p.phase) * 0.55;
              if (p.y > h + 12) { p.y = -12; p.x = Math.random() * w; }
              ctx.fillStyle = isDark ? "rgba(255,255,255,0.78)" : "rgba(255,255,255,0.92)";
              ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
            } else if (mode === "petals") {
              if (idx > 34) return;
              p.y += p.vy * 0.72;
              p.x += Math.sin(p.phase) * 0.9 + 0.25;
              if (p.y > h + 14) { p.y = -14; p.x = Math.random() * w; }
              ctx.save();
              ctx.translate(p.x, p.y); ctx.rotate(p.rot);
              ctx.fillStyle = idx % 2 === 0 ? "rgba(232,162,174,0.68)" : "rgba(250,235,230,0.82)";
              ctx.beginPath(); ctx.ellipse(0, 0, p.r * 1.9, p.r * 0.95, 0, 0, Math.PI * 2); ctx.fill();
              ctx.restore();
            } else if (mode === "sparkles") {
              if (idx > 42) return;
              p.y -= p.vy * 0.28;
              if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
              const alpha = 0.28 + Math.abs(Math.sin(p.phase)) * 0.65;
              ctx.save();
              ctx.translate(p.x, p.y); ctx.rotate(p.rot);
              ctx.fillStyle = isDark ? `rgba(255,228,158,${alpha.toFixed(2)})` : `rgba(186,138,62,${(alpha * 0.7).toFixed(2)})`;
              const s = p.r * 1.8;
              ctx.beginPath();
              ctx.moveTo(0, -s); ctx.lineTo(s * 0.28, -s * 0.28); ctx.lineTo(s, 0);
              ctx.lineTo(s * 0.28, s * 0.28); ctx.lineTo(0, s); ctx.lineTo(-s * 0.28, s * 0.28);
              ctx.lineTo(-s, 0); ctx.lineTo(-s * 0.28, -s * 0.28); ctx.closePath(); ctx.fill();
              ctx.restore();
            } else {
              // gold dust
              if (idx > 36) return;
              p.y -= p.vy * 0.35;
              p.x += Math.sin(p.phase) * 0.25;
              if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
              const alpha = (isDark ? 0.32 : 0.18) + Math.sin(p.phase) * 0.12;
              ctx.fillStyle = isDark ? `rgba(255,224,158,${alpha.toFixed(2)})` : `rgba(176,130,68,${alpha.toFixed(2)})`;
              ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.72, 0, Math.PI * 2); ctx.fill();
            }
          });
        }
      }
      requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    resize();
    requestAnimationFrame(tick);
  })();

  // -------------------------------------------------------------------------
  // 8. Helpers
  // -------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(msg, ms = 2800) {
    el.toast.textContent = msg;
    el.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.add("hidden"), ms);
  }
  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function compressFile(file, maxDim = 1080, quality = 0.84) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onerror = reject;
      r.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const sc = Math.min(1, maxDim / Math.max(img.width, img.height));
          const c = document.createElement("canvas");
          c.width = Math.max(1, Math.round(img.width * sc));
          c.height = Math.max(1, Math.round(img.height * sc));
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL("image/jpeg", quality));
        };
        img.src = r.result;
      };
      r.readAsDataURL(file);
    });
  }
  async function urlToDataUrl(url, maxDim = 1080, quality = 0.78) {
    if (url.startsWith("data:")) return url;
    try {
      const img = await new Promise((res, rej) => {
        const i = new Image();
        i.crossOrigin = "anonymous";
        i.onload = () => res(i);
        i.onerror = rej;
        i.src = url;
      });
      const sc = Math.min(1, maxDim / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(img.width * sc));
      c.height = Math.max(1, Math.round(img.height * sc));
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      return c.toDataURL("image/jpeg", quality);
    } catch { return url; }
  }

  function renderDecor(target) {
    const th = THEMES.find((x) => x.id === state.theme);
    if (th?.decor === "xmas") {
      const bulbs = Array.from({ length: 11 }).map(() => `<span class="fairy-bulb"></span>`).join("");
      target.innerHTML = `<div class="fairy-string">${bulbs}</div><div class="xmas-corner-tl">${XMAS_HOLLY_SVG}</div><div class="xmas-corner-tr">${XMAS_HOLLY_SVG}</div>`;
    } else {
      target.innerHTML = "";
    }
  }

  async function handleFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith("image/"));
    if (!files.length) return;
    const chosen = files.slice(0, MAX_PHOTOS - state.memories.length);
    for (const file of chosen) {
      try {
        const src = await compressFile(file, 1080, 0.84);
        state.memories.push({ id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, src, date: "2026", caption: "", isDemo: false });
      } catch {}
    }
    renderMemoryList();
    renderPreviewBoard();
    showToast(I18N[state.lang].toastAdded);
  }

  // -------------------------------------------------------------------------
  // 9. Studio Rendering
  // -------------------------------------------------------------------------
  function renderOccasions() {
    el.occasionGrid.innerHTML = "";
    OCCASIONS.forEach((occ) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `occasion-card${state.occasion === occ.id ? " active" : ""}`;
      btn.innerHTML = `<strong>${escapeHtml(occ.names[state.lang])}</strong><span>${escapeHtml(occ.sub[state.lang])}</span>`;
      btn.addEventListener("click", () => {
        state.occasion = occ.id;
        state.theme = occ.theme;
        state.anim = occ.anim;
        state.particle = occ.particle;
        state.track = occ.track;
        state.title = occ.title[state.lang];
        state.closing = occ.closing[state.lang];
        el.inputStoryTitle.value = state.title;
        el.inputClosing.value = state.closing;
        el.musicSelect.value = state.track;
        Music.restartIfPlaying();
        syncThemeClass();
        renderAllControls();
      });
      el.occasionGrid.appendChild(btn);
    });
  }

  function syncThemeClass() {
    const th = THEMES.find((x) => x.id === state.theme) || THEMES[0];
    el.body.className = el.body.className.split(" ").filter((c) => !c.startsWith("theme-")).concat(`theme-${th.id}`).join(" ");
    el.previewBgImg.src = th.img;
    el.playerBgImg.src = th.img;
    renderDecor(el.previewDecor);
    renderDecor(el.playerDecor);
  }

  function renderThemes() {
    el.themeGrid.innerHTML = "";
    THEMES.forEach((th) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `theme-card${state.theme === th.id ? " active" : ""}`;
      btn.innerHTML = `
        <div class="theme-thumb">
          <img src="${th.img}" alt="${escapeHtml(th.names[state.lang])}" loading="lazy" />
          ${th.badge ? `<span class="theme-tag">${th.badge}</span>` : ""}
        </div>
        <span class="t-name">${escapeHtml(th.names[state.lang])}</span>
      `;
      btn.addEventListener("click", () => {
        state.theme = th.id;
        syncThemeClass();
        renderThemes();
      });
      el.themeGrid.appendChild(btn);
    });
  }

  function renderAnims() {
    el.animGrid.innerHTML = "";
    ANIMS.forEach((a) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `anim-card${state.anim === a.id ? " active" : ""}`;
      btn.innerHTML = `<strong>${escapeHtml(a.name)}</strong><span>${escapeHtml(a.sub[state.lang])}</span>`;
      btn.addEventListener("click", () => {
        state.anim = a.id;
        renderAnims();
        renderPreviewBoard();
      });
      el.animGrid.appendChild(btn);
    });
  }

  function renderParticleChips() {
    const t = I18N[state.lang];
    el.particleChips.innerHTML = "";
    Object.entries(t.particles).forEach(([id, label]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `chip${state.particle === id ? " active" : ""}`;
      btn.textContent = label;
      btn.addEventListener("click", () => {
        state.particle = id;
        renderParticleChips();
      });
      el.particleChips.appendChild(btn);
    });
  }

  function renderSelects() {
    const t = I18N[state.lang];
    el.musicSelect.innerHTML = Object.entries(t.tracks).map(([k, v]) => `<option value="${k}"${state.track === k ? " selected" : ""}>${escapeHtml(v)}</option>`).join("");
    el.speedSelect.innerHTML = Object.entries(t.speeds).map(([k, v]) => `<option value="${k}"${state.speed === k ? " selected" : ""}>${escapeHtml(v)}</option>`).join("");
  }

  function renderMemoryList() {
    const t = I18N[state.lang];
    el.photoCountPill.textContent = `${state.memories.length} / ${MAX_PHOTOS}`;
    el.memoryList.innerHTML = "";
    state.memories.forEach((m, idx) => {
      const row = document.createElement("div");
      row.className = "memory-item";
      row.innerHTML = `
        <img class="memory-thumb" src="${m.src}" alt="" />
        <div class="memory-inputs">
          <input type="text" class="caption-input" placeholder="${escapeHtml(t.captionPlaceholder)}" maxlength="90" value="${escapeHtml(m.caption)}" />
          <input type="text" class="date-input" placeholder="${escapeHtml(t.datePlaceholder)}" maxlength="24" value="${escapeHtml(m.date)}" />
        </div>
        <div class="memory-actions">
          <button type="button" class="mini-icon-btn move-up" aria-label="Up" ${idx === 0 ? "disabled" : ""}>
            <svg class="icon sm" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg>
          </button>
          <button type="button" class="mini-icon-btn move-down" aria-label="Down" ${idx === state.memories.length - 1 ? "disabled" : ""}>
            <svg class="icon sm" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <button type="button" class="mini-icon-btn danger remove-mem" aria-label="Remove">
            <svg class="icon sm" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      `;
      row.querySelector(".caption-input").addEventListener("input", (e) => { m.caption = e.target.value; renderPreviewBoard(); });
      row.querySelector(".date-input").addEventListener("input", (e) => { m.date = e.target.value; });
      row.querySelector(".move-up").addEventListener("click", () => {
        if (idx === 0) return;
        [state.memories[idx - 1], state.memories[idx]] = [state.memories[idx], state.memories[idx - 1]];
        renderMemoryList(); renderPreviewBoard();
      });
      row.querySelector(".move-down").addEventListener("click", () => {
        if (idx === state.memories.length - 1) return;
        [state.memories[idx + 1], state.memories[idx]] = [state.memories[idx], state.memories[idx + 1]];
        renderMemoryList(); renderPreviewBoard();
      });
      row.querySelector(".remove-mem").addEventListener("click", () => {
        state.memories.splice(idx, 1); renderMemoryList(); renderPreviewBoard();
      });
      el.memoryList.appendChild(row);
    });
  }

  function renderPreviewBoard() {
    const occ = OCCASIONS.find((o) => o.id === state.occasion) || OCCASIONS[0];
    const animObj = ANIMS.find((a) => a.id === state.anim) || ANIMS[0];
    el.previewTag.textContent = occ.tag;
    el.playerOccasionTag.textContent = occ.tag;
    el.previewAnimBadge.textContent = animObj.name;
    el.previewTitle.textContent = state.title.trim() || occ.title[state.lang];
    el.previewTo.textContent = state.to.trim() || "—";

    el.previewPinboard.innerHTML = "";
    const tilts = [-8, 3, -4, 7], ys = [8, -10, 6, -4];
    state.memories.slice(0, 4).forEach((m, i) => {
      const card = document.createElement("div");
      card.className = "mini-polaroid";
      card.style.setProperty("--rot", `${tilts[i % 4]}deg`);
      card.style.setProperty("--ty", `${ys[i % 4]}px`);
      card.innerHTML = `<img src="${m.src}" alt="" /><span>${escapeHtml(m.caption || m.date || `#${i + 1}`)}</span>`;
      el.previewPinboard.appendChild(card);
    });
  }

  function renderAllControls() {
    renderOccasions();
    renderThemes();
    renderAnims();
    renderParticleChips();
    renderSelects();
    renderMemoryList();
    renderPreviewBoard();
  }

  function applyI18n(lang, swapCopy = false) {
    state.lang = lang;
    const t = I18N[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    document.querySelectorAll("[data-i18n]").forEach((n) => {
      if (t[n.dataset.i18n]) n.textContent = t[n.dataset.i18n];
    });
    if (swapCopy) {
      const occ = OCCASIONS.find((o) => o.id === state.occasion) || OCCASIONS[0];
      state.title = occ.title[lang];
      state.closing = occ.closing[lang];
      el.inputStoryTitle.value = state.title;
      el.inputClosing.value = state.closing;
      state.memories.forEach((m, i) => {
        if (m.isDemo && t.demoMemories[i]) { m.caption = t.demoMemories[i].caption; m.date = t.demoMemories[i].date; }
      });
    }
    Music.syncUI();
    renderAllControls();
  }

  // -------------------------------------------------------------------------
  // 10. Full-Screen Story Player (All 6 Distinct Slide Layouts!)
  // -------------------------------------------------------------------------
  function totalSlides() { return state.memories.length + 2; }

  function buildProgressBars() {
    el.progressSegments.innerHTML = Array.from({ length: totalSlides() })
      .map(() => `<div class="seg-track"><div class="seg-fill"></div></div>`)
      .join("");
  }

  function updateProgressUI() {
    el.playerChapterLabel.textContent = `${state.slideIndex + 1} / ${totalSlides()}`;
    el.progressSegments.querySelectorAll(".seg-track").forEach((tr, i) => {
      const f = tr.firstChild;
      if (i < state.slideIndex) { tr.classList.add("done"); f.style.width = "100%"; }
      else if (i === state.slideIndex) { tr.classList.remove("done"); f.style.width = `${Math.min(100, state.progress * 100)}%`; }
      else { tr.classList.remove("done"); f.style.width = "0%"; }
    });
  }

  function renderSlide(idx) {
    const t = I18N[state.lang];
    const occ = OCCASIONS.find((o) => o.id === state.occasion) || OCCASIONS[0];
    state.slideIndex = Math.max(0, Math.min(totalSlides() - 1, idx));
    state.progress = 0;
    el.playerStage.className = `player-stage mode-${state.anim}`;

    if (state.slideIndex === 0) {
      const fan = state.memories.slice(0, 3);
      el.playerStage.innerHTML = `
        <div class="slide-intro">
          <div class="intro-year">${escapeHtml(occ.tag)}</div>
          <h1 class="intro-title">${escapeHtml(state.title || occ.title[state.lang])}</h1>
          <p class="intro-to">${escapeHtml(t.cardTo)} <strong>${escapeHtml(state.to || "—")}</strong></p>
          <div class="intro-fan">${fan.map((m) => `<div class="intro-fan-card"><img src="${m.src}" alt="" /></div>`).join("")}</div>
        </div>
      `;
    } else if (state.slideIndex <= state.memories.length) {
      const mIdx = state.slideIndex - 1;
      const m = state.memories[mIdx];
      const num = String(mIdx + 1).padStart(2, "0");
      const cap = escapeHtml(m.caption || state.title);
      const dt = escapeHtml(m.date || "2026");

      if (state.anim === "cinema") {
        el.playerStage.innerHTML = `
          <div class="cinema-wrap">
            <div class="cinema-bar"><span>${escapeHtml(occ.tag)}</span><span>CHAPTER ${num}</span></div>
            <div class="cinema-screen">
              <img src="${m.src}" alt="" />
              <div class="cinema-subtitle"><span>${dt}</span><h2>${cap}</h2></div>
            </div>
            <div class="cinema-bar"><span>SUKSAN STORY</span><span>35MM</span></div>
          </div>`;
      } else if (state.anim === "editorial") {
        el.playerStage.innerHTML = `
          <div class="mag-spread">
            <div class="mag-photo"><img src="${m.src}" alt="" /></div>
            <div class="mag-copy">
              <div class="mag-big-num">${num}</div>
              <div class="mag-date">${dt}</div>
              <h2 class="mag-headline">${cap}</h2>
            </div>
          </div>`;
      } else if (state.anim === "postcards") {
        el.playerStage.innerHTML = `
          <div class="postcard">
            <div class="pc-left"><img src="${m.src}" alt="" /></div>
            <div class="pc-right">
              <div class="pc-stamp"><span>26</span><small>${state.occasion === "xmas" ? "XMAS" : "POST"}</small></div>
              <div class="pc-lines">
                <p>${cap}</p>
                <span class="pc-date">${dt} · ${escapeHtml(t.cardTo)} ${escapeHtml(state.to)}</span>
              </div>
            </div>
          </div>`;
      } else if (state.anim === "filmreel") {
        const sp = Array.from({ length: 12 }).map(() => `<span class="sprocket"></span>`).join("");
        el.playerStage.innerHTML = `
          <div class="film-strip">
            <div class="sprockets">${sp}</div>
            <div class="film-frame">
              <img src="${m.src}" alt="" />
              <span class="film-timestamp">'26 · ${num}</span>
            </div>
            <div class="film-caption">${cap}</div>
            <div class="sprockets">${sp}</div>
          </div>`;
      } else if (state.anim === "snowglobe") {
        el.playerStage.innerHTML = `
          <div class="globe-wrap">
            <div class="globe-arch"><img src="${m.src}" alt="" /></div>
            <span class="globe-date">${dt}</span>
            <h2 class="globe-title">${cap}</h2>
          </div>`;
      } else {
        // Polaroid Drop
        const tilt = mIdx % 2 === 0 ? "-2.4deg" : "2.3deg";
        el.playerStage.innerHTML = `
          <div class="slide-memory">
            <div class="pol-frame" style="--card-rot:${tilt}">
              <img src="${m.src}" alt="" />
              <div class="pol-note"><span>${cap}</span><strong>${dt}</strong></div>
            </div>
          </div>`;
      }
    } else {
      const rots = [-4, 2.5, -2, 3.8, -3.2, 2, -1.8, 3.4, -2.8, 2.2, -3.6, 1.6];
      el.playerStage.innerHTML = `
        <div class="slide-board">
          <div class="board-header">
            <div class="intro-year">${escapeHtml(occ.tag)}</div>
            <h2>${escapeHtml(state.title)}</h2>
            <p>${escapeHtml(state.closing)}</p>
          </div>
          <div class="pinboard-grid">
            ${state.memories
              .map((m, i) => `<button type="button" class="pinned-photo" data-idx="${i}" style="--rot:${rots[i % 12]}deg;--tape-rot:${i % 2 === 0 ? -4 : 4}deg;--delay:${(i * 0.08).toFixed(2)}s"><img src="${m.src}" alt="" /><span class="pinned-photo-caption">${escapeHtml(m.caption || m.date || `#${i + 1}`)}</span></button>`)
              .join("")}
          </div>
          <div class="board-signoff">
            <span>${escapeHtml(t.cardTo)} <strong>${escapeHtml(state.to)}</strong></span><span>·</span>
            <span>${escapeHtml(t.cardFrom)} <strong>${escapeHtml(state.from)}</strong></span>
          </div>
          <div class="board-actions">
            <button type="button" class="primary-cta" id="boardExportBtn">${escapeHtml(t.exportHtml)}</button>
            <button type="button" class="secondary-cta" id="boardReplayBtn">${escapeHtml(t.replayBtn)}</button>
            <button type="button" class="secondary-cta" id="boardCloseBtn">${escapeHtml(t.closeBtn)}</button>
          </div>
        </div>`;
      el.playerStage.querySelectorAll(".pinned-photo").forEach((c) => c.addEventListener("click", () => openLightbox(state.memories[Number(c.dataset.idx)])));
      $("boardExportBtn")?.addEventListener("click", exportStandaloneHtml);
      $("boardReplayBtn")?.addEventListener("click", () => renderSlide(0));
      $("boardCloseBtn")?.addEventListener("click", closeStoryPlayer);
    }

    updateProgressUI();
  }

  function startAutoTimer() {
    clearInterval(state.timerId);
    const tick = 80;
    state.timerId = setInterval(() => {
      if (state.paused || el.storyPlayer.classList.contains("hidden") || !el.lightbox.classList.contains("hidden")) return;
      if (state.slideIndex === totalSlides() - 1) { state.progress = 1; updateProgressUI(); return; }
      state.progress += tick / (SPEED_MS[state.speed] || 4800);
      if (state.progress >= 1) renderSlide(state.slideIndex + 1);
      else updateProgressUI();
    }, tick);
  }

  function openStoryPlayer() {
    if (!state.memories.length) { showToast(I18N[state.lang].toastNeedPhoto); return; }
    syncThemeClass();
    state.paused = false;
    el.pauseIcon.classList.remove("hidden");
    el.playIcon.classList.add("hidden");
    buildProgressBars();
    el.body.classList.add("player-open");
    el.storyPlayer.classList.remove("hidden");
    renderSlide(0);
    startAutoTimer();
  }

  function closeStoryPlayer() {
    el.body.classList.remove("player-open");
    el.storyPlayer.classList.add("hidden");
    clearInterval(state.timerId);
  }

  function openLightbox(m) {
    if (!m) return;
    el.lightboxImg.src = m.src;
    el.lightboxDate.textContent = m.date || "2026";
    el.lightboxCaption.textContent = m.caption || "";
    el.lightbox.classList.remove("hidden");
  }

  // -------------------------------------------------------------------------
  // 11. Standalone Offline HTML5 Exporter (.html) with ALL 9 themes & 6 modes!
  // -------------------------------------------------------------------------
  async function exportStandaloneHtml() {
    const t = I18N[state.lang];
    if (!state.memories.length) { showToast(t.toastNeedPhoto); return; }
    showToast(t.toastExporting, 3500);
    const th = THEMES.find((x) => x.id === state.theme) || THEMES[0];
    const occ = OCCASIONS.find((o) => o.id === state.occasion) || OCCASIONS[0];
    const [bgDataUrl, ...photoDataUrls] = await Promise.all([
      urlToDataUrl(th.img, 1280, 0.78),
      ...state.memories.map((m) => urlToDataUrl(m.src, 1000, 0.8)),
    ]);

    const payload = {
      lang: state.lang,
      theme: state.theme,
      decor: th.decor || "",
      anim: state.anim,
      particle: activeParticleMode(),
      track: state.track,
      speedMs: SPEED_MS[state.speed] || 4800,
      tag: occ.tag,
      isXmas: state.occasion === "xmas",
      title: state.title,
      to: state.to,
      from: state.from,
      closing: state.closing,
      bg: bgDataUrl,
      memories: state.memories.map((m, i) => ({ src: photoDataUrls[i], date: m.date || "2026", caption: m.caption || "" })),
      labels: { to: t.cardTo, from: t.cardFrom, replay: t.replayBtn },
    };

    const json = JSON.stringify(payload).replace(/</g, "\\u003c");
    const holly = XMAS_HOLLY_SVG.replace(/"/g, "'");
    const html = `<!DOCTYPE html><html lang="${state.lang}"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/><title>${escapeHtml(state.title)} — SukSan Story</title>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=IBM+Plex+Sans+Thai:wght@400;500;600&family=Mali:wght@500;600&family=Noto+Sans+Lao:wght@400;500;600&display=swap" rel="stylesheet"/>
<style>
*{box-sizing:border-box;margin:0;padding:0}html,body{height:100%;overflow:hidden;font-family:"IBM Plex Sans Thai","Noto Sans Lao",system-ui,sans-serif;background:#1a1612}
.theme-christmas-snow{--ink:#1e3244;--mut:#466078;--acc:#9e3232;--scrim:rgba(238,245,250,.18);--pb:rgba(255,255,255,.84);--pbd:rgba(30,50,68,.16);--sh:0 1px 10px rgba(255,255,255,.7)}
.theme-christmas-pine{--ink:#fdf5e4;--mut:#e6cfa0;--acc:#e5b864;--scrim:rgba(6,28,20,.22);--pb:rgba(8,36,26,.68);--pbd:rgba(229,184,100,.4);--sh:0 2px 14px rgba(0,0,0,.45)}
.theme-confetti{--ink:#2c2620;--mut:#695c50;--acc:#a6462d;--scrim:rgba(252,248,240,.14);--pb:rgba(255,253,249,.85);--pbd:rgba(44,38,32,.14);--sh:none}
.theme-vintage-kraft{--ink:#2d2219;--mut:#614d3c;--acc:#8c3d28;--scrim:rgba(221,208,186,.12);--pb:rgba(250,244,233,.82);--pbd:rgba(45,34,25,.16);--sh:none}
.theme-warm-linen{--ink:#28221b;--mut:#5d5144;--acc:#825f33;--scrim:rgba(248,243,234,.16);--pb:rgba(255,253,249,.82);--pbd:rgba(40,34,27,.14);--sh:none}
.theme-dokchampa{--ink:#2b241c;--mut:#615445;--acc:#7a5c2c;--scrim:rgba(252,248,240,.15);--pb:rgba(255,253,249,.84);--pbd:rgba(122,92,44,.2);--sh:none}
.theme-vientiane-dusk{--ink:#fff6e6;--mut:#f1cfa0;--acc:#f3ca7c;--scrim:rgba(16,20,36,.34);--pb:rgba(16,20,36,.6);--pbd:rgba(243,202,124,.4);--sh:0 2px 16px rgba(10,12,24,.6)}
.theme-blush-diary{--ink:#402624;--mut:#744d49;--acc:#9c524b;--scrim:rgba(255,246,244,.16);--pb:rgba(255,252,251,.84);--pbd:rgba(156,82,75,.24);--sh:none}
.theme-midnight-film{--ink:#fcf7ee;--mut:#e3cc9f;--acc:#ecd3a3;--scrim:rgba(12,16,28,.28);--pb:rgba(12,16,28,.6);--pbd:rgba(236,211,163,.36);--sh:0 2px 16px rgba(6,8,16,.65)}
.app{position:fixed;inset:0;display:flex;flex-direction:column;color:var(--ink)}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:dr 24s ease-in-out infinite alternate}
@keyframes dr{from{transform:scale(1.03)}to{transform:scale(1.1) translate(-1.2%,-1%)}}
.scrim,.dec,#cv{position:absolute;inset:0;pointer-events:none}.scrim{background:var(--scrim)}#cv{z-index:4}
.top{position:relative;z-index:20;padding:14px 20px 0}.bars{display:flex;gap:6px}.bt{flex:1;height:3px;border-radius:99px;background:rgba(128,118,104,.35);overflow:hidden}.bf{height:100%;width:0%;background:var(--acc)}.bt.done .bf{width:100%}
.row{display:flex;justify-content:space-between;align-items:center;margin-top:10px}.pill{font-size:11.5px;font-weight:600;padding:5px 12px;border-radius:99px;background:var(--pb);border:1px solid var(--pbd)}.ibtn{width:34px;height:34px;border-radius:50%;border:1px solid var(--pbd);background:var(--pb);color:var(--ink);cursor:pointer;margin-left:6px}
.stage{position:relative;z-index:12;flex:1;display:flex;align-items:flex-start;justify-content:center;padding:20px 26px 36px;overflow-y:auto;perspective:1400px}
.wrap{margin:auto 0;width:100%;display:flex;flex-direction:column;align-items:center;text-align:center}
.nz{position:absolute;top:76px;bottom:0;width:14%;z-index:15;border:none;background:transparent;cursor:pointer}.nz.l{left:0}.nz.r{right:0}
@keyframes up{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:translateY(0)}}
@keyframes kb{from{transform:scale(1)}to{transform:scale(1.14) translate(-2%,-1.5%)}}
@keyframes fl{from{opacity:0;transform:rotateY(-75deg) scale(.88)}to{opacity:1;transform:rotateY(0) scale(1)}}
@keyframes drop{from{opacity:0;transform:translateY(-85px) rotate(6deg)}to{opacity:1;transform:translateY(0) rotate(var(--r,-2deg))}}
@keyframes sl{from{opacity:0;transform:translateX(95px)}to{opacity:1;transform:translateX(0)}}
@keyframes gf{from{transform:translateY(0)}to{transform:translateY(-9px)}}
@keyframes pin{from{opacity:0;transform:translateY(28px) scale(.85)}to{opacity:1;transform:translateY(0) scale(1) rotate(var(--r,-2deg))}}
.yr{font-family:"Cormorant Garamond",serif;font-size:clamp(18px,2.8vw,24px);font-weight:700;letter-spacing:.26em;color:var(--acc)}
.tt{font-family:"Cormorant Garamond","IBM Plex Sans Thai","Noto Sans Lao",serif;font-size:clamp(30px,5.4vw,54px);font-weight:700;line-height:1.15;text-shadow:var(--sh);margin:6px 0}
.fan{display:flex;margin-top:16px}.fc{width:clamp(112px,18vw,172px);background:#fffdf9;padding:8px 8px 24px;box-shadow:0 20px 44px rgba(0,0,0,.28);margin:0 -18px}.fc img{width:100%;aspect-ratio:4/3.8;object-fit:cover;display:block}
.cw{max-width:820px;width:100%;background:#0c0c0d;border-radius:10px;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.45);animation:up .7s ease both}.cb{height:24px;background:#08080a}.cs{position:relative;aspect-ratio:16/9;overflow:hidden}.cs img{width:100%;height:100%;object-fit:cover;animation:kb 5.6s ease-out forwards}.csub{position:absolute;inset:auto 0 0 0;padding:40px 24px 18px;background:linear-gradient(transparent,rgba(0,0,0,.78));color:#fffaf0}
.pf{position:relative;background:#fffdf9;padding:12px 12px 42px;box-shadow:0 26px 64px rgba(0,0,0,.3);max-width:min(490px,84vw);width:100%;animation:drop .85s cubic-bezier(.22,1.2,.36,1) both}.pf img{width:100%;aspect-ratio:4/3.4;object-fit:cover;display:block}.pn{position:absolute;left:14px;right:14px;bottom:12px;font-family:"Mali","Noto Sans Lao",cursive;font-size:13px;color:#3c3228;display:flex;justify-content:space-between}
.mg{max-width:880px;width:100%;display:grid;grid-template-columns:1.1fr .9fr;gap:30px;align-items:center;background:rgba(255,253,249,.92);color:#221d18;padding:24px;border-radius:6px;text-align:left;animation:up .7s ease both}.mg img{width:100%;aspect-ratio:4/4.2;object-fit:cover}.mn{font-family:"Cormorant Garamond",serif;font-size:58px;font-weight:700;color:#a6462d}
.pc{max-width:800px;width:100%;display:grid;grid-template-columns:1.2fr .8fr;background:#fbf7ef;color:#2b231b;padding:16px;border-radius:6px;animation:fl .85s ease both}.pc img{width:100%;aspect-ratio:4/3.2;object-fit:cover}.pcr{padding-left:18px;border-left:1px dashed #c8bba6;display:flex;flex-direction:column;justify-content:space-between;text-align:left}.st{align-self:flex-end;width:54px;height:66px;border:2px dashed #a6462d;background:#f4e6de;display:grid;place-items:center;color:#a6462d;font-weight:700}
.fs{max-width:720px;width:100%;background:#141210;border-radius:6px;overflow:hidden;animation:sl .7s ease both}.sp{height:24px;background:#0e0c0a;display:flex;justify-content:space-around;align-items:center}.sk{width:20px;height:12px;background:rgba(255,250,240,.18);border-radius:2px}.ff{position:relative;margin:0 20px;aspect-ratio:4/3;overflow:hidden}.ff img{width:100%;height:100%;object-fit:cover;animation:kb 5.2s ease-out forwards}.ts{position:absolute;right:14px;bottom:12px;font-family:monospace;color:#ff9c42;font-weight:700}
.gw{display:flex;flex-direction:column;align-items:center;gap:14px;animation:gf 4.6s ease-in-out infinite alternate}.ga{width:min(380px,78vw);aspect-ratio:3/3.7;border-radius:999px 999px 22px 22px;overflow:hidden;border:6px solid rgba(255,255,255,.86);box-shadow:0 28px 66px rgba(20,30,45,.32)}.ga img{width:100%;height:100%;object-fit:cover;animation:kb 5.8s ease-out forwards}
.grid{display:flex;flex-wrap:wrap;justify-content:center;gap:18px;margin:16px 0}.pp{position:relative;width:clamp(146px,21vw,202px);background:#fffdf9;padding:8px 8px 28px;border:none;box-shadow:0 16px 34px rgba(0,0,0,.24);cursor:pointer;opacity:0;animation:pin .7s cubic-bezier(.22,1.15,.36,1) forwards;animation-delay:var(--d,0s)}.pp img{width:100%;aspect-ratio:4/3.8;object-fit:cover;display:block}.pp span{position:absolute;left:9px;right:9px;bottom:7px;font-family:"Mali","Noto Sans Lao",cursive;font-size:10.5px;color:#3d342b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cta{border:none;background:#a6462d;color:#fffdf9;font-family:inherit;font-size:13px;font-weight:600;padding:11px 24px;border-radius:99px;cursor:pointer;margin-top:8px}
.lb{position:fixed;inset:0;z-index:50;background:rgba(16,12,8,.88);display:grid;place-items:center;padding:20px}.lb.h{display:none}.lbc{max-width:680px;width:100%;background:#fffdf9;padding:12px 12px 18px;border-radius:6px;text-align:center;color:#221d18}.lbc img{width:100%;max-height:68vh;object-fit:contain;background:#181410;display:block}
.xc-tl,.xc-tr{position:absolute;top:0;width:170px}.xc-tl{left:0}.xc-tr{right:0;transform:scaleX(-1)}.fsb{position:absolute;top:4px;left:0;right:0;display:flex;justify-content:space-around}.fb{width:7px;height:7px;border-radius:50%;background:#ffdf91;box-shadow:0 0 12px 4px rgba(255,212,118,.7)}
@media(max-width:720px){.mg,.pc{grid-template-columns:1fr}.pcr{border-left:none;padding-left:0;margin-top:12px}}
</style></head><body class="theme-${state.theme}"><div class="app"><img class="bg" id="bg" alt=""/><div class="dec" id="dec"></div><div class="scrim"></div><canvas id="cv"></canvas>
<div class="top"><div class="bars" id="bars"></div><div class="row"><div class="pill" id="lbl"></div><div><button class="ibtn" id="mb">♪</button><button class="ibtn" id="pb">❚❚</button></div></div></div>
<button class="nz l" id="prev"></button><button class="nz r" id="next"></button><div class="stage" id="st"></div></div>
<div class="lb h" id="lb"><div class="lbc"><img id="lbi" alt=""/><p id="lbp" style="font-size:20px;font-weight:600;margin-top:8px"></p></div></div>
<script>
const D=${json},H=${JSON.stringify(holly)};
document.getElementById("bg").src=D.bg;
if(D.decor==="xmas"){document.getElementById("dec").innerHTML='<div class="fsb">'+'<span class="fb"></span>'.repeat(10)+'</div><div class="xc-tl">'+H+'</div><div class="xc-tr">'+H+'</div>'}
let idx=0,prog=0,paused=false,mOn=false,ac=null,mt=null,ms=0;const tot=D.memories.length+2,e=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const bars=document.getElementById("bars"),st=document.getElementById("st"),lbl=document.getElementById("lbl");
bars.innerHTML=Array.from({length:tot}).map(()=>'<div class="bt"><div class="bf"></div></div>').join("");
function upd(){lbl.textContent=D.tag+" · "+(idx+1)+"/"+tot;bars.querySelectorAll(".bt").forEach((b,i)=>{const f=b.firstChild;if(i<idx){b.classList.add("done");f.style.width="100%"}else if(i===idx){b.classList.remove("done");f.style.width=(prog*100)+"%"}else{b.classList.remove("done");f.style.width="0%"}})}
function show(n){idx=Math.max(0,Math.min(tot-1,n));prog=0;if(idx===0){st.innerHTML='<div class="wrap" style="animation:up .8s ease both"><div class="yr">'+e(D.tag)+'</div><h1 class="tt">'+e(D.title)+'</h1><div style="color:var(--mut)">'+e(D.labels.to)+' <strong>'+e(D.to)+'</strong></div><div class="fan">'+D.memories.slice(0,3).map((m,i)=>'<div class="fc" style="transform:rotate('+([-9,1,10][i]||0)+'deg)"><img src="'+m.src+'"/></div>').join("")+'</div></div>'}
else if(idx<=D.memories.length){const m=D.memories[idx-1],num=String(idx).padStart(2,"0"),c=e(m.caption||D.title),d=e(m.date||"2026");let h="";
if(D.anim==="cinema")h='<div class="cw"><div class="cb"></div><div class="cs"><img src="'+m.src+'"/><div class="csub"><small style="color:#f3ca7c">'+d+'</small><h2>'+c+'</h2></div></div><div class="cb"></div></div>';
else if(D.anim==="editorial")h='<div class="mg"><img src="'+m.src+'"/><div><div class="mn">'+num+'</div><small style="color:#7a6d5e;letter-spacing:.18em">'+d+'</small><h2 style="font-size:28px;margin-top:8px">'+c+'</h2></div></div>';
else if(D.anim==="postcards")h='<div class="pc"><img src="'+m.src+'"/><div class="pcr"><div class="st">'+(D.isXmas?"XMAS":"26")+'</div><div><p style="font-family:Mali,cursive;font-size:16px">'+c+'</p><small style="color:#7c6f60">'+d+'</small></div></div></div>';
else if(D.anim==="filmreel"){const s='<div class="sp">'+'<span class="sk"></span>'.repeat(12)+'</div>';h='<div class="fs">'+s+'<div class="ff"><img src="'+m.src+'"/><span class="ts">&#39;26 · '+num+'</span></div><div style="color:#f6eedf;padding:12px 16px 4px;font-size:22px">'+c+'</div>'+s+'</div>'}
else if(D.anim==="snowglobe")h='<div class="gw"><div class="ga"><img src="'+m.src+'"/></div><small style="color:var(--acc);letter-spacing:.2em">'+d+'</small><h2 class="tt" style="font-size:clamp(22px,3vw,34px)">'+c+'</h2></div>';
else h='<div class="pf" style="--r:'+(idx%2?'-2deg':'2deg')+'"><img src="'+m.src+'"/><div class="pn"><span>'+c+'</span><strong>'+d+'</strong></div></div>';
st.innerHTML='<div class="wrap">'+h+'</div>'}
else{const rs=[-4,2.5,-2,3.5,-3,2];st.innerHTML='<div class="wrap" style="max-width:1040px"><div class="yr">'+e(D.tag)+'</div><h2 class="tt" style="font-size:clamp(26px,4vw,42px)">'+e(D.title)+'</h2><p style="color:var(--mut);max-width:650px;line-height:1.65">'+e(D.closing)+'</p><div class="grid">'+D.memories.map((m,i)=>'<button class="pp" data-i="'+i+'" style="--r:'+rs[i%6]+'deg;--d:'+(i*.08)+'s"><img src="'+m.src+'"/><span>'+e(m.caption||m.date)+'</span></button>').join("")+'</div><div style="color:var(--mut);font-size:14px">'+e(D.labels.to)+' <strong>'+e(D.to)+'</strong> · '+e(D.labels.from)+' <strong>'+e(D.from)+'</strong></div><button class="cta" id="rp">'+e(D.labels.replay)+'</button></div>';
st.querySelectorAll(".pp").forEach(b=>b.onclick=()=>{const m=D.memories[+b.dataset.i];document.getElementById("lbi").src=m.src;document.getElementById("lbp").textContent=(m.date?m.date+" — ":"")+m.caption;document.getElementById("lb").classList.remove("h")});document.getElementById("rp").onclick=()=>show(0)}upd()}
document.getElementById("lb").onclick=()=>document.getElementById("lb").classList.add("h");document.getElementById("prev").onclick=()=>show(idx-1);document.getElementById("next").onclick=()=>show(idx+1);
document.getElementById("pb").onclick=()=>{paused=!paused;document.getElementById("pb").textContent=paused?"▶":"❚❚"};
const ns=D.track==="jingle"?[659.25,659.25,659.25,0,659.25,659.25,659.25,0,659.25,783.99,523.25,587.33,659.25,0]:[261.63,329.63,392,523.25,493.88,392,329.63,392,440,523.25,392,329.63,293.66,329.63,392,261.63];
function pl(f){if(!ac||!f)return;const n=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=D.track==="jingle"?"triangle":"sine";o.frequency.setValueAtTime(f,n);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(.048,n+.03);g.gain.exponentialRampToValueAtTime(.0001,n+1.35);o.connect(g);g.connect(ac.destination);o.start(n);o.stop(n+1.4)}
document.getElementById("mb").onclick=()=>{mOn=!mOn;if(mOn){ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();pl(ns[ms++%ns.length]);mt=setInterval(()=>{if(mOn)pl(ns[ms++%ns.length])},D.track==="jingle"?420:680)}else clearInterval(mt)};
const cv=document.getElementById("cv"),cx=cv.getContext("2d");let W=0,H2=0;const ps=Array.from({length:48},()=>({x:Math.random()*1400,y:Math.random()*900,r:1.5+Math.random()*3,v:.5+Math.random()*1,ph:Math.random()*6}));
function rsz(){W=cv.width=innerWidth;H2=cv.height=innerHeight}rsz();addEventListener("resize",rsz);
(function tk(){cx.clearRect(0,0,W,H2);if(D.particle!=="none"){ps.forEach(p=>{p.ph+=.025;if(D.particle==="snow"){p.y+=p.v*.85;p.x+=Math.sin(p.ph)*.5;if(p.y>H2)p.y=-8;cx.fillStyle="rgba(255,255,255,.85)";cx.beginPath();cx.arc(p.x%W,p.y,p.r,0,6.28);cx.fill()}else if(D.particle==="petals"){p.y+=p.v*.7;p.x+=Math.sin(p.ph)*.8;if(p.y>H2)p.y=-10;cx.fillStyle="rgba(232,162,174,.65)";cx.beginPath();cx.ellipse(p.x%W,p.y,p.r*1.8,p.r*.9,p.ph,0,6.28);cx.fill()}else{p.y-=p.v*.3;if(p.y<0)p.y=H2;cx.fillStyle="rgba(235,198,118,.55)";cx.beginPath();cx.arc(p.x%W,p.y,p.r*.8,0,6.28);cx.fill()}})}requestAnimationFrame(tk)})();
setInterval(()=>{if(paused||idx===tot-1||!document.getElementById("lb").classList.contains("h"))return;prog+=80/D.speedMs;if(prog>=1)show(idx+1);else upd()},80);show(0);
</script></body></html>`;

    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `suksan-${state.occasion}-story.html`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    showToast(t.toastExported, 3200);
  }

  // -------------------------------------------------------------------------
  // 12. Events & Init
  // -------------------------------------------------------------------------
  document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => applyI18n(b.dataset.lang, true)));
  document.querySelectorAll(".mobile-tab").forEach((tab) => tab.addEventListener("click", () => {
    document.querySelectorAll(".mobile-tab").forEach((x) => x.classList.remove("active"));
    tab.classList.add("active");
    el.body.classList.toggle("mobile-show-board", tab.dataset.tab === "board");
  }));

  el.galleryDropzone.addEventListener("click", () => el.galleryInput.click());
  el.galleryInput.addEventListener("change", (e) => { handleFiles(e.target.files); el.galleryInput.value = ""; });
  ["dragenter", "dragover"].forEach((ev) => el.galleryDropzone.addEventListener(ev, (e) => { e.preventDefault(); el.galleryDropzone.classList.add("dragover"); }));
  ["dragleave", "drop"].forEach((ev) => el.galleryDropzone.addEventListener(ev, (e) => { e.preventDefault(); el.galleryDropzone.classList.remove("dragover"); }));
  el.galleryDropzone.addEventListener("drop", (e) => handleFiles(e.dataTransfer?.files));

  el.loadDemoBtn.addEventListener("click", () => {
    state.memories = I18N[state.lang].demoMemories.map((m, i) => ({ id: `demo-${Date.now()}-${i}`, ...m, isDemo: true }));
    renderMemoryList(); renderPreviewBoard();
  });
  el.clearPhotosBtn.addEventListener("click", () => { state.memories = []; renderMemoryList(); renderPreviewBoard(); });

  el.inputStoryTitle.addEventListener("input", () => { state.title = el.inputStoryTitle.value; renderPreviewBoard(); });
  el.inputTo.addEventListener("input", () => { state.to = el.inputTo.value; renderPreviewBoard(); });
  el.inputFrom.addEventListener("input", () => { state.from = el.inputFrom.value; });
  el.inputClosing.addEventListener("input", () => { state.closing = el.inputClosing.value; });

  el.musicSelect.addEventListener("change", () => { state.track = el.musicSelect.value; Music.restartIfPlaying(); });
  el.speedSelect.addEventListener("change", () => { state.speed = el.speedSelect.value; });

  el.musicBtn.addEventListener("click", () => Music.toggle());
  el.playerMusicBtn.addEventListener("click", () => Music.toggle());

  el.createStoryTopBtn.addEventListener("click", openStoryPlayer);
  el.createStoryBtn.addEventListener("click", openStoryPlayer);
  el.stagePlayBtn.addEventListener("click", openStoryPlayer);
  el.exportHtmlBtn.addEventListener("click", exportStandaloneHtml);
  el.playerExportBtn.addEventListener("click", exportStandaloneHtml);

  el.closePlayerBtn.addEventListener("click", closeStoryPlayer);
  el.prevZone.addEventListener("click", () => renderSlide(state.slideIndex - 1));
  el.nextZone.addEventListener("click", () => renderSlide(state.slideIndex + 1));
  el.playerPauseBtn.addEventListener("click", () => {
    state.paused = !state.paused;
    el.pauseIcon.classList.toggle("hidden", state.paused);
    el.playIcon.classList.toggle("hidden", !state.paused);
  });

  el.closeLightboxBtn.addEventListener("click", () => el.lightbox.classList.add("hidden"));
  el.lightbox.addEventListener("click", (e) => { if (e.target === el.lightbox) el.lightbox.classList.add("hidden"); });

  window.addEventListener("keydown", (e) => {
    if (el.storyPlayer.classList.contains("hidden")) return;
    if (!el.lightbox.classList.contains("hidden")) { if (e.key === "Escape") el.lightbox.classList.add("hidden"); return; }
    if (e.key === "ArrowRight") renderSlide(state.slideIndex + 1);
    else if (e.key === "ArrowLeft") renderSlide(state.slideIndex - 1);
    else if (e.key === "Escape") closeStoryPlayer();
    else if (e.key === " ") { e.preventDefault(); state.paused = !state.paused; el.pauseIcon.classList.toggle("hidden", state.paused); el.playIcon.classList.toggle("hidden", !state.paused); }
  });

  el.inputStoryTitle.value = state.title;
  el.inputTo.value = state.to;
  el.inputFrom.value = state.from;
  el.inputClosing.value = state.closing;
  syncThemeClass();
  applyI18n("th", false);
})();
