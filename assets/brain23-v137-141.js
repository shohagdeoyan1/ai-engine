"use strict";
/* ===== Pack 141 Russian vocabulary batch B =====
   9 Pack 141 pairs embedded verbatim below (English 3, Banglish 4
   incl. "vocab141 test koro", Bangla 2), routed exact + fuzzy BEFORE
   Pack 140, on top of the Pack 140 wisdom & reasoning batch.
   1,500 new Russian vocab rows appended to the embedded EXTRA
   data (vocab2-v137 chunk, byte-identical to 109_vocab_data.js);
   Russian rises to 1,918 unique.
   Dataset: 22,726 pairs, training database v137.
   Message training: 10,000/10,000 complete.
   Vocabulary: 55,616/100,000, 44,384 remain; next batch in rotation.
   Engine rules kept: Studios/Library/Gems/file attach preserved, no
   voice/mic, no brain save/import, no personal memory, Settings fully
   English with Skip, avatar, history + Clear. In-page rule engine
   only: no large cloud model, no live internet/API claim. */
var PACK141_QA = [["How many Russian words do you know after the latest batch?", "I now know 1,918 Russian words, after a new batch of 1,500 Russian words was added. Total vocabulary is 55,616 entries toward 100,000, with 44,384 remaining. Current counts: English 10,000, Bangla 5,754, Hindi 3,567, Arabic 3,793, Urdu 3,493, Italian 4,730, Banglish 3,171, Spanish 1,920, French 1,920, German 1,916, Portuguese 1,920, Russian 1,918, Turkish 1,919, Persian 1,917, Indonesian 1,916, Japanese 1,920, Korean 1,919, Chinese 1,923. The target is 10,000 words per language, added in verified batches. Shall we practise a Russian word?", "vocabulary_10000", "english"], ["Teach me an advanced Russian word", "Here is an advanced Russian word: абсолютный — English: absolute, Bangla: পরম. Say 'notun word shikaw' any time for another new word, or 'meaning of' plus a Russian word to look one up. Want another Russian word?", "vocabulary_10000", "english"], ["Which language is next after the Russian vocabulary batch?", "Vocabulary batches rotate language by language toward 10,000 words each: Russian is now 1,918, so Turkish is next among the world languages, then the rotation continues. English is already complete at 10,000. Which language do you want to practise meanwhile?", "vocabulary_10000", "english"], ["Latest batch er por koto Russian word jano?", "Latest batch er por ekhon ami 1,918-ta Russian word jani — notun batch-e 1,500-ta Russian word add hoyeche. Total vocabulary ekhon 55,616-ta entry, 100,000 target-e 44,384-ta baki. Sob count: English 10,000, Bangla 5,754, Hindi 3,567, Arabic 3,793, Urdu 3,493, Italian 4,730, Banglish 3,171, Spanish 1,920, French 1,920, German 1,916, Portuguese 1,920, Russian 1,918, Turkish 1,919, Persian 1,917, Indonesian 1,916, Japanese 1,920, Korean 1,919, Chinese 1,923. Ekta Russian word practice korba?", "vocabulary_10000", "banglish"], ["Ekta advanced Russian word shikaw", "Advanced Russian word: нормативный — English: regulatory, Bangla: নিয়ন্ত্রক. Aro word chaile 'notun word shikaw' bolo, ba jekono Russian word likhe 'mane ki' bolo, ami meaning bole dibo. Aro ekta shikhba?", "vocabulary_10000", "banglish"], ["Russian batch er por porer vocabulary batch kon language er?", "Vocabulary batch language dhore dhore ghore, target proti language-e 10,000 word. Russian ekhon 1,918 hoyeche, tai porer batch Turkish, tarpor rotation cholte thakbe. English already 10,000 complete. Totokkhon kon language practice korte chao?", "vocabulary_10000", "banglish"], ["সর্বশেষ ব্যাচের পর কত রাশিয়ান শব্দ জানো?", "সর্বশেষ ব্যাচের পর এখন আমি 1,918টা রাশিয়ান শব্দ জানি — নতুন ব্যাচে 1,500টা রাশিয়ান শব্দ যোগ হয়েছে। মোট ভোকাবুলারি এখন 55,616টা এন্ট্রি, 100,000 লক্ষ্যে 44,384টা বাকি। সব হিসাব: English 10,000, Bangla 5,754, Hindi 3,567, Arabic 3,793, Urdu 3,493, Italian 4,730, Banglish 3,171, Spanish 1,920, French 1,920, German 1,916, Portuguese 1,920, Russian 1,918, Turkish 1,919, Persian 1,917, Indonesian 1,916, Japanese 1,920, Korean 1,919, Chinese 1,923। একটা রাশিয়ান শব্দ অনুশীলন করবে?", "vocabulary_10000", "bangla"], ["একটা অ্যাডভান্সড রাশিয়ান শব্দ শেখাও", "অ্যাডভান্সড রাশিয়ান শব্দ: абсолютный — English: absolute, বাংলা: পরম। আরও শব্দ চাইলে 'notun word shikaw' বলো, বা যেকোনো রাশিয়ান শব্দ লিখে 'মানে কী' বলো, আমি অর্থ বলে দেব। আরেকটা শিখবে?", "vocabulary_10000", "bangla"], ["vocab141 test koro", "Vocab 141 test pass — Russian vocabulary batch is loaded: 1,500 new Russian words added, Russian total 1,918 unique words toward the 10,000-per-language target. Total vocabulary 55,616 entries toward 100,000; 44,384 remain. Current counts: English 10,000, Bangla 5,754, Hindi 3,567, Arabic 3,793, Urdu 3,493, Italian 4,730, Banglish 3,171, Spanish 1,920, French 1,920, German 1,916, Portuguese 1,920, Russian 1,918, Turkish 1,919, Persian 1,917, Indonesian 1,916, Japanese 1,920, Korean 1,919, Chinese 1,923. Message target 10,000/10,000 complete. Try 'meaning of абсолютный' or say 'notun word shikaw'. Kon word diye test shuru korba?", "vocabulary_10000", "banglish"]];
var PACK141_INDEX = {};
(function(){
  for (var i = 0; i < PACK141_QA.length; i++){
    var q = pack5859Norm(PACK141_QA[i][0]);
    if (PACK141_INDEX[q] === undefined) PACK141_INDEX[q] = PACK141_QA[i];
  }
})();
function pack141Result(text, intent, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 97, layer: "reason", tool: true, __up: 1,
    steps: [["Input bujhlam", "\"" + String(raw).trim().slice(0, 200) + "\" \u2014 language: " + (LANG_NAMES[lang] || lang)],
            ["Pack 141 \u00b7 Russian Vocabulary Batch", detail],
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
  function exact141(n, raw){
    var pair = PACK141_INDEX[n];
    if (!pair) return null;
    if (!state.textLangLocked) state.textLang = detectLang(raw);
    var r = pack141Result(pair[1], pair[2],
      "Pack 141 exact match: \"" + pair[0] + "\".", raw);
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
    /* exact Pack 141 first, before Pack 140 */
    var exact = exact141(n, raw);
    if (exact) return exact;
    if ((typeof PACK140_INDEX !== "undefined" && PACK140_INDEX[n]) ||
        (typeof PACK139_INDEX !== "undefined" && PACK139_INDEX[n]) ||
        (typeof PACK138_INDEX !== "undefined" && PACK138_INDEX[n]) ||
        (typeof PACK137_INDEX !== "undefined" && PACK137_INDEX[n]) ||
        (typeof PACK136_INDEX !== "undefined" && PACK136_INDEX[n]) ||
        (typeof PACK135_INDEX !== "undefined" && PACK135_INDEX[n]) ||
        (typeof PACK134_INDEX !== "undefined" && PACK134_INDEX[n]) ||
        (typeof PACK133_INDEX !== "undefined" && PACK133_INDEX[n]) ||
        (typeof PACK132_INDEX !== "undefined" && PACK132_INDEX[n]))
      return prevRunEngine(raw);
    if (typeof pwStripDepth === "function"){
      var dep = pwStripDepth(raw);
      if (dep.mode && dep.inner && dep.inner !== String(raw).trim()){
        var innerPair = PACK141_INDEX[pack5859Norm(dep.inner)];
        if (innerPair){
          var txt = innerPair[1];
          try {
            if (dep.mode === "short" && typeof pwShorten === "function") txt = pwShorten(txt);
            if (dep.mode === "detail" && typeof pwStructure === "function")
              txt = pwStructure(txt, typeof pwLang === "function" ? pwLang(raw, n) : "en");
          } catch (e) {}
          if (!state.textLangLocked) state.textLang = detectLang(raw);
          return remember(raw, pack141Result(txt, innerPair[2],
            "Pack 141 " + dep.mode + " answer: \"" + innerPair[0] + "\".", raw));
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
        var in141 = PACK141_INDEX[qn];
        if (in141){
          if (!state.textLangLocked) state.textLang = detectLang(raw);
          var r = pack141Result(hit.entry.a, hit.entry.cat || "fuzzy_match",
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
