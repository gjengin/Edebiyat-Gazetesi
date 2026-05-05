/**
 * Edebiyat Telgrafı — ortak veri ve baskı mantığı
 */
(function (global) {
  "use strict";

  const EDITION_MS = 12 * 60 * 60 * 1000;
  const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
  const WORDLE_LEN = 5;

  const WEEKLY_POEMS = [
    {
      title: "Sessiz Gemi",
      lines: "Artık demir almak günü geldi ise ne yapayım;\nFırtıyanı göğsüme yoklayıp, serinim;",
      cite: "Yahya Kemal Beyatlı",
    },
    {
      title: "Aziz İstanbul",
      lines: "Mavi gök, beyaz gök,\nYarım ay, yıldız, ak;",
      cite: "Necip Fazıl Kısakürek",
    },
    {
      title: "İstanbul",
      lines: "Bu şehr-i stanbul ki bî misl ü bahâsır,\nBir sengine feda olur cihan-ı pür tefasır.",
      cite: "Yahya Kemal Beyatlı (özet)",
    },
    {
      title: "Karlı Kayın Ormanında",
      lines: "İnce ince bir kar yağıyor\nSessiz sessiz etrafa…",
      cite: "Orhan Veli Kanık",
    },
  ];

  const PERIODS = [
    { id: "tanzimat", name: "Tanzimat ve yenilikçi nesir" },
    { id: "servet", name: "Servet-i Fünûn ve tabiatçılık" },
    { id: "milli", name: "Milli edebiyat ve mavi gök" },
    { id: "garip", name: "Garip ve serbest şiir" },
    { id: "fecr", name: "Fecr-i Âtî ve millî mesele" },
  ];

  const EDITIONS = [
    {
      headlines: [
        {
          kicker: "Telgraf",
          title: "Namık Kemal yeni eseriyle matbaayı meşgul etti",
          body: "İstanbul’dan gelen telgraflara göre Kemal Bey, tiyatro salonlarında okunmak üzere kısa bir “hitabet” metni daha hazırladığını söyledi. Eleştirmenler: “Vatan şairi yine nefes aldırıyor.”",
        },
        {
          kicker: "Roman",
          title: "Recaizade Mahmut Ekrem’den “Araba” sonrası yeni rota",
          body: "Romanın ardından yazar, gazetecilere “Şimdi sırada nesirde tabiat var” dedi. Okurlar merakla bekliyor.",
        },
      ],
      interview: {
        name: "İbrahim Şinasi",
        role: "Tanzimat’ın mümessili",
        photo: "Taslak portre: Şinasi’nin gözlüklü profili (kurgu)",
        imageUrl:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/%C4%B0brahim_%C5%9Einasi.jpg/400px-%C4%B0brahim_%C5%9Einasi.jpg",
        imageAlt: "İbrahim Şinasi portresi",
        imageCredit: "Arşiv: Wikimedia Commons (kamusal maliye)",
        paras: [
          "— Efendim, gazeteniz nasıl ayakta duruyor?",
          "— Taslak ve mürekkep arasında duruyoruz. Biraz neşir, biraz tenkit; okur da biz de nefes alıyoruz.",
          "— “Şair evlenmesi” hâlâ gündemde mi?",
          "— Tiyatro salonu boş kalmadıkça gündemdedir; gülmek de ciddiyet kadar lazım.",
        ],
      },
      poem: null,
      word: "roman",
      wordHint: "Bugünkü haberlerde geçen tür: beş harf, edebî tür.",
      quizPeriod: PERIODS[0],
      quiz: [
        { q: "Tanzimat’ın ilân edildiği ferman hangisidir?", opts: ["Gülhane Hatt-ı Hümâyûnu", "Islahat Fermanı", "Erzurum Kongresi", "Lozan Antlaşması"], a: 0 },
        { q: "Şinasi’nin çıkardığı ilk özel Türk gazetesi hangisidir?", opts: ["Tercüman-ı Ahvâl", "Tasvîr-i Efkâr", "Hürriyet", "Servet-i Fünûn"], a: 0 },
        { q: "“Vatan şairi” olarak bilinen isim?", opts: ["Namık Kemal", "Ziya Paşa", "Recaizade", "Abdülhak Hamid"], a: 0 },
        { q: "Tanzimat’ta öne çıkan tiyatro eseri?", opts: ["Şair Evlenmesi", "Veda", "Gâvur İmzası", "Yaban"], a: 0 },
        { q: "“Yeni Osmanlılar” hareketi hangi yüzyılda güçlenmiştir?", opts: ["19. yüzyıl", "17. yüzyıl", "16. yüzyıl", "20. yüzyıl başı"], a: 0 },
      ],
    },
    {
      headlines: [
        {
          kicker: "Şiir",
          title: "Tevfik Fikret geceyi “Rubâb-ı Şikeste” ile ölçtüğünü söyledi",
          body: "Şair, okurlarına “Mısra mısra gece” notu düşürdü. Eleştirmenler vezin tartışmasını yeniden alevlendirdi.",
        },
        {
          kicker: "Dergi",
          title: "Servet-i Fünûn’un bu haftaki sayısı sis yüzünden gecikti",
          body: "Galata’dan gelen haber: Baskı buharı yetmedi; Hâlid Ziya Uşaklıgil roman bölümünü “biraz daha cilalayacağız” dedi.",
        },
      ],
      interview: {
        name: "Cenap Şahabettin",
        role: "Servet-i Fünûn şairi",
        photo: "Boğaz kenarında siluet (kurgu fotoğraf)",
        imageUrl:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Galata_Bridge%2C_Constantinople%2C_Turkey-LCCN2001699444.jpg/800px-Galata_Bridge%2C_Constantinople%2C_Turkey-LCCN2001699444.jpg",
        imageAlt: "Galata Köprüsü ve İstanbul manzarası, tarihî fotoğraf",
        imageCredit: "Library of Congress — kamusal maliye (ABD arşivi)",
        paras: [
          "— Tabiat şiirinde insan nerede duruyor?",
          "— İnsan tabiatın içinde durur; dışarıda değil. Gökyüzü kadar içimize de bakmak lazım.",
          "— Eleştiriler sizi yoruyor mu?",
          "— Mısra yorar; eleştiri sadece mürekkebi artırır.",
        ],
      },
      poem: null,
      word: "vezin",
      wordHint: "Tevfik Fikret’in tartıştığı şey: beş harf, aruzla ilgili.",
      quizPeriod: PERIODS[1],
      quiz: [
        { q: "Servet-i Fünûn topluluğunun önemli romancısı?", opts: ["Hâlid Ziya Uşaklıgil", "Ömer Seyfettin", "Reşat Nuri", "Yakup Kadri"], a: 0 },
        { q: "“Rubâb-ı Şikeste” kime aittir?", opts: ["Tevfik Fikret", "Mehmet Akif", "Orhan Veli", "Nazım Hikmet"], a: 0 },
        { q: "Servet-i Fünûn şiirinde sık görülen tema?", opts: ["Tabiat ve iç dünya", "Sadece destan", "Sadece hiciv", "Sadece tasavvuf"], a: 0 },
        { q: "Dergi hangi şehirde yoğunlaşmıştır?", opts: ["İstanbul", "Ankara", "İzmir", "Bursa"], a: 0 },
        { q: "Mehmet Rauf’un bilinen romanı?", opts: ["Eylül", "Kuyucaklı Yusuf", "Çalıkuşu", "Ateşten Gömlek"], a: 0 },
      ],
    },
    {
      headlines: [
        {
          kicker: "Son dakika",
          title: "Orhan Veli şiirde kafiyeyi kaldırdı!",
          body: "Şair, “İstanbul’u dinliyorum” sonrası yeni dizelerinde kafiyeyi “misafir” ilân etti. Garipçiler salonu doldurdu; muhafazakâr kalemler telgraf çekti.",
        },
        {
          kicker: "Nesir",
          title: "Sabahattin Ali’den kısa hikâye telgrafı",
          body: "Gazetecilere gönderilen notta yazar, “sokak dilinin hakkını vereceğiz” diyor. Okur postası yoğun.",
        },
      ],
      interview: {
        name: "Orhan Veli Kanık",
        role: "Şair",
        photo: "Kaldırımda şapkalı figür (temsilî çizim)",
        imageUrl:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Galata_Bridge%2C_Istanbul_%281%29.jpg/800px-Galata_Bridge%2C_Istanbul_%281%29.jpg",
        imageAlt: "Galata Köprüsü üzerinde tramvay ve yaya trafiği",
        imageCredit: "Wikimedia Commons — GNU Özgür Belgeleme Lisansı",
        paras: [
          "— Kafiye gerçekten gitti mi?",
          "— Gittiği yere gitti; biz şiire başka kapıdan giriyoruz.",
          "— Peki ya vezin?",
          "— Vezin de misafir; önemli olan şehrin sesi.",
        ],
      },
      poem: null,
      word: "şiire",
      wordHint: "Veli’nin işi: beş harf, ‘e’ ile biter (Türkçe).",
      quizPeriod: PERIODS[3],
      quiz: [
        { q: "Garip hareketinin önde gelen şairlerinden biri?", opts: ["Oktay Rifat", "Tevfik Fikret", "Abdülhak Hamid", "Ziya Paşa"], a: 0 },
        { q: "“Memleketimden İnsan Manzaraları” kime aittir?", opts: ["Nazım Hikmet", "Orhan Veli", "Cahit Sıtkı", "Necip Fazıl"], a: 0 },
        { q: "Serbest şiir tartışması hangi dönemle ilişkilendirilir?", opts: ["1940’lar", "1860’lar", "1600’ler", "1990’lar"], a: 0 },
        { q: "Garipçilerden biri değildir?", opts: ["Mehmet Âkif", "Melih Cevdet", "Oktay Rifat", "Orhan Veli"], a: 0 },
        { q: "“İstanbul’u Dinliyorum” hangi şiir kitabındadır?", opts: ["Garip", "Kuvayi Milliye", "Rubâb-ı Şikeste", "Memleketimden"], a: 0 },
      ],
    },
    {
      headlines: [
        {
          kicker: "Telgraf",
          title: "Ziya Gökalp “kök” ve “göğe” meselesini yeniden açtı",
          body: "Sosyolog-şair, millî hassasiyetin sanata yansıması için yeni dersler hazırladığını duyurdu.",
        },
        {
          kicker: "Şiir",
          title: "Mehmet Âkif’ten sahra notları",
          body: "Çanakkale cephesinden gelen dizeler gazetede yayınlanacak; matbaa “nefes kesici” bir baskı hazırlığında.",
        },
      ],
      interview: {
        name: "Mehmet Âkif Ersoy",
        role: "Şair ve mütefekkir",
        photo: "Sahra çadırı önü (arşiv hissi, kurgu)",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Mehmet_Akif_Ersoy.jpg/400px-Mehmet_Akif_Ersoy.jpg",
        imageAlt: "Mehmet Âkif Ersoy portresi",
        imageCredit: "Wikimedia Commons — kamusal maliye (Türkiye)",
        paras: [
          "— Şiir cephede ne işe yarar?",
          "— İnsanın içindeki düzeni bulur; düzen olmayınca cephe de dağılır.",
          "— İstiklâl Marşı söylenirken ne düşünürsünüz?",
          "— Milletin ortak cümlesi düşünürüm; ben sadece kalemi tuttum.",
        ],
      },
      poem: null,
      word: "vatan",
      wordHint: "Gökalp ve Akif’in ortak vurgusu: beş harf.",
      quizPeriod: PERIODS[2],
      quiz: [
        { q: "“Kızıl Elma” imgeleri hangi dönemde sıkça işlenmiştir?", opts: ["Milli edebiyat", "Divan", "Servet-i Fünûn", "Tanzimat öncesi"], a: 0 },
        { q: "İstiklâl Marşı’nın şairi?", opts: ["Mehmet Âkif Ersoy", "Ziya Gökalp", "Yahya Kemal", "Orhan Veli"], a: 0 },
        { q: "“Yeni Lisan” meselesi hangi ideyle ilişkilidir?", opts: ["Millî hassasiyet", "Garip", "Sembolizm", "Klasik aruz"], a: 0 },
        { q: "Yakup Kadri’nin Cumhuriyet dönemi romanı?", opts: ["Yaban", "Eylül", "Kiralı Konak", "Ateşten Gömlek"], a: 0 },
        { q: "Halide Edip Adıvar’ın önemli romanı?", opts: ["Ateşten Gömlek", "Çalıkuşu", "Kuyucaklı Yusuf", "Yaban"], a: 0 },
      ],
    },
    {
      headlines: [
        {
          kicker: "Dernek",
          title: "Fecr-i Âtî üyeleri yeni manifesto taslağını okudu",
          body: "Toplantıda “millî sanat” ile “fertî sanat” arasında köprü kurulacağı ilân edildi.",
        },
        {
          kicker: "Eleştiri",
          title: "Ahmet Haşim’den gece şiiri telgrafı",
          body: "Şair, “gurûb sonrası mısralar”ını yakında yayımlayacağını bildirdi; okurlar sembolist imgeler için sıraya girdi.",
        },
      ],
      interview: {
        name: "Ahmet Haşim",
        role: "Şair",
        photo: "Gece lambası ve sis (kurgu)",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Ahmed_Hashim.jpg/400px-Ahmed_Hashim.jpg",
        imageAlt: "Ahmet Haşim portresi",
        imageCredit: "Wikimedia Commons — kamusal maliye",
        paras: [
          "— Gece şiiri gündüz okunur mu?",
          "— Gündüz okunur ama gece anlaşılır.",
          "— Sembolizm okuru zorlar mı?",
          "— Okur zaten kendi sembolünü taşır; şiir sadece aynayı tutar.",
        ],
      },
      poem: null,
      word: "gazel",
      wordHint: "Divan geleneğinden beş harfli nazım biçimi.",
      quizPeriod: PERIODS[4],
      quiz: [
        { q: "Fecr-i Âtî hangi ideyle anılır?", opts: ["Millî edebiyat öncesi tartışma", "Garip", "Tanzimat fermanı", "Postmodern"], a: 0 },
        { q: "Haşim’in şiirinde belirgin üslup?", opts: ["Sembolist imgeler", "Sade halk şiiri", "Destan", "Realist roman"], a: 0 },
        { q: "Fecr-i Âtî dergisi hangi şehirde yoğunlaşmıştır?", opts: ["İstanbul", "Kars", "Bursa", "Selanik"], a: 0 },
        { q: "“Piyâle” şiiri kime aittir?", opts: ["Ahmet Haşim", "Namık Kemal", "Nazım Hikmet", "Necip Fazıl"], a: 0 },
        { q: "Fecr-i Âtî ile ilişkili isimlerden biri?", opts: ["Hüseyin Cahit", "Orhan Pamuk", "Sait Faik", "Peyami Safa"], a: 0 },
      ],
    },
    {
      headlines: [
        {
          kicker: "Roman",
          title: "Halit Ziya Uşaklıgil “Mai ve Siyah” sonrası sessizliğini bozdu",
          body: "Yazar, yeni eserinde “İstanbul salonları”na döneceğini ima etti; dedikodu sütunları doldu.",
        },
        {
          kicker: "Tiyatro",
          title: "Abdülhak Hamid “Macbeth” uyarlaması için prova başlattı",
          body: "Tiyatro severler, Hamid’in dramatik üslubunun Shakespeare ile buluşmasını merakla bekliyor.",
        },
      ],
      interview: {
        name: "Abdülhak Hamid Tarhan",
        role: "Şair ve oyun yazarı",
        photo: "Perde arkası siluet (kurgu)",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Abdulhak_Hamid_Tarhan.jpg/400px-Abdulhak_Hamid_Tarhan.jpg",
        imageAlt: "Abdülhak Hamid Tarhan portresi",
        imageCredit: "Wikimedia Commons — kamusal maliye",
        paras: [
          "— Tiyatro mu şiir mi sizi daha çok yoruyor?",
          "— İkisi de aynı nefesi harcar; fark sahne ışığında.",
          "— “Veda” hâlâ konuşuluyor mu?",
          "— Konuşuldukça yaşıyor; eser okurun göğsünde durur.",
        ],
      },
      poem: null,
      word: "nesir",
      wordHint: "Roman ve öykü türünün genel adı (beş harf).",
      quizPeriod: PERIODS[1],
      quiz: [
        { q: "“Mai ve Siyah”ın yazarı?", opts: ["Halit Ziya Uşaklıgil", "Recaizade", "Reşat Nuri", "Yakup Kadri"], a: 0 },
        { q: "Servet-i Fünûn’un edebî yenilikçiliği hangi alanda belirgindir?", opts: ["Roman ve şiir", "Sadece ilmihal", "Sadece tarih", "Sadece hat sanatı"], a: 0 },
        { q: "Abdülhak Hamid’in unvanı?", opts: ["Şair-i Azam", "Garip şairi", "Halk ozanı", "Divan şairi"], a: 0 },
        { q: "“Araba” romanının yazarı?", opts: ["Recaizade Mahmut Ekrem", "Namık Kemal", "Ziya Paşa", "Şinasi"], a: 0 },
        { q: "Servet-i Fünûn dergisi hangi türde güçlüdür?", opts: ["Edebi-yayıncılık", "Spor", "Resmi ilân", "Tarım"], a: 0 },
      ],
    },
  ];

  function getEditionIndex() {
    return Math.floor(Date.now() / EDITION_MS);
  }

  function editionToData() {
    const idx = getEditionIndex();
    const e = EDITIONS[Math.abs(idx) % EDITIONS.length];
    return { idx, data: e };
  }

  function trLower(s) {
    return String(s).toLocaleLowerCase("tr-TR");
  }

  function formatEditionLabel(idx) {
    return idx % 2 === 0 ? "Sabah baskısı" : "Akşam baskısı";
  }

  function formatDateLine() {
    const d = new Date();
    return d.toLocaleDateString("tr-TR", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  }

  function renderNews(data) {
    const el = document.getElementById("newsBlock");
    if (!el) return;
    el.innerHTML = data.headlines
      .map(
        (h) => `
          <article class="news-item">
            <p class="kicker">${h.kicker}</p>
            <h3>${h.title}</h3>
            <p class="drop-cap">${h.body}</p>
            <p class="byline">— Telgrafhane muhabiri</p>
          </article>`
      )
      .join("");
  }

  function renderInterview(inv) {
    const host = document.getElementById("interviewBlock");
    if (!host) return;
    const visual = inv.imageUrl
      ? `<figure class="figure-print"><img src="${inv.imageUrl}" alt="${inv.imageAlt || inv.name}" loading="lazy" decoding="async" onerror="this.style.display='none';var c=this.nextElementSibling;if(c)c.textContent='Görsel yüklenemedi — '+c.textContent;" /><figcaption>${inv.imageCredit || ""}</figcaption></figure>`
      : `<div class="photo-placeholder">${inv.photo || ""}</div>`;
    host.innerHTML = `
          <div class="interview-block">
            ${visual}
            <h3>${inv.name}</h3>
            <p class="byline">${inv.role} — canlandırılmış söyleşi</p>
            ${inv.paras.map((p) => `<p>${p}</p>`).join("")}
          </div>`;
  }

  function renderPoem(p) {
    const host = document.getElementById("poemBlock");
    if (!host) return;
    host.innerHTML = `
          <p class="byline">Haftalık seçki — ${new Date().toLocaleDateString("tr-TR", { year: "numeric", month: "long", day: "numeric" })}</p>
          <h3>${p.title}</h3>
          <div class="poem">${p.lines}</div>
          <cite>— ${p.cite}</cite>`;
  }

  function renderQuiz(data) {
    const form = document.getElementById("quizForm");
    if (!form) return;
    const intro = document.getElementById("quizPeriodIntro");
    if (intro) intro.textContent = "Bu baskının dönemi: " + data.quizPeriod.name + ".";
    form.innerHTML = data.quiz
      .map((item, qi) => {
        const opts = item.opts
          .map(
            (o, oi) => `
              <label data-q="${qi}" data-opt="${oi}"><input type="radio" name="q${qi}" value="${oi}" /> ${o}</label>`
          )
          .join("");
        return `<div class="quiz-q"><strong>${qi + 1}.</strong> ${item.q}${opts}</div>`;
      })
      .join("");
    const score = document.getElementById("quizScore");
    if (score) score.hidden = true;
    document.querySelectorAll("#quizForm label").forEach((l) => {
      l.classList.remove("quiz-correct", "quiz-wrong", "quiz-right-answer");
    });
  }

  const TR_KEYS = ["E", "R", "T", "Y", "U", "I", "O", "P", "Ğ", "Ü", "A", "S", "D", "F", "G", "H", "J", "K", "L", "Ş", "İ", "Z", "C", "V", "B", "N", "M", "Ö", "Ç"];

  let currentEdition = -1;
  let lastWeekIdx = -1;
  let bulmacaEdition = -1;
  let bulmacaWeek = -1;
  let targetWord = "";
  let grid = [];
  let row = 0;
  let col = 0;
  let done = false;

  function letterCounts(word) {
    const m = {};
    for (const ch of word) m[ch] = (m[ch] || 0) + 1;
    return m;
  }

  function normalizeWordleWord(word) {
    const chars = Array.from(trLower(word || ""));
    return chars.slice(0, WORDLE_LEN).join("");
  }

  function scoreGuess(guess, target) {
    const g = trLower(guess);
    const t = trLower(target);
    const res = Array(WORDLE_LEN).fill("absent");
    const tCount = letterCounts(t);
    for (let i = 0; i < WORDLE_LEN; i++) {
      if (g[i] === t[i]) {
        res[i] = "correct";
        tCount[g[i]]--;
      }
    }
    for (let i = 0; i < WORDLE_LEN; i++) {
      if (res[i] === "correct") continue;
      if (tCount[g[i]] > 0) {
        res[i] = "present";
        tCount[g[i]]--;
      }
    }
    return res;
  }

  function buildGrid() {
    const host = document.getElementById("wordleGrid");
    if (!host) return;
    host.innerHTML = "";
    for (let r = 0; r < 6; r++) {
      const rowEl = document.createElement("div");
      rowEl.className = "wordle-row";
      rowEl.dataset.r = String(r);
      for (let c = 0; c < WORDLE_LEN; c++) {
        const cell = document.createElement("div");
        cell.className = "wordle-cell";
        cell.dataset.c = String(c);
        rowEl.appendChild(cell);
      }
      host.appendChild(rowEl);
    }
  }

  function paintRow(r, guess, states) {
    const rowEl = document.querySelector(`.wordle-row[data-r="${r}"]`);
    if (!rowEl) return;
    const cells = rowEl.querySelectorAll(".wordle-cell");
    for (let c = 0; c < WORDLE_LEN; c++) {
      cells[c].textContent = guess[c].toLocaleUpperCase("tr-TR");
      cells[c].classList.add("filled", states[c]);
    }
  }

  function updateKeyboard(states, guess) {
    for (let i = 0; i < WORDLE_LEN; i++) {
      const ch = trLower(guess[i]);
      const k = document.querySelector(`.kb-key[data-l="${CSS.escape(ch)}"]`);
      if (!k) continue;
      const rank = { absent: 0, present: 1, correct: 2 };
      const cur = k.dataset.state ? rank[k.dataset.state] : -1;
      if (rank[states[i]] >= cur) {
        k.dataset.state = states[i];
        k.classList.remove("correct", "present", "absent");
        k.classList.add(states[i]);
      }
    }
  }

  function buildKeyboard() {
    const kb = document.getElementById("keyboard");
    if (!kb) return;
    kb.innerHTML = "";
    const addKey = (label, cls, data) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "kb-key " + (cls || "");
      b.textContent = label;
      if (data) b.dataset.l = data;
      b.addEventListener("click", () => onKey(data || label));
      kb.appendChild(b);
    };
    TR_KEYS.forEach((L) => addKey(L, "", trLower(L)));
    addKey("Sil", "wide", "BACK");
    addKey("Denetle", "wide", "ENTER");
  }

  function syncCells() {
    document.querySelectorAll(".wordle-row").forEach((rowEl, r) => {
      rowEl.querySelectorAll(".wordle-cell").forEach((cell, c) => {
        cell.textContent = grid[r] && grid[r][c] ? grid[r][c].toLocaleUpperCase("tr-TR") : "";
        cell.classList.toggle("filled", !!(grid[r] && grid[r][c]));
      });
    });
  }

  function onKey(key) {
    if (done) return;
    const k = typeof key === "string" ? key : "";
    if (k === "BACK") {
      if (col > 0) {
        col--;
        grid[row][col] = "";
        syncCells();
      }
      return;
    }
    if (k === "ENTER") {
      submitGuess();
      return;
    }
    if (col < WORDLE_LEN) {
      if (!grid[row]) grid[row] = Array(WORDLE_LEN).fill("");
      grid[row][col] = k;
      col++;
      syncCells();
    }
  }

  function submitGuess() {
    const msg = document.getElementById("wordleMsg");
    if (col !== WORDLE_LEN) {
      if (msg) msg.textContent = "Kelime tamamlanmalı (5 harf).";
      return;
    }
    const guess = grid[row].join("");
    const states = scoreGuess(guess, targetWord);
    paintRow(row, guess, states);
    updateKeyboard(states, guess);
    if (trLower(guess) === trLower(targetWord)) {
      done = true;
      if (msg) msg.textContent = "Tebrikler! Doğru bildiniz, baskı tamamlandı.";
      const enter = document.getElementById("wordleEnter");
      const back = document.getElementById("wordleBack");
      if (enter) enter.disabled = true;
      if (back) back.disabled = true;
    } else if (row === 5) {
      done = true;
      if (msg) msg.textContent = "Baskı bitti. Doğru kelime: " + targetWord.toLocaleUpperCase("tr-TR");
      const enter = document.getElementById("wordleEnter");
      const back = document.getElementById("wordleBack");
      if (enter) enter.disabled = true;
      if (back) back.disabled = true;
    } else {
      row++;
      col = 0;
      if (msg) msg.textContent = "";
    }
  }

  function initWordle(word, hint) {
    const hintEl = document.getElementById("wordleHint");
    const msg = document.getElementById("wordleMsg");
    const gridHost = document.getElementById("wordleGrid");
    if (!gridHost) return;
    targetWord = normalizeWordleWord(word);
    if (hintEl) hintEl.textContent = hint;
    if (msg) msg.textContent = "";
    grid = Array.from({ length: 6 }, () => Array(WORDLE_LEN).fill(""));
    row = 0;
    col = 0;
    done = false;
    const enter = document.getElementById("wordleEnter");
    const back = document.getElementById("wordleBack");
    if (enter) enter.disabled = false;
    if (back) back.disabled = false;
    buildGrid();
    buildKeyboard();
    syncCells();
    document.querySelectorAll(".kb-key").forEach((k) => {
      k.classList.remove("correct", "present", "absent");
      delete k.dataset.state;
    });
  }

  let wordleWired = false;

  function wireWordleButtons() {
    if (wordleWired) return;
    wordleWired = true;
    const enter = document.getElementById("wordleEnter");
    const back = document.getElementById("wordleBack");
    if (enter) enter.onclick = () => submitGuess();
    if (back) back.onclick = () => onKey("BACK");
    document.addEventListener("keydown", (ev) => {
      if (!document.getElementById("wordleGrid")) return;
      if (done) return;
      const t = ev.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (ev.key === "Enter") {
        ev.preventDefault();
        submitGuess();
      } else if (ev.key === "Backspace") {
        ev.preventDefault();
        onKey("BACK");
      } else if (ev.key.length === 1) {
        const ch = trLower(ev.key);
        const allowed = new Set(TR_KEYS.map((x) => trLower(x)));
        if (allowed.has(ch)) {
          ev.preventDefault();
          onKey(ch);
        }
      }
    });
  }

  let quizWired = false;

  function wireQuiz() {
    if (quizWired) return;
    quizWired = true;
    const submit = document.getElementById("quizSubmit");
    const reset = document.getElementById("quizReset");
    if (submit)
      submit.onclick = () => {
        const { data } = editionToData();
        let score = 0;
        document.querySelectorAll("#quizForm label").forEach((l) => {
          l.classList.remove("quiz-correct", "quiz-wrong", "quiz-right-answer");
        });
        data.quiz.forEach((item, qi) => {
          const sel = document.querySelector(`input[name="q${qi}"]:checked`);
          const selectedVal = sel ? Number(sel.value) : -1;
          const selectedLabel = document.querySelector(`#quizForm label[data-q="${qi}"][data-opt="${selectedVal}"]`);
          const rightLabel = document.querySelector(`#quizForm label[data-q="${qi}"][data-opt="${item.a}"]`);

          if (selectedVal === item.a) {
            score++;
            if (selectedLabel) selectedLabel.classList.add("quiz-correct");
          } else {
            if (selectedLabel) selectedLabel.classList.add("quiz-wrong");
            if (rightLabel) rightLabel.classList.add("quiz-right-answer");
          }
        });
        const out = document.getElementById("quizScore");
        if (out) {
          out.hidden = false;
          out.textContent =
            "Puanınız: " + score + " / 5 — " + (score === 5 ? "Mükemmel bir okur!" : "Bir dahaki baskıda görüşürüz.");
        }
      };
    if (reset)
      reset.onclick = () => {
        document.querySelectorAll('#quizForm input[type="radio"]').forEach((r) => (r.checked = false));
        document.querySelectorAll("#quizForm label").forEach((l) => {
          l.classList.remove("quiz-correct", "quiz-wrong", "quiz-right-answer");
        });
        const out = document.getElementById("quizScore");
        if (out) out.hidden = true;
      };
  }

  function updateMeta(idx, data) {
    const dl = document.getElementById("dateLine");
    if (dl) dl.textContent = formatDateLine();
    const el = document.getElementById("editionLabel");
    if (el) el.textContent = formatEditionLabel(idx) + " · Baskı no " + idx;
    const pl = document.getElementById("periodLine");
    if (pl) pl.textContent = data.quizPeriod.name;
    const pl2 = document.getElementById("periodLineAside");
    if (pl2) pl2.textContent = data.quizPeriod.name;
  }

  function refreshHome() {
    const { idx, data } = editionToData();
    const weekIdx = Math.floor(Date.now() / WEEK_MS);
    if (idx === currentEdition && weekIdx === lastWeekIdx && document.getElementById("newsBlock") && document.getElementById("newsBlock").innerHTML) {
      return;
    }
    currentEdition = idx;
    lastWeekIdx = weekIdx;
    updateMeta(idx, data);
    renderNews(data);
    renderInterview(data.interview);
    const poem = data.poem || WEEKLY_POEMS[Math.abs(weekIdx) % WEEKLY_POEMS.length];
    renderPoem(poem);
  }

  function refreshBulmaca() {
    const { idx, data } = editionToData();
    const weekIdx = Math.floor(Date.now() / WEEK_MS);
    if (idx === bulmacaEdition && weekIdx === bulmacaWeek && document.querySelector(".wordle-row")) {
      return;
    }
    bulmacaEdition = idx;
    bulmacaWeek = weekIdx;
    updateMeta(idx, data);
    renderQuiz(data);
    initWordle(data.word, data.wordHint);
  }

  function initHome() {
    const tick = () => {
      refreshHome();
    };
    tick();
    setInterval(tick, 60 * 1000);
  }

  function initBulmaca() {
    wireWordleButtons();
    wireQuiz();
    const tick = () => {
      refreshBulmaca();
    };
    tick();
    setInterval(tick, 60 * 1000);
  }

  global.Telgraf = {
    initHome,
    initBulmaca,
    editionToData,
    formatDateLine,
    formatEditionLabel,
  };
})(typeof window !== "undefined" ? window : this);
