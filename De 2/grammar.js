const GRAMMAR = {
  1: {
    name: "Yozuv va bosh harf",
    rule: "Nemis tilida barcha otlar bosh harf bilan yoziladi. Gap boshida esa birinchi so‘z doim bosh harfdan boshlanadi. ß uzun unli yoki diftongdan keyin, ss esa qisqa unlidan keyin yoziladi.",
    pattern: "Ot: bosh harf | uzun unli/diftong + ß | qisqa unli + ss",
    examples: [
      { de: "Das Buch ist neu.", uz: "Kitob yangi." },
      { de: "Die Straße ist lang.", uz: "Ko‘cha uzun." }
    ]
  },
  2: {
    name: "Ism so‘rash va tanishtirish",
    rule: "Ism so‘rashda heißen fe’li ishlatiladi. Du norasmiy, Sie esa rasmiy murojaatdir; rasmiy Sie har doim bosh harf bilan yoziladi.",
    pattern: "Wie + heißen + du/Sie? | Ich + heiße + ism",
    examples: [
      { de: "Wie heißt du? — Ich heiße Ali.", uz: "Isming nima? — Ismim Ali." },
      { de: "Wie heißen Sie? — Ich heiße Weber.", uz: "Ismingiz nima? — Ismim Weber." }
    ]
  },
  3: {
    name: "Olmoshlar va sein fe’li",
    rule: "sein (bo‘lmoq) fe’li hozirgi zamonda shaxsga qarab o‘zgaradi. Nemis tilida fe’l odatda ega bilan moslashadi.",
    pattern: "ich bin | du bist | er/sie/es ist | wir sind | ihr seid | sie/Sie sind",
    examples: [
      { de: "Ich bin müde.", uz: "Men charchadim." },
      { de: "Wir sind heute hier.", uz: "Biz bugun shu yerdamiz." }
    ]
  },
  4: {
    name: "Yosh va kelib chiqish",
    rule: "Yoshni nemis tilida haben bilan emas, sein bilan aytamiz. Ko‘pchilik mamlakat nomlari artiklsiz keladi; ayrimlari artikl bilan ishlatiladi: aus der Schweiz, aus den USA.",
    pattern: "Ich bin + son + Jahre alt | Ich komme aus + mamlakat",
    examples: [
      { de: "Ich bin 18 Jahre alt.", uz: "Men 18 yoshdaman." },
      { de: "Sie kommt aus Usbekistan.", uz: "U O‘zbekistondan." }
    ]
  },
  5: {
    name: "Ot jinsi va artikllar",
    rule: "Har bir nemis otining grammatik jinsi bor: der (erkak), die (ayol), das (o‘rta). Otlar bosh harf bilan yoziladi. Noaniq artikl birlikda ein/eine bo‘ladi.",
    pattern: "der/ein Tisch | die/eine Lampe | das/ein Buch",
    examples: [
      { de: "Das ist ein Tisch.", uz: "Bu bir stol." },
      { de: "Das ist eine Lampe.", uz: "Bu bir lampa." }
    ]
  },
  6: {
    name: "Asosiy gapda fe’lning o‘rni",
    rule: "Darak gapda tuslangan fe’l ikkinchi o‘rinda turadi. Gapni vaqt yoki joy bilan boshlasak, fe’l baribir ikkinchi o‘rinda qoladi va ega fe’ldan keyin keladi.",
    pattern: "Ega + fe’l + ... | Vaqt/joy + fe’l + ega + ...",
    examples: [
      { de: "Ich lerne heute Deutsch.", uz: "Men bugun nemis tilini o‘rganaman." },
      { de: "Heute lerne ich Deutsch.", uz: "Bugun men nemis tilini o‘rganaman." }
    ]
  },
  7: {
    name: "Ha/yo‘q va so‘roq so‘zli savollar",
    rule: "Ha/yo‘q javobli savolda tuslangan fe’l birinchi o‘ringa chiqadi. So‘roq so‘zi bo‘lsa, u birinchi, fe’l esa ikkinchi o‘rinda keladi.",
    pattern: "Fe’l + ega + ...? | So‘roq so‘zi + fe’l + ega + ...?",
    examples: [
      { de: "Lernst du Deutsch?", uz: "Sen nemis tilini o‘rganasanmi?" },
      { de: "Wo wohnst du?", uz: "Qayerda yashaysan?" }
    ]
  },
  8: {
    name: "Präsens: muntazam fe’l tuslanishi",
    rule: "Muntazam fe’lda -en qo‘shimchasini olib tashlab, shaxs qo‘shimchasini qo‘shamiz. du va er/sie/es shakllarida ba’zi fe’llarning o‘zak unlisi o‘zgarishi mumkin.",
    pattern: "ich -e | du -st | er/sie/es -t | wir -en | ihr -t | sie/Sie -en",
    examples: [
      { de: "Ich lerne, du lernst, er lernt.", uz: "Men o‘rganaman, sen o‘rganasan, u o‘rganadi." },
      { de: "Du fährst mit dem Bus.", uz: "Sen avtobusda borasan." }
    ]
  },
  9: {
    name: "Egalik olmoshlari",
    rule: "mein, dein, sein, ihr kabi egalik olmoshlari egasini bildiradi. Nominativda otning jinsiga qarab mein (der/das) yoki meine (die/ko‘plik) ishlatiladi.",
    pattern: "mein Vater | meine Mutter | mein Kind | meine Eltern",
    examples: [
      { de: "Das ist mein Bruder.", uz: "Bu mening akam/ukam." },
      { de: "Das sind meine Schwestern.", uz: "Bular mening opa-singillarim." }
    ]
  },
  10: {
    name: "Hafta kuni va vaqt predloglari",
    rule: "Hafta kunlari bilan am, aniq soat bilan um ishlatiladi. Soatni aytishda es ist qolipi qo‘llanadi. Halb acht — sakkizga yarim, ya’ni 7:30.",
    pattern: "am + hafta kuni | um + soat | Es ist + vaqt",
    examples: [
      { de: "Am Montag lerne ich.", uz: "Dushanba kuni o‘qiyman." },
      { de: "Der Zug kommt um acht Uhr.", uz: "Poyezd soat sakkizda keladi." }
    ]
  },
  11: {
    name: "nicht va kein bilan inkor",
    rule: "kein otni inkor qiladi va artikl kabi o‘zgaradi: kein Auto, keinen Hund, keine Tasche. nicht fe’lni, sifatni yoki butun gapni inkor qilish uchun ishlatiladi.",
    pattern: "kein + ot | nicht + sifat/fe’l/gap",
    examples: [
      { de: "Ich habe keinen Hund.", uz: "Menda it yo‘q." },
      { de: "Das Auto ist nicht neu.", uz: "Mashina yangi emas." }
    ]
  },
  12: {
    name: "Muloyim buyurtma va Akkusativ",
    rule: "Ich möchte — muloyim istak bildirish uchun ishlatiladi. Buyurtmadagi to‘g‘ridan-to‘g‘ri obyekt Akkusativda keladi; erkak jinsidagi ein, einen shakliga o‘zgaradi.",
    pattern: "Ich möchte + einen (der) / eine (die) / ein (das) + ot",
    examples: [
      { de: "Ich möchte einen Kaffee.", uz: "Menga bir kofe kerak." },
      { de: "Ich möchte eine Suppe, bitte.", uz: "Menga sho‘rva bering, iltimos." }
    ]
  },
  13: {
    name: "Akkusativ artikllari",
    rule: "To‘g‘ridan-to‘g‘ri obyekt “kimni?” yoki “nimani?” savoliga javob beradi. Akkusativda asosan der/ein o‘zgaradi: den/einen; die va das shakli o‘zgarmaydi.",
    pattern: "der → den | ein → einen | die → die | das → das",
    examples: [
      { de: "Ich sehe den Mann.", uz: "Men erkakni ko‘ryapman." },
      { de: "Sie kauft eine Tasche.", uz: "U sumka sotib olyapti." }
    ]
  },
  14: {
    name: "Modal fe’l va infinitiv",
    rule: "Modal fe’l shaxsga qarab tuslanib gapning ikkinchi o‘rnida turadi. Asosiy fe’l tuslanmagan infinitiv shaklida gap oxiriga boradi. können — qobiliyat, müssen — zarurat.",
    pattern: "Ega + modal fe’l + ... + infinitiv",
    examples: [
      { de: "Ich kann gut schwimmen.", uz: "Men yaxshi suza olaman." },
      { de: "Wir müssen heute lernen.", uz: "Biz bugun o‘qishimiz kerak." }
    ]
  },
  15: {
    name: "Perfekt: haben/sein + Partizip II",
    rule: "Og‘zaki nutqda o‘tgan zamon ko‘pincha Perfekt bilan yasaladi. Yordamchi haben yoki sein tuslanadi, Partizip II esa gap oxirida turadi. Ko‘p fe’llar haben bilan; borish-kelish kabi harakat fe’llari odatda sein bilan keladi.",
    pattern: "Ega + haben/sein (tuslangan) + ... + Partizip II",
    examples: [
      { de: "Ich habe Deutsch gelernt.", uz: "Men nemis tilini o‘rgandim." },
      { de: "Er ist nach Hause gegangen.", uz: "U uyga ketdi." }
    ]
  },
  16: {
    name: "Dativ artikllari va predloglar",
    rule: "Dativ ayrim fe’llardan (masalan, helfen) va mit, bei, zu kabi predloglardan keyin keladi. Artikllar: der→dem, die→der, das→dem, ko‘plik die→den; ko‘plik otiga ko‘pincha -n qo‘shiladi.",
    pattern: "mit + Dativ | helfen + Dativ | der→dem, die→der, das→dem",
    examples: [
      { de: "Ich helfe dem Kind.", uz: "Men bolaga yordam beraman." },
      { de: "Sie fährt mit der Bahn.", uz: "U poyezdda boradi." }
    ]
  },
  17: {
    name: "Komparativ va Superlativ",
    rule: "Taqqoslash darajasi uchun sifatga ko‘pincha -er qo‘shiladi va taqqoslanayotgan narsadan oldin als keladi. Eng yuqori daraja am ...-sten yoki ot oldida der/die/das ...-ste bilan yasaladi.",
    pattern: "sifat + -er + als | am + sifat + -(e)sten",
    examples: [
      { de: "Mein Zimmer ist größer als dein Zimmer.", uz: "Xonam sening xonangdan kattaroq." },
      { de: "Das ist am besten.", uz: "Bu eng yaxshisi." }
    ]
  },
  18: {
    name: "Ajraladigan old qo‘shimchalar",
    rule: "Asosiy gapda tuslangan fe’lning ajraladigan old qo‘shimchasi gap oxiriga boradi. Modal fe’l bilan esa ajraladigan fe’l infinitiv holda birga yozilib, oxirda turadi.",
    pattern: "Ega + tuslangan fe’l + ... + old qo‘shimcha | modal + ... + infinitiv",
    examples: [
      { de: "Ich stehe um sieben Uhr auf.", uz: "Men soat yettida turaman." },
      { de: "Ich muss früh aufstehen.", uz: "Men erta turishim kerak." }
    ]
  },
  19: {
    name: "Yo‘nalish va buyruq mayli",
    rule: "Yo‘l ko‘rsatishda buyruq mayli ishlatiladi: rasmiy shakl Sie bilan, norasmiy shakl du bilan tuziladi. zu predlogi Dativ talab qiladi: zu dem → zum, zu der → zur.",
    pattern: "Gehen Sie + yo‘nalish | Geh + yo‘nalish | zu dem = zum",
    examples: [
      { de: "Gehen Sie geradeaus und dann links.", uz: "To‘g‘ri yuring, keyin chapga." },
      { de: "Der Bahnhof ist neben dem Hotel.", uz: "Vokzal mehmonxona yonida." }
    ]
  },
  20: {
    name: "es gibt va joy predloglari",
    rule: "Biror narsa mavjudligini es gibt + Akkusativ bilan aytamiz. Ikki tomonlama predloglarda wo? (qayerda?) Dativni, wohin? (qayerga?) Akkusativni talab qiladi.",
    pattern: "Es gibt + Akkusativ | wo? + Dativ | wohin? + Akkusativ",
    examples: [
      { de: "Es gibt einen Tisch im Zimmer.", uz: "Xonada stol bor." },
      { de: "Das Buch liegt auf dem Tisch.", uz: "Kitob stol ustida." }
    ]
  },
  21: {
    name: "weil va dass bilan ergash gap",
    rule: "weil (chunki) va dass (…ligini) ergash gap boshlaydi. Ergash gapdagi tuslangan fe’l oxirga boradi va undan oldin vergul qo‘yiladi.",
    pattern: "Asosiy gap, weil/dass + ega + ... + fe’l",
    examples: [
      { de: "Ich lerne, weil ich eine Prüfung habe.", uz: "Imtihonim borligi uchun o‘qiyapman." },
      { de: "Ich denke, dass Deutsch interessant ist.", uz: "Menimcha, nemis tili qiziqarli." }
    ]
  },
  22: {
    name: "Futur va wenn ergash gapi",
    rule: "Kelajakni vaqt ko‘rsatkichi bilan Präsensda yoki werden + infinitiv bilan ifodalash mumkin. wenn (agar/qachon) ergash gapida fe’l oxirga boradi; ergash gap oldinda kelsa, asosiy gap fe’l bilan boshlanadi.",
    pattern: "Ega + werden + ... + infinitiv | Wenn + ega + ... + fe’l, fe’l + ega + ...",
    examples: [
      { de: "Morgen werde ich Deutsch lernen.", uz: "Ertaga nemis tilini o‘rganaman." },
      { de: "Wenn ich Zeit habe, besuche ich dich.", uz: "Vaqtim bo‘lsa, seni ko‘rgani boraman." }
    ]
  },
  23: {
    name: "Rasmiy va norasmiy muloqot",
    rule: "Do‘stga du/dein, rasmiy murojaatda Sie/Ihr ishlatiladi; rasmiy olmoshlar bosh harf bilan yoziladi. Muloyim iltimosda können fe’lining Konjunktiv II shakli qo‘llanadi: könnten.",
    pattern: "Norasmiy: Hallo + du | Rasmiy: Sehr geehrte/r ... + Sie | Könnten Sie ...?",
    examples: [
      { de: "Könnten Sie mir bitte helfen?", uz: "Menga yordam bera olasizmi, iltimos?" },
      { de: "Hast du am Samstag Zeit?", uz: "Shanba kuni vaqting bormi?" }
    ]
  },
  24: {
    name: "Bog‘lovchilar va fe’l tartibi",
    rule: "und, aber, denn kabi teng bog‘lovchilardan keyin odatiy fe’l tartibi saqlanadi. weil va obwohl ergash gapida fe’l oxirga o‘tadi. deshalb esa asosiy gapda fe’ldan oldin kelib, fe’lning ikkinchi o‘rinda turish qoidasini saqlaydi.",
    pattern: "..., aber + ega + fe’l | ..., obwohl + ega + ... + fe’l | Deshalb + fe’l + ega + ...",
    examples: [
      { de: "Ich bin müde, aber ich lerne.", uz: "Charchadim, lekin o‘qiyapman." },
      { de: "Obwohl ich müde bin, lerne ich.", uz: "Charchagan bo‘lsam ham, o‘qiyapman." },
      { de: "Es regnet. Deshalb bleibe ich zu Hause.", uz: "Yomg‘ir yog‘yapti. Shuning uchun uyda qolaman." }
    ]
  },
  25: {
    name: "Konjunktiv II: istak va maslahat",
    rule: "Muloyim istak va xayoliy vaziyatlar uchun würde + infinitiv ishlatiladi. haben va sein ko‘pincha o‘z maxsus shaklida keladi: hätte, wäre. wenn ergash gapida hätte/wäre fe’li oxirda turadi.",
    pattern: "würde + infinitiv | Wenn + ega + ... + hätte/wäre, ega + würde + ... + infinitiv",
    examples: [
      { de: "Ich würde gern reisen.", uz: "Men sayohat qilishni istardim." },
      { de: "Wenn ich Zeit hätte, würde ich mehr lesen.", uz: "Vaqtim bo‘lsa, ko‘proq o‘qirdim." }
    ]
  }
};
