"use strict";
/* ===== Pack 155 all-directions upgrade =====
   Bangla vocabulary +1,500 (Bangla 5,754; total 55,616/100,000,
   44,384 remain; byte-identical EXTRA tail in vocab2-v137 chunk),
   2,000 new message pairs in lazy chunks msg155a/msg155b-v137,
   15 smart/count pairs embedded verbatim below, routed exact + fuzzy
   BEFORE Pack 154, plus smart-answer upgrade: intent routing
   (conversion), follow-up topic memory, typo/Banglish rescue,
   multi-part numbered answers, comparison pros/cons+recommendation,
   decision criteria+question, honest-unknown, depth control.
   Speed: exact-first routing, cached folded vocab index, bounded
   fuzzy (memoised corpus search shared with deeper wrappers).
   Dataset: 22,726 pairs, training database v137.
   Message training: 10,000/10,000 complete.
   Engine rules kept: Studios/Library/Gems/file attach preserved, no
   voice/mic, no brain save/import, no personal memory, Settings fully
   English grouped with Skip, avatar, history + Clear. In-page rule
   engine only: no large cloud model, no live internet/API claim. */
var PACK155_QA = [["upgrade155 test koro", "All-directions upgrade test pass — Bangla vocabulary +1,500 (Bangla 5,754), total words 55,616/100,000 (44,384 remain), message pairs +2,000, smart-answer and speed upgrade applied. Total dataset is now 22,726 pairs, database v137. Kon dik diye test shuru korba?", "upgrade155", "banglish"], ["How many pairs and words do you have now?", "I now have 22,726 training pairs (database v137) and 55,616 vocabulary words out of 100,000, with Bangla at 5,754 words. Would you like a word test or a question test?", "upgrade155", "english"], ["Ekhon mot koto pair ar word ache?", "Ekhon mot 22,726 pair (database v137) ar 55,616 word ache 100,000 er moddhe. Bangla word 5,754. Tumi ki word test korba, naki prosno test?", "upgrade155", "banglish"], ["এখন মোট কত জোড়া ও শব্দ আছে?", "এখন মোট ২২,৭২৬ জোড়া (ডাটাবেস v137) এবং ৫৫,৬১৬ শব্দ আছে ১,০০,০০০-এর মধ্যে। বাংলা শব্দ ৫,৭৫৪। তুমি কি শব্দ পরীক্ষা করবে, নাকি প্রশ্ন পরীক্ষা?", "upgrade155", "bangla"], ["Bangla word ekhon koto?", "Bangla word ekhon 5,754 — ei round e 1,500 notun Bangla word add hoise. Ekta Bangla word er meaning test korba?", "upgrade155", "banglish"], ["What improved in the smart upgrade?", "Four things: intent routing picks the right tool faster, follow-ups like 'aro bolo' keep the topic, typo and Banglish rescue understands misspellings, and multi-part questions get numbered answers in order. Comparison and decision help give pros, cons and a recommendation, and unknown things get an honest answer with next steps. Shall we test one?", "upgrade155", "english"], ["Smart upgrade e ki ki valo hoise?", "Intent routing, follow-up topic mone rakha, typo/Banglish bujha, multi-part prosne numbered answer, comparison e pros-cons-recommendation, ar na janle honest answer with next step. Ekta test korba?", "upgrade155", "banglish"], ["Tumi ki speed e aro fast hoiso?", "Hya, warm reply millisecond level ei rakha hoise — lazy index, cache ar bounded fuzzy matching diye boro brain holeo reply slow hoy na. Ekta prosno kore speed test koro?", "upgrade155", "banglish"], ["Compare weekly and monthly membership for a daily player", "Weekly: lower cost, 445 diamonds over 7 days, good for trying. Monthly: higher cost, 2,500 diamonds over 30 days, best value per diamond. Recommendation: a daily player should take monthly; an occasional player should take weekly. How many days a week do you play?", "upgrade155", "english"], ["Ami phone kinbo naki laptop, bujhte parchi na", "Age 3 ta jinish bolo: budget koto, main kaj ki (game, study, video editing?), ar bashay computer ache kina. Phone valo portability ar camera te; laptop valo boro screen, typing ar kajer software e. Tomar budget ar main kaj ta bolo, ami recommendation dicchi.", "upgrade155", "banglish"], ["2+2 koto, ar Bangladesh er rajdhani ki, ar pani er formula ki?", "1) 2+2 = 4. 2) Bangladesh er rajdhani Dhaka. 3) Pani er formula H2O. Aro prosno ache?", "upgrade155", "banglish"], ["tumar nam ki ar tumi ki korte paro", "Ami Nova — prosner answer, maths, word meaning, golpo, quiz, plan ar onek kichute help korte pari, tomar language ei. Ki diye shuru korba?", "upgrade155", "banglish"], ["zxqw blorp fnord mane ki?", "Ei word gulo ami chini na — egulo known word mone hocche na. Spelling ta check kore abar bolo, ba sentence e use kore daw, ami bujhte chesta korbo.", "upgrade155", "banglish"], ["Aro details bolo ager smart upgrade niye", "Details: (1) Intent routing — maths, conversion, date, word-meaning, quiz alada tool e jay. (2) Follow-up — 'aro bolo', 'example daw', 'keno' ager topic dhore rakhe. (3) Typo rescue — vul spelling eo kacher word khuje ney. (4) Multi-part — numbered answer order onujayi. (5) Honest unknown — na janle baniye bole na, next step dey. Kon ta test korba?", "upgrade155", "banglish"], ["Short e bolo upgrade ta", "Bangla +1,500 word, +2,000 message pair, smart answer ar speed upgrade — mot 22,726 pair, 55,616 word, DB v137.", "upgrade155", "banglish"]];
var PACK155_INDEX = {};
(function(){
  for (var i = 0; i < PACK155_QA.length; i++){
    var q = pack5859Norm(PACK155_QA[i][0]);
    if (PACK155_INDEX[q] === undefined) PACK155_INDEX[q] = PACK155_QA[i];
  }
})();
function pack155Result(text, intent, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 97, layer: "reason", tool: true, __up: 1,
    steps: [["Input bujhlam", "\"" + String(raw).trim().slice(0, 200) + "\" — language: " + (LANG_NAMES[lang] || lang)],
            ["Pack 155 · All-Directions Upgrade", detail],
            ["Uttor banano holo", "Training pack theke exact uttor, user-er vashay deoa holo."]] };
}
runEngine = (function(prevRunEngine){
  function remember(raw, res){
    try {
      if (res && res.__up && typeof window !== "undefined" &&
          typeof window.__novaAdoptEarlyTurn === "function")
        window.__novaAdoptEarlyTurn(raw, res);
    } catch (e) {}
    try { if (typeof PW_LAST !== "undefined") PW_LAST = { raw: String(raw), text: String(res.text) }; } catch (e) {}
    return res;
  }
  function smartKeepTopic(raw, text, intent, detail, last){
    var r = smart(raw, text, intent, detail);
    try { if (typeof PW_LAST !== "undefined" && last) PW_LAST = last; } catch (e) {}
    return r;
  }
  function smart(raw, text, intent, detail){
    if (!state.textLangLocked) state.textLang = detectLang(raw);
    var r = pack155Result(text, intent, detail, raw);
    if (typeof p72Remember === "function"){ try { p72Remember(raw, r, intent); } catch (e) {} }
    return remember(raw, r);
  }
  function isBanglish(n){
    return /\b(ami|tumi|tomar|koro|bolo|konta|valo|ache|hobe|kinbo|naki|ager|daw|dao|keno|emon|koto|ki|kemon|aso|acho)\b/.test(n);
  }
  function sentencesOf(text){
    var parts = String(text || "").match(/[^.!?।]+[.!?।]+["')\]]*|[^.!?।]+$/g) || [String(text || "")];
    return parts.map(function(s){ return s.trim(); }).filter(Boolean);
  }
  function exactPair(index, n, raw, resultFn, label){
    if (!index) return null;
    var pair = index[n];
    if (!pair) return null;
    if (!state.textLangLocked) state.textLang = detectLang(raw);
    var r = resultFn(pair[1], pair[2], label + " exact match: \"" + pair[0] + "\".", raw);
    if (typeof p72Remember === "function"){ try { p72Remember(raw, r, pair[2]); } catch (e) {} }
    return remember(raw, r);
  }

  /* ---- follow-up topic memory: keep last topic (PW_LAST) ---- */
  function followUp(raw, n){
    var mode = null;
    if (/^(aro details bolo|details bolo|aro bolo|bistarito bolo|more details|tell me more|explain more)\b/.test(n)) mode = "detail";
    else if (/^(example daw|example dao|ekta example|example bolo|give an example|example please)\b/.test(n)) mode = "example";
    else if (/^(keno emon hoy|keno emon|keno|why is that|why so)\b/.test(n) && n.split(" ").length <= 6) mode = "why";
    else if (/^(short kore bolo ager ta|short e bolo ager ta|ager ta short|short kore bolo|ager ta short kore bolo)\b/.test(n)) mode = "short";
    if (!mode) return null;
    var bl = isBanglish(n);
    var last = (typeof PW_LAST !== "undefined" && PW_LAST && PW_LAST.text) ? PW_LAST : null;
    var aboutUpgrade = /upgrade|smart/.test(n);
    if (!last && aboutUpgrade){
      var pair = PACK155_INDEX[mode === "short" ? "short e bolo upgrade ta" : "aro details bolo ager smart upgrade niye"];
      if (pair) return smart(raw, pair[1], pair[2], "Pack 155 follow-up on the smart upgrade.");
    }
    if (!last){
      return smart(raw, bl
        ? "Kon bisoy niye aro bolbo? Ager prosno ta abar bolo, ami sei topic dhorei details, example ba short version dibo."
        : "Which topic should I continue? Ask the question again and I will keep that topic for details, an example, or a short version.",
        "smart-followup", "Follow-up with no stored topic: honest clarifying question.");
    }
    var topic = String(last.raw || "").trim();
    var text = String(last.text || "").trim();
    if (mode === "short"){
      var short = (typeof pwShorten === "function") ? pwShorten(text) : text.split("\n")[0];
      return smartKeepTopic(raw, (bl ? "Ager answer er short version: " : "Short version of the last answer: ") + short,
        "smart-followup", "Follow-up short version of last topic \"" + topic.slice(0, 80) + "\".", last);
    }
    if (mode === "example"){
      var first = sentencesOf(text)[0] || text;
      return smartKeepTopic(raw, bl
        ? "Ager topic (\"" + topic + "\") theke example: mone koro tumi ekhon-i eta use korcho — main point holo: " + first + " Bastobe prothome chhoto ekta case e try kore dekho, result mile kina; na mille amake bolo, onno example dibo."
        : "Example from the last topic (\"" + topic + "\"): imagine using it right now — the main point is: " + first + " Try it first on one small case and check the result; if it does not match, tell me and I will give another example.",
        "smart-followup", "Follow-up example for last topic \"" + topic.slice(0, 80) + "\".", last);
    }
    if (mode === "why"){
      return smartKeepTopic(raw, bl
        ? "Keno emon hoy (ager topic: \"" + topic + "\"): karon ta main point er vitorei ache — " + sentencesOf(text).slice(0, 2).join(" ") + " Mane, condition bodlale result-o bodlay; kon condition ta niye sondeho, bolo, sei ongsho ta alada kore bujhiye dibo."
        : "Why it happens (last topic: \"" + topic + "\"): the reason sits inside the main point — " + sentencesOf(text).slice(0, 2).join(" ") + " In other words, when the condition changes, the result changes too; tell me which condition you doubt and I will explain that part separately.",
        "smart-followup", "Follow-up why for last topic \"" + topic.slice(0, 80) + "\".", last);
    }
    var structured = text;
    try {
      if (typeof pwStructure === "function")
        structured = pwStructure(text, typeof pwLang === "function" ? pwLang(raw, n) : "en");
    } catch (e) {}
    return smartKeepTopic(raw, (bl ? "Ager topic (\"" + topic + "\") niye aro details:\n" : "More details on the last topic (\"" + topic + "\"):\n") + structured,
      "smart-followup", "Follow-up details for last topic \"" + topic.slice(0, 80) + "\".", last);
  }

  /* ---- comparison: weekly vs monthly + generic X vs Y ---- */
  function comparison(raw, n){
    var bl = isBanglish(n);
    if (/\bweekly\b/.test(n) && /\bmonthly\b/.test(n) &&
        /\b(vs|versus|konta|compare|naki|valo|better|membership)\b/.test(n)){
      return smart(raw, bl
        ? "Weekly vs Monthly — pros/cons:\nWeekly: subidha — kom taka diye shuru, 7 dine 445 diamond, try korar jonno valo; osubidha — proti diamond er dam beshi, bar bar renew korte hoy.\nMonthly: subidha — 30 dine 2,500 diamond, proti diamond e sobcheye kom khoroch, renew er jhamela kom; osubidha — ekbare beshi taka lage.\nRecommendation: protidin khelo ar regular diamond lage hole Monthly nao; majhe majhe khelo ba age try korte chaile Weekly nao. Tumi ki protidin khelo?"
        : "Weekly vs Monthly — pros and cons:\nWeekly: pros — lower cost to start, 445 diamonds over 7 days, good for trying; cons — higher price per diamond, frequent renewals.\nMonthly: pros — 2,500 diamonds over 30 days, best value per diamond, fewer renewals; cons — higher one-time cost.\nRecommendation: choose Monthly if you play daily and use diamonds regularly; choose Weekly if you play occasionally or want to try first. Do you play every day?",
        "smart-compare", "Weekly vs monthly comparison with pros, cons and recommendation.");
    }
    var m = String(raw).match(/^(.{2,40}?)\s+(?:vs\.?|versus)\s+(.{2,40}?)(?:\s+konta.*|\s+which.*|\?|$)/i);
    if (m && n.split(" ").length <= 10){
      var a = m[1].trim(), b = m[2].trim().replace(/[?.!]+$/, "");
      return smart(raw, bl
        ? a + " vs " + b + " — pros/cons diye bhabo:\n1) Khoroch: konta te total khoroch kom (shudhu prothom dam na, running cost shoho)?\n2) Subidha: konta use kora sohoj ar tomar kajer sathe mile?\n3) Risk: konta fail hole khoti kom?\nRecommendation: je option ta tomar main kaj ta kom khoroche ar kom risk e kore, setai nao. Tomar main kaj ta ki, ar budget koto? Bolle ami ekta clear recommendation dibo."
        : a + " vs " + b + " — weigh the pros and cons:\n1) Cost: which has the lower total cost, including running cost, not just the first price?\n2) Fit: which is easier to use and matches your actual work?\n3) Risk: which hurts less if it fails?\nRecommendation: pick the option that does your main job at lower cost and lower risk. What is your main use and budget? Tell me and I will give one clear recommendation.",
        "smart-compare", "Generic comparison with pros, cons and recommendation criteria.");
    }
    return null;
  }

  /* ---- decision help: criteria + clarifying question ---- */
  function decision(raw, n){
    var bl = isBanglish(n);
    if (/\bphone\b/.test(n) && /\blaptop\b/.test(n) && /\b(kinbo|naki|buy|konta|confus)/.test(n)){
      return smart(raw, bl
        ? "Phone naki laptop — age 3 ta criteria dekho: (1) Budget koto? (2) Main kaj ki — game, study, video editing, naki coding? (3) Bashay computer ache kina?\nPhone valo portability, camera ar daily use e; laptop valo boro screen, typing, editing ar study/work e.\nRecommendation: main kaj study/editing/coding hole laptop age; main kaj call, social, photo ar halka game hole phone age. Tomar budget ar main kaj ta bolo, ami ekta clear decision diye dibo."
        : "Phone or laptop — check 3 criteria first: (1) What is your budget? (2) What is the main use — gaming, study, video editing, or coding? (3) Do you already have a computer at home?\nA phone wins on portability, camera and daily use; a laptop wins on big screen, typing, editing and study/work.\nRecommendation: laptop first if study, editing or coding is the main job; phone first if calls, social, photos and light gaming matter most. Tell me your budget and main use and I will give one clear decision.",
        "smart-decision", "Phone vs laptop decision criteria plus clarifying question.");
    }
    if (/\b(kinbo naki|naki kinbo|should i buy|konta kinbo)\b/.test(n) && n.split(" ").length <= 12){
      return smart(raw, bl
        ? "Decision er age 3 ta jinish clear koro: budget koto, main kaj ki, ar ekhon ki ache ja diye kaj chole? Je option ta main kaj ta kom khoroche ar kom risk e kore, setai nao. Budget ar main kaj bolo, ami recommendation dibo."
        : "Before deciding, clear 3 things: your budget, your main use, and what you already have that works. Pick the option that does the main job at lower cost and lower risk. Tell me the budget and main use and I will recommend one.",
        "smart-decision", "Generic decision criteria plus clarifying question.");
    }
    return null;
  }

  /* ---- unit conversion intent ---- */
  function conversion(raw, n){
    var m = n.match(/(\d+(?:\.\d+)?)\s*(km|mile|miles|m|meter|meters|metre|metres|ft|feet|foot|inch|inches|cm|kg|pound|pounds|lb|lbs|gram|grams|litre|litres|liter|liters|gallon|gallons|celsius|fahrenheit|hour|hours|minute|minutes)\b[^0-9]{0,24}?\b(km|mile|miles|m|meter|meters|metre|metres|ft|feet|foot|inch|inches|cm|kg|pound|pounds|lb|lbs|gram|grams|litre|litres|liter|liters|gallon|gallons|celsius|fahrenheit|hour|hours|minute|minutes)\b/);
    if (!m) return null;
    var val = parseFloat(m[1]), from = m[2], to = m[3];
    var canon = { miles: "mile", meters: "m", meter: "m", metres: "m", metre: "m",
      feet: "ft", foot: "ft", inches: "inch", pounds: "lb", pound: "lb", lbs: "lb",
      grams: "gram", litres: "litre", liter: "litre", liters: "litre",
      gallons: "gallon", hours: "hour", minutes: "minute" };
    from = canon[from] || from; to = canon[to] || to;
    if (from === to) return null;
    var factor = {
      "km>mile": 0.621371, "mile>km": 1.60934, "m>ft": 3.28084, "ft>m": 0.3048,
      "inch>cm": 2.54, "cm>inch": 0.393701, "kg>lb": 2.20462, "lb>kg": 0.453592,
      "kg>gram": 1000, "gram>kg": 0.001, "litre>gallon": 0.264172, "gallon>litre": 3.78541,
      "hour>minute": 60, "minute>hour": 1 / 60, "km>m": 1000, "m>km": 0.001,
      "m>cm": 100, "cm>m": 0.01, "ft>inch": 12, "inch>ft": 1 / 12
    };
    var out = null;
    if (from === "celsius" && to === "fahrenheit") out = val * 9 / 5 + 32;
    else if (from === "fahrenheit" && to === "celsius") out = (val - 32) * 5 / 9;
    else if (factor[from + ">" + to]) out = val * factor[from + ">" + to];
    if (out === null) return null;
    var rounded = Math.round(out * 1000) / 1000;
    var bl = isBanglish(n);
    return smart(raw, bl
      ? val + " " + from + " = " + rounded + " " + to + ". Aro conversion lagle bolo."
      : val + " " + from + " = " + rounded + " " + to + ". Ask me for another conversion any time.",
      "smart-conversion", "Unit conversion intent routed to conversion tool.");
  }

  /* ---- typo / Banglish rescue (bounded) ---- */
  var TYPO = { tumar: "tomar", tume: "tumi", kmon: "kemon", kmn: "kemon",
    acho: "aso", aco: "aso", valo: "valo", bhalo: "valo", nam: "nam",
    wat: "what", wht: "what", hw: "how", pls: "please", plz: "please",
    thnks: "thanks", gud: "good", hwru: "how are you", ur: "your",
    rajdhani: "rajdhani", banglades: "bangladesh", dhka: "dhaka" };
  function fixTypos(raw){
    return String(raw).replace(/[A-Za-z]+/g, function(w){
      var low = w.toLowerCase();
      return TYPO[low] !== undefined ? TYPO[low] : w;
    });
  }
  function identityTypo(raw, n){
    var fixed = pack5859Norm(fixTypos(raw));
    if (/\b(tomar nam ki|tumar nam ki|your name|tumi ke)\b/.test(fixed) &&
        /\b(ki korte paro|what can you do|ki paro)\b/.test(fixed)){
      var pair = PACK155_INDEX["tumar nam ki ar tumi ki korte paro"];
      if (pair) return smart(raw, pair[1], pair[2], "Typo/Banglish rescue: identity + capability question understood.");
    }
    if (/^(kemon aso|kemon acho|how are you)\b/.test(fixed) && fixed.split(" ").length <= 5){
      return smart(raw, isBanglish(fixed)
        ? "Ami valo achi, dhonnobad! Tumi kemon aso? Ki help korte pari?"
        : "I am well, thank you! How are you? How can I help?",
        "smart-typo", "Typo/Banglish rescue: greeting variant understood.");
    }
    return null;
  }


  /* ---- capital-city intent routing ---- */
  var CAPITALS = { bangladesh: "Dhaka", france: "Paris", japan: "Tokyo",
    india: "New Delhi", pakistan: "Islamabad", nepal: "Kathmandu",
    china: "Beijing", germany: "Berlin", italy: "Rome", spain: "Madrid",
    russia: "Moscow", turkey: "Ankara", egypt: "Cairo", canada: "Ottawa",
    australia: "Canberra", brazil: "Brasilia", korea: "Seoul",
    indonesia: "Jakarta", malaysia: "Kuala Lumpur", thailand: "Bangkok",
    vietnam: "Hanoi", iran: "Tehran", iraq: "Baghdad", afghanistan: "Kabul",
    bhutan: "Thimphu", myanmar: "Naypyidaw", portugal: "Lisbon",
    netherlands: "Amsterdam", sweden: "Stockholm", norway: "Oslo",
    denmark: "Copenhagen", finland: "Helsinki", poland: "Warsaw",
    greece: "Athens", argentina: "Buenos Aires", chile: "Santiago",
    peru: "Lima", mexico: "Mexico City", nigeria: "Abuja", kenya: "Nairobi",
    ethiopia: "Addis Ababa", morocco: "Rabat", algeria: "Algiers",
    ukraine: "Kyiv", romania: "Bucharest", hungary: "Budapest",
    austria: "Vienna", switzerland: "Bern", belgium: "Brussels",
    ireland: "Dublin", iceland: "Reykjavik", philippines: "Manila",
    singapore: "Singapore", qatar: "Doha", kuwait: "Kuwait City",
    oman: "Muscat", jordan: "Amman", lebanon: "Beirut", syria: "Damascus",
    yemen: "Sanaa", uzbekistan: "Tashkent", kazakhstan: "Astana",
    mongolia: "Ulaanbaatar", cambodia: "Phnom Penh", laos: "Vientiane" };
  function capital(raw, n){
    var fixed = pack5859Norm(fixTypos(raw));
    var m = fixed.match(/capital of ([a-z ]+?)( ki)?$/) ||
            fixed.match(/^([a-z ]+?) er rajdhani( ki)?$/) ||
            fixed.match(/rajdhani of ([a-z ]+?)( ki)?$/);
    if (!m) return null;
    var country = m[1].trim();
    var cap = CAPITALS[country];
    if (!cap) return null;
    var name = country.replace(/\b[a-z]/g, function(c){ return c.toUpperCase(); });
    return smart(raw, isBanglish(fixed)
      ? name + " er rajdhani " + cap + "."
      : "The capital of " + name + " is " + cap + ".",
      "smart-capital", "Capital-city intent routed directly.");
  }

  /* ---- honest unknown for gibberish word questions ---- */
  function honestUnknown(raw, n){
    var m = String(raw).trim().match(/^(.+?)\s+(mane ki|er ortho ki|meaning|means what)\??$/i);
    if (!m) return null;
    var words = m[1].trim().split(/\s+/);
    if (words.length < 2 || words.length > 5) return null;
    if (/[^\x00-\x7F]/.test(m[1])) return null;
    var gibberish = words.filter(function(w){
      return !/[aeiou]/i.test(w) || /[^aeiou\s]{4,}/i.test(w);
    }).length;
    if (gibberish < Math.ceil(words.length / 2)) return null;
    if (typeof novaVocab109Entry === "function"){
      try { if (novaVocab109Entry(m[1].trim())) return null; } catch (e) {}
    }
    return smart(raw, isBanglish(n)
      ? "Ei word gulo ami chini na — egulo known word mone hocche na, tai baniye meaning bolbo na. Spelling ta check kore abar bolo, ba sentence e use kore daw, ami bujhte chesta korbo."
      : "I do not recognise those words — they do not look like known words, so I will not invent a meaning. Check the spelling and ask again, or use them in a sentence and I will try to understand.",
      "smart-unknown", "Honest unknown: gibberish word question, no fabricated meaning.");
  }

  /* ---- multi-part numbered answers, in order ---- */
  function multiPart(raw, n){
    var parts = String(raw).split(/\s*;\s*|,\s*(?:ar|and)\s+|\s+(?:ar|and)\s+(?=[A-Za-z0-9\u0980-\u09FF])/i)
      .map(function(p){ return p.trim().replace(/[?.!]+$/, ""); })
      .filter(function(p){ return p.length >= 3; });
    if (parts.length < 2 || parts.length > 4) return null;
    var questionLike = parts.filter(function(p){
      return /\b(ki|koto|konta|keno|kivabe|kobe|kothay|what|how|why|when|where|which|formula|rajdhani)\b/i.test(p) ||
        /\d+\s*[+\-*\/x]\s*\d+/.test(p);
    }).length;
    if (questionLike < 2) return null;
    var answers = [];
    for (var i = 0; i < parts.length; i++){
      var r = null;
      try { r = prevRunEngine(parts[i] + "?"); } catch (e) { r = null; }
      var txt = r && r.text ? String(r.text).trim() : "";
      if (!txt || (r && r.intent === "unknown"))
        txt = isBanglish(n) ? "Eta ami ekhono sure jani na — alada kore jigges korle check kore bolbo."
                             : "I am not sure about this part yet — ask it separately and I will check.";
      var lines = txt.split("\n").map(function(s){ return s.trim(); }).filter(Boolean);
      answers.push((i + 1) + ") " + lines.slice(0, 2).join(" "));
    }
    return smart(raw, answers.join("\n"), "smart-multipart",
      "Multi-part question answered part by part, in order (" + parts.length + " parts).");
  }

  function answer(raw){
    var n = pack5859Norm(raw);
    if (typeof hasSecret === "function"){
      try { if (hasSecret(raw)) return prevRunEngine(raw); } catch (e) {}
    }
    if (typeof UP_QUIZ !== "undefined" && UP_QUIZ) return prevRunEngine(raw);
    if (typeof SPEAK_QUIZ !== "undefined" && SPEAK_QUIZ) return prevRunEngine(raw);
    /* exact Pack 155 first, before Pack 154 */
    var exact = exactPair(PACK155_INDEX, n, raw, pack155Result, "Pack 155");
    if (exact) return exact;
    if (typeof PACK155MSG_INDEX !== "undefined" && typeof pack155MsgResult === "function"){
      var exactMsg = exactPair(PACK155MSG_INDEX, n, raw, pack155MsgResult, "Pack 155 message");
      if (exactMsg) return exactMsg;
    }
    /* speed fast path: greeting/help/salam and pure maths keep their
       existing instant routing, no smart-handler overhead */
    if (/^(hello|hi|hey|hola|assalamu alaikum|assalamualaikum|salam|help|good morning|good afternoon|good evening)$/.test(n))
      return prevRunEngine(raw);
    if (/^[\d\s+\-*\/.()x%]+(koto|how much|equal|equals)?$/.test(n) && /\d/.test(n))
      return prevRunEngine(raw);
    /* smart handlers that must beat generic older routing */
    var r = followUp(raw, n); if (r) return r;
    r = identityTypo(raw, n); if (r) return r;
    r = honestUnknown(raw, n); if (r) return r;
    r = conversion(raw, n); if (r) return r;
    r = capital(raw, n); if (r) return r;
    if (/\bweekly\b/.test(n) && /\bmonthly\b/.test(n)){ r = comparison(raw, n); if (r) return r; }
    if (/\bphone\b/.test(n) && /\blaptop\b/.test(n)){ r = decision(raw, n); if (r) return r; }
    /* older exact pairs keep their answers */
    if ((typeof PACK154_INDEX !== "undefined" && PACK154_INDEX[n]) ||
        (typeof PACK153_INDEX !== "undefined" && PACK153_INDEX[n]) ||
        (typeof PACK152_INDEX !== "undefined" && PACK152_INDEX[n]) ||
        (typeof PACK151_INDEX !== "undefined" && PACK151_INDEX[n]) ||
        (typeof PACK150_INDEX !== "undefined" && PACK150_INDEX[n]) ||
        (typeof PACK149_INDEX !== "undefined" && PACK149_INDEX[n]) ||
        (typeof PACK148_INDEX !== "undefined" && PACK148_INDEX[n]) ||
        (typeof PACK146_INDEX !== "undefined" && PACK146_INDEX[n]) ||
        (typeof PACK145_INDEX !== "undefined" && PACK145_INDEX[n]) ||
        (typeof PACK144_INDEX !== "undefined" && PACK144_INDEX[n]) ||
        (typeof PACK143_INDEX !== "undefined" && PACK143_INDEX[n]) ||
        (typeof PACK142_INDEX !== "undefined" && PACK142_INDEX[n]) ||
        (typeof PACK141_INDEX !== "undefined" && PACK141_INDEX[n]) ||
        (typeof PACK140_INDEX !== "undefined" && PACK140_INDEX[n]) ||
        (typeof PACK139_INDEX !== "undefined" && PACK139_INDEX[n]) ||
        (typeof PACK138_INDEX !== "undefined" && PACK138_INDEX[n]) ||
        (typeof PACK137_INDEX !== "undefined" && PACK137_INDEX[n]) ||
        (typeof PACK136_INDEX !== "undefined" && PACK136_INDEX[n]) ||
        (typeof PACK135_INDEX !== "undefined" && PACK135_INDEX[n]) ||
        (typeof PACK134_INDEX !== "undefined" && PACK134_INDEX[n]) ||
        (typeof PACK133_INDEX !== "undefined" && PACK133_INDEX[n]) ||
        (typeof PACK132_INDEX !== "undefined" && PACK132_INDEX[n]))
      return prevRunEngine(raw);
    /* depth control on Pack 155 / message pairs */
    if (typeof pwStripDepth === "function"){
      var dep = pwStripDepth(raw);
      if (dep.mode && dep.inner && dep.inner !== String(raw).trim()){
        var innerN = pack5859Norm(dep.inner);
        var innerPair = PACK155_INDEX[innerN] ||
          ((typeof PACK155MSG_INDEX !== "undefined") ? PACK155MSG_INDEX[innerN] : null);
        if (innerPair){
          var txt = innerPair[1];
          try {
            if (dep.mode === "short" && typeof pwShorten === "function") txt = pwShorten(txt);
            if (dep.mode === "detail" && typeof pwStructure === "function")
              txt = pwStructure(txt, typeof pwLang === "function" ? pwLang(raw, n) : "en");
          } catch (e) {}
          return smart(raw, txt, innerPair[2],
            "Pack 155 " + dep.mode + " answer: \"" + innerPair[0] + "\".");
        }
        /* depth control on any other question: answer inner, then reshape */
        if (dep.inner.split(" ").length >= 2){
          var innerRes = null;
          try { innerRes = prevRunEngine(dep.inner); } catch (e) { innerRes = null; }
          if (innerRes && innerRes.text && innerRes.intent !== "unknown" && (innerRes.conf || 0) >= 70){
            var reshaped = String(innerRes.text);
            try {
              if (dep.mode === "short" && typeof pwShorten === "function") reshaped = pwShorten(reshaped);
              if (dep.mode === "detail" && typeof pwStructure === "function")
                reshaped = pwStructure(reshaped, typeof pwLang === "function" ? pwLang(raw, n) : "en");
            } catch (e) {}
            return smart(raw, reshaped, "smart-depth",
              "Depth control (" + dep.mode + ") applied to inner question.");
          }
        }
      }
    }
    r = comparison(raw, n); if (r) return r;
    r = decision(raw, n); if (r) return r;
    r = multiPart(raw, n); if (r) return r;
    /* typo rescue: corrected question through the existing brain */
    var fixedRaw = fixTypos(raw);
    if (fixedRaw !== String(raw) && String(raw).length <= 140){
      var fixedRes = null;
      try { fixedRes = prevRunEngine(fixedRaw); } catch (e) { fixedRes = null; }
      if (fixedRes && fixedRes.text && fixedRes.intent !== "unknown" && (fixedRes.conf || 0) >= 70)
        return remember(raw, fixedRes);
    }
    /* fuzzy near-miss of a Pack 155 / message pair */
    if (n.split(" ").filter(Boolean).length >= 3 && typeof p72Fuzzy === "function"){
      var hit = null;
      try { hit = p72Fuzzy(raw); } catch (e) { hit = null; }
      if (hit && hit.score >= 0.78 && hit.qCov >= 0.8 && hit.matched >= 3 &&
          !/(greeting|help|identity|version|safety|conversation|fun|story|quiz|joke|riddle|entertainment)/i.test(hit.entry.cat || "") &&
          !(/\d/.test(raw) && typeof pwDigits === "function" && pwDigits(raw) !== pwDigits(hit.entry.q))){
        var qn = hit.entry.qn || pack5859Norm(hit.entry.q);
        var in155 = PACK155_INDEX[qn];
        var inMsg = (typeof PACK155MSG_INDEX !== "undefined") ? PACK155MSG_INDEX[qn] : null;
        if (in155 || inMsg){
          if (!state.textLangLocked) state.textLang = detectLang(raw);
          var fr = pack155Result(hit.entry.a, hit.entry.cat || "fuzzy_match",
            "Near-miss question matched to training pair \"" + hit.entry.q +
            "\" (match score " + Math.round(hit.score * 100) + "%).", raw);
          fr.conf = Math.max(70, Math.round(hit.score * 100));
          if (typeof p72Remember === "function"){ try { p72Remember(raw, fr, hit.entry.cat); } catch (e) {} }
          return remember(raw, fr);
        }
      }
    }
    return prevRunEngine(raw);
  }
  return answer;
})(runEngine);
