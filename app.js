/* ==========================================================================
   SukSan Story v2 — 20 Themes (incl. 2 Christmas!), 6 Distinct Motion Engines,
   5 Occasions, Real Snow/Petals/Sparkles Canvas FX, 3 Web Audio Soundtracks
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
      musicOn: "ปิดเสียง",
      tabEdit: "แก้ไขการ์ด",
      tabBoard: "ดูหน้าปก",
      stepOccasion: "เลือกโอกาส",
      stepGallery: "เพิ่มรูปของคุณ",
      dropTitle: "เลือกรูปจากเครื่อง",
      dropHint: "เลือกหลายรูปหรือลากมาวางได้ สูงสุด 12 รูป",
      loadDemo: "ใช้รูปตัวอย่าง",
      clearPhotos: "ล้างทั้งหมด",
      stepTheme: "เลือกธีม",
      stepMotion: "เอฟเฟกต์และเพลง",
      labelAnim: "สไตล์การเปลี่ยนฉาก (6 แบบไม่ซ้ำ)",
      labelParticle: "เอฟเฟกต์ลอยบนฉาก",
      labelMusic: "เพลงประกอบ",
      labelSpeed: "ความเร็วสไลด์",
      stepStory: "เขียนคำอวยพร",
      labelStoryTitle: "ชื่อเรื่อง",
      labelTo: "ถึง (ชื่อผู้รับ)",
      labelFrom: "จาก (ชื่อผู้ส่ง)",
      labelClosing: "คำอวยพรหน้าสุดท้าย",
      stepCreate: "เล่นและบันทึกการ์ด",
      createBtn: "เล่นสตอรี่",
      exportHtml: "บันทึกการ์ด",
      exportNote: "ส่งไฟล์ .html ให้ผู้รับดาวน์โหลดแล้วเปิดในเว็บเบราว์เซอร์ ดูได้แม้ออฟไลน์",
      cardTo: "แด่",
      cardFrom: "จาก",
      stageHint: "นี่คือภาพหน้าปก กดเล่นสตอรี่เพื่อดูทุกรูปและคำอวยพร",
      captionPlaceholder: "คำบรรยายสั้นๆ...",
      datePlaceholder: "เดือน / ปี",
      replayBtn: "เล่นอีกครั้ง",
      closeBtn: "แก้ไขการ์ด",
      toastNeedPhoto: "เลือกรูปอย่างน้อย 1 รูป หรือใช้รูปตัวอย่าง",
      demoHint: "เพิ่มได้ 12 รูป · รูปของคุณจะแทนที่รูปตัวอย่าง",
      confirmDemo: "แทนที่รูปของคุณและคำบรรยายทั้งหมดด้วยรูปตัวอย่างหรือไม่?",
      importing: "กำลังเตรียมรูปภาพ…",
      added: n => `เพิ่มแล้ว ${n} รูป`,
      failed: n => `อ่านไม่ได้ ${n} ไฟล์`,
      overflow: n => `เต็ม 12 รูป ข้ามไป ${n} รูป`,
      exportError: "ฝังรูปไม่สำเร็จ โปรดตรวจสอบไฟล์ภาพแล้วลองอีกครั้ง",
      toastExported: "สร้างไฟล์ .html แล้ว ส่งไฟล์ให้เปิดด้วยเว็บเบราว์เซอร์ได้เลย",
      toastExporting: "กำลังประกอบไฟล์ HTML5 พร้อมรูปภาพทั้งหมด...",
      undo: "เลิกทำ",
      removed: "นำรูปออกแล้ว",
      confirmClear: "ล้างรูปและคำบรรยายทั้งหมดในการ์ดนี้หรือไม่?",
      defaultTo: "คนพิเศษของฉัน",
      defaultFrom: "ด้วยความรัก",
      samples: "รูปตัวอย่าง",
      manage: "เรียงรูปและใส่คำบรรยาย",
      up: "เลื่อนขึ้น",
      down: "เลื่อนลง",
      remove: "นำรูปออก",
      prev: "ก่อนหน้า",
      next: "ถัดไป",
      pause: "หยุดชั่วคราว",
      resume: "เล่นต่อ",
      zoomHint: "แตะรูปเพื่อดูภาพเต็ม",
      more: "เลื่อนลงดูรูปทั้งหมด ↓",
      close: "ปิด",
      browseThemes: "ดูทั้ง 20 ธีม",
      groups: { all: "ทั้งหมด", love: "คู่รัก", festive: "เทศกาล", party: "ฉลอง", nature: "ธรรมชาติ" },
      particles: {
        auto: "ตามธีม", none: "ปิด", snow: "เกล็ดหิมะ", lights: "ไฟระยิบ", confetti: "กระดาษโปรย", leaves: "ใบไม้",
        lanterns: "โคมลอย", fireworks: "พลุ", blossom: "ดอกจำปา", petals: "กลีบดอกไม้", gold: "ละอองทอง", hearts: "หัวใจลอย",
        stars: "ดาวตก", roses: "กลีบกุหลาบ", waves: "คลื่นทะเล", aurora: "แสงเหนือ", ripples: "วงน้ำ", sparkles: "ประกายดาว",
        embers: "สะเก็ดไฟ", diamonds: "ลายทอ", bubbles: "ฟองสบู่", butterflies: "ผีเสื้อ",
      },
      tracks: { jingle: "กระดิ่งคริสต์มาส", box: "กล่องดนตรีปีใหม่", piano: "เปียโนอบอุ่น", off: "ปิดเพลง" },
      speeds: { fast: "เร็ว (3.2 วิ)", normal: "ปกติ (4.8 วิ)", slow: "ช้าซึ้ง (6.5 วิ)" },
      demos: {
        together: ["2026", "รอยยิ้มที่ทำให้วันธรรมดาพิเศษ"],
        walk: ["2026", "เดินข้างกันจนตะวันลับขอบฟ้า"],
        mountain: ["ก.พ. 2026", "เช้าหมอกจางๆ เหนือขุนเขาวังเวียง"],
        cafe: ["มี.ค. 2026", "กาแฟเย็นริมโขงยามบ่ายที่แสนสงบ"],
        toast: ["ส.ค. 2026", "มื้อค่ำและเสียงหัวเราะของพวกเรา"],
        sparklers: ["ธ.ค. 2026", "ประกายไฟเย็นส่งท้ายปี"],
        tree: ["24 ธ.ค. 2026", "คืนที่เราแต่งต้นคริสต์มาส"],
        gift: ["25 ธ.ค. 2026", "ของขวัญผูกโบสีแดง"],
        countdown: ["1 ม.ค. 2027", "พลุแรกของปีเหนือแม่น้ำโขง"],
        cake: ["2026", "หลับตาอธิษฐานก่อนเป่าเทียน"],
      },
    },
    lo: {
      brandSub: "ບອຣ໌ດສະຕໍຣີຄວາມຊົງຈຳ HTML5",
      musicOff: "ເປີດເພງ",
      musicOn: "ປິດສຽງ",
      tabEdit: "ແກ້ໄຂກາດ",
      tabBoard: "ເບິ່ງໜ້າປົກ",
      stepOccasion: "ເລືອກໂອກາດ",
      stepGallery: "ເພີ່ມຮູບຂອງທ່ານ",
      dropTitle: "ເລືອກຮູບຈາກເຄື່ອງ",
      dropHint: "ເລືອກ ຫຼື ລາກຮູບມາວາງໄດ້ສູງສຸດ 12 ຮູບ",
      loadDemo: "ໃຊ້ຮູບຕົວຢ່າງ",
      clearPhotos: "ລຶບທັງໝົດ",
      stepTheme: "ເລືອກທີມ",
      stepMotion: "ເອັບເຟັກ ແລະ ເພງ",
      labelAnim: "ສະໄຕລ໌ການປ່ຽນສາກ (6 ແບບ)",
      labelParticle: "ເອັບເຟັກລອຍເທິງສາກ",
      labelMusic: "ເພງປະກອບ",
      labelSpeed: "ຄວາມໄວສະໄລດ໌",
      stepStory: "ຂຽນຄຳອວຍພອນ",
      labelStoryTitle: "ຊື່ເລື່ອງ",
      labelTo: "ເຖິງ (ຊື່ຜູ້ຮັບ)",
      labelFrom: "ຈາກ (ຊື່ຜູ້ສົ່ງ)",
      labelClosing: "ຄຳອວຍພອນໜ້າສຸດທ້າຍ",
      stepCreate: "ຫຼິ້ນ ແລະ ບັນທຶກກາດ",
      createBtn: "ຫຼິ້ນສະຕໍຣີ",
      exportHtml: "ບັນທຶກກາດ",
      exportNote: "ສົ່ງໄຟລ໌ .html ໃຫ້ຜູ້ຮັບດາວໂຫຼດ ແລ້ວເປີດໃນບຣາວເຊີໄດ້ແມ່ນແຕ່ຕອນອອບລາຍ",
      cardTo: "ແດ່",
      cardFrom: "ຈາກ",
      stageHint: "ນີ້ແມ່ນໜ້າປົກ ກົດຫຼິ້ນສະຕໍຣີເພື່ອເບິ່ງທຸກຮູບ ແລະ ຄຳອວຍພອນ",
      captionPlaceholder: "ຄຳບັນຍາຍສັ້ນໆ...",
      datePlaceholder: "ເດືອນ / ປີ",
      replayBtn: "ຫຼິ້ນອີກຄັ້ງ",
      closeBtn: "ແກ້ໄຂກາດ",
      toastNeedPhoto: "ເລືອກຢ່າງໜ້ອຍ 1 ຮູບ ຫຼື ໃຊ້ຮູບຕົວຢ່າງ",
      demoHint: "ເພີ່ມໄດ້ 12 ຮູບ · ຮູບຂອງທ່ານຈະແທນຮູບຕົວຢ່າງ",
      confirmDemo: "ແທນທີ່ຮູບ ແລະ ຄຳບັນຍາຍທັງໝົດດ້ວຍຮູບຕົວຢ່າງບໍ?",
      importing: "ກຳລັງກຽມຮູບ…",
      added: n => `ເພີ່ມແລ້ວ ${n} ຮູບ`,
      failed: n => `ອ່ານບໍ່ໄດ້ ${n} ໄຟລ໌`,
      overflow: n => `ຄົບ 12 ຮູບ ຂ້າມ ${n} ຮູບ`,
      exportError: "ຝັງຮູບບໍ່ສຳເລັດ ກະລຸນາກວດຮູບ ແລ້ວລອງໃໝ່",
      toastExported: "ສ້າງໄຟລ໌ .html ແລ້ວ ສົ່ງໃຫ້ເປີດໃນບຣາວເຊີໄດ້ເລີຍ",
      toastExporting: "ກຳລັງສ້າງໄຟລ໌ HTML5 ພ້ອມຮູບພາບທັງໝົດ...",
      undo: "ຍົກເລີກ",
      removed: "ເອົາຮູບອອກແລ້ວ",
      confirmClear: "ລຶບຮູບ ແລະ ຄຳບັນຍາຍທັງໝົດໃນກາດນີ້ບໍ?",
      defaultTo: "ຄົນພິເສດຂອງຂ້ອຍ",
      defaultFrom: "ດ້ວຍຄວາມຮັກ",
      samples: "ຮູບຕົວຢ່າງ",
      manage: "ຈັດລຳດັບ ແລະ ໃສ່ຄຳບັນຍາຍ",
      up: "ເລື່ອນຂຶ້ນ",
      down: "ເລື່ອນລົງ",
      remove: "ເອົາຮູບອອກ",
      prev: "ກ່ອນໜ້າ",
      next: "ຖັດໄປ",
      pause: "ຢຸດຊົ່ວຄາວ",
      resume: "ຫຼິ້ນຕໍ່",
      zoomHint: "ແຕະຮູບເພື່ອເບິ່ງຮູບເຕັມ",
      more: "ເລື່ອນລົງເບິ່ງທຸກຮູບ ↓",
      close: "ປິດ",
      browseThemes: "ເບິ່ງທັງ 20 ທີມ",
      groups: { all: "ທັງໝົດ", love: "ຄູ່ຮັກ", festive: "ເທດສະການ", party: "ສະຫຼອງ", nature: "ທຳມະຊາດ" },
      particles: {
        auto: "ຕາມທີມ", none: "ປິດ", snow: "ເກັດຫິມະ", lights: "ແສງໄຟ", confetti: "ເຈ້ຍສີ", leaves: "ໃບໄມ້",
        lanterns: "ໂຄມລອຍ", fireworks: "ດອກໄຟ", blossom: "ດອກຈຳປາ", petals: "ກີບດອກໄມ້", gold: "ລະອອງຄຳ", hearts: "ຫົວໃຈລອຍ",
        stars: "ດາວຕົກ", roses: "ກີບກຸຫຼາບ", waves: "ຄື້ນທະເລ", aurora: "ແສງເໜືອ", ripples: "ຄື້ນນ້ຳ", sparkles: "ປະກາຍດາວ",
        embers: "ສະເກັດໄຟ", diamonds: "ລາຍຕ່ຳ", bubbles: "ຟອງສະບູ", butterflies: "ຜີເສື້ອ",
      },
      tracks: { jingle: "ກະດິ່ງຄຣິດສະມາດ", box: "ກ່ອງດົນຕີປີໃໝ່", piano: "ເປຍໂນອົບອຸ່ນ", off: "ປິດເພງ" },
      speeds: { fast: "ໄວ (3.2 ວິ)", normal: "ປົກກະຕິ (4.8 ວິ)", slow: "ຊ້າຊຶ້ງ (6.5 ວິ)" },
      demos: {
        together: ["2026", "ຮອຍຍິ້ມທີ່ເຮັດໃຫ້ວັນທຳມະດາພິເສດ"],
        walk: ["2026", "ຍ່າງນຳກັນຈົນຕາເວັນລັບຟ້າ"],
        mountain: ["ກ.ພ. 2026", "ເຊົ້າໝອກບາງໆ ເໜືອຂຸນເຂົາວັງວຽງ"],
        cafe: ["ມີ.ນ. 2026", "ກາເຟເຢັນແຄມຂອງຍາມບ່າຍທີ່ສະຫງົບ"],
        toast: ["ສ.ຫ. 2026", "ຄາບເຂົ້າແລງ ແລະ ສຽງຫົວຂອງພວກເຮົາ"],
        sparklers: ["ທ.ວ. 2026", "ປະກາຍໄຟເຢັນສົ່ງທ້າຍປີ"],
        tree: ["24 ທ.ວ. 2026", "ຄືນທີ່ເຮົາແຕ່ງຕົ້ນຄຣິດສະມາດ"],
        gift: ["25 ທ.ວ. 2026", "ຂອງຂວັນຜູກໂບສີແດງ"],
        countdown: ["1 ມ.ກ. 2027", "ດອກໄຟປີໃໝ່ເໜືອແມ່ນ້ຳຂອງ"],
        cake: ["2026", "ຫຼັບຕາອະທິຖານກ່ອນເປົ່າທຽນ"],
      },
    },
    en: {
      brandSub: "HTML5 Memory Story Board",
      musicOff: "Play music",
      musicOn: "Mute",
      tabEdit: "Edit card",
      tabBoard: "View cover",
      stepOccasion: "Choose an occasion",
      stepGallery: "Add your photos",
      dropTitle: "Choose photos",
      dropHint: "Select or drop up to 12 photos",
      loadDemo: "Load Demo",
      clearPhotos: "Clear All",
      stepTheme: "Choose a theme",
      stepMotion: "Motion & music",
      labelAnim: "Slide Style (6 Distinct Modes)",
      labelParticle: "Ambient Overlay",
      labelMusic: "Soundtrack",
      labelSpeed: "Slide Pace",
      stepStory: "Write your message",
      labelStoryTitle: "Title",
      labelTo: "To",
      labelFrom: "From",
      labelClosing: "Closing message",
      stepCreate: "Play and save",
      createBtn: "Play story",
      exportHtml: "Save card",
      exportNote: "Send the .html file. The recipient can download it and open it in a web browser, even offline.",
      cardTo: "For",
      cardFrom: "From",
      stageHint: "Cover preview. Play the story to see every photo and your message.",
      captionPlaceholder: "Short caption...",
      datePlaceholder: "Month / Year",
      replayBtn: "Replay",
      closeBtn: "Edit card",
      toastNeedPhoto: "Choose at least one photo or load the samples.",
      demoHint: "Choose up to 12 photos to replace these samples.",
      confirmDemo: "Replace all your photos and captions with the samples?",
      importing: "Preparing photos…",
      added: n => `Added ${n}`,
      failed: n => `Unreadable files: ${n}`,
      overflow: n => `12-photo limit reached. Skipped ${n}`,
      exportError: "Could not embed the images. Check the files and try again.",
      toastExported: "Your .html is ready. Send the file to open in a web browser.",
      toastExporting: "Bundling your animated HTML5 file...",
      undo: "Undo",
      removed: "Photos removed",
      confirmClear: "Clear all photos and captions in this card?",
      defaultTo: "Someone special",
      defaultFrom: "With love",
      samples: "Samples",
      manage: "Arrange & caption",
      up: "Move up",
      down: "Move down",
      remove: "Remove photo",
      prev: "Previous",
      next: "Next",
      pause: "Pause",
      resume: "Resume",
      zoomHint: "Tap a photo to enlarge it",
      more: "Scroll for more photos ↓",
      close: "Close",
      browseThemes: "All 20 themes",
      groups: { all: "All", love: "Couples", festive: "Festivals", party: "Party", nature: "Nature" },
      particles: {
        auto: "Auto", none: "Off", snow: "Snow", lights: "Fairy lights", confetti: "Confetti", leaves: "Leaves",
        lanterns: "Sky lanterns", fireworks: "Fireworks", blossom: "Plumeria", petals: "Petals", gold: "Gold dust", hearts: "Hearts",
        stars: "Meteors", roses: "Rose petals", waves: "Waves", aurora: "Aurora", ripples: "Ripples", sparkles: "Sparkles",
        embers: "Embers", diamonds: "Woven diamonds", bubbles: "Bubbles", butterflies: "Butterflies",
      },
      tracks: { jingle: "Christmas Bells", box: "New Year Box", piano: "Warm Piano", off: "Muted" },
      speeds: { fast: "Fast (3.2s)", normal: "Normal (4.8s)", slow: "Relaxed (6.5s)" },
      demos: {
        together: ["2026", "Your smile on an ordinary day"],
        walk: ["2026", "Side by side until sunset"],
        mountain: ["Feb 2026", "Golden sunrise above misty Laos mountains"],
        cafe: ["Mar 2026", "Quiet iced coffees by the river at dusk"],
        toast: ["Aug 2026", "Warm rooftop dinners and endless laughter"],
        sparklers: ["Dec 2026", "Sparklers to see out the year"],
        tree: ["24 Dec 2026", "The night we trimmed the tree"],
        gift: ["25 Dec 2026", "The gift with the red bow"],
        countdown: ["1 Jan 2027", "Midnight fireworks over the Mekong"],
        cake: ["2026", "A wish before blowing out the candles"],
      },
    },
  };

  // -------------------------------------------------------------------------
  // 2. Occasions (auto-configures matching theme, animation, FX, music!)
  // -------------------------------------------------------------------------
  const DEMO_FILES = {
    together: "assets/demo-together.webp",
    walk: "assets/demo-river-walk.webp",
    mountain: "assets/demo-mountain.jpg",
    cafe: "assets/demo-cafe.jpg",
    toast: "assets/demo-toast.jpg",
    sparklers: "assets/demo-sparklers.jpg",
    tree: "assets/demo-christmas-tree.webp",
    gift: "assets/demo-ribbon-gift.webp",
    countdown: "assets/demo-mekong-countdown.webp",
    cake: "assets/demo-birthday-cake.webp",
  };

  function demoMemories(occasion, lang) {
    const { demos } = OCCASIONS.find(o => o.id === occasion);
    return demos.map(key => {
      const [date, caption] = I18N[lang].demos[key];
      return { demoKey: key, src: DEMO_FILES[key], date, caption };
    });
  }

  const OCCASIONS = [
    {
      id: "xmas",
      demos: ["tree", "gift", "toast", "sparklers"],
      tag: "DEC 2026 · XMAS",
      theme: "christmas-snow",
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
      demos: ["mountain", "cafe", "toast", "countdown"],
      tag: "2026 → 2027",
      theme: "vientiane-dusk",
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
      demos: ["cake", "gift", "cafe", "toast"],
      tag: "SPECIAL DAY",
      theme: "confetti",
      track: "piano",
      names: { th: "วันเกิด", lo: "ວັນເກີດ", en: "Birthday" },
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
      demos: ["mountain", "cafe", "toast", "sparklers"],
      tag: "TRAVEL LOG",
      theme: "vintage-kraft",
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
    {
      id: "love",
      demos: ["together", "cafe", "gift", "walk"],
      tag: "LOVE STORY",
      theme: "love-letter",
      track: "piano",
      names: { th: "คู่รัก / วันครบรอบ", lo: "ຄູ່ຮັກ / ວັນຄົບຮອບ", en: "Love & anniversaries" },
      sub: { th: "4 ธีมสำหรับเราสองคน", lo: "4 ທີມສຳລັບເຮົາສອງຄົນ", en: "Four themes for two" },
      title: { th: "วันธรรมดาที่มีเธอ", lo: "ວັນທຳມະດາທີ່ມີເຈົ້າ", en: "Ordinary days with you" },
      closing: {
        th: "ชอบตั้งแต่กาแฟแก้วแรกที่เราดื่มด้วยกัน จนถึงตอนเดินกลับบ้าน ขอให้เรายังได้จับมือกันแบบนี้ไปอีกนาน ๆ นะ",
        lo: "ຈາກກາເຟຈອກທຳອິດທີ່ເຮົາດື່ມນຳກັນ ຈົນເຖິງຕອນຍ່າງກັບບ້ານ ຂໍໃຫ້ເຮົາໄດ້ຈັບມືກັນແບບນີ້ໄປອີກດົນໆ",
        en: "From our first cup of coffee to the walk home, my favorite moments are the ones I spend holding your hand. Here’s to many more."
      },
    },
  ];

  // -------------------------------------------------------------------------
  // 3. Theme artwork and default effects
  // -------------------------------------------------------------------------
  const XMAS_HOLLY_SVG = `<svg viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M-8 10 C32 22 62 46 86 84" stroke="#4a6b48" stroke-width="4" stroke-linecap="round"/><path d="M10 2 C48 4 86 18 118 42" stroke="#365938" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="44" cy="24" rx="22" ry="9" transform="rotate(24 44 24)" fill="#2d5a3b"/><ellipse cx="66" cy="48" rx="18" ry="8" transform="rotate(42 66 48)" fill="#1f472d"/><ellipse cx="26" cy="52" rx="17" ry="7" transform="rotate(-14 26 52)" fill="#3b6e45"/><ellipse cx="82" cy="18" rx="18" ry="7" transform="rotate(-8 82 18)" fill="#2e5c3b"/><circle cx="38" cy="34" r="6" fill="#b82e2e"/><circle cx="49" cy="38" r="5.5" fill="#d13b3b"/><circle cx="42" cy="46" r="5" fill="#9c2424"/><circle cx="36" cy="32" r="1.6" fill="#ffcfcf"/><circle cx="47" cy="36" r="1.4" fill="#ffcfcf"/></svg>`;

  const THEMES = [
    { id: "christmas-snow", img: "assets/tpl-christmas-snow.jpg", portrait: "assets/tpl-christmas-snow-portrait.webp", badge: "XMAS", group: "festive", particle: "snow", layout: "fan", motion: "snowglobe", ms: 4800, names: { th: "หิมะคริสต์มาส", lo: "ຫິມະຄຣິດສະມາດ", en: "Xmas Snow" } },
    { id: "christmas-pine", img: "assets/tpl-emerald-silk.jpg", badge: "XMAS", group: "festive", particle: "lights", layout: "letter", motion: "polaroid", ms: 5100, decor: "xmas", names: { th: "สนคริสต์มาส", lo: "ສົນຄຣິດສະມາດ", en: "Nordic Pine" } },
    { id: "confetti", img: "assets/tpl-confetti.jpg", group: "party", particle: "confetti", layout: "fan", motion: "polaroid", ms: 3800, names: { th: "ริบบิ้นฉลอง", lo: "ຣິບບິ້ນສະຫຼອງ", en: "Celebration" } },
    { id: "vintage-kraft", img: "assets/tpl-vintage-kraft.jpg", group: "nature", particle: "leaves", layout: "letter", motion: "filmreel", ms: 4600, names: { th: "กระดาษคราฟต์", lo: "ກະດາດຄຣາຟຕ໌", en: "Vintage Kraft" } },
    { id: "vientiane-dusk", img: "assets/tpl-lantern-landscape.webp", portrait: "assets/tpl-lantern.jpg", group: "festive", particle: "lanterns", layout: "wide", motion: "cinema", ms: 5200, names: { th: "โคมเวียงจันทน์", lo: "ໂຄມວຽງຈັນ", en: "Vientiane" } },
    { id: "midnight-film", img: "assets/tpl-midnight-fireworks.jpg", group: "party", particle: "fireworks", layout: "wide", motion: "filmreel", ms: 4000, names: { th: "พลุสีทอง", lo: "ພຸສີທອງ", en: "Midnight Gala" } },
    { id: "dokchampa", img: "assets/tpl-dokchampa.jpg", group: "nature", particle: "blossom", layout: "cameo", motion: "postcards", ms: 5400, names: { th: "ดอกจำปา", lo: "ດອກຈຳປາ", en: "Dok Champa" } },
    { id: "blush-diary", img: "assets/tpl-peach-blossom.jpg", group: "nature", particle: "petals", layout: "album", motion: "polaroid", ms: 4900, names: { th: "ไดอารี่กลีบพีช", lo: "ໄດອາຣີກີບດອກ", en: "Blush Diary" } },
    { id: "warm-linen", img: "assets/tpl-linen.jpg", group: "nature", particle: "gold", layout: "album", motion: "editorial", ms: 5600, names: { th: "ลินินแสงเช้า", lo: "ລິນິນແສງເຊົ້າ", en: "Warm Linen" } },
    { id: "love-letter", img: "assets/tpl-love-letter.webp", group: "love", particle: "hearts", layout: "letter", motion: "postcards", ms: 5500, names: { th: "จดหมายรัก", lo: "ຈົດໝາຍຮັກ", en: "Love Letter" } },
    { id: "starlit-pair", img: "assets/tpl-starlit-pair.webp", group: "love", particle: "stars", layout: "cameo", motion: "snowglobe", ms: 5800, names: { th: "หงส์คู่ใต้ดาว", lo: "ຫົງຄູ່ໃຕ້ດາວ", en: "Starlit Swans" } },
    { id: "rose-atelier", img: "assets/tpl-rose-atelier.webp", group: "love", particle: "roses", layout: "album", motion: "editorial", ms: 5300, names: { th: "สวนกุหลาบ", lo: "ສວນກຸຫຼາບ", en: "Rose Garden" } },
    { id: "seaside-vow", img: "assets/tpl-seaside-vow.webp", group: "love", particle: "waves", layout: "wide", motion: "cinema", ms: 5700, names: { th: "สัญญาริมทะเล", lo: "ສັນຍາລິມທະເລ", en: "Seaside Vow" } },
    { id: "aurora", img: "assets/tpl-aurora.webp", group: "festive", particle: "aurora", layout: "wide", motion: "snowglobe", ms: 5900, names: { th: "คืนแสงเหนือ", lo: "ຄືນແສງເໜືອ", en: "Northern Lights" } },
    { id: "koi", img: "assets/tpl-koi.webp", group: "nature", particle: "ripples", layout: "cameo", motion: "polaroid", ms: 5200, names: { th: "บ่อปลาคาร์ป", lo: "ໜອງປາຄາບ", en: "Koi Pond" } },
    { id: "marquee", img: "assets/tpl-marquee.webp", group: "party", particle: "sparkles", layout: "album", motion: "filmreel", ms: 4400, names: { th: "ราตรีอาร์ตเดโค", lo: "ຄ່ຳຄືນອາດເດໂກ", en: "Deco Gala" } },
    { id: "lucky", img: "assets/tpl-lucky.webp", group: "festive", particle: "embers", layout: "fan", motion: "postcards", ms: 4200, names: { th: "โคมมงคล", lo: "ໂຄມມົງຄຸນ", en: "Lucky Lanterns" } },
    { id: "sinh", img: "assets/tpl-sinh.webp", group: "festive", particle: "diamonds", layout: "letter", motion: "editorial", ms: 5100, names: { th: "ไหมลาว", lo: "ຜ້າໄໝລາວ", en: "Lao Silk" } },
    { id: "balloon-party", img: "assets/tpl-balloon-party.webp", group: "party", particle: "bubbles", layout: "cameo", motion: "polaroid", ms: 3600, names: { th: "ลูกโป่งกระดาษ", lo: "ປູມເປົ້າເຈ້ຍ", en: "Paper Party" } },
    { id: "lemon-coast", img: "assets/tpl-lemon-coast.webp", group: "nature", particle: "butterflies", layout: "album", motion: "postcards", ms: 4500, names: { th: "ซัมเมอร์เลมอน", lo: "ໝາກນາວລະດູຮ້ອນ", en: "Lemon Coast" } },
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
    group: "all",
    anim: "auto",
    particle: "auto",
    track: "jingle",
    speed: "auto",
    title: OCCASIONS[0].title.th,
    to: "คนพิเศษของฉัน",
    from: "ด้วยความรัก",
    closing: OCCASIONS[0].closing.th,
    memories: demoMemories("xmas", "th"),
    importing: false,
    slideIndex: 0,
    paused: false,
    progress: 0,
    timerId: null,
  };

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
    galleryHint: $("galleryHint"),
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
  // Playback is shared with downloaded cards. Snapshot clean markup before edits.
  const playerTemplate = el.storyPlayer.cloneNode(true);
  playerTemplate.querySelector("#playerBgImg").removeAttribute("src");
  const lightboxTemplate = el.lightbox.cloneNode(true);
  const player = mountPlayer(state, I18N, escapeHtml);
  const Music = player.Music;

  function activeParticleMode() {
    if (state.particle !== "auto") return state.particle;
    const th = THEMES.find((x) => x.id === state.theme);
    return th?.particle || "gold";
  }


  // -------------------------------------------------------------------------
  // 8. Helpers
  // -------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(msg, ms = 2800) {
    $("toastMessage").textContent = msg;
    $("undoButton").hidden = true;
    $("undoButton").onclick = null;
    el.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.add("hidden"), ms);
  }
  function removePhotos(index) {
    const previous = state.memories.slice();
    if (index == null) state.memories = [];
    else state.memories.splice(index, 1);
    renderMemoryList();
    renderPreviewBoard();
    showToast(I18N[state.lang].removed, 6000);
    $("undoButton").hidden = false;
    $("undoButton").onclick = () => {
      state.memories = previous;
      el.toast.classList.add("hidden");
      renderMemoryList();
      renderPreviewBoard();
    };
  }

  const edited = new Set();
  function syncStoryFields(occ) {
    const t = I18N[state.lang];
    for (const [key, input, value] of [
      ["title", el.inputStoryTitle, occ.title[state.lang]],
      ["closing", el.inputClosing, occ.closing[state.lang]],
      ["to", el.inputTo, t.defaultTo],
      ["from", el.inputFrom, t.defaultFrom],
    ]) {
      if (!edited.has(key)) input.value = state[key] = value;
    }
  }

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  async function resizeImage(url, maxDim, quality) {
    const img = new Image();
    img.src = url;
    await img.decode();
    if (!img.naturalWidth || !img.naturalHeight) throw new Error("Invalid image");
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
    const data = canvas.toDataURL("image/jpeg", quality);
    if (!data.startsWith("data:image/")) throw new Error("Image encoding failed");
    return data;
  }

  // Browsers block reading file:// images through canvas. Only the local
  // editor needs this bundle, and only when it actually exports a card.
  let localImages;
  async function urlToDataUrl(url, maxDim, quality) {
    if (url.startsWith("data:image/")) return url;
    if (location.protocol !== "file:") return resizeImage(url, maxDim, quality);
    if (!localImages) {
      localImages = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "assets/offline-images.js";
        script.onload = () => resolve(window.SUKSAN_OFFLINE_IMAGES);
        script.onerror = () => { localImages = null; reject(new Error("Missing image bundle")); };
        document.head.appendChild(script);
      });
    }
    const data = (await localImages)[url];
    if (!data?.startsWith("data:image/")) throw new Error("Missing image: " + url);
    return data;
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

  const showingDemo = () => Boolean(state.memories[0]?.demoKey);

  async function handleFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    if (state.importing) { showToast(I18N[state.lang].importing); return; }
    state.importing = true;
    el.toast.classList.add("hidden");
    el.memoryList.inert = true;
    el.galleryDropzone.setAttribute("aria-busy", "true");
    el.galleryHint.textContent = I18N[state.lang].importing;
    el.loadDemoBtn.disabled = el.clearPhotosBtn.disabled = true;
    const added = [];
    let failed = 0, skipped = 0;
    const available = showingDemo() ? MAX_PHOTOS : MAX_PHOTOS - state.memories.length;
    try {
      for (const file of files) {
        if (file.type && !file.type.startsWith("image/")) { failed++; continue; }
        if (added.length >= available) { skipped++; continue; }
        const url = URL.createObjectURL(file);
        try {
          const src = await resizeImage(url, 1080, 0.84);
          added.push({ src, date: "2026", caption: "" });
        } catch {
          failed++;
        } finally {
          URL.revokeObjectURL(url);
        }
      }
      // Keep the samples if the entire batch fails. Never mix them with real photos.
      if (added.length) {
        if (showingDemo()) {
          if (edited.has("samples") && !window.confirm(I18N[state.lang].demoHint + " — " + I18N[state.lang].confirmClear)) return;
          state.memories = [];
          edited.delete("samples");
        }
        state.memories.push(...added);
        $("galleryDetails").open = true;
      }
    } finally {
      state.importing = false;
      el.memoryList.inert = false;
      el.galleryDropzone.removeAttribute("aria-busy");
      el.loadDemoBtn.disabled = el.clearPhotosBtn.disabled = false;
      renderMemoryList();
      renderPreviewBoard();
    }
    const t = I18N[state.lang];
    const summary = [t.added(added.length)];
    if (failed) summary.push(t.failed(failed));
    if (skipped) summary.push(t.overflow(skipped));
    showToast(summary.join(" · "), failed || skipped ? 5500 : 2800);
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
      btn.dataset.occasion = occ.id;
      btn.setAttribute("aria-pressed", String(occ.id === state.occasion));
      btn.innerHTML = `<strong>${escapeHtml(occ.names[state.lang])}</strong><span>${escapeHtml(occ.sub[state.lang])}</span>`;
      btn.addEventListener("click", () => {
        if (occ.id === state.occasion) return;
        el.toast.classList.add("hidden");
        if (showingDemo() && !edited.has("samples")) state.memories = demoMemories(occ.id, state.lang);
        state.occasion = occ.id;
        state.theme = occ.theme;
        state.group = occ.id === "love" ? "love" : "all";
        if (!edited.has("track")) state.track = occ.track;
        syncStoryFields(occ);
        el.musicSelect.value = state.track;
        Music.restartIfPlaying();
        syncThemeClass();
        renderAllControls();
      });
      el.occasionGrid.appendChild(btn);
    });
  }

  const portraitScreen = window.matchMedia("(orientation: portrait)");
  function syncThemeClass() {
    const th = THEMES.find((x) => x.id === state.theme) || THEMES[0];
    el.body.className = el.body.className.split(" ").filter((c) => !c.startsWith("theme-")).concat(`theme-${th.id}`).join(" ");
    el.body.dataset.layout = th.layout;
    el.previewBgImg.src = portraitScreen.matches && th.portrait ? th.portrait : th.img;
    el.playerBgImg.src = portraitScreen.matches && th.portrait ? th.portrait : th.img;
    renderDecor(el.previewDecor);
    renderDecor(el.playerDecor);
  }

  const recommended = {
    xmas: ["christmas-snow", "christmas-pine", "aurora", "marquee"],
    newyear: ["vientiane-dusk", "midnight-film", "lucky", "sinh"],
    celebrate: ["confetti", "balloon-party", "marquee", "blush-diary"],
    travel: ["vintage-kraft", "lemon-coast", "koi", "dokchampa"],
    love: ["love-letter", "starlit-pair", "rose-atelier", "seaside-vow"],
  };

  function chooseTheme(theme) {
    state.theme = theme.id;
    if (state.group !== "all") state.group = theme.group;
    syncThemeClass();
    renderThemes();
    renderPreviewBoard();
    renderAnims();
    renderSelects();
    renderParticleChips();
  }

  function renderThemes() {
    const t = I18N[state.lang];
    const current = THEMES.find(th => th.id === state.theme);
    $("selectedTheme").textContent = current.names[state.lang];
    $("themeGroups").replaceChildren();
    for (const [id, label] of Object.entries(t.groups)) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.group = id;
      button.className = "chip" + (id === state.group ? " active" : "");
      button.setAttribute("aria-pressed", String(id === state.group));
      button.textContent = label;
      button.onclick = () => {
        state.group = id;
        renderThemes();
        $("themeGroups").querySelector(".active").focus({ preventScroll: true });
      };
      $("themeGroups").appendChild(button);
    }
    const picks = [...recommended[state.occasion]];
    if (!picks.includes(state.theme)) picks[3] = state.theme;
    $("suggestedThemes").replaceChildren();
    el.themeGrid.replaceChildren();
    function makeButton(th, quick) {
      const btn = document.createElement("button");
      const name = th.names[state.lang];
      btn.type = "button";
      btn.className = (quick ? "swatch" : "theme-card") + (th === current ? " active" : "");
      btn.dataset.theme = th.id;
      btn.setAttribute("aria-pressed", String(th === current));
      btn.setAttribute("aria-label", name);
      btn.title = name;
      const image = portraitScreen.matches && th.portrait ? th.portrait : th.img;
      btn.innerHTML = `<span class="theme-thumb"><img src="${image}" alt="" loading="lazy" /></span>`;
      if (!quick) btn.innerHTML += `<span class="t-name">${escapeHtml(name)}</span><small>${escapeHtml(t.particles[th.particle])}</small>`;
      btn.onclick = () => {
        chooseTheme(th);
        const parent = quick ? $("suggestedThemes") : el.themeGrid;
        parent.querySelector(".active")?.focus({ preventScroll: true });
      };
      return btn;
    }
    for (const id of picks) $("suggestedThemes").appendChild(makeButton(THEMES.find(th => th.id === id), true));
    for (const th of THEMES) {
      if (state.group === "all" || th.group === state.group) el.themeGrid.appendChild(makeButton(th, false));
    }
  }

  $("browseThemes").addEventListener("click", () => {
    state.group = "all";
    renderThemes();
    $("themeDetails").open = true;
    $("themeDetails").scrollIntoView({ block: "start" });
    $("themeDetails").querySelector("summary").focus({ preventScroll: true });
  });

  function playbackSettings() {
    const th = THEMES.find(x => x.id === state.theme);
    return {
      layout: th.layout,
      motion: state.anim === "auto" ? th.motion : state.anim,
      slideMs: ({ fast: 3200, normal: 4800, slow: 6500 })[state.speed] || th.ms,
      activeEffect: activeParticleMode(),
    };
  }

  function renderAnims() {
    const th = THEMES.find(x => x.id === state.theme);
    const recommendedMotion = ANIMS.find(a => a.id === th.motion);
    const name = ANIMS.find(a => a.id === playbackSettings().motion).sub[state.lang];
    $("selectedMotion").textContent = name;
    el.animGrid.innerHTML = "";
    const auto = { id: "auto", name: I18N[state.lang].particles.auto, sub: recommendedMotion.sub };
    [auto, ...ANIMS].forEach((a) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(state.anim === a.id));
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
      btn.textContent = id === "auto" ? label + " · " + t.particles[THEMES.find(th => th.id === state.theme).particle] : label;
      btn.setAttribute("aria-pressed", String(id === state.particle));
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
    const auto = t.particles.auto + " · " + (THEMES.find(th => th.id === state.theme).ms / 1000).toFixed(1) + " s";
    el.speedSelect.innerHTML = Object.entries({ auto, ...t.speeds }).map(([k, v]) => `<option value="${k}"${state.speed === k ? " selected" : ""}>${escapeHtml(v)}</option>`).join("");
  }

  function renderMemoryList() {
    const t = I18N[state.lang];
    el.photoCountPill.textContent = `${showingDemo() ? 0 : state.memories.length} / ${MAX_PHOTOS}`;
    el.galleryHint.textContent = state.importing ? t.importing : showingDemo() ? t.demoHint : t.dropHint;
    $("galleryDetails").hidden = !state.memories.length;
    $("galleryLabel").textContent = (showingDemo() ? t.samples : t.manage) + " · " + state.memories.length;
    $("galleryStrip").innerHTML = state.memories.slice(0, 4).map(m => `<img src="${m.src}" alt="" />`).join("");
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
          <button type="button" class="mini-icon-btn move-up" aria-label="${t.up} ${idx + 1}" ${idx === 0 ? "disabled" : ""}>
            <svg class="icon sm" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"/></svg>
          </button>
          <button type="button" class="mini-icon-btn move-down" aria-label="${t.down} ${idx + 1}" ${idx === state.memories.length - 1 ? "disabled" : ""}>
            <svg class="icon sm" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <button type="button" class="mini-icon-btn danger remove-mem" aria-label="${t.remove} ${idx + 1}">
            <svg class="icon sm" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      `;
      if (m.demoKey) row.addEventListener("input", () => edited.add("samples"));
      row.querySelector(".caption-input").addEventListener("input", (e) => { m.caption = e.target.value; renderPreviewBoard(); });
      row.querySelector(".date-input").addEventListener("input", (e) => { m.date = e.target.value; renderPreviewBoard(); });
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
        removePhotos(idx);
      });
      el.memoryList.appendChild(row);
    });
  }

  function renderPreviewBoard() {
    const occ = OCCASIONS.find((o) => o.id === state.occasion) || OCCASIONS[0];
    el.previewTag.textContent = occ.tag;
    el.playerOccasionTag.textContent = occ.tag;
    el.previewAnimBadge.textContent = THEMES.find(th => th.id === state.theme).names[state.lang];
    el.previewTitle.textContent = state.title.trim() || occ.title[state.lang];
    el.previewTo.textContent = state.to.trim() || "—";

    el.previewPinboard.innerHTML = "";
    const tilts = [-8, 3, -4, 7], ys = [8, -10, 6, -4];
    const size = { fan: 4, letter: 2, cameo: 1, wide: 1, album: 1 }[el.body.dataset.layout];
    state.memories.slice(0, size).forEach((m, i) => {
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
    const previous = I18N[state.lang];
    state.lang = lang;
    const t = I18N[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    document.querySelectorAll("[data-i18n]").forEach((n) => {
      if (t[n.dataset.i18n]) n.textContent = t[n.dataset.i18n];
    });
    if (swapCopy) {
      const occ = OCCASIONS.find((o) => o.id === state.occasion) || OCCASIONS[0];
      syncStoryFields(occ);
      state.memories.forEach(m => {
        if (!m.demoKey) return;
        const [oldDate, oldCaption] = previous.demos[m.demoKey];
        const [date, caption] = t.demos[m.demoKey];
        if (m.date === oldDate) m.date = date;
        if (m.caption === oldCaption) m.caption = caption;
      });
    }
    Music.syncUI();
    renderAllControls();
  }

  // -------------------------------------------------------------------------
  // 10. Full-Screen Story Player (All 6 Distinct Slide Layouts!)
  // -------------------------------------------------------------------------
  function openStoryPlayer() {
    if (state.importing) { showToast(I18N[state.lang].importing); return; }
    if (!state.memories.length) { showToast(I18N[state.lang].toastNeedPhoto); return; }
    syncThemeClass();
    const occ = OCCASIONS.find(o => o.id === state.occasion);
    state.tag = occ.tag;
    state.defaultTitle = occ.title[state.lang];
    Object.assign(state, playbackSettings());
    player.open();
  }

  // -------------------------------------------------------------------------
  // 11. Standalone Offline HTML5 Exporter (.html) with 20 themes & 6 modes!
  // -------------------------------------------------------------------------
  async function exportStandaloneHtml() {
    const t = I18N[state.lang];
    if (state.importing) { showToast(t.importing); return; }
    if (!state.memories.length) { showToast(t.toastNeedPhoto); return; }
    showToast(t.toastExporting, 3500);
    const th = THEMES.find((x) => x.id === state.theme) || THEMES[0];
    const occ = OCCASIONS.find((o) => o.id === state.occasion) || OCCASIONS[0];
    // Snapshot the selection before awaiting any image reads.
    const payload = {
      lang: state.lang,
      theme: state.theme,
      ...playbackSettings(),
      track: state.track,
      tag: occ.tag,
      occasion: state.occasion,
      defaultTitle: occ.title[state.lang],
      title: state.title,
      to: state.to,
      from: state.from,
      closing: state.closing,
      memories: state.memories.map(({ src, date, caption }) => ({ src, date: date || "2026", caption: caption || "" })),

    };
    const card = playerTemplate.cloneNode(true);
    const lightbox = lightboxTemplate.cloneNode(true);
    card.querySelector("#playerDecor").innerHTML = el.playerDecor.innerHTML;
    card.querySelectorAll("[data-i18n]").forEach(n => { n.textContent = t[n.dataset.i18n]; });
    let style;
    try {
      const [bg, portrait, ...photos] = await Promise.all([
        urlToDataUrl(th.img, 1280, 0.8),
        th.portrait ? urlToDataUrl(th.portrait, 1280, 0.8) : null,
        ...payload.memories.map(m => urlToDataUrl(m.src, 1000, 0.8)),
      ]);
      if (location.protocol === "file:") style = window.SUKSAN_PLAYER_CSS;
      else {
        const response = await fetch("styles.css");
        if (!response.ok) throw new Error("Missing stylesheet");
        style = await response.text();
      }
      if (!style) throw new Error("Missing player styles");
      style = style.replace(/url\("assets\/[^"]+"\)/g, "none");
      payload.bg = bg;
      payload.portrait = portrait;
      payload.memories.forEach((m, i) => { m.src = photos[i]; });
    } catch {
      showToast(t.exportError, 5500);
      return;
    }

    const labels = {};
    for (const key of ["cardTo", "cardFrom", "prev", "next", "pause", "resume", "more", "zoomHint",
      "closeBtn", "close", "musicOn", "musicOff", "exportHtml"]) labels[key] = t[key];
    const json = JSON.stringify([payload, { [payload.lang]: labels }]).replace(/</g, "\\u003c");
    const html = `<!DOCTYPE html>
<html lang="${payload.lang}"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(payload.title || payload.defaultTitle)} — SukSan Story</title>
<style>${style}</style></head><body class="theme-${payload.theme} standalone">
${card.outerHTML}${lightbox.outerHTML}
<script>
"use strict";
${escapeHtml.toString()}
${mountPlayer.toString()}
mountPlayer(...${json}, escapeHtml, true).open();
</script></body></html>`;

    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `suksan-${occ.id}-story.html`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    showToast(t.toastExported, 5000);
  }

  // -------------------------------------------------------------------------
  // 12. Events & Init
  // -------------------------------------------------------------------------
  document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => applyI18n(b.dataset.lang, true)));
  document.querySelectorAll(".mobile-tab").forEach((tab) => tab.addEventListener("click", () => {
    if (tab.classList.contains("active")) return;
    document.querySelectorAll(".mobile-tab").forEach((x) => x.classList.remove("active"));
    const studio = document.querySelector(".studio");
    if (tab.dataset.tab === "board") state.editScroll = studio.scrollTop;
    tab.classList.add("active");
    document.querySelectorAll(".mobile-tab").forEach(x => x.setAttribute("aria-pressed", String(x === tab)));
    el.body.classList.toggle("mobile-show-board", tab.dataset.tab === "board");
    studio.scrollTop = tab.dataset.tab === "edit" ? state.editScroll || 0 : 0;
  }));

  portraitScreen.addEventListener("change", () => { syncThemeClass(); renderThemes(); });
  el.galleryDropzone.addEventListener("click", () => {
    if (!state.importing) el.galleryInput.click();
  });
  el.galleryDropzone.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); el.galleryDropzone.click(); }
  });
  el.galleryInput.addEventListener("change", (e) => { handleFiles(e.target.files); el.galleryInput.value = ""; });
  ["dragenter", "dragover"].forEach((ev) => el.galleryDropzone.addEventListener(ev, (e) => { e.preventDefault(); el.galleryDropzone.classList.add("dragover"); }));
  ["dragleave", "drop"].forEach((ev) => el.galleryDropzone.addEventListener(ev, (e) => { e.preventDefault(); el.galleryDropzone.classList.remove("dragover"); }));
  el.galleryDropzone.addEventListener("drop", (e) => handleFiles(e.dataTransfer?.files));

  el.loadDemoBtn.addEventListener("click", () => {
    if (state.memories.length && (!showingDemo() || edited.has("samples")) && !window.confirm(I18N[state.lang].confirmDemo)) return;
    el.toast.classList.add("hidden");
    edited.delete("samples");
    state.memories = demoMemories(state.occasion, state.lang);
    $("galleryDetails").open = false;
    renderMemoryList(); renderPreviewBoard();
  });
  el.clearPhotosBtn.addEventListener("click", () => {
    if (!state.memories.length || ((!showingDemo() || edited.has("samples")) && !window.confirm(I18N[state.lang].confirmClear))) return;
    removePhotos();
  });

  for (const [input, key] of [[el.inputStoryTitle, "title"], [el.inputTo, "to"], [el.inputFrom, "from"], [el.inputClosing, "closing"]]) {
    input.addEventListener("input", () => {
      edited.add(key);
      state[key] = input.value;
      if (key === "title" || key === "to") renderPreviewBoard();
    });
  }

  el.musicSelect.addEventListener("change", () => { edited.add("track"); state.track = el.musicSelect.value; Music.restartIfPlaying(); });
  el.speedSelect.addEventListener("change", () => { state.speed = el.speedSelect.value; });

  el.musicBtn.addEventListener("click", () => Music.toggle());


  $("mobilePlayBtn").addEventListener("click", openStoryPlayer);
  $("mobileSaveBtn").addEventListener("click", exportStandaloneHtml);
  $("boardExportBtn").addEventListener("click", exportStandaloneHtml);

  el.createStoryTopBtn.addEventListener("click", openStoryPlayer);
  el.createStoryBtn.addEventListener("click", openStoryPlayer);
  el.stagePlayBtn.addEventListener("click", openStoryPlayer);
  el.exportHtmlBtn.addEventListener("click", exportStandaloneHtml);
  el.playerExportBtn.addEventListener("click", exportStandaloneHtml);

  window.addEventListener("beforeunload", e => {
    if ([...edited].some(k => k !== "track") || (state.memories.length && !showingDemo())) {
      e.preventDefault();
      e.returnValue = true;
    }
  });
  el.inputStoryTitle.value = state.title;
  el.inputTo.value = state.to;
  el.inputFrom.value = state.from;
  el.inputClosing.value = state.closing;
  syncThemeClass();
  applyI18n("th", false);
})();
