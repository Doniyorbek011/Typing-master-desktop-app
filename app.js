/**
 * TYPING MASTER - 2-LINE STRICT WINDOW TOUCH-TYPING ENGINE
 * Vanilla JavaScript - Zero Latency Touch-Typing Core
 * Uzbek Localization (O'zbek tili) with Multi-Tab Nav & Local Offline Leaderboard
 * Offline Desktop (.exe) & Optional Firebase Cloud Sync Ready
 */

(function () {
  'use strict';

  // 45 Structured Lessons Curriculum (TypingClub 3-Step Pedagogical Method - Uzbek Localized)
  const LESSONS_DATA = [
    {
      id: "1",
      category: "1-bo'lim: F va J (Asosiy tugmalar)",
      title: "Tugmalar bilan tanishuv (F va J)",
      desc: "Ko'rsatkich barmoqlar uchun F va J asosiy tugmalari bilan bosqichma-bosqich tanishuv.",
      targetKeys: ["F", "J", "Space"],
      text: "f f f f j j j j f f j j f j f j fff jjj fff jjj f f j j f j f j"
    },
    {
      id: "2",
      category: "1-bo'lim: F va J (Asosiy tugmalar)",
      title: "Tugma juftliklari va mashqlar (F va J)",
      desc: "F va J tugmalarini ritmik juftliklar va almashinuvchi andozalarda birlashtirish.",
      targetKeys: ["F", "J", "Space"],
      text: "fj jf ffj jjf fjj jff fj fj jf jf ff jj ff jj fjf jfj ffjj jjff fj jf"
    },
    {
      id: "3",
      category: "1-bo'lim: F va J (Asosiy tugmalar)",
      title: "Mustahkamlash va tezlik mashqi (F va J)",
      desc: "Ko'rsatkich barmoqlar va bo'sh joy (probel) ritmini to'liq o'zlashtirish.",
      targetKeys: ["F", "J", "Space"],
      text: "f j fj jf ff jj fjf jfj fff jjj fj jf fjfj jfjf ffjj jjff f j f j fj jf ff jj"
    },
    {
      id: "4",
      category: "2-bo'lim: D va K (O'rta barmoqlar)",
      title: "Tugmalar bilan tanishuv (D va K)",
      desc: "O'rta barmoqlar uchun D va K asosiy tugmalari bilan bosqichma-bosqich tanishuv.",
      targetKeys: ["D", "K", "Space"],
      text: "d d d d k k k k d d k k d k d k ddd kkk ddd kkk d d k k d k d k"
    },
    {
      id: "5",
      category: "2-bo'lim: D va K (O'rta barmoqlar)",
      title: "Tugma juftliklari va mashqlar (D va K)",
      desc: "D va K tugmalarini ritmik juftliklar va ketma-ketliklarda mashq qilish.",
      targetKeys: ["D", "K", "Space"],
      text: "dk kd ddk kkd dkk kdd dk dk kd kd dd kk dd kk dkd kdk ddkk kkdd dk kd"
    },
    {
      id: "6",
      category: "2-bo'lim: D va K (O'rta barmoqlar)",
      title: "To'liq birlashtirish (D, K, F, J)",
      desc: "D va K tugmalarini avval o'rganilgan F va J tugmalari bilan birlashtirish.",
      targetKeys: ["D", "K", "F", "J", "Space"],
      text: "fj dk fjdk kdfj fd jk df kj fdkj jdfk ffdk jjkd dffk kjjf dfjk jkdf dkfj fkd jdf"
    },
    {
      id: "7",
      category: "3-bo'lim: S va L (Nomsiz barmoqlar)",
      title: "Tugmalar bilan tanishuv (S va L)",
      desc: "Nomsiz barmoqlar uchun S va L asosiy tugmalari bilan tanishuv.",
      targetKeys: ["S", "L", "Space"],
      text: "s s s s l l l l s s l l s l s l sss lll sss lll s s l l s l s l"
    },
    {
      id: "8",
      category: "3-bo'lim: S va L (Nomsiz barmoqlar)",
      title: "Tugma juftliklari va mashqlar (S va L)",
      desc: "S va L tugmalarini ritmik juftliklar va uchliklarda mustahkamlash.",
      targetKeys: ["S", "L", "Space"],
      text: "sl ls ssl lls sll lss sl sl ls ls ss ll ss ll sls lsl ssll llss sl ls"
    },
    {
      id: "9",
      category: "3-bo'lim: S va L (Nomsiz barmoqlar)",
      title: "To'liq birlashtirish (S, L, D, K, F, J)",
      desc: "S va L tugmalarini F, J, D va K tugmalari bilan to'liq birlashtirish.",
      targetKeys: ["S", "L", "D", "K", "F", "J", "Space"],
      text: "sl dk fj sldk lkdf skld lsjf dslk jfsl sdk lkj jkl fds fs jl sf lj sldk fjlk lksd jkfs"
    },
    {
      id: "10",
      category: "4-bo'lim: A va Nuqtali vergul (;)",
      title: "Tugmalar bilan tanishuv (A va ;)",
      desc: "Jimjiloq barmoqlar uchun A va ; tugmalari bilan tanishuv.",
      targetKeys: ["A", ";", "Space"],
      text: "a a a a ; ; ; ; a a ; ; a ; a ; aaa ;;; aaa ;;; a a ; ; a ; a ;"
    },
    {
      id: "11",
      category: "4-bo'lim: A va Nuqtali vergul (;)",
      title: "Tugma juftliklari va mashqlar (A va ;)",
      desc: "A va ; tugmalarini ritmik juftliklar va almashinuvchi andozalarda mashq qilish.",
      targetKeys: ["A", ";", "Space"],
      text: "a; ;a aa; ;;a a;; ;aa a; a; ;a ;a aa ;; aa ;; a;a ;a; aa;; ;;aa a; ;a"
    },
    {
      id: "12",
      category: "4-bo'lim: A va Nuqtali vergul (;)",
      title: "Asosiy qatorni to'liq o'zlashtirish",
      desc: "To'liq asosiy qator: A, S, D, F, J, K, L va ; tugmalarini mukammal o'zlashtirish.",
      targetKeys: ["A", ";", "S", "L", "D", "K", "F", "J", "Space"],
      text: "asdf jkl; ;lkj fdsa a; sl dk fj fall flask salad glad flash ask dad lad all fad alas alfalfa"
    },
    {
      id: "13",
      category: "5-bo'lim: G va H (Ko'rsatkich barmoq harakati)",
      title: "Tugmalar bilan tanishuv (G va H)",
      desc: "Ko'rsatkich barmoqlarni ichkariga cho'zish orqali G va H tugmalarini o'rganish.",
      targetKeys: ["G", "H", "Space"],
      text: "g g g g h h h h g g h h g h g h ggg hhh ggg hhh g g h h g h g h"
    },
    {
      id: "14",
      category: "5-bo'lim: G va H (Ko'rsatkich barmoq harakati)",
      title: "Tugma juftliklari va mashqlar (G va H)",
      desc: "G va H tugmalarini F va J bilan birga ritmik ketma-ketliklarda mashq qilish.",
      targetKeys: ["G", "H", "F", "J", "Space"],
      text: "gh hg ggh hhg ghh hgg gh gh hg hg fgf jhj fgf jhj ghfg hjgh gh hg gh hg"
    },
    {
      id: "15",
      category: "5-bo'lim: G va H (Ko'rsatkich barmoq harakati)",
      title: "G va H bilan asosiy qator mahorati",
      desc: "G va H tugmalarini butun asosiy qator bilan haqiqiy so'zlar orqali mustahkamlash.",
      targetKeys: ["G", "H", "A", "S", "D", "F", "J", "K", "L", ";"],
      text: "flag glad half shall dash gas had fag flash glass hash hall glad flag dash half gas had hash"
    },
    {
      id: "16",
      category: "6-bo'lim: E va I (Yuqori qator o'rta barmoqlar)",
      title: "Tugmalar bilan tanishuv (E va I)",
      desc: "O'rta barmoqlarni yuqoriga cho'zish orqali E va I tugmalari bilan tanishuv.",
      targetKeys: ["E", "I", "Space"],
      text: "e e e e i i i i e e i i e i e i eee iii eee iii e e i i e i e i"
    },
    {
      id: "17",
      category: "6-bo'lim: E va I (Yuqori qator o'rta barmoqlar)",
      title: "Tugma juftliklari va mashqlar (E va I)",
      desc: "D-E-D va K-I-K vertikal harakatlarini ritmik andozalarda mashq qilish.",
      targetKeys: ["E", "I", "D", "K", "Space"],
      text: "ei ie eei iie eii iee ei ei ie ie ded kik ded kik de ki ed ik diedike deie kied"
    },
    {
      id: "18",
      category: "6-bo'lim: E va I (Yuqori qator o'rta barmoqlar)",
      title: "To'liq birlashtirish (E, I va Asosiy qator)",
      desc: "E va I tugmalarini barcha asosiy qator harflari bilan so'zlarda qo'llash.",
      targetKeys: ["E", "I", "Asosiy qator"],
      text: "feed feel side hide fake like life file fail sail safe hike ride dial fill idea silk lake leaf"
    },
    {
      id: "19",
      category: "7-bo'lim: R va U (Yuqori qator ko'rsatkich barmoqlar)",
      title: "Tugmalar bilan tanishuv (R va U)",
      desc: "Ko'rsatkich barmoqlarni yuqoriga cho'zish orqali R va U tugmalarini o'rganish.",
      targetKeys: ["R", "U", "Space"],
      text: "r r r r u u u u r r u u r u r u rrr uuu rrr uuu r r u u r u r u"
    },
    {
      id: "20",
      category: "7-bo'lim: R va U (Yuqori qator ko'rsatkich barmoqlar)",
      title: "Tugma juftliklari va mashqlar (R va U)",
      desc: "F-R-F va J-U-J harakatlarini ritmik andozalarda mashq qilish.",
      targetKeys: ["R", "U", "F", "J", "Space"],
      text: "ru ur rru uur ruu urr ru ru ur ur frf juj frf juj fr ju rf uj fruj ujfr ru ur"
    },
    {
      id: "21",
      category: "7-bo'lim: R va U (Yuqori qator ko'rsatkich barmoqlar)",
      title: "To'liq birlashtirish (R, U va O'rganilgan tugmalar)",
      desc: "R va U tugmalarini so'zlarda ravon qo'llash.",
      targetKeys: ["R", "U", "E", "I", "Asosiy qator"],
      text: "rust rule urge drum surf pure fur rail lure sure user cure real fire ruler guard fruit guide"
    },
    {
      id: "22",
      category: "8-bo'lim: W va O (Yuqori qator nomsiz barmoqlar)",
      title: "Tugmalar bilan tanishuv (W va O)",
      desc: "Nomsiz barmoqlarni yuqoriga ko'tarish orqali W va O tugmalari bilan tanishuv.",
      targetKeys: ["W", "O", "Space"],
      text: "w w w w o o o o w w o o w o w o www ooo www ooo w w o o w o w o"
    },
    {
      id: "23",
      category: "8-bo'lim: W va O (Yuqori qator nomsiz barmoqlar)",
      title: "Tugma juftliklari va mashqlar (W va O)",
      desc: "S-W-S va L-O-L harakatlarini ritmik juftliklarda mashq qilish.",
      targetKeys: ["W", "O", "S", "L", "Space"],
      text: "wo ow wwo oow woo oww wo wo ow ow sws lol sws lol sw lo ws ol swol olws wo ow"
    },
    {
      id: "24",
      category: "8-bo'lim: W va O (Yuqori qator nomsiz barmoqlar)",
      title: "To'liq birlashtirish (W, O va O'rganilgan tugmalar)",
      desc: "W, O va avval o'rganilgan harflarni boy so'z boyligida qo'llash.",
      targetKeys: ["W", "O", "Yuqori qator", "Asosiy qator"],
      text: "slow wolf flow solo word lord wood work show grow flow blow wide road goal world sword allow"
    },
    {
      id: "25",
      category: "9-bo'lim: Q va P (Yuqori qator jimjiloqlar)",
      title: "Tugmalar bilan tanishuv (Q, P, T, Y)",
      desc: "Yuqori qator jimjiloqlar (Q, P) va ko'rsatkich barmoqlar (T, Y) bilan tanishuv.",
      targetKeys: ["Q", "P", "T", "Y", "Space"],
      text: "q q q q p p p p t t t t y y y y q p t y q p t y qqq ppp ttt yyy q p t y"
    },
    {
      id: "26",
      category: "9-bo'lim: Q va P (Yuqori qator jimjiloqlar)",
      title: "Tugma juftliklari va mashqlar (Q, P, T, Y)",
      desc: "Q-A-;, P-;, F-T-F va J-Y-J ritmik andozalarini mashq qilish.",
      targetKeys: ["Q", "P", "T", "Y", "A", ";", "F", "J"],
      text: "qp ty pq yt qa; p; ftf jyj qpty ytpq qp ty qt py ftf jyj qa; p; qp ty"
    },
    {
      id: "27",
      category: "9-bo'lim: Q va P (Yuqori qator jimjiloqlar)",
      title: "Yuqori qatorni to'liq o'zlashtirish",
      desc: "Barcha yuqori va asosiy qator harflari yordamida tezkor yozish.",
      targetKeys: ["Yuqori qator", "Asosiy qator"],
      text: "quick type party query puppy quote pretty quiet yellow poetry quality output prototype today reply"
    },
    {
      id: "28",
      category: "10-bo'lim: V va M (Pastki qator ko'rsatkich barmoqlar)",
      title: "Tugmalar bilan tanishuv (V va M)",
      desc: "Ko'rsatkich barmoqlarni pastga yo'naltirib V va M tugmalarini o'rganish.",
      targetKeys: ["V", "M", "Space"],
      text: "v v v v m m m m v v m m v m v m vvv mmm vvv mmm v v m m v m v m"
    },
    {
      id: "29",
      category: "10-bo'lim: V va M (Pastki qator ko'rsatkich barmoqlar)",
      title: "Tugma juftliklari va mashqlar (V va M)",
      desc: "F-V-F va J-M-J pastga harakatlarini ritmik ketma-ketlikda mashq qilish.",
      targetKeys: ["V", "M", "F", "J", "Space"],
      text: "vm mv vvm mmv vmm mvv vm vm mv mv fvf jmj fvf jmj fv jm vf mj fvmj jmvf vm mv"
    },
    {
      id: "30",
      category: "10-bo'lim: V va M (Pastki qator ko'rsatkich barmoqlar)",
      title: "To'liq birlashtirish (V, M va O'rganilgan tugmalar)",
      desc: "V va M harflarini barcha o'rganilgan harflar bilan so'zlarda qo'llash.",
      targetKeys: ["V", "M", "Harflar"],
      text: "view move beam vain mind menu norm volume live make time warm solve motive frame remove visual"
    },
    {
      id: "31",
      category: "11-bo'lim: B va N (Pastki qator ichki harakatlar)",
      title: "Tugmalar bilan tanishuv (B va N)",
      desc: "Ko'rsatkich barmoqlarni pastga va ichkariga yo'naltirib B va N tugmalarini o'rganish.",
      targetKeys: ["B", "N", "Space"],
      text: "b b b b n n n n b b n n b n b n bbb nnn bbb nnn b b n n b n b n"
    },
    {
      id: "32",
      category: "11-bo'lim: B va N (Pastki qator ichki harakatlar)",
      title: "Tugma juftliklari va mashqlar (B va N)",
      desc: "F-B-F va J-N-J harakatlarini juftliklarda mustahkamlash.",
      targetKeys: ["B", "N", "F", "J", "Space"],
      text: "bn nb bbn nnb bnn nbb bn bn nb nb fbf jnj fbf jnj fb jn bf nj fbnj jnbf bn nb"
    },
    {
      id: "33",
      category: "11-bo'lim: B va N (Pastki qator ichki harakatlar)",
      title: "To'liq birlashtirish (B, N va O'rganilgan tugmalar)",
      desc: "B va N harflarini to'liq so'zlar va gaplarda ravon qo'llash.",
      targetKeys: ["B", "N", "Harflar"],
      text: "bone name vine bank barn burn noun bean blend banner brown bring brain number begin balance"
    },
    {
      id: "34",
      category: "12-bo'lim: Pastki qator va Tinish belgilari (C, X, Z, ., /)",
      title: "Tugmalar bilan tanishuv (C, X, Z, ., /)",
      desc: "O'rta, nomsiz va jimjiloq barmoqlar uchun pastki qator harflari va tinish belgilari.",
      targetKeys: ["C", "X", "Z", ",", ".", "/"],
      text: "c c c c x x x x z z z z , , . . / / c x z , . / c x z , . / ccc xxx zzz ... ///"
    },
    {
      id: "35",
      category: "12-bo'lim: Pastki qator va Tinish belgilari (C, X, Z, ., /)",
      title: "Tugma juftliklari va mashqlar (C, X, Z, ., /)",
      desc: "D-C-D, S-X-S, A-Z-A, K-,, L-., ;-;-/ harakatlarini mashq qilish.",
      targetKeys: ["C", "X", "Z", ",", ".", "/"],
      text: "cx xz z, ,. ./ dcd sxs aza k,k l.l ;/; cx xz z. ./ cxz ,./ dcd sxs aza k,k l.l"
    },
    {
      id: "36",
      category: "12-bo'lim: Pastki qator va Tinish belgilari (C, X, Z, ., /)",
      title: "To'liq alifbo va tinish belgilari integratsiyasi",
      desc: "Butun alifbo, vergul va nuqta qatnashgan to'liq gaplar.",
      targetKeys: ["Alifbo", ",", ".", "/"],
      text: "calm, exit, zero. zinc zone, exact axis, clan mix. box, zinc, cold, cool, zeal. text. quick reflex."
    },
    {
      id: "37",
      category: "13-bo'lim: Shift va Katta harflar",
      title: "Shift tugmasi bilan tanishuv",
      desc: "Qarama-qarshi Shift texnikasi: chap qo'l harflari uchun o'ng Shift, o'ng qo'l harflari uchun chap Shift.",
      targetKeys: ["Shift", "A-Z"],
      text: "F J D K S L A G H E I R U W O Q P T Y V M B N C X Z F J D K S L A"
    },
    {
      id: "38",
      category: "13-bo'lim: Shift va Katta harflar",
      title: "Bosh harfli so'zlar va ismlar",
      desc: "Katta harf bilan yoziladigan ismlar, joy nomlari va qisqartmalarni yozish.",
      targetKeys: ["Shift", "Bosh harflar"],
      text: "Dan Kim Sam Leo Ana Eve Ian Roy Tom Bob Dan Kim Sam Leo Ana Eve Ian Roy Tom Bob USA NASA HTML CSS"
    },
    {
      id: "39",
      category: "13-bo'lim: Shift va Katta harflar",
      title: "Katta harfli gaplar va ravonlik",
      desc: "Katta harflar va tinish belgilari bilan to'liq gaplarni mashq qilish.",
      targetKeys: ["Shift", "Gaplar"],
      text: "The Quick Brown Fox Jumps Over The Lazy Dog. Alice And Bob Went To Paris And Tokyo In Summer."
    },
    {
      id: "40",
      category: "14-bo'lim: Raqamlar qatori va Belgilar",
      title: "Raqamlar qatori bilan tanishuv",
      desc: "Raqamlar qatoriga aniq barmoq harakatlari bilan chiqish.",
      targetKeys: ["0-9", "Space"],
      text: "1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 11 22 33 44 55 66 77 88 99 00 123 456 789 0"
    },
    {
      id: "41",
      category: "14-bo'lim: Raqamlar qatori va Belgilar",
      title: "Raqamli andozalar va guruhlar",
      desc: "Yillar, kodlar, vaqt va foiz ko'rinishidagi raqamli guruhlarni yozish.",
      targetKeys: ["0-9", "%", "$"],
      text: "2024 1984 365 24 7 100% $42 8080 3000 5173 999 1000 404 200 500 102 304 506 708 901"
    },
    {
      id: "42",
      category: "14-bo'lim: Raqamlar qatori va Belgilar",
      title: "Raqamlar va matn integratsiyasi",
      desc: "Raqamlar va matnli jumlalarni birgalikda uzluksiz yozish.",
      targetKeys: ["Raqamlar", "Matn"],
      text: "Flight 704 departs at 10:45 on gate 12. Total cost was $350 for 2 tickets, saving 15% overall."
    },
    {
      id: "43",
      category: "15-bo'lim: Tezlik, Oqim va Dasturlash kodi",
      title: "Minimalist matn ritmi",
      desc: "Erkin, xotirjam va barqaror ritm bilan tezyozish texnikasini shakllantirish.",
      targetKeys: ["Matn", "Ritm"],
      text: "Simplicity is about subtracting the obvious and adding the meaningful. Focus on steady rhythm."
    },
    {
      id: "44",
      category: "15-bo'lim: Tezlik, Oqim va Dasturlash kodi",
      title: "Barqaror tezlik va erkin yozish",
      desc: "Klaviatura geometriyasini to'liq his qilgan holda yuqori tezlikka erishish.",
      targetKeys: ["Matn", "Tezlik"],
      text: "Touch typing is not about looking at individual keys, but feeling the spatial geometry of the board. Smooth is fast."
    },
    {
      id: "45",
      category: "15-bo'lim: Tezlik, Oqim va Dasturlash kodi",
      title: "Dasturchi kodi sintaksisi",
      desc: "Dasturlash belgilari, jingalak qavslar va shartli operatorlarni tezkor terish.",
      targetKeys: ["Kod", "{", "}", ";"],
      text: "const speed = calculateWPM(keystrokes, elapsedSeconds); if (accuracy >= 98 && speed > 60) { unlockNextLevel(); }"
    }
  ];

  // Speed Test Paragraphs (Uzbek)
  const SPEED_TEST_TEXTS = [
    "Tez yozish san'ati har bir inson uchun zamonaviy dunyoda katta vaqt tejash imkoniyatini beradi. Kompyuter klaviaturasida barcha o'nta barmoq bilan erkin va qarashsiz yozish orqali fikrlaringizni bir zumda ekranga tushirishingiz mumkin.",
    "O'zbekiston axborot texnologiyalari va raqamli iqtisodiyot sohasida jadal rivojlanmoqda. Dasturlash, ma'lumotlar tahlili va matnlar bilan ishlashda yuqori aniqlik va tezyozish mahorati eng muhim asosiy ko'nikmalardan biridir.",
    "Klaviatura asosiy qatori bo'lgan F va J tugmalaridagi maxsus bo'rtmalar qo'llaringizni to'g'ri joylashtirishga yordam beradi. Har bir barmoq o'ziga biriktirilgan hududdagi tugmalarni boshqaradi va barmoq xotirasini shakllantiradi."
  ];

  // Finger Mapping (Uzbek Localized)
  const FINGER_MAP = {
    // Left Hand
    '`': { code: 'lp', name: 'Chap jimjiloq', hand: 'left' }, '~': { code: 'lp', name: 'Chap jimjiloq', hand: 'left' },
    '1': { code: 'lp', name: 'Chap jimjiloq', hand: 'left' }, '!': { code: 'lp', name: 'Chap jimjiloq', hand: 'left' },
    'q': { code: 'lp', name: 'Chap jimjiloq', hand: 'left' }, 'Q': { code: 'lp', name: 'Chap jimjiloq', hand: 'left' },
    'a': { code: 'lp', name: 'Chap jimjiloq', hand: 'left' }, 'A': { code: 'lp', name: 'Chap jimjiloq', hand: 'left' },
    'z': { code: 'lp', name: 'Chap jimjiloq', hand: 'left' }, 'Z': { code: 'lp', name: 'Chap jimjiloq', hand: 'left' },

    '2': { code: 'lr', name: 'Chap nomda bo\'lmagan barmoq', hand: 'left' }, '@': { code: 'lr', name: 'Chap nomda bo\'lmagan barmoq', hand: 'left' },
    'w': { code: 'lr', name: 'Chap nomda bo\'lmagan barmoq', hand: 'left' }, 'W': { code: 'lr', name: 'Chap nomda bo\'lmagan barmoq', hand: 'left' },
    's': { code: 'lr', name: 'Chap nomda bo\'lmagan barmoq', hand: 'left' }, 'S': { code: 'lr', name: 'Chap nomda bo\'lmagan barmoq', hand: 'left' },
    'x': { code: 'lr', name: 'Chap nomda bo\'lmagan barmoq', hand: 'left' }, 'X': { code: 'lr', name: 'Chap nomda bo\'lmagan barmoq', hand: 'left' },

    '3': { code: 'lm', name: 'Chap o\'rta barmoq', hand: 'left' }, '#': { code: 'lm', name: 'Chap o\'rta barmoq', hand: 'left' },
    'e': { code: 'lm', name: 'Chap o\'rta barmoq', hand: 'left' }, 'E': { code: 'lm', name: 'Chap o\'rta barmoq', hand: 'left' },
    'd': { code: 'lm', name: 'Chap o\'rta barmoq', hand: 'left' }, 'D': { code: 'lm', name: 'Chap o\'rta barmoq', hand: 'left' },
    'c': { code: 'lm', name: 'Chap o\'rta barmoq', hand: 'left' }, 'C': { code: 'lm', name: 'Chap o\'rta barmoq', hand: 'left' },

    '4': { code: 'li', name: 'Chap ko\'rsatkich barmoq', hand: 'left' }, '$': { code: 'li', name: 'Chap ko\'rsatkich barmoq', hand: 'left' },
    '5': { code: 'li', name: 'Chap ko\'rsatkich barmoq', hand: 'left' }, '%': { code: 'li', name: 'Chap ko\'rsatkich barmoq', hand: 'left' },
    'r': { code: 'li', name: 'Chap ko\'rsatkich barmoq', hand: 'left' }, 'R': { code: 'li', name: 'Chap ko\'rsatkich barmoq', hand: 'left' },
    't': { code: 'li', name: 'Chap ko\'rsatkich barmoq', hand: 'left' }, 'T': { code: 'li', name: 'Chap ko\'rsatkich barmoq', hand: 'left' },
    'f': { code: 'li', name: 'Chap ko\'rsatkich barmoq', hand: 'left' }, 'F': { code: 'li', name: 'Chap ko\'rsatkich barmoq', hand: 'left' },
    'g': { code: 'li', name: 'Chap ko\'rsatkich barmoq', hand: 'left' }, 'G': { code: 'li', name: 'Chap ko\'rsatkich barmoq', hand: 'left' },
    'v': { code: 'li', name: 'Chap ko\'rsatkich barmoq', hand: 'left' }, 'V': { code: 'li', name: 'Chap ko\'rsatkich barmoq', hand: 'left' },
    'b': { code: 'li', name: 'Chap ko\'rsatkich barmoq', hand: 'left' }, 'B': { code: 'li', name: 'Chap ko\'rsatkich barmoq', hand: 'left' },

    // Thumbs (Space)
    ' ': { code: 'th', name: 'Bosh barmoq', hand: 'thumb' },

    // Right Hand
    '6': { code: 'ri', name: 'O\'ng ko\'rsatkich barmoq', hand: 'right' }, '^': { code: 'ri', name: 'O\'ng ko\'rsatkich barmoq', hand: 'right' },
    '7': { code: 'ri', name: 'O\'ng ko\'rsatkich barmoq', hand: 'right' }, '&': { code: 'ri', name: 'O\'ng ko\'rsatkich barmoq', hand: 'right' },
    'y': { code: 'ri', name: 'O\'ng ko\'rsatkich barmoq', hand: 'right' }, 'Y': { code: 'ri', name: 'O\'ng ko\'rsatkich barmoq', hand: 'right' },
    'u': { code: 'ri', name: 'O\'ng ko\'rsatkich barmoq', hand: 'right' }, 'U': { code: 'ri', name: 'O\'ng ko\'rsatkich barmoq', hand: 'right' },
    'h': { code: 'ri', name: 'O\'ng ko\'rsatkich barmoq', hand: 'right' }, 'H': { code: 'ri', name: 'O\'ng ko\'rsatkich barmoq', hand: 'right' },
    'j': { code: 'ri', name: 'O\'ng ko\'rsatkich barmoq', hand: 'right' }, 'J': { code: 'ri', name: 'O\'ng ko\'rsatkich barmoq', hand: 'right' },
    'n': { code: 'ri', name: 'O\'ng ko\'rsatkich barmoq', hand: 'right' }, 'N': { code: 'ri', name: 'O\'ng ko\'rsatkich barmoq', hand: 'right' },
    'm': { code: 'ri', name: 'O\'ng ko\'rsatkich barmoq', hand: 'right' }, 'M': { code: 'ri', name: 'O\'ng ko\'rsatkich barmoq', hand: 'right' },

    '8': { code: 'rm', name: 'O\'ng o\'rta barmoq', hand: 'right' }, '*': { code: 'rm', name: 'O\'ng o\'rta barmoq', hand: 'right' },
    'i': { code: 'rm', name: 'O\'ng o\'rta barmoq', hand: 'right' }, 'I': { code: 'rm', name: 'O\'ng o\'rta barmoq', hand: 'right' },
    'k': { code: 'rm', name: 'O\'ng o\'rta barmoq', hand: 'right' }, 'K': { code: 'rm', name: 'O\'ng o\'rta barmoq', hand: 'right' },
    ',': { code: 'rm', name: 'O\'ng o\'rta barmoq', hand: 'right' }, '<': { code: 'rm', name: 'O\'ng o\'rta barmoq', hand: 'right' },

    '9': { code: 'rr', name: 'O\'ng nomda bo\'lmagan barmoq', hand: 'right' }, '(': { code: 'rr', name: 'O\'ng nomda bo\'lmagan barmoq', hand: 'right' },
    'o': { code: 'rr', name: 'O\'ng nomda bo\'lmagan barmoq', hand: 'right' }, 'O': { code: 'rr', name: 'O\'ng nomda bo\'lmagan barmoq', hand: 'right' },
    'l': { code: 'rr', name: 'O\'ng nomda bo\'lmagan barmoq', hand: 'right' }, 'L': { code: 'rr', name: 'O\'ng nomda bo\'lmagan barmoq', hand: 'right' },
    '.': { code: 'rr', name: 'O\'ng nomda bo\'lmagan barmoq', hand: 'right' }, '>': { code: 'rr', name: 'O\'ng nomda bo\'lmagan barmoq', hand: 'right' },

    '0': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' }, ')': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' },
    '-': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' }, '_': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' },
    '=': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' }, '+': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' },
    'p': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' }, 'P': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' },
    '[': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' }, '{': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' },
    ']': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' }, '}': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' },
    '\\': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' }, '|': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' },
    ';': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' }, ':': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' },
    '\'': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' }, '"': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' },
    '/': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' }, '?': { code: 'rp', name: 'O\'ng jimjiloq', hand: 'right' }
  };

  // Color Zone Visual Configuration (Uzbek Localized)
  const FINGER_ZONE_CONFIG = {
    'lp': { color: '#ec4899', glow: 'rgba(236, 72, 153, 0.85)', handIcon: '👈', name: 'Chap jimjiloq' },
    'lr': { color: '#f97316', glow: 'rgba(249, 115, 22, 0.85)', handIcon: '👈', name: 'Chap nomda bo\'lmagan barmoq' },
    'lm': { color: '#10b981', glow: 'rgba(16, 185, 129, 0.85)', handIcon: '👈', name: 'Chap o\'rta barmoq' },
    'li': { color: '#06b6d4', glow: 'rgba(6, 182, 212, 0.85)', handIcon: '👈', name: 'Chap ko\'rsatkich barmoq' },
    'th': { color: '#a855f7', glow: 'rgba(168, 85, 247, 0.85)', handIcon: '🖐️', name: 'Bosh barmoq' },
    'ri': { color: '#3b82f6', glow: 'rgba(59, 130, 246, 0.85)', handIcon: '👉', name: 'O\'ng ko\'rsatkich barmoq' },
    'rm': { color: '#10b981', glow: 'rgba(16, 185, 129, 0.85)', handIcon: '👉', name: 'O\'ng o\'rta barmoq' },
    'rr': { color: '#f97316', glow: 'rgba(249, 115, 22, 0.85)', handIcon: '👉', name: 'O\'ng nomda bo\'lmagan barmoq' },
    'rp': { color: '#ec4899', glow: 'rgba(236, 72, 153, 0.85)', handIcon: '👉', name: 'O\'ng jimjiloq' }
  };

  // Avatar Characters definition
  const AVATAR_CHARACTERS = {
    '🦊': { name: 'Chaqqon Tulki', quote: "Salom! Men chaqqon tulkiman, birga tezyozishni o'rganamiz!" },
    '🤖': { name: 'Kiber Bot', quote: "0 xato bilan 100 WPM tezlikka erishamiz!" },
    '🚀': { name: 'Fazo Sayyohi', quote: "Cheksiz kosmik tezlik sari birga uchamiz!" },
    '🦉': { name: 'Dono Boyqush', quote: "Diqqat va sabr bilan har qanday tugmani o'zlashtiramiz!" },
    '🐯': { name: 'Jasur Yo\'lbars', quote: "Hech qachon taslim bo'lmang, oldinga intiling!" },
    '⚡': { name: 'Yashin Bot', quote: "Yashindek tez va aniq zarbalar beramiz!" }
  };

  /* ==========================================================================
     OFFLINE LOCAL MULTI-USER & LEADERBOARD STORAGE ENGINE
     ========================================================================== */
  const LocalDb = {
    USERS_KEY: 'typing_master_users_db',
    CURRENT_USER_KEY: 'typing_master_current_user_id',
    LEADERBOARD_KEY: 'typing_master_local_leaderboard',
    PROGRESS_KEY: 'typing_master_progress',

    DEFAULT_BOTS: [
      { id: 'bot_kiber', name: "Kiber Bot", avatar: "🤖", skill: "Tajribali", wpm: 65, isBot: true },
      { id: 'bot_fazo', name: "Fazo Sayyohi", avatar: "🚀", skill: "O'rtacha", wpm: 54, isBot: true },
      { id: 'bot_dono', name: "Dono Boyqush", avatar: "🦉", skill: "O'rtacha", wpm: 48, isBot: true },
      { id: 'bot_jasur', name: "Jasur Yo'lbars", avatar: "🐯", skill: "Boshlang'ich", wpm: 41, isBot: true }
    ],

    getUsers() {
      try {
        const raw = localStorage.getItem(this.USERS_KEY);
        return raw ? JSON.parse(raw) : {};
      } catch (e) {
        return {};
      }
    },

    saveUsers(users) {
      try {
        localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
      } catch (e) {}
    },

    getCurrentUserId() {
      try {
        return localStorage.getItem(this.CURRENT_USER_KEY);
      } catch (e) {
        return null;
      }
    },

    setCurrentUserId(id) {
      try {
        if (id) localStorage.setItem(this.CURRENT_USER_KEY, id);
        else localStorage.removeItem(this.CURRENT_USER_KEY);
      } catch (e) {}
    },

    getCombinedLeaderboard(currentUser, currentStats) {
      const users = this.getUsers();
      const list = [];

      // 1. Add all registered users
      Object.values(users).forEach(u => {
        let maxWpm = 0;
        if (u.stats) {
          Object.values(u.stats).forEach(s => {
            if (s && s.bestWpm > maxWpm) maxWpm = s.bestWpm;
          });
        }
        if (u.speedTestWpm && u.speedTestWpm > maxWpm) {
          maxWpm = u.speedTestWpm;
        }
        if (maxWpm === 0) {
          maxWpm = u.skillLevel === 'Tajribali' ? 45 : (u.skillLevel === "O'rtacha" ? 25 : 15);
        }

        list.push({
          id: u.id,
          name: u.name,
          avatar: u.avatar || '🦊',
          skill: u.skillLevel || "Boshlang'ich",
          wpm: maxWpm,
          isMe: currentUser && currentUser.id === u.id
        });
      });

      // 2. If guest is playing (not registered), include guest score
      if (!currentUser) {
        let guestMaxWpm = 0;
        Object.values(currentStats || {}).forEach(s => {
          if (s && s.bestWpm > guestMaxWpm) guestMaxWpm = s.bestWpm;
        });
        if (guestMaxWpm > 0) {
          list.push({
            id: 'guest_user',
            name: "Mehmon",
            avatar: "🦊",
            skill: "Boshlang'ich",
            wpm: guestMaxWpm,
            isMe: true
          });
        }
      }

      // 3. Add Motivational Bots
      this.DEFAULT_BOTS.forEach(b => {
        if (!list.some(item => item.name.toLowerCase() === b.name.toLowerCase())) {
          list.push({ ...b, isMe: false });
        }
      });

      // 4. Merge any cloud sync entries if available
      if (CloudSync.cachedEntries && Array.isArray(CloudSync.cachedEntries)) {
        CloudSync.cachedEntries.forEach(cloudItem => {
          if (!list.some(item => item.name.toLowerCase() === cloudItem.name.toLowerCase())) {
            list.push({ ...cloudItem, isMe: false });
          }
        });
      }

      // Sort descending by WPM
      list.sort((a, b) => b.wpm - a.wpm);
      return list;
    }
  };

  /* ==========================================================================
     OPTIONAL FIREBASE CLOUD SYNC SERVICE (FREE TIER / OFFLINE SAFE)
     ========================================================================== */
  const CloudSync = {
    isConfigured: false,
    cachedEntries: [],

    init() {
      const cfg = window.FIREBASE_CONFIG || (function () {
        try {
          const raw = localStorage.getItem('typing_master_firebase_config');
          return raw ? JSON.parse(raw) : null;
        } catch (e) { return null; }
      })();

      if (cfg && cfg.apiKey && cfg.projectId) {
        this.isConfigured = true;
        this.fetchGlobalLeaderboard();
      }
    },

    async syncUserScore(user, highWpm) {
      if (!this.isConfigured || !navigator.onLine || !user) return;
      try {
        const cfg = window.FIREBASE_CONFIG;
        if (!cfg || !cfg.projectId) return;

        const url = `https://firestore.googleapis.com/v1/projects/${cfg.projectId}/databases/(default)/documents/leaderboard/${encodeURIComponent(user.id)}?key=${cfg.apiKey}`;
        const payload = {
          fields: {
            name: { stringValue: user.name },
            avatar: { stringValue: user.avatar || '🦊' },
            skill: { stringValue: user.skillLevel || "Boshlang'ich" },
            wpm: { integerValue: highWpm.toString() },
            updatedAt: { timestampValue: new Date().toISOString() }
          }
        };

        await fetch(url, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } catch (e) {
        // Silent offline fallback
      }
    },

    async fetchGlobalLeaderboard() {
      if (!this.isConfigured || !navigator.onLine) return;
      try {
        const cfg = window.FIREBASE_CONFIG;
        if (!cfg || !cfg.projectId) return;

        const url = `https://firestore.googleapis.com/v1/projects/${cfg.projectId}/databases/(default)/documents/leaderboard?key=${cfg.apiKey}&pageSize=20`;
        const res = await fetch(url);
        if (!res.ok) return;
        const data = await res.json();
        if (data && data.documents) {
          this.cachedEntries = data.documents.map(doc => {
            const f = doc.fields || {};
            return {
              id: doc.name.split('/').pop(),
              name: f.name?.stringValue || 'Foydalanuvchi',
              avatar: f.avatar?.stringValue || '🦊',
              skill: f.skill?.stringValue || "Boshlang'ich",
              wpm: parseInt(f.wpm?.integerValue || '0', 10),
              isCloud: true
            };
          });
        }
      } catch (e) {
        // Silent offline fallback
      }
    }
  };

  // Expose global Cloud sync interface
  window.TypingMasterCloud = CloudSync;

  // State
  const state = {
    currentScreen: 'dashboard', // 'dashboard' | 'typing'
    activeDashTab: 'home',      // 'home' | 'lessons' | 'speedtest'
    lessons: LESSONS_DATA,
    currentLessonIdx: 0,
    
    // User Management
    currentUser: null,
    usersDb: {},
    selectedAvatar: '🦊',
    selectedSkill: 'Boshlang\'ich',

    // Strict 2-Line Curriculum State
    lines: [],
    lineIdx: 0,
    charIdxInLine: 0,
    activeLineSpans: [],
    totalCharacters: 0,
    totalCompletedChars: 0,
    
    // Metrics
    startTime: null,
    timer: null,
    totalKeystrokes: 0,
    correctKeystrokes: 0,
    mistakes: 0,
    mistakeMap: {},
    isFinished: false,

    // Speed Test State
    st: {
      text: '',
      charIdx: 0,
      spans: [],
      startTime: null,
      timer: null,
      timeLeft: 60,
      totalKeystrokes: 0,
      correctKeystrokes: 0,
      mistakes: 0,
      isActive: false,
      isFinished: false
    },

    // Preferences & Persistence
    soundOn: true,
    handsVisible: true,
    homeRowHelperVisible: true,
    savedStats: {} // lessonId -> { stars, bestWpm, bestAcc, completed }
  };

  // DOM Elements
  const el = {
    // Screens
    screenDashboard: document.getElementById('screen-dashboard'),
    screenTyping: document.getElementById('screen-typing'),
    
    // Navigation Tabs
    navBrandBtn: document.getElementById('nav-brand-btn'),
    tabNavHome: document.getElementById('tab-nav-home'),
    tabNavLessons: document.getElementById('tab-nav-lessons'),
    tabNavSpeedtest: document.getElementById('tab-nav-speedtest'),
    tabContentHome: document.getElementById('tab-content-home'),
    tabContentLessons: document.getElementById('tab-content-lessons'),
    tabContentSpeedtest: document.getElementById('tab-content-speedtest'),
    
    // Dashboard Elements
    dashContinueBtn: document.getElementById('dash-continue-btn'),
    dashSoundBtn: document.getElementById('dash-sound-btn'),
    lessonsGridContainer: document.getElementById('lessons-grid-container'),
    statAvgWpm: document.getElementById('stat-avg-wpm'),
    statBestAcc: document.getElementById('stat-best-acc'),
    statCompletedCount: document.getElementById('stat-completed-count'),
    statTotalCount: document.getElementById('stat-total-count'),
    statTotalStars: document.getElementById('stat-total-stars'),

    // Hero Section Elements
    heroUserAvatar: document.getElementById('hero-user-avatar'),
    heroWelcomeTitle: document.getElementById('hero-welcome-title'),
    heroStartLessonsBtn: document.getElementById('hero-start-lessons-btn'),
    heroStartSpeedtestBtn: document.getElementById('hero-start-speedtest-btn'),
    leaderboardList: document.getElementById('leaderboard-list'),
    badgesUnlockedCount: document.getElementById('badges-unlocked-count'),
    badgeFirstStep: document.getElementById('badge-first-step'),
    badgeSpeedMaster: document.getElementById('badge-speed-master'),
    badgeFlawless: document.getElementById('badge-flawless'),
    badgeStarCollector: document.getElementById('badge-star-collector'),
    gameSprintBtn: document.getElementById('game-sprint-btn'),
    gameHomerowBtn: document.getElementById('game-homerow-btn'),
    gameSpeedtestBtn: document.getElementById('game-speedtest-btn'),

    // Speed Test Elements
    stTimer: document.getElementById('st-timer'),
    stWpm: document.getElementById('st-wpm'),
    stAcc: document.getElementById('st-acc'),
    stMistakes: document.getElementById('st-mistakes'),
    stCanvas: document.getElementById('st-canvas'),
    stTextContainer: document.getElementById('st-text-container'),
    stReminder: document.getElementById('st-reminder'),
    stRestartBtn: document.getElementById('st-restart-btn'),

    // Top User Profile Buttons
    dashUserProfileBtn: document.getElementById('dash-user-profile-btn'),
    dashUserAvatar: document.getElementById('dash-user-avatar'),
    dashUserName: document.getElementById('dash-user-name'),
    dashUserBadge: document.getElementById('dash-user-badge'),
    typingUserProfileBtn: document.getElementById('typing-user-profile-btn'),
    typingUserAvatar: document.getElementById('typing-user-avatar'),
    typingUserName: document.getElementById('typing-user-name'),

    // Typing View Elements
    backToDashBtn: document.getElementById('back-to-dash-btn'),
    lessonsMenuBtn: document.getElementById('lessons-menu-btn'),
    canvas: document.getElementById('typing-canvas'),
    activeLine: document.getElementById('active-line'),
    upcomingLine: document.getElementById('upcoming-line'),
    floatingWpm: document.getElementById('floating-wpm'),
    focusReminder: document.getElementById('focus-reminder'),
    promptGuide: document.getElementById('prompt-guide'),
    fingerInstruction: document.getElementById('finger-instruction'),
    
    // Top HUD
    hudWpm: document.getElementById('hud-wpm'),
    hudAcc: document.getElementById('hud-acc'),
    hudTime: document.getElementById('hud-time'),
    lessonBadge: document.getElementById('lesson-badge'),
    lessonName: document.getElementById('lesson-name'),
    progressFill: document.getElementById('progress-bar-fill'),
    typingSoundBtn: document.getElementById('typing-sound-btn'),
    homeRowBtn: document.getElementById('home-row-btn'),
    handsToggleBtn: document.getElementById('hands-toggle-btn'),
    restartBtn: document.getElementById('restart-btn'),

    // Keyboard & Hands
    handsSection: document.getElementById('hands-keyboard-section'),
    homeRowHelper: document.getElementById('home-row-helper'),
    closeHelperBtn: document.getElementById('close-helper-btn'),
    allKeys: document.querySelectorAll('.k'),
    allFingerGroups: document.querySelectorAll('.finger-group'),
    activeFingerGuide: document.getElementById('active-finger-guide'),
    fingerGuidePill: document.getElementById('finger-guide-pill'),
    guideHandIcon: document.getElementById('guide-hand-icon'),
    guideText: document.getElementById('guide-text'),

    // Quick Drawer Modal
    lessonModal: document.getElementById('lesson-modal'),
    closeDrawerBtn: document.getElementById('close-drawer-btn'),
    drawerList: document.getElementById('drawer-list'),
    
    // Results Modal
    resultsModal: document.getElementById('results-modal'),
    starsRow: document.getElementById('stars-row'),
    resultsHeadline: document.getElementById('results-headline'),
    resultsSubtext: document.getElementById('results-subtext'),
    resWpm: document.getElementById('res-wpm'),
    resAcc: document.getElementById('res-acc'),
    resTime: document.getElementById('res-time'),
    resMistakes: document.getElementById('res-mistakes'),
    problemKeysContainer: document.getElementById('problem-keys-container'),
    resHomeBtn: document.getElementById('res-home-btn'),
    retryBtn: document.getElementById('retry-btn'),
    nextBtn: document.getElementById('next-btn'),

    // Gamified Auth Modal Elements
    authModal: document.getElementById('auth-modal'),
    closeAuthBtn: document.getElementById('close-auth-btn'),
    avatarGlowRing: document.getElementById('avatar-glow-ring'),
    avatarPreviewEmoji: document.getElementById('avatar-preview-emoji'),
    avatarSecretOverlay: document.getElementById('avatar-secret-overlay'),
    avatarSpeechBubble: document.getElementById('avatar-speech-bubble'),
    avatarSpeechText: document.getElementById('avatar-speech-text'),
    tabRegisterBtn: document.getElementById('tab-register-btn'),
    tabLoginBtn: document.getElementById('tab-login-btn'),
    authRegisterForm: document.getElementById('auth-register-form'),
    authLoginForm: document.getElementById('auth-login-form'),
    avatarPickerGrid: document.getElementById('avatar-picker-grid'),
    avatarOptionBtns: document.querySelectorAll('.avatar-option-btn'),
    regFirstName: document.getElementById('reg-first-name'),
    regLastName: document.getElementById('reg-last-name'),
    regPassword: document.getElementById('reg-password'),
    regTogglePwd: document.getElementById('reg-toggle-pwd'),
    skillLevelsGrid: document.getElementById('skill-levels-grid'),
    skillCards: document.querySelectorAll('.skill-level-card'),
    regErrorMsg: document.getElementById('reg-error-msg'),
    regSubmitBtn: document.getElementById('reg-submit-btn'),
    loginFirstName: document.getElementById('login-first-name'),
    loginPassword: document.getElementById('login-password'),
    loginTogglePwd: document.getElementById('login-toggle-pwd'),
    loginErrorMsg: document.getElementById('login-error-msg'),
    loginSubmitBtn: document.getElementById('login-submit-btn'),
    gotoRegisterLink: document.getElementById('goto-register-link'),

    // User Profile Modal Elements
    profileModal: document.getElementById('profile-modal'),
    closeProfileBtn: document.getElementById('close-profile-btn'),
    profModalAvatar: document.getElementById('prof-modal-avatar'),
    profModalFullname: document.getElementById('prof-modal-fullname'),
    profModalSkill: document.getElementById('prof-modal-skill'),
    profStatCompleted: document.getElementById('prof-stat-completed'),
    profStatWpm: document.getElementById('prof-stat-wpm'),
    profStatStars: document.getElementById('prof-stat-stars'),
    switchAccountBtn: document.getElementById('switch-account-btn'),
    logoutBtn: document.getElementById('logout-btn')
  };

  /* ==========================================================================
     WEBAUDIO SYNTHESIZER (ZERO ASSET LATENCY - 100% OFFLINE SAFE)
     ========================================================================== */
  class TypingClubAudio {
    constructor() {
      this.ctx = null;
      this.initCtx();
    }

    initCtx() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      } catch (e) {
        console.warn('WebAudio not supported');
      }
    }

    ensureRunning() {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    playKeyClick(isSpace = false) {
      if (!state.soundOn) return;
      this.ensureRunning();
      if (!this.ctx) return;

      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      const baseFreq = isSpace ? 520 : (780 + Math.random() * 90);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(baseFreq, t);
      osc.frequency.exponentialRampToValueAtTime(140, t + 0.024);

      gain.gain.setValueAtTime(isSpace ? 0.38 : 0.28, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.024);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.025);
    }

    playErrorBuzz() {
      if (!state.soundOn) return;
      this.ensureRunning();
      if (!this.ctx) return;

      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(130, t);
      osc.frequency.linearRampToValueAtTime(95, t + 0.08);

      gain.gain.setValueAtTime(0.35, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.085);
    }
  }

  const sound = new TypingClubAudio();

  /* ==========================================================================
     USER AUTHENTICATION & PROFILE PERSISTENCE
     ========================================================================== */
  function loadUserData() {
    try {
      state.usersDb = LocalDb.getUsers();

      const currentUserId = LocalDb.getCurrentUserId();
      if (currentUserId && state.usersDb[currentUserId]) {
        state.currentUser = state.usersDb[currentUserId];
        state.savedStats = state.currentUser.stats || {};
      } else {
        const userKeys = Object.keys(state.usersDb);
        if (userKeys.length > 0) {
          state.currentUser = state.usersDb[userKeys[0]];
          state.savedStats = state.currentUser.stats || {};
        } else {
          // Guest mode by default
          state.currentUser = null;
          const legacyStats = localStorage.getItem('typing_master_progress');
          state.savedStats = legacyStats ? JSON.parse(legacyStats) : {};
        }
      }

      const soundPref = localStorage.getItem('typing_master_sound');
      if (soundPref !== null) {
        state.soundOn = soundPref === 'true';
      }
      updateSoundUI();
      updateUserProfileUI();
    } catch (e) {
      console.warn('Storage load error', e);
    }
  }

  function saveCurrentUserData() {
    try {
      if (state.currentUser) {
        state.currentUser.stats = { ...state.savedStats };
        state.usersDb[state.currentUser.id] = state.currentUser;
        LocalDb.saveUsers(state.usersDb);
        LocalDb.setCurrentUserId(state.currentUser.id);
      }
      localStorage.setItem('typing_master_progress', JSON.stringify(state.savedStats));
    } catch (e) {
      console.warn('Save error', e);
    }
  }

  function saveLessonStat(lessonId, wpm, acc, stars, isPassed) {
    try {
      const cur = state.savedStats[lessonId] || { bestWpm: 0, bestAcc: 0, stars: 0, completed: false };
      const nowCompleted = cur.completed || isPassed;
      state.savedStats[lessonId] = {
        bestWpm: Math.max(cur.bestWpm, wpm),
        bestAcc: Math.max(cur.bestAcc, acc),
        stars: isPassed ? Math.max(cur.stars, stars) : cur.stars,
        completed: nowCompleted
      };
      saveCurrentUserData();

      // Cloud sync hook if enabled
      if (state.currentUser) {
        CloudSync.syncUserScore(state.currentUser, wpm);
      }
    } catch (e) {
      console.warn('Save lesson stat failed', e);
    }
  }

  function updateUserProfileUI() {
    if (state.currentUser) {
      const av = state.currentUser.avatar || '🦊';
      const name = state.currentUser.name || 'Foydalanuvchi';
      const skill = state.currentUser.skillLevel || 'Boshlang\'ich';

      if (el.dashUserAvatar) el.dashUserAvatar.textContent = av;
      if (el.dashUserName) el.dashUserName.textContent = name;
      if (el.dashUserBadge) el.dashUserBadge.textContent = skill;

      if (el.typingUserAvatar) el.typingUserAvatar.textContent = av;
      if (el.typingUserName) el.typingUserName.textContent = name;

      if (el.heroUserAvatar) el.heroUserAvatar.textContent = av;
      if (el.heroWelcomeTitle) el.heroWelcomeTitle.textContent = `Xush kelibsiz, ${name}! 🎉`;
    } else {
      if (el.dashUserAvatar) el.dashUserAvatar.textContent = '👤';
      if (el.dashUserName) el.dashUserName.textContent = 'Kirish / Ro\'yxatdan o\'tish';
      if (el.dashUserBadge) el.dashUserBadge.textContent = 'Boshlang\'ich';

      if (el.typingUserAvatar) el.typingUserAvatar.textContent = '👤';
      if (el.typingUserName) el.typingUserName.textContent = 'Mehmon';

      if (el.heroUserAvatar) el.heroUserAvatar.textContent = '🦊';
      if (el.heroWelcomeTitle) el.heroWelcomeTitle.textContent = 'Tez yozish o\'quv dasturi';
    }
  }

  /* ==========================================================================
     GAMIFIED AUTH MODAL CONTROLS & AVATAR ANIMATIONS
     ========================================================================== */
  function openAuthModal(tab = 'register') {
    closeModals();
    setAuthTab(tab);
    if (el.regErrorMsg) el.regErrorMsg.classList.add('hidden');
    if (el.loginErrorMsg) el.loginErrorMsg.classList.add('hidden');

    if (el.authModal) {
      el.authModal.classList.remove('hidden');
    }
  }

  function closeAuthModal() {
    if (el.authModal) {
      el.authModal.classList.add('hidden');
    }
    if (state.currentScreen === 'typing') {
      focusInput();
    }
  }

  function setAuthTab(tab) {
    if (tab === 'register') {
      if (el.tabRegisterBtn) el.tabRegisterBtn.classList.add('active');
      if (el.tabLoginBtn) el.tabLoginBtn.classList.remove('active');
      if (el.authRegisterForm) el.authRegisterForm.classList.add('active');
      if (el.authLoginForm) el.authLoginForm.classList.remove('active');
      setAvatarCompanion(state.selectedAvatar || '🦊');
    } else {
      if (el.tabRegisterBtn) el.tabRegisterBtn.classList.remove('active');
      if (el.tabLoginBtn) el.tabLoginBtn.classList.add('active');
      if (el.authRegisterForm) el.authRegisterForm.classList.remove('active');
      if (el.authLoginForm) el.authLoginForm.classList.add('active');
      if (el.avatarSpeechText) {
        el.avatarSpeechText.textContent = "Xush kelibsiz! Profilingizga kirish uchun ism va parolingizni kiriting.";
      }
    }
  }

  function setAvatarCompanion(avatarEmoji) {
    state.selectedAvatar = avatarEmoji;
    if (el.avatarPreviewEmoji) {
      el.avatarPreviewEmoji.textContent = avatarEmoji;
    }
    const charInfo = AVATAR_CHARACTERS[avatarEmoji] || { name: 'Qahramon', quote: "Birga tezyozishni o'rganamiz!" };
    if (el.avatarSpeechText) {
      el.avatarSpeechText.textContent = charInfo.quote;
    }

    if (el.avatarOptionBtns) {
      el.avatarOptionBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.avatar === avatarEmoji);
      });
    }
  }

  function setAvatarSecretState(isSecret) {
    if (el.avatarGlowRing) {
      el.avatarGlowRing.classList.toggle('secret-active', isSecret);
    }
    if (isSecret && el.avatarSpeechText) {
      el.avatarSpeechText.textContent = "Parolingizni yashiryapman, hech kim ko'rmaydi! 🙈";
    } else if (!isSecret && el.avatarSpeechText) {
      const charInfo = AVATAR_CHARACTERS[state.selectedAvatar] || { quote: "Tayyormisiz? Qani boshladik!" };
      el.avatarSpeechText.textContent = charInfo.quote;
    }
  }

  function handleRegister(e) {
    if (e) e.preventDefault();
    const firstName = (el.regFirstName?.value || '').trim();
    const lastName = (el.regLastName?.value || '').trim();
    const password = (el.regPassword?.value || '').trim();

    if (!firstName) {
      showAuthError(el.regErrorMsg, "Iltimos, ismingizni kiriting.");
      if (el.regFirstName) el.regFirstName.focus();
      return;
    }

    if (!password || password.length < 2) {
      showAuthError(el.regErrorMsg, "Iltimos, kamida 2 ta belgidan iborat parol kiriting.");
      if (el.regPassword) el.regPassword.focus();
      return;
    }

    // Check if user already exists
    const existingId = Object.keys(state.usersDb).find(id => {
      const u = state.usersDb[id];
      return u.name.toLowerCase() === firstName.toLowerCase() && 
             (u.surname || '').toLowerCase() === lastName.toLowerCase();
    });

    if (existingId) {
      showAuthError(el.regErrorMsg, "Bu ismli foydalanuvchi allaqachon mavjud. 'Tizimga kirish' orqali kiring.");
      return;
    }

    // Create user profile
    const newUserId = 'user_' + Date.now();
    const newUser = {
      id: newUserId,
      name: firstName,
      surname: lastName,
      password: password,
      avatar: state.selectedAvatar || '🦊',
      skillLevel: state.selectedSkill || 'Boshlang\'ich',
      stats: { ...state.savedStats },
      speedTestWpm: 0,
      createdAt: new Date().toISOString()
    };

    state.usersDb[newUserId] = newUser;
    state.currentUser = newUser;
    saveCurrentUserData();
    updateUserProfileUI();
    closeAuthModal();
    renderDashboard();

    if (el.regFirstName) el.regFirstName.value = '';
    if (el.regLastName) el.regLastName.value = '';
    if (el.regPassword) el.regPassword.value = '';
  }

  function handleLogin(e) {
    if (e) e.preventDefault();
    const loginQuery = (el.loginFirstName?.value || '').trim().toLowerCase();
    const password = (el.loginPassword?.value || '').trim();

    if (!loginQuery) {
      showAuthError(el.loginErrorMsg, "Iltimos, ismingiz yoki familiyangizni kiriting.");
      return;
    }

    if (!password) {
      showAuthError(el.loginErrorMsg, "Iltimos, parolingizni kiriting.");
      return;
    }

    // Search user
    const matchedUserId = Object.keys(state.usersDb).find(id => {
      const u = state.usersDb[id];
      const matchName = u.name.toLowerCase() === loginQuery;
      const matchSurname = (u.surname || '').toLowerCase() === loginQuery;
      const matchFull = `${u.name} ${u.surname || ''}`.trim().toLowerCase() === loginQuery;
      return (matchName || matchSurname || matchFull) && u.password === password;
    });

    if (!matchedUserId) {
      showAuthError(el.loginErrorMsg, "Ism yoki parol noto'g'ri. Iltimos, qayta tekshiring.");
      return;
    }

    state.currentUser = state.usersDb[matchedUserId];
    state.savedStats = state.currentUser.stats || {};
    LocalDb.setCurrentUserId(state.currentUser.id);
    localStorage.setItem('typing_master_progress', JSON.stringify(state.savedStats));

    updateUserProfileUI();
    closeAuthModal();
    renderDashboard();

    if (el.loginFirstName) el.loginFirstName.value = '';
    if (el.loginPassword) el.loginPassword.value = '';
  }

  function showAuthError(targetEl, msg) {
    if (targetEl) {
      targetEl.textContent = msg;
      targetEl.classList.remove('hidden');
    }
  }

  /* ==========================================================================
     USER PROFILE MANAGEMENT MODAL
     ========================================================================== */
  function openProfileModal() {
    if (!state.currentUser) {
      openAuthModal('register');
      return;
    }

    closeModals();

    const fullName = `${state.currentUser.name} ${state.currentUser.surname || ''}`.trim();
    if (el.profModalAvatar) el.profModalAvatar.textContent = state.currentUser.avatar || '🦊';
    if (el.profModalFullname) el.profModalFullname.textContent = fullName;
    if (el.profModalSkill) el.profModalSkill.textContent = state.currentUser.skillLevel || 'Boshlang\'ich';

    // Stats
    let completedCount = 0;
    let totalWpm = 0;
    let totalStars = 0;

    Object.values(state.savedStats || {}).forEach(st => {
      if (st.completed) {
        completedCount++;
        totalWpm += (st.bestWpm || 0);
        totalStars += (st.stars || 0);
      }
    });

    const avgWpm = completedCount > 0 ? Math.round(totalWpm / completedCount) : 0;
    if (el.profStatCompleted) el.profStatCompleted.textContent = completedCount;
    if (el.profStatWpm) el.profStatWpm.textContent = avgWpm;
    if (el.profStatStars) el.profStatStars.textContent = totalStars;

    if (el.profileModal) {
      el.profileModal.classList.remove('hidden');
    }
  }

  function closeProfileModal() {
    if (el.profileModal) {
      el.profileModal.classList.add('hidden');
    }
    if (state.currentScreen === 'typing') {
      focusInput();
    }
  }

  function handleLogout() {
    state.currentUser = null;
    state.savedStats = {};
    LocalDb.setCurrentUserId(null);
    updateUserProfileUI();
    closeProfileModal();
    renderDashboard();
    openAuthModal('login');
  }

  /* ==========================================================================
     MAIN NAVIGATION & MULTI-TAB SWITCHING
     ========================================================================== */
  function switchDashboardTab(tabName) {
    state.activeDashTab = tabName;

    // Update Nav Link buttons
    const navButtons = [el.tabNavHome, el.tabNavLessons, el.tabNavSpeedtest];
    navButtons.forEach(btn => {
      if (btn) btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    // Update Tab Pages
    if (el.tabContentHome) el.tabContentHome.classList.toggle('active', tabName === 'home');
    if (el.tabContentLessons) el.tabContentLessons.classList.toggle('active', tabName === 'lessons');
    if (el.tabContentSpeedtest) el.tabContentSpeedtest.classList.toggle('active', tabName === 'speedtest');

    if (tabName === 'lessons') {
      renderDashboard();
    } else if (tabName === 'home') {
      updateHomeGamification();
    } else if (tabName === 'speedtest') {
      initSpeedTest();
    }
  }

  function showScreen(screenName) {
    state.currentScreen = screenName;
    if (screenName === 'dashboard') {
      el.screenTyping.classList.remove('active');
      el.screenDashboard.classList.add('active');
      renderDashboard();
      updateHomeGamification();
    } else if (screenName === 'typing') {
      el.screenDashboard.classList.remove('active');
      el.screenTyping.classList.add('active');
      focusInput();
    }
  }

  /* ==========================================================================
     DASHBOARD & GAMIFIED HIGHLIGHTS (OFFLINE LOCAL LEADERBOARD & BADGES)
     ========================================================================== */
  function updateHomeGamification() {
    let totalWpm = 0;
    let maxAcc = 0;
    let completedCount = 0;
    let totalStars = 0;

    const statsKeys = Object.keys(state.savedStats);
    statsKeys.forEach(id => {
      const stat = state.savedStats[id];
      if (stat && stat.completed) {
        completedCount++;
        totalWpm += stat.bestWpm;
        if (stat.bestAcc > maxAcc) maxAcc = stat.bestAcc;
        totalStars += (stat.stars || 0);
      }
    });

    const avgWpm = completedCount > 0 ? Math.round(totalWpm / completedCount) : 0;
    el.statAvgWpm.textContent = avgWpm;
    el.statBestAcc.textContent = completedCount > 0 ? maxAcc.toFixed(0) : '100';
    el.statCompletedCount.textContent = completedCount;
    el.statTotalCount.textContent = `/ ${state.lessons.length}`;
    el.statTotalStars.textContent = totalStars;

    // 1. Dynamic Badges Evaluation
    let unlockedBadges = 0;

    // Badge 1: Birinchi Qadam (1-dars completed)
    const hasFirstStep = state.savedStats["1"]?.completed || completedCount > 0;
    if (el.badgeFirstStep) {
      el.badgeFirstStep.className = `badge-item ${hasFirstStep ? 'unlocked' : 'locked'}`;
      const status = el.badgeFirstStep.querySelector('.badge-status-tag');
      if (status) status.textContent = hasFirstStep ? 'Ochildi ✓' : '🔒 Qulflangan';
    }
    if (hasFirstStep) unlockedBadges++;

    // Badge 2: Tezkor Barmoq (avgWpm >= 30 or any lesson >= 30)
    const hasSpeedMaster = Object.values(state.savedStats).some(s => s.bestWpm >= 30);
    if (el.badgeSpeedMaster) {
      el.badgeSpeedMaster.className = `badge-item ${hasSpeedMaster ? 'unlocked' : 'locked'}`;
      const status = el.badgeSpeedMaster.querySelector('.badge-status-tag');
      if (status) status.textContent = hasSpeedMaster ? 'Ochildi ✓' : '🔒 Qulflangan';
    }
    if (hasSpeedMaster) unlockedBadges++;

    // Badge 3: Muzdek Aniqlik (any lesson completed with 100% accuracy)
    const hasFlawless = Object.values(state.savedStats).some(s => s.completed && s.bestAcc >= 100);
    if (el.badgeFlawless) {
      el.badgeFlawless.className = `badge-item ${hasFlawless ? 'unlocked' : 'locked'}`;
      const status = el.badgeFlawless.querySelector('.badge-status-tag');
      if (status) status.textContent = hasFlawless ? 'Ochildi ✓' : '🔒 Qulflangan';
    }
    if (hasFlawless) unlockedBadges++;

    // Badge 4: Oltin Yulduz (totalStars >= 15)
    const hasStarCollector = totalStars >= 15;
    if (el.badgeStarCollector) {
      el.badgeStarCollector.className = `badge-item ${hasStarCollector ? 'unlocked' : 'locked'}`;
      const status = el.badgeStarCollector.querySelector('.badge-status-tag');
      if (status) status.textContent = hasStarCollector ? 'Ochildi ✓' : '🔒 Qulflangan';
    }
    if (hasStarCollector) unlockedBadges++;

    if (el.badgesUnlockedCount) {
      el.badgesUnlockedCount.textContent = `${unlockedBadges} / 4`;
    }

    // 2. Dynamic Local Multi-User & Motivational Leaderboard
    if (el.leaderboardList) {
      const leaderboard = LocalDb.getCombinedLeaderboard(state.currentUser, state.savedStats);

      el.leaderboardList.innerHTML = leaderboard.slice(0, 5).map((t, idx) => {
        const rank = idx + 1;
        let rankClass = '';
        let rankBadge = `${rank}`;
        if (rank === 1) { rankClass = 'rank-1'; rankBadge = '🥇 1'; }
        else if (rank === 2) { rankClass = 'rank-2'; rankBadge = '🥈 2'; }
        else if (rank === 3) { rankClass = 'rank-3'; rankBadge = '🥉 3'; }

        return `
          <div class="leaderboard-row ${rankClass}">
            <div class="rank-badge">${rankBadge}</div>
            <span class="lb-avatar">${t.avatar}</span>
            <div class="lb-user-info">
              <span class="lb-name">${t.name} ${t.isMe ? '<small style="color:#60a5fa; font-weight:700;">(Siz)</small>' : ''}</span>
              <span class="lb-skill">${t.skill}</span>
            </div>
            <span class="lb-wpm font-mono">${t.wpm} <small>WPM</small></span>
          </div>
        `;
      }).join('');
    }
  }

  function renderDashboard() {
    updateHomeGamification();

    el.lessonsGridContainer.innerHTML = '';
    
    const categories = {};
    state.lessons.forEach((l, idx) => {
      if (!categories[l.category]) categories[l.category] = [];
      categories[l.category].push({ ...l, index: idx });
    });

    Object.entries(categories).forEach(([categoryName, lessonsList]) => {
      const catGroup = document.createElement('div');
      catGroup.className = 'lesson-category-group';

      const catHeader = document.createElement('div');
      catHeader.className = 'category-header';
      catHeader.innerHTML = `
        <span class="category-pill">${categoryName}</span>
        <span class="category-desc">${lessonsList.length} ta dars</span>
      `;
      catGroup.appendChild(catHeader);

      const cardsGrid = document.createElement('div');
      cardsGrid.className = 'category-cards-grid';

      lessonsList.forEach((lesson) => {
        const saved = state.savedStats[lesson.id] || { stars: 0, bestWpm: 0, bestAcc: 0, completed: false };
        const isCompleted = saved.completed;
        const isCurrent = lesson.index === state.currentLessonIdx;
        const isUnlocked = lesson.index === 0 || 
                           (state.savedStats[state.lessons[lesson.index - 1].id]?.completed) || 
                           isCompleted;

        const card = document.createElement('div');
        let cardClass = 'lesson-card';
        if (isCompleted) cardClass += ' completed-lesson';
        else if (isCurrent && isUnlocked) cardClass += ' active-lesson';
        else if (!isUnlocked) cardClass += ' locked-lesson';
        card.className = cardClass;

        let starsDisplay = '';
        if (saved.stars > 0) {
          starsDisplay = '★'.repeat(saved.stars) + '☆'.repeat(3 - saved.stars);
        }

        const tagsHtml = lesson.targetKeys.map(k => `<span class="key-tag">${k}</span>`).join('');

        card.innerHTML = `
          <div>
            <div class="card-top">
              <span class="card-idx-badge">${!isUnlocked ? '🔒 ' : '#'}${lesson.id.padStart(2, '0')}</span>
              ${starsDisplay ? `<span class="card-stars-span">${starsDisplay}</span>` : ''}
            </div>
            <div class="card-title">${lesson.title}</div>
            <div class="card-keys-tags">${tagsHtml}</div>
          </div>
          <div class="card-bottom">
            <div class="card-best-stats">
              ${saved.bestWpm > 0 ? `<span class="best-wpm-pill">${saved.bestWpm} WPM</span>` : ''}
              ${saved.bestAcc > 0 ? `<span class="best-acc-pill">${saved.bestAcc}%</span>` : ''}
              ${!saved.completed && isUnlocked ? `<span style="color:#71717a">Boshlanmagan</span>` : ''}
              ${!isUnlocked ? `<span style="color:#52525b">🔒 Qulflangan</span>` : ''}
            </div>
            <div class="card-action-btn ${!isUnlocked ? 'locked-action' : ''}">
              <span>${!isUnlocked ? 'Qulflangan' : (isCompleted ? 'Mashq qilish' : 'Boshlash')}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </div>
          </div>
        `;

        if (isUnlocked) {
          card.addEventListener('click', () => {
            loadLesson(lesson.index);
            showScreen('typing');
          });
        }

        cardsGrid.appendChild(card);
      });

      catGroup.appendChild(cardsGrid);
      el.lessonsGridContainer.appendChild(catGroup);
    });
  }

  function continueNextPractice() {
    let nextIdx = 0;
    for (let i = 0; i < state.lessons.length; i++) {
      if (!state.savedStats[state.lessons[i].id]?.completed) {
        nextIdx = i;
        break;
      }
    }
    loadLesson(nextIdx);
    showScreen('typing');
  }

  /* ==========================================================================
     60-SECOND SPEED TEST ENGINE
     ========================================================================== */
  function initSpeedTest() {
    const randomText = SPEED_TEST_TEXTS[Math.floor(Math.random() * SPEED_TEST_TEXTS.length)];
    state.st = {
      text: randomText,
      charIdx: 0,
      spans: [],
      startTime: null,
      timer: null,
      timeLeft: 60,
      totalKeystrokes: 0,
      correctKeystrokes: 0,
      mistakes: 0,
      isActive: false,
      isFinished: false
    };

    if (el.stTimer) el.stTimer.textContent = '60s';
    if (el.stWpm) el.stWpm.textContent = '0';
    if (el.stAcc) el.stAcc.textContent = '100';
    if (el.stMistakes) el.stMistakes.textContent = '0';

    if (el.stReminder) el.stReminder.classList.remove('hidden');

    if (el.stTextContainer) {
      el.stTextContainer.innerHTML = '';
      for (let i = 0; i < randomText.length; i++) {
        const char = randomText[i];
        const span = document.createElement('span');
        span.className = 'st-char';
        span.textContent = char;
        if (i === 0) span.classList.add('active');
        el.stTextContainer.appendChild(span);
        state.st.spans.push(span);
      }
    }
  }

  function startSpeedTestTimer() {
    state.st.startTime = performance.now();
    state.st.isActive = true;

    if (state.st.timer) clearInterval(state.st.timer);
    state.st.timer = setInterval(() => {
      state.st.timeLeft--;
      if (el.stTimer) el.stTimer.textContent = `${state.st.timeLeft}s`;

      calculateSpeedTestMetrics();

      if (state.st.timeLeft <= 0) {
        finishSpeedTest();
      }
    }, 1000);
  }

  function calculateSpeedTestMetrics() {
    if (!state.st.startTime) return;
    const elapsedMins = (performance.now() - state.st.startTime) / 60000;
    if (elapsedMins <= 0.005) return;

    const wpm = Math.max(0, Math.round((state.st.correctKeystrokes / 5) / elapsedMins));
    const acc = state.st.totalKeystrokes > 0 
      ? Math.max(0, ((state.st.correctKeystrokes / state.st.totalKeystrokes) * 100)).toFixed(0)
      : 100;

    if (el.stWpm) el.stWpm.textContent = wpm;
    if (el.stAcc) el.stAcc.textContent = acc;
    if (el.stMistakes) el.stMistakes.textContent = state.st.mistakes;
  }

  function finishSpeedTest() {
    state.st.isFinished = true;
    state.st.isActive = false;
    if (state.st.timer) clearInterval(state.st.timer);

    calculateSpeedTestMetrics();
    const finalWpm = parseInt(el.stWpm?.textContent || '0', 10);
    const finalAcc = parseFloat(el.stAcc?.textContent || '100');

    // Save speed test score to current user profile
    if (state.currentUser) {
      state.currentUser.speedTestWpm = Math.max(state.currentUser.speedTestWpm || 0, finalWpm);
      saveCurrentUserData();
      CloudSync.syncUserScore(state.currentUser, finalWpm);
    }

    // Show celebratory modal
    if (el.resWpm) el.resWpm.textContent = finalWpm;
    if (el.resAcc) el.resAcc.textContent = finalAcc;
    if (el.resTime) el.resTime.textContent = `${60 - state.st.timeLeft}s`;
    if (el.resMistakes) el.resMistakes.textContent = state.st.mistakes;

    if (el.resultsHeadline) el.resultsHeadline.textContent = "Tezlik Testi Yakunlandi! ⚡";
    if (el.resultsSubtext) el.resultsSubtext.textContent = `Sizning 1 daqiqalik yozish tezligingiz: ${finalWpm} WPM!`;

    let starsHtml = '';
    const stars = finalWpm >= 50 ? 3 : (finalWpm >= 25 ? 2 : 1);
    for (let i = 1; i <= 3; i++) {
      starsHtml += `<span class="star ${i <= stars ? '' : 'inactive'}">★</span>`;
    }
    if (el.starsRow) el.starsRow.innerHTML = starsHtml;

    if (el.nextBtn) el.nextBtn.classList.add('hidden');
    if (el.resultsModal) el.resultsModal.classList.remove('hidden');
  }

  function onSpeedTestKeyDown(e) {
    if (state.currentScreen !== 'dashboard' || state.activeDashTab !== 'speedtest') return;
    if (state.st.isFinished) return;

    if (e.key === 'Tab' || e.key === 'Escape') return;

    if (!state.st.isActive && !state.st.startTime) {
      if (el.stReminder) el.stReminder.classList.add('hidden');
      startSpeedTestTimer();
    }

    if (e.key.length !== 1 && e.key !== 'Backspace') return;

    if (e.key === 'Backspace') {
      if (state.st.charIdx > 0) {
        state.st.spans[state.st.charIdx]?.classList.remove('active');
        state.st.charIdx--;
        const cur = state.st.spans[state.st.charIdx];
        if (cur) {
          cur.className = 'st-char active';
        }
      }
      return;
    }

    const inputChar = e.key;
    const targetChar = state.st.text[state.st.charIdx];
    if (!targetChar) {
      finishSpeedTest();
      return;
    }

    state.st.totalKeystrokes++;
    const curSpan = state.st.spans[state.st.charIdx];

    if (inputChar === targetChar) {
      state.st.correctKeystrokes++;
      if (curSpan) curSpan.className = 'st-char correct';
      sound.playKeyClick(targetChar === ' ');
    } else {
      state.st.mistakes++;
      if (curSpan) curSpan.className = 'st-char incorrect';
      sound.playErrorBuzz();
    }

    state.st.charIdx++;
    if (state.st.charIdx < state.st.spans.length) {
      state.st.spans[state.st.charIdx]?.classList.add('active');
    } else {
      finishSpeedTest();
    }

    calculateSpeedTestMetrics();
  }

  /* ==========================================================================
     STRICT 2-LINE TYPING ENGINE & CURRICULUM LOADING
     ========================================================================== */
  function chunkTextIntoLines(fullText, targetLen = 32) {
    const words = fullText.split(' ');
    const lines = [];
    let currentLine = '';

    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      const testLine = currentLine.length === 0 ? word : currentLine + ' ' + word;

      if (testLine.length <= targetLen || currentLine.length === 0) {
        currentLine = testLine;
      } else {
        lines.push(currentLine + ' ');
        currentLine = word;
      }
    }

    if (currentLine.length > 0) {
      lines.push(currentLine);
    }

    return lines;
  }

  function loadLesson(index) {
    if (index < 0 || index >= state.lessons.length) index = 0;
    state.currentLessonIdx = index;
    const lesson = state.lessons[index];

    // Build chunks
    state.lines = chunkTextIntoLines(lesson.text, 32);
    state.lineIdx = 0;
    state.charIdxInLine = 0;
    state.totalCharacters = state.lines.reduce((sum, l) => sum + l.length, 0);
    state.totalCompletedChars = 0;

    state.startTime = null;
    state.totalKeystrokes = 0;
    state.correctKeystrokes = 0;
    state.mistakes = 0;
    state.mistakeMap = {};
    state.isFinished = false;

    if (state.timer) {
      clearInterval(state.timer);
      state.timer = null;
    }

    // Top HUD
    el.lessonBadge.textContent = lesson.id;
    el.lessonName.textContent = lesson.title;
    el.hudWpm.textContent = '0';
    el.hudAcc.innerHTML = '100<small>%</small>';
    el.hudTime.textContent = '0:00';
    el.progressFill.style.width = '0%';
    el.floatingWpm.textContent = '0 WPM';

    closeModals();
    renderLines();
    showHomeRowHelper();
    updateGuides();
    focusInput();
  }

  function renderLines() {
    const currentLineText = state.lines[state.lineIdx] || '';
    const nextLineText = state.lines[state.lineIdx + 1] || '';

    // 1. Render Active Line (Current row)
    el.activeLine.innerHTML = '';
    state.activeLineSpans = [];

    for (let i = 0; i < currentLineText.length; i++) {
      const char = currentLineText[i];
      const span = document.createElement('span');
      span.className = 'c-char';

      if (char === ' ') {
        span.innerHTML = '&nbsp;';
        span.classList.add('space-char');
      } else {
        span.textContent = char;
      }

      if (i === state.charIdxInLine) {
        span.classList.add('active', 'untyped');
      } else if (i < state.charIdxInLine) {
        span.classList.add('correct');
      } else {
        span.classList.add('untyped');
      }

      el.activeLine.appendChild(span);
      state.activeLineSpans.push(span);
    }

    // 2. Render Upcoming Line (Next row)
    el.upcomingLine.innerHTML = '';
    for (let i = 0; i < nextLineText.length; i++) {
      const char = nextLineText[i];
      const span = document.createElement('span');
      span.className = 'c-char upcoming-char';
      if (char === ' ') {
        span.innerHTML = '&nbsp;';
        span.classList.add('space-char');
      } else {
        span.textContent = char;
      }
      el.upcomingLine.appendChild(span);
    }

    updateFloatingWpmPosition();
  }

  function updateFloatingWpmPosition() {
    const activeSpan = state.activeLineSpans[state.charIdxInLine];
    if (!activeSpan || !el.canvas) {
      el.floatingWpm.style.opacity = '0';
      return;
    }

    const spanRect = activeSpan.getBoundingClientRect();
    const canvasRect = el.canvas.getBoundingClientRect();

    const left = spanRect.left - canvasRect.left + (spanRect.width / 2);
    const top = spanRect.top - canvasRect.top - 28;

    el.floatingWpm.style.transform = `translate3d(${left}px, ${top}px, 0) translateX(-50%)`;
    el.floatingWpm.style.opacity = state.startTime ? '1' : '0';
  }

  function advanceToNextLine() {
    state.lineIdx++;
    state.charIdxInLine = 0;

    if (state.lineIdx >= state.lines.length) {
      finishLevel();
      return;
    }

    renderLines();
    updateGuides();
  }

  /* ==========================================================================
     HOME ROW ONBOARDING HELPER
     ========================================================================== */
  function showHomeRowHelper() {
    if (el.homeRowHelper) {
      el.homeRowHelper.classList.remove('helper-dismissed');
      state.homeRowHelperVisible = true;
      if (el.homeRowBtn) el.homeRowBtn.classList.add('active');
    }
  }

  function dismissHomeRowHelper() {
    if (el.homeRowHelper && !el.homeRowHelper.classList.contains('helper-dismissed')) {
      el.homeRowHelper.classList.add('helper-dismissed');
      state.homeRowHelperVisible = false;
      if (el.homeRowBtn) el.homeRowBtn.classList.remove('active');
    }
  }

  function toggleHomeRowHelper() {
    if (el.homeRowHelper) {
      if (el.homeRowHelper.classList.contains('helper-dismissed')) {
        showHomeRowHelper();
      } else {
        dismissHomeRowHelper();
      }
    }
  }

  /* ==========================================================================
     GUIDANCE & VISUAL KEYBOARD HIGHLIGHTING (UZBEK LOCALIZED)
     ========================================================================== */
  function getKeyElement(charOrCode) {
    if (!charOrCode) return null;
    if (charOrCode === ' ') return document.querySelector('.key-space');
    if (charOrCode === 'Backspace') return document.querySelector('.key-backspace');
    if (charOrCode === 'Tab') return document.querySelector('.key-tab');
    if (charOrCode === 'Enter') return document.querySelector('.key-enter');
    if (charOrCode === 'ShiftLeft') return document.querySelector('.key-lshift');
    if (charOrCode === 'ShiftRight') return document.querySelector('.key-rshift');

    const lower = charOrCode.toLowerCase();
    return document.querySelector(`.k[data-key="${lower}"]`) ||
           document.querySelector(`.k[data-shift="${charOrCode}"]`) ||
           document.querySelector(`.k[data-key="${charOrCode}"]`) ||
           document.querySelector(`.k[data-code="${charOrCode}"]`);
  }

  function updateGuides() {
    el.allKeys.forEach(k => k.classList.remove('target-k'));

    const currentLine = state.lines[state.lineIdx];
    if (!currentLine || state.charIdxInLine >= currentLine.length) {
      el.fingerInstruction.innerHTML = 'Dars yakunlandi!';
      updateActiveFingerGuide(null, null, null);
      return;
    }

    const targetChar = currentLine[state.charIdxInLine];
    const keyMap = (typeof KeyboardMap !== 'undefined' && KeyboardMap.getKeyMapping)
      ? KeyboardMap.getKeyMapping(targetChar)
      : null;

    const finger = keyMap || FINGER_MAP[targetChar] || { code: 'th', name: 'Bosh barmoq', hand: 'thumb' };
    const zoneConfig = FINGER_ZONE_CONFIG[finger.code] || { color: '#3b82f6', glow: 'rgba(59, 130, 246, 0.8)', handIcon: '🖐️', name: finger.name };

    const charDisplay = targetChar === ' ' ? 'BO\'SH JOY (SPACE)' : `"${targetChar}"`;
    const pillTag = `<span class="prompt-zone-pill zp-${finger.code}">${zoneConfig.handIcon} ${zoneConfig.name}</span>`;
    el.fingerInstruction.innerHTML = `${charDisplay} tugmasini ${pillTag} bilan bosing`;

    const targetEl = highlightKey(targetChar);
    updateActiveFingerGuide(finger.code, targetChar, targetEl, zoneConfig);
  }

  function highlightKey(char) {
    let targetEl = null;
    if (char === ' ') {
      targetEl = document.querySelector('.key-space');
    } else {
      const lower = char.toLowerCase();
      el.allKeys.forEach(k => {
        if (k.dataset.key === lower || k.dataset.shift === char || k.dataset.key === char) {
          targetEl = k;
        }
      });
    }

    if (targetEl) targetEl.classList.add('target-k');

    const isShift = (char >= 'A' && char <= 'Z') || '~!@#$%^&*()_+{}|:"<>?'.includes(char);
    if (isShift) {
      const keyMap = (typeof KeyboardMap !== 'undefined' && KeyboardMap.getKeyMapping)
        ? KeyboardMap.getKeyMapping(char)
        : null;
      const finger = keyMap || FINGER_MAP[char];
      const shiftEl = (finger && finger.hand === 'left')
        ? document.querySelector('.key-rshift')
        : document.querySelector('.key-lshift');
      if (shiftEl) shiftEl.classList.add('target-k');
    }

    return targetEl;
  }

  function updateActiveFingerGuide(fingerCode, targetChar, targetEl, zoneConfig) {
    const guideEl = el.activeFingerGuide || document.getElementById('active-finger-guide');
    const guideIcon = el.guideHandIcon || document.getElementById('guide-hand-icon');
    const guideText = el.guideText || document.getElementById('guide-text');
    const allFNodes = document.querySelectorAll('.f-node');

    // Reset visualizer bar nodes
    allFNodes.forEach(node => node.classList.remove('active-f'));

    if (!fingerCode || !targetChar || !targetEl) {
      if (guideEl) guideEl.classList.remove('active');
      return;
    }

    // Highlight corresponding finger in Hands Visualizer bar
    const activeNodes = document.querySelectorAll(`.f-node[data-f="${fingerCode}"]`);
    activeNodes.forEach(node => node.classList.add('active-f'));

    // Position floating guide badge directly above the active key with natural language guidance
    if (guideEl) {
      const cfg = zoneConfig || FINGER_ZONE_CONFIG[fingerCode] || { color: '#3b82f6', glow: 'rgba(59, 130, 246, 0.8)', handIcon: '🖐️', name: 'Barmoq' };
      guideEl.style.setProperty('--zone-active-color', cfg.color);
      guideEl.style.setProperty('--zone-active-glow', cfg.glow);

      if (guideIcon) guideIcon.textContent = cfg.handIcon;
      if (guideText) {
        const charLabel = targetChar === ' ' ? 'Bo\'sh joy' : `"${targetChar}"`;
        guideText.innerHTML = `${cfg.name}: <strong>${charLabel}</strong>`;
      }

      const posX = targetEl.offsetLeft + targetEl.offsetWidth / 2;
      const posY = targetEl.offsetTop;

      guideEl.style.left = `${posX}px`;
      guideEl.style.top = `${posY}px`;
      guideEl.classList.add('active');
    }
  }

  /* ==========================================================================
     TYPING INPUT HANDLING (ZERO LATENCY)
     ========================================================================== */
  function onKeyDown(e) {
    // If on speed test tab, route to speed test handler
    if (state.currentScreen === 'dashboard' && state.activeDashTab === 'speedtest') {
      onSpeedTestKeyDown(e);
      return;
    }

    if (state.currentScreen !== 'typing') {
      if (e.key === 'Enter') {
        continueNextPractice();
      }
      return;
    }

    // Auto-focus and dismiss overlay immediately on ANY keydown when modals are closed
    if (
      el.lessonModal.classList.contains('hidden') && 
      el.resultsModal.classList.contains('hidden') &&
      el.authModal.classList.contains('hidden') &&
      el.profileModal.classList.contains('hidden')
    ) {
      focusInput();
    }

    if (e.ctrlKey || e.altKey || e.metaKey) {
      if (e.ctrlKey && (e.key === 'o' || e.key === 'O')) {
        e.preventDefault();
        toggleDrawer();
      }
      return;
    }

    if (e.key === 'F1') {
      e.preventDefault();
      toggleHomeRowHelper();
      return;
    }

    if (e.key === 'F2') {
      e.preventDefault();
      toggleHands();
      return;
    }

    if (e.key === 'Escape') {
      e.preventDefault();
      if (!el.resultsModal.classList.contains('hidden') || !el.lessonModal.classList.contains('hidden') || !el.authModal.classList.contains('hidden') || !el.profileModal.classList.contains('hidden')) {
        closeModals();
      } else {
        showScreen('dashboard');
      }
      return;
    }

    // Results modal keyboard actions
    if (!el.resultsModal.classList.contains('hidden')) {
      const isPassed = state.mistakes <= 1;
      if (e.key === 'Enter') {
        e.preventDefault();
        if (isPassed) {
          nextLesson();
        } else {
          loadLesson(state.currentLessonIdx);
        }
      } else if (e.key === 'r' || e.key === 'R' || e.key === ' ') {
        e.preventDefault();
        loadLesson(state.currentLessonIdx);
      } else if (e.key === 'Escape' || e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        closeModals();
        showScreen('dashboard');
      }
      return;
    }

    if (state.isFinished) return;

    // Dismiss Home Row Helper as soon as the user starts typing
    dismissHomeRowHelper();

    animateKeycap(e);

    if (e.key === ' ' || e.key === 'Backspace' || e.key === 'Tab') {
      e.preventDefault();
    }

    if (e.key === 'Tab') {
      loadLesson(state.currentLessonIdx);
      return;
    }

    // Backspace handling
    if (e.key === 'Backspace') {
      if (state.charIdxInLine > 0) {
        const currentSpan = state.activeLineSpans[state.charIdxInLine];
        if (currentSpan) {
          const isCurrSpace = state.lines[state.lineIdx][state.charIdxInLine] === ' ';
          currentSpan.className = 'c-char untyped' + (isCurrSpace ? ' space-char' : '');
          currentSpan.removeAttribute('style');
        }

        state.charIdxInLine--;
        state.totalCompletedChars = Math.max(0, state.totalCompletedChars - 1);
        
        const prevSpan = state.activeLineSpans[state.charIdxInLine];
        if (prevSpan) {
          const isPrevSpace = state.lines[state.lineIdx][state.charIdxInLine] === ' ';
          prevSpan.className = 'c-char active untyped' + (isPrevSpace ? ' space-char' : '');
          prevSpan.removeAttribute('style');
        }
        
        el.progressFill.style.width = `${(state.totalCompletedChars / state.totalCharacters) * 100}%`;
        updateGuides();
        updateFloatingWpmPosition();
        calculateMetrics();
      } else if (state.charIdxInLine === 0 && state.lineIdx > 0) {
        state.lineIdx--;
        state.charIdxInLine = state.lines[state.lineIdx].length - 1;
        state.totalCompletedChars = Math.max(0, state.totalCompletedChars - 1);
        renderLines();
        
        for (let i = 0; i < state.charIdxInLine; i++) {
          const isSp = state.lines[state.lineIdx][i] === ' ';
          state.activeLineSpans[i].className = 'c-char correct' + (isSp ? ' space-char' : '');
          state.activeLineSpans[i].removeAttribute('style');
        }
        
        const prevSpan = state.activeLineSpans[state.charIdxInLine];
        if (prevSpan) {
          const isSpace = state.lines[state.lineIdx][state.charIdxInLine] === ' ';
          prevSpan.className = 'c-char active untyped' + (isSpace ? ' space-char' : '');
          prevSpan.removeAttribute('style');
        }
        
        el.progressFill.style.width = `${(state.totalCompletedChars / state.totalCharacters) * 100}%`;
        updateGuides();
        updateFloatingWpmPosition();
        calculateMetrics();
      }
      return;
    }

    if (e.key.length !== 1) return;

    const inputChar = e.key;
    const currentLine = state.lines[state.lineIdx];
    if (!currentLine) return;
    const targetChar = currentLine[state.charIdxInLine];

    if (!state.startTime) {
      startTimer();
    }

    state.totalKeystrokes++;
    const currentSpan = state.activeLineSpans[state.charIdxInLine];

    if (inputChar === targetChar) {
      // Correct input
      state.correctKeystrokes++;
      state.totalCompletedChars++;

      if (currentSpan) {
        currentSpan.className = 'c-char correct' + (targetChar === ' ' ? ' space-char' : '');
      }

      sound.playKeyClick(targetChar === ' ');

      state.charIdxInLine++;
      el.progressFill.style.width = `${(state.totalCompletedChars / state.totalCharacters) * 100}%`;

      if (state.charIdxInLine >= currentLine.length) {
        advanceToNextLine();
      } else {
        const nextSpan = state.activeLineSpans[state.charIdxInLine];
        if (nextSpan) {
          nextSpan.classList.add('active');
        }
        updateGuides();
        updateFloatingWpmPosition();
      }
    } else {
      // Incorrect typo
      state.mistakes++;
      state.totalCompletedChars++;
      state.mistakeMap[targetChar] = (state.mistakeMap[targetChar] || 0) + 1;

      if (currentSpan) {
        currentSpan.className = 'c-char incorrect' + (targetChar === ' ' ? ' space-char' : '');
        spawnTypoParticle(currentSpan, inputChar);
      }

      sound.playErrorBuzz();

      state.charIdxInLine++;
      el.progressFill.style.width = `${(state.totalCompletedChars / state.totalCharacters) * 100}%`;

      if (state.charIdxInLine >= currentLine.length) {
        advanceToNextLine();
      } else {
        const nextSpan = state.activeLineSpans[state.charIdxInLine];
        if (nextSpan) {
          nextSpan.classList.add('active');
        }
        updateGuides();
        updateFloatingWpmPosition();
      }
    }

    calculateMetrics();
  }

  function animateKeycap(e) {
    let keyEl = getKeyElement(e.key);
    if (!keyEl && e.code) {
      keyEl = document.querySelector(`.k[data-code="${e.code}"]`);
    }

    if (keyEl) {
      keyEl.classList.add('pressed');
      setTimeout(() => {
        keyEl.classList.remove('pressed');
      }, 90);
    }
  }

  function spawnTypoParticle(targetSpan, typedChar) {
    if (!targetSpan) return;
    const rect = targetSpan.getBoundingClientRect();
    const particle = document.createElement('span');
    particle.className = 'typo-ghost-particle font-mono';
    particle.textContent = typedChar === ' ' ? '␣' : typedChar;
    particle.style.left = `${rect.left + rect.width / 2}px`;
    particle.style.top = `${rect.top - 6}px`;

    document.body.appendChild(particle);
    setTimeout(() => {
      if (particle.parentNode) particle.parentNode.removeChild(particle);
    }, 450);
  }

  function startTimer() {
    state.startTime = performance.now();

    if (state.timer) clearInterval(state.timer);
    state.timer = setInterval(() => {
      const elapsed = Math.floor((performance.now() - state.startTime) / 1000);
      const m = Math.floor(elapsed / 60);
      const s = elapsed % 60;
      el.hudTime.textContent = `${m}:${s < 10 ? '0' : ''}${s}`;
      calculateMetrics();
    }, 200);
  }

  function calculateMetrics() {
    if (!state.startTime) return;
    const elapsedMins = (performance.now() - state.startTime) / 60000;
    if (elapsedMins <= 0.005) return;

    const wpm = Math.max(0, Math.round((state.correctKeystrokes / 5) / elapsedMins));
    const acc = state.totalKeystrokes > 0 
      ? Math.max(0, ((state.correctKeystrokes / state.totalKeystrokes) * 100)).toFixed(0)
      : 100;

    el.hudWpm.textContent = wpm;
    el.hudAcc.innerHTML = `${acc}<small>%</small>`;
    el.floatingWpm.textContent = `${wpm} WPM`;
  }

  /* ==========================================================================
     STAR RATING EVALUATION
     ========================================================================== */
  function calculateStars(wpm, acc, mistakes) {
    if (mistakes > 1) return 0;
    // 3 Stars: 0 mistakes AND (WPM >= 35 OR Acc >= 98%)
    if (mistakes === 0 && (wpm >= 35 || acc >= 98)) {
      return 3;
    }
    // 2 Stars: <= 1 mistake AND WPM >= 20
    if (mistakes <= 1 && wpm >= 20) {
      return 2;
    }
    // 1 Star: Minimum passing (<= 1 mistake)
    return 1;
  }

  /* ==========================================================================
     LEVEL COMPLETION (UZBEK LOCALIZED)
     ========================================================================== */
  function finishLevel() {
    state.isFinished = true;
    if (state.timer) clearInterval(state.timer);
    el.floatingWpm.style.opacity = '0';

    const elapsedSecs = Math.max(1, (performance.now() - state.startTime) / 1000);
    const elapsedMins = elapsedSecs / 60;

    const finalWpm = Math.max(0, Math.round((state.correctKeystrokes / 5) / elapsedMins));
    const finalAcc = state.totalKeystrokes > 0
      ? parseFloat(((state.correctKeystrokes / state.totalKeystrokes) * 100).toFixed(1))
      : 100.0;

    const isPassed = state.mistakes <= 1;
    const stars = calculateStars(finalWpm, finalAcc, state.mistakes);

    const currentLesson = state.lessons[state.currentLessonIdx];
    saveLessonStat(currentLesson.id, finalWpm, finalAcc, stars, isPassed);

    // Populate modal metrics
    el.resWpm.textContent = finalWpm;
    el.resAcc.textContent = finalAcc.toFixed(1);
    el.resTime.textContent = `${Math.floor(elapsedSecs)}s`;
    el.resMistakes.textContent = state.mistakes;

    const card = el.resultsModal.querySelector('.results-card');
    if (card) {
      card.classList.toggle('failed-card', !isPassed);
      card.classList.toggle('passed-card', isPassed);
    }

    if (isPassed) {
      let starsHtml = '';
      for (let i = 1; i <= 3; i++) {
        starsHtml += `<span class="star ${i <= stars ? '' : 'inactive'}">★</span>`;
      }
      el.starsRow.innerHTML = starsHtml;

      if (state.mistakes === 0) {
        el.resultsHeadline.textContent = "Mukammal natija! 🎉";
        el.resultsSubtext.textContent = "0 ta xato! Keyingi dars ochildi.";
      } else {
        el.resultsHeadline.textContent = "Dars muvaffaqiyatli o'tildi! ✅";
        el.resultsSubtext.textContent = "Ajoyib ritm va bor-yo'g'i 1 ta xato. Keyingi dars ochildi!";
      }

      el.nextBtn.classList.remove('hidden');
      el.nextBtn.className = 'btn btn-pri';
      el.retryBtn.className = 'btn btn-sec';
      const retrySpan = el.retryBtn.querySelector('span');
      if (retrySpan) retrySpan.textContent = 'Qayta urinish (Enter / R)';
    } else {
      el.starsRow.innerHTML = '<span class="fail-badge-icon">❌</span><span class="fail-badge-text">Dars tugatilmadi</span>';
      el.resultsHeadline.textContent = "Dars yakunlanmadi — Qayta urinib ko'ring";
      el.resultsSubtext.textContent = `Qat'iy qoida: O'tish uchun maksimal 1 ta xatoga ruxsat beriladi. Siz ${state.mistakes} ta xato qildingiz.`;

      el.nextBtn.classList.add('hidden');
      el.retryBtn.className = 'btn btn-pri btn-retry-prominent';
      const retrySpan = el.retryBtn.querySelector('span');
      if (retrySpan) retrySpan.textContent = 'Qayta urinish (Enter / R)';
    }

    // Problem keys
    el.problemKeysContainer.innerHTML = '';
    const entries = Object.entries(state.mistakeMap);
    if (entries.length === 0) {
      el.problemKeysContainer.innerHTML = '<span class="pk-clean">✨ Hech qanday xato qilinmadi! Zo\'r natija.</span>';
    } else {
      entries.sort((a, b) => b[1] - a[1]);
      entries.forEach(([char, count]) => {
        const tag = document.createElement('span');
        tag.className = 'pk-tag';
        tag.textContent = `'${char === ' ' ? 'Bo\'sh joy' : char}' ×${count}`;
        el.problemKeysContainer.appendChild(tag);
      });
    }

    el.resultsModal.classList.remove('hidden');
  }

  function nextLesson() {
    const curLesson = state.lessons[state.currentLessonIdx];
    const isCompleted = state.savedStats[curLesson.id]?.completed;
    if (!isCompleted) {
      loadLesson(state.currentLessonIdx);
      return;
    }
    if (state.currentLessonIdx < state.lessons.length - 1) {
      loadLesson(state.currentLessonIdx + 1);
    } else {
      loadLesson(0);
    }
  }

  /* ==========================================================================
     QUICK LESSON SELECTOR DRAWER (UZBEK LOCALIZED)
     ========================================================================== */
  function toggleDrawer() {
    if (el.lessonModal.classList.contains('hidden')) {
      renderDrawer();
      el.lessonModal.classList.remove('hidden');
    } else {
      el.lessonModal.classList.add('hidden');
      focusInput();
    }
  }

  function renderDrawer() {
    el.drawerList.innerHTML = '';
    let curCat = '';

    state.lessons.forEach((l, idx) => {
      if (l.category && l.category !== curCat) {
        curCat = l.category;
        const title = document.createElement('div');
        title.className = 'drawer-category-title';
        title.textContent = curCat;
        el.drawerList.appendChild(title);
      }

      const saved = state.savedStats[l.id] || { stars: 0, bestWpm: 0, bestAcc: 0, completed: false };
      const isCompleted = saved.completed;
      const isUnlocked = idx === 0 || 
                         (state.savedStats[state.lessons[idx - 1].id]?.completed) || 
                         isCompleted;

      const row = document.createElement('div');
      let rowClass = 'drawer-row';
      if (idx === state.currentLessonIdx) rowClass += ' active';
      if (isCompleted) rowClass += ' completed-row';
      if (!isUnlocked) rowClass += ' locked-row';
      row.className = rowClass;

      let statusBadge = '';
      if (!isUnlocked) {
        statusBadge = '<span class="drawer-lock-badge">🔒 Qulflangan</span>';
      } else if (isCompleted) {
        statusBadge = `<span class="drawer-comp-badge">✓ Bajarildi (${saved.bestWpm} WPM)</span>`;
      }

      row.innerHTML = `
        <div class="drawer-row-left">
          <span class="drawer-num">${!isUnlocked ? '🔒' : l.id}</span>
          <div>
            <div class="drawer-name">${l.title}</div>
            <div class="drawer-sub">Tugmalar: ${l.targetKeys.join(', ')}</div>
          </div>
        </div>
        <div class="drawer-row-right">
          ${statusBadge}
        </div>
      `;

      if (isUnlocked) {
        row.addEventListener('click', () => {
          loadLesson(idx);
          closeModals();
        });
      }

      el.drawerList.appendChild(row);
    });
  }

  /* ==========================================================================
     TOGGLES & FOCUS
     ========================================================================== */
  function toggleSound() {
    state.soundOn = !state.soundOn;
    try {
      localStorage.setItem('typing_master_sound', state.soundOn);
    } catch (e) {}
    updateSoundUI();
  }

  function updateSoundUI() {
    const onSvgs = document.querySelectorAll('.sound-on-svg');
    const offSvgs = document.querySelectorAll('.sound-off-svg');
    const soundBtns = [el.dashSoundBtn, el.typingSoundBtn];

    soundBtns.forEach(btn => {
      if (btn) btn.classList.toggle('active', state.soundOn);
    });

    onSvgs.forEach(svg => svg.classList.toggle('hidden', !state.soundOn));
    offSvgs.forEach(svg => svg.classList.toggle('hidden', state.soundOn));
  }

  function toggleHands() {
    state.handsVisible = !state.handsVisible;
    el.handsSection.classList.toggle('hidden-section', !state.handsVisible);
    el.handsToggleBtn.classList.toggle('active', state.handsVisible);
  }

  function closeModals() {
    if (el.lessonModal) el.lessonModal.classList.add('hidden');
    if (el.resultsModal) el.resultsModal.classList.add('hidden');
    if (el.authModal) el.authModal.classList.add('hidden');
    if (el.profileModal) el.profileModal.classList.add('hidden');
    if (state.currentScreen === 'typing') {
      focusInput();
    }
  }

  function focusInput() {
    if (el.canvas) {
      try {
        el.canvas.focus({ preventScroll: true });
      } catch (e) {
        el.canvas.focus();
      }
    }
    if (el.focusReminder) {
      el.focusReminder.classList.add('hidden');
    }
  }

  /* ==========================================================================
     EVENT BINDINGS
     ========================================================================== */
  function initEvents() {
    window.addEventListener('keydown', onKeyDown, true);

    // Global document click/mousedown to auto-refocus typing canvas
    document.addEventListener('mousedown', (e) => {
      if (state.currentScreen === 'typing') {
        if (
          !el.resultsModal.classList.contains('hidden') || 
          !el.lessonModal.classList.contains('hidden') ||
          !el.authModal.classList.contains('hidden') ||
          !el.profileModal.classList.contains('hidden')
        ) {
          return;
        }
        if (e.target.closest('button') || e.target.closest('.drawer-panel') || e.target.closest('.modal-card')) {
          return;
        }
        focusInput();
      }
    });

    // Navigation Tab triggers
    if (el.navBrandBtn) el.navBrandBtn.addEventListener('click', () => switchDashboardTab('home'));
    if (el.tabNavHome) el.tabNavHome.addEventListener('click', () => switchDashboardTab('home'));
    if (el.tabNavLessons) el.tabNavLessons.addEventListener('click', () => switchDashboardTab('lessons'));
    if (el.tabNavSpeedtest) el.tabNavSpeedtest.addEventListener('click', () => switchDashboardTab('speedtest'));

    // Hero Section buttons
    if (el.heroStartLessonsBtn) el.heroStartLessonsBtn.addEventListener('click', () => switchDashboardTab('lessons'));
    if (el.heroStartSpeedtestBtn) el.heroStartSpeedtestBtn.addEventListener('click', () => switchDashboardTab('speedtest'));
    if (el.gameSprintBtn) el.gameSprintBtn.addEventListener('click', () => switchDashboardTab('speedtest'));
    if (el.gameHomerowBtn) el.gameHomerowBtn.addEventListener('click', () => {
      loadLesson(0);
      showScreen('typing');
    });
    if (el.gameSpeedtestBtn) el.gameSpeedtestBtn.addEventListener('click', () => switchDashboardTab('speedtest'));

    // Speed Test Events
    if (el.stCanvas) {
      el.stCanvas.addEventListener('click', () => {
        if (el.stReminder) el.stReminder.classList.add('hidden');
        if (!state.st.isActive && !state.st.startTime) {
          startSpeedTestTimer();
        }
        el.stCanvas.focus();
      });
    }
    if (el.stRestartBtn) el.stRestartBtn.addEventListener('click', initSpeedTest);

    // Dashboard events
    el.dashContinueBtn.addEventListener('click', continueNextPractice);
    el.dashSoundBtn.addEventListener('click', toggleSound);

    // Profile & Auth button triggers
    if (el.dashUserProfileBtn) {
      el.dashUserProfileBtn.addEventListener('click', () => {
        if (state.currentUser) openProfileModal();
        else openAuthModal('register');
      });
    }

    if (el.typingUserProfileBtn) {
      el.typingUserProfileBtn.addEventListener('click', () => {
        if (state.currentUser) openProfileModal();
        else openAuthModal('register');
      });
    }

    // Auth Modal tab triggers
    if (el.tabRegisterBtn) el.tabRegisterBtn.addEventListener('click', () => setAuthTab('register'));
    if (el.tabLoginBtn) el.tabLoginBtn.addEventListener('click', () => setAuthTab('login'));
    if (el.gotoRegisterLink) el.gotoRegisterLink.addEventListener('click', () => setAuthTab('register'));
    if (el.closeAuthBtn) el.closeAuthBtn.addEventListener('click', closeAuthModal);

    // Avatar Selection Buttons
    if (el.avatarOptionBtns) {
      el.avatarOptionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          setAvatarCompanion(btn.dataset.avatar);
        });
      });
    }

    // Skill Level Cards
    if (el.skillCards) {
      el.skillCards.forEach(card => {
        card.addEventListener('click', () => {
          el.skillCards.forEach(c => c.classList.remove('active'));
          card.classList.add('active');
          const radio = card.querySelector('input[type="radio"]');
          if (radio) {
            radio.checked = true;
            state.selectedSkill = radio.value;
          }
        });
      });
    }

    // Password Show/Hide Toggles
    if (el.regTogglePwd && el.regPassword) {
      el.regTogglePwd.addEventListener('click', () => {
        const isPwd = el.regPassword.type === 'password';
        el.regPassword.type = isPwd ? 'text' : 'password';
        el.regTogglePwd.querySelector('.pwd-eye-icon').textContent = isPwd ? '🙈' : '👁️';
      });
    }

    if (el.loginTogglePwd && el.loginPassword) {
      el.loginTogglePwd.addEventListener('click', () => {
        const isPwd = el.loginPassword.type === 'password';
        el.loginPassword.type = isPwd ? 'text' : 'password';
        el.loginTogglePwd.querySelector('.pwd-eye-icon').textContent = isPwd ? '🙈' : '👁️';
      });
    }

    // Interactive Avatar Password Cover-Eyes Focus/Blur
    if (el.regPassword) {
      el.regPassword.addEventListener('focus', () => setAvatarSecretState(true));
      el.regPassword.addEventListener('blur', () => setAvatarSecretState(false));
    }

    if (el.loginPassword) {
      el.loginPassword.addEventListener('focus', () => setAvatarSecretState(true));
      el.loginPassword.addEventListener('blur', () => setAvatarSecretState(false));
    }

    // Interactive Name Input Avatar Speech
    if (el.regFirstName) {
      el.regFirstName.addEventListener('input', (e) => {
        const val = e.target.value.trim();
        if (val && el.avatarSpeechText) {
          el.avatarSpeechText.textContent = `Ajoyib, ${val}! Endi xavfsiz parolingizni belgilang 🔒`;
        }
      });
    }

    // Auth Form Submissions
    if (el.authRegisterForm) el.authRegisterForm.addEventListener('submit', handleRegister);
    if (el.authLoginForm) el.authLoginForm.addEventListener('submit', handleLogin);
    if (el.regSubmitBtn) el.regSubmitBtn.addEventListener('click', handleRegister);
    if (el.loginSubmitBtn) el.loginSubmitBtn.addEventListener('click', handleLogin);

    // Profile Management Modal Triggers
    if (el.closeProfileBtn) el.closeProfileBtn.addEventListener('click', closeProfileModal);
    if (el.switchAccountBtn) {
      el.switchAccountBtn.addEventListener('click', () => {
        closeProfileModal();
        openAuthModal('register');
      });
    }
    if (el.logoutBtn) el.logoutBtn.addEventListener('click', handleLogout);

    // Typing View events
    el.backToDashBtn.addEventListener('click', () => showScreen('dashboard'));
    el.lessonsMenuBtn.addEventListener('click', toggleDrawer);
    el.typingSoundBtn.addEventListener('click', toggleSound);
    if (el.homeRowBtn) el.homeRowBtn.addEventListener('click', toggleHomeRowHelper);
    if (el.closeHelperBtn) {
      el.closeHelperBtn.addEventListener('click', () => {
        dismissHomeRowHelper();
        focusInput();
      });
    }
    el.handsToggleBtn.addEventListener('click', toggleHands);
    el.restartBtn.addEventListener('click', () => loadLesson(state.currentLessonIdx));

    el.canvas.addEventListener('focus', () => {
      el.focusReminder.classList.add('hidden');
    });

    el.canvas.addEventListener('blur', () => {
      setTimeout(() => {
        if (
          state.currentScreen === 'typing' &&
          !state.isFinished &&
          el.lessonModal.classList.contains('hidden') &&
          el.resultsModal.classList.contains('hidden') &&
          el.authModal.classList.contains('hidden') &&
          el.profileModal.classList.contains('hidden') &&
          document.activeElement !== el.canvas
        ) {
          el.focusReminder.classList.remove('hidden');
        }
      }, 80);
    });

    el.focusReminder.addEventListener('click', focusInput);
    el.closeDrawerBtn.addEventListener('click', closeModals);

    // Results modal buttons
    el.resHomeBtn.addEventListener('click', () => {
      closeModals();
      showScreen('dashboard');
    });
    el.retryBtn.addEventListener('click', () => loadLesson(state.currentLessonIdx));
    el.nextBtn.addEventListener('click', nextLesson);

    el.lessonModal.addEventListener('click', (e) => {
      if (e.target === el.lessonModal) closeModals();
    });

    if (el.authModal) {
      el.authModal.addEventListener('click', (e) => {
        if (e.target === el.authModal) closeAuthModal();
      });
    }

    if (el.profileModal) {
      el.profileModal.addEventListener('click', (e) => {
        if (e.target === el.profileModal) closeProfileModal();
      });
    }

    window.addEventListener('resize', () => {
      if (state.currentScreen === 'typing') {
        updateFloatingWpmPosition();
        updateGuides();
      }
    });
  }

  /* ==========================================================================
     INITIALIZATION
     ========================================================================== */
  function init() {
    CloudSync.init();
    loadUserData();
    initEvents();
    renderDashboard();
    switchDashboardTab('home');
    showScreen('dashboard');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
