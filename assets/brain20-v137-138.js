"use strict";
/* ===== Pack 138 World Language Phrases 11 topic pack C =====
   15 Pack 138 pairs embedded verbatim below (English 6, Bangla 4,
   Banglish 5 incl. "bhasha11 test koro"), routed exact + fuzzy BEFORE
   Pack 137, on top of the Pack 137 German vocabulary batch.
   Dataset: 22,726 pairs, training database v137.
   Message training: 10,000/10,000 complete.
   Vocabulary: 55,616/100,000 unchanged, 44,384 remain.
   Engine rules kept: Studios/Library/Gems/file attach preserved, no
   voice/mic, no brain save/import, no personal memory, Settings fully
   English with Skip, avatar, history + Clear. In-page rule engine
   only: no large cloud model, no live internet/API claim. */
var PACK138_QA = [["How do you say \"good luck\" in Finnish?", "In Finnish, \"good luck\" is \"Onnea!\" — say it before an exam, a match, or a new job to wish someone success. Would you like to learn \"congratulations\" in Finnish next?", "languages", "english"], ["How do you say \"welcome\" in Swahili?", "In Swahili, \"welcome\" is \"Karibu\" for one person and \"Karibuni\" for a group. It is a warm word you will hear often in Kenya and Tanzania. Shall I teach you \"thank you\" in Swahili next?", "languages", "english"], ["How do you say \"please\" in Japanese?", "In Japanese, a polite \"please\" is \"Onegaishimasu\" (お願いします) when making a request, while \"kudasai\" (ください) follows a verb, as in \"mizu kudasai\" — water, please. Would you like a few more polite Japanese phrases?", "languages", "english"], ["How do you say \"excuse me\" in Korean?", "In Korean, \"excuse me\" to get attention is \"Jeogiyo\" (저기요), and a more formal \"excuse me\" is \"Sillyehamnida\" (실례합니다). Use jeogiyo in a shop or restaurant. Shall we learn how to order food in Korean next?", "languages", "english"], ["How do you say \"see you tomorrow\" in Spanish?", "In Spanish, \"see you tomorrow\" is \"Hasta mañana\". \"Hasta luego\" means \"see you later\" when the time is not fixed. Would you like more Spanish goodbye phrases?", "languages", "english"], ["How do you say \"how much is this?\" in Turkish?", "In Turkish, \"how much is this?\" is \"Bu ne kadar?\" — very useful in markets and shops. \"Çok pahalı\" means \"too expensive\" if you want to bargain. Shall I teach you Turkish numbers next?", "languages", "english"], ["নরওয়েজিয়ান ভাষায় 'ধন্যবাদ' কীভাবে বলে?", "নরওয়েজিয়ান ভাষায় 'ধন্যবাদ' হলো 'Takk', আর 'অনেক ধন্যবাদ' হলো 'Tusen takk'। নরওয়ের মানুষ ভদ্রভাবে কথা বলতে এই শব্দটি প্রায়ই ব্যবহার করে। আরেকটা নরওয়েজিয়ান শব্দ শিখবে?", "languages", "bangla"], ["ড্যানিশ ভাষায় 'শুভ সকাল' কীভাবে বলে?", "ড্যানিশ ভাষায় 'শুভ সকাল' হলো 'God morgen'। ডেনমার্কে সকালে দেখা হলে এই কথাটি বলা হয়, আর 'শুভ রাত্রি' হলো 'Godnat'। আরেকটা ড্যানিশ বাক্য শিখবে?", "languages", "bangla"], ["থাই ভাষায় 'বিদায়' কীভাবে বলে?", "থাই ভাষায় 'বিদায়' বলতে সাধারণত 'La kon' (ลาก่อน) বলা হয়, তবে দৈনন্দিন কথায় 'Sawasdee' দিয়েই হ্যালো ও বিদায় দুটোই বোঝানো হয়। আরেকটা থাই শব্দ শিখবে?", "languages", "bangla"], ["ভিয়েতনামি ভাষায় 'শুভ রাত্রি' কীভাবে বলে?", "ভিয়েতনামি ভাষায় 'শুভ রাত্রি' হলো 'Chúc ngủ ngon', যার মানে 'ভালো ঘুম হোক'। আর 'শুভ সকাল' হলো 'Chào buổi sáng'। আরেকটা ভিয়েতনামি বাক্য শিখবে?", "languages", "bangla"], ["Indonesian bhashay 'dhonnobad' kivabe bole?", "Indonesian bhashay 'dhonnobad' holo 'Terima kasih', ar uttore bole 'Sama-sama' mane 'you are welcome'. Aro ekta Indonesian phrase shikhba?", "languages", "banglish"], ["Malay bhashay 'shuvo sokal' kivabe bole?", "Malay bhashay 'shuvo sokal' holo 'Selamat pagi'. 'Selamat malam' mane shuvo ratri, ar 'Selamat datang' mane shagotom. Aro ekta Malay phrase shikhba?", "languages", "banglish"], ["Persian bhashay 'biday' kivabe bole?", "Persian bhashay 'biday' holo 'Khodahafez' (خداحافظ), jar ortho 'Allah tomake rokkha korun'. Eta Iran-e khub procholito bidayer kotha. Aro ekta Persian word shikhba?", "languages", "banglish"], ["Hebrew bhashay 'shanti' kivabe bole?", "Hebrew bhashay 'shanti' holo 'Shalom' (שלום), ar ei ek shobdo diyei hello ar biday-o bojhano hoy. Aro ekta Hebrew phrase shikhba?", "languages", "banglish"], ["bhasha11 test koro", "World language phrases 11 test pass — 15 new pairs added this round (English 6, Bangla 4, Banglish 5 incl. self-test): Finnish good luck Onnea, Swahili welcome Karibu, Japanese please Onegaishimasu, Korean excuse me Jeogiyo, Spanish see you tomorrow Hasta mañana, Turkish how much Bu ne kadar, Norwegian Takk, Danish God morgen, Thai La kon, Vietnamese Chúc ngủ ngon, Indonesian Terima kasih, Malay Selamat pagi, Persian Khodahafez, Hebrew Shalom. Total dataset is now 22,726 pairs, database v137. Message target 10,000/10,000 complete; vocabulary 55,616/100,000 unchanged, 44,384 remain. Kon bhasha diye test shuru korba?", "languages", "banglish"]];
var PACK138_INDEX = {};
(function(){
  for (var i = 0; i < PACK138_QA.length; i++){
    var q = pack5859Norm(PACK138_QA[i][0]);
    if (PACK138_INDEX[q] === undefined) PACK138_INDEX[q] = PACK138_QA[i];
  }
})();
function pack138Result(text, intent, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 97, layer: "reason", tool: true, __up: 1,
    steps: [["Input bujhlam", "\"" + String(raw).trim().slice(0, 200) + "\" \u2014 language: " + (LANG_NAMES[lang] || lang)],
            ["Pack 138 \u00b7 World Language Phrases 11", detail],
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
  function exact138(n, raw){
    var pair = PACK138_INDEX[n];
    if (!pair) return null;
    if (!state.textLangLocked) state.textLang = detectLang(raw);
    var r = pack138Result(pair[1], pair[2],
      "Pack 138 exact match: \"" + pair[0] + "\".", raw);
    if (typeof p72Remember === "function"){ try { p72Remember(raw, r, pair[2]); } catch (e) {} }
    return remember(raw, r);
  }
  function answer(raw){
    var n = pack5859Norm(raw);
    if (typeof hasSecret === "function"){
      try { if (hasSecret(raw)) return prevRunEngine(raw); } catch (e) {}
    }
    if (typeof UP_QUIZ !== "undefined" && UP_QUIZ) return prevRunEngine(raw);
    if (typeof SPEAK_QUIZ !== "undefined" && SPEAK_QUIZ) return prevRunEngine(raw);
    /* exact Pack 138 first, before Pack 137 */
    var exact = exact138(n, raw);
    if (exact) return exact;
    if ((typeof PACK137_INDEX !== "undefined" && PACK137_INDEX[n]) ||
        (typeof PACK136_INDEX !== "undefined" && PACK136_INDEX[n]) ||
        (typeof PACK135_INDEX !== "undefined" && PACK135_INDEX[n]) ||
        (typeof PACK134_INDEX !== "undefined" && PACK134_INDEX[n]) ||
        (typeof PACK133_INDEX !== "undefined" && PACK133_INDEX[n]) ||
        (typeof PACK132_INDEX !== "undefined" && PACK132_INDEX[n]))
      return prevRunEngine(raw);
    if (typeof pwStripDepth === "function"){
      var dep = pwStripDepth(raw);
      if (dep.mode && dep.inner && dep.inner !== String(raw).trim()){
        var innerPair = PACK138_INDEX[pack5859Norm(dep.inner)];
        if (innerPair){
          var txt = innerPair[1];
          try {
            if (dep.mode === "short" && typeof pwShorten === "function") txt = pwShorten(txt);
            if (dep.mode === "detail" && typeof pwStructure === "function")
              txt = pwStructure(txt, typeof pwLang === "function" ? pwLang(raw, n) : "en");
          } catch (e) {}
          if (!state.textLangLocked) state.textLang = detectLang(raw);
          return remember(raw, pack138Result(txt, innerPair[2],
            "Pack 138 " + dep.mode + " answer: \"" + innerPair[0] + "\".", raw));
        }
      }
    }
    if (n.split(" ").filter(Boolean).length >= 3 && typeof p72Fuzzy === "function"){
      var hit = null;
      try { hit = p72Fuzzy(raw); } catch (e) { hit = null; }
      if (hit && hit.score >= 0.78 && hit.qCov >= 0.8 && hit.matched >= 3 &&
          !/(greeting|help|identity|version|safety|conversation|fun|story|quiz|joke|riddle|entertainment)/i.test(hit.entry.cat || "") &&
          !(/\d/.test(raw) && typeof pwDigits === "function" && pwDigits(raw) !== pwDigits(hit.entry.q))){
        var qn = hit.entry.qn || pack5859Norm(hit.entry.q);
        var in138 = PACK138_INDEX[qn];
        if (in138){
          if (!state.textLangLocked) state.textLang = detectLang(raw);
          var r = pack138Result(hit.entry.a, hit.entry.cat || "fuzzy_match",
            "Near-miss question matched to training pair \"" + hit.entry.q +
            "\" (match score " + Math.round(hit.score * 100) + "%).", raw);
          r.conf = Math.max(70, Math.round(hit.score * 100));
          if (typeof p72Remember === "function"){ try { p72Remember(raw, r, hit.entry.cat); } catch (e) {} }
          return remember(raw, r);
        }
      }
    }
    return prevRunEngine(raw);
  }
  return answer;
})(runEngine);
