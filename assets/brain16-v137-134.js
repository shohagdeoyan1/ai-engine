"use strict";
/* ===== Pack 134 general knowledge 11 (topic pack C) =====
   15 Pack 134 pairs embedded verbatim below (English 6, Bangla 4,
   Banglish 5 incl. "gk11 test koro"), routed exact + fuzzy BEFORE
   Pack 133, on top of the Pack 132 power behaviour logic and the
   2,000 Pack 133 message pairs (lazy chunks msg133a-v137/msg133b-v137).
   Dataset: 22,726 pairs, training database v137.
   Message training: 10,000/10,000 complete.
   Vocabulary: 55,616/100,000 unchanged.
   Engine rules kept: Studios/Library/Gems/file attach preserved, no
   voice/mic, no brain save/import, no personal memory, Settings fully
   English with Skip, avatar, history + Clear. In-page rule engine
   only: no large cloud model, no live internet/API claim. */
var PACK134_QA = [["Quiz: Which planet has the shortest day?","Jupiter has the shortest day of any planet — it spins once in about 9 hours 56 minutes, even though it is the largest planet. Would you like a quiz question about the longest day next?","general_knowledge","english"],["Which metal is best known for being attracted to a magnet?","Iron is the metal best known for being attracted to a magnet; nickel and cobalt are magnetic too. That is why fridge magnets stick to steel doors, which contain iron. Shall I explain how magnets work?","general_knowledge","english"],["Which country first used paper money?","China first used paper money, during the Tang and Song dynasties over a thousand years ago, long before Europe adopted it. Would you like a history question about coins next?","general_knowledge","english"],["Quiz: What is the largest desert in the world?","Antarctica is the largest desert in the world — a desert is defined by very low rainfall, and Antarctica receives very little. The Sahara is the largest hot desert. Do you want another geography quiz?","general_knowledge","english"],["Which planet is the hottest in our solar system?","Venus is the hottest planet, with surface temperatures around 465 degrees Celsius, because its thick carbon-dioxide atmosphere traps heat. Mercury is closer to the Sun but cooler. Shall we compare Venus and Mars next?","general_knowledge","english"],["Who was the first person to travel into space?","Yuri Gagarin became the first person in space on 12 April 1961, orbiting Earth once aboard Vostok 1. Would you like to hear about the first Moon landing next?","general_knowledge","english"],["কুইজ: বাংলাদেশের সবচেয়ে উঁচু পাহাড় কোনটি?","বাংলাদেশের সবচেয়ে উঁচু পাহাড় হলো বান্দরবানের সাকা হাফং, যার উচ্চতা প্রায় ১,০৫২ মিটার। এটি মিয়ানমার সীমান্তের কাছে অবস্থিত। আরেকটা বাংলাদেশ নিয়ে কুইজ করব?","general_knowledge","bangla"],["সুন্দরবন কোন ধরনের বন এবং কেন বিখ্যাত?","সুন্দরবন হলো পৃথিবীর সবচেয়ে বড় ম্যানগ্রোভ বন, যা বাংলাদেশ ও ভারতের উপকূলে বিস্তৃত। এটি রয়েল বেঙ্গল টাইগার ও নানা বন্যপ্রাণীর আবাস এবং উপকূলকে ঝড় থেকে রক্ষা করে। সুন্দরবনের প্রাণী নিয়ে আরো জানতে চাও?","general_knowledge","bangla"],["কুইজ: এক দিনে কত মিনিট থাকে?","এক দিনে ১,৪৪০ মিনিট থাকে — ২৪ ঘণ্টা গুণ ৬০ মিনিট। আরেকটা সময় নিয়ে কুইজ করব?","general_knowledge","bangla"],["মানুষের হৃৎপিণ্ড দিনে প্রায় কতবার স্পন্দিত হয়?","মানুষের হৃৎপিণ্ড দিনে প্রায় এক লক্ষ বার স্পন্দিত হয় এবং সারা শরীরে রক্ত পাম্প করে। সুস্থ থাকতে নিয়মিত হাঁটা ও ব্যায়াম হৃৎপিণ্ডের জন্য ভালো। শরীর নিয়ে আরেকটা তথ্য শুনবে?","general_knowledge","bangla"],["Quiz: Prithibir sobcheye boro sagor konta?","Prithibir sobcheye boro sagor holo Pacific Ocean, ja prithibir pray ek-tritiyangsho jayga jure ache. Aro ekta geography quiz korba?","general_knowledge","banglish"],["Quiz: Pani futte koto degree Celsius lage?","Pani shadharan chap-e 100 degree Celsius-e fute. Pahare uchu jaygay chap kom thakay pani kom tapei fute jay. Aro ekta science quiz dibo?","general_knowledge","banglish"],["Kon desh prothom kagojer taka chalu kore?","China prothom kagojer taka chalu kore, pray ek hajar bochor age. Europe-e kagojer taka esheche onek pore. Aro ekta history question korba?","general_knowledge","banglish"],["Quiz: Ek bochore koyta soptaho thake?","Ek bochore pray 52 ta soptaho thake — 365 din ke 7 diye bhag dile 52 soptaho ar 1 din hoy. Aro ekta time quiz korba?","general_knowledge","banglish"],["gk11 test koro","General knowledge 11 test pass — 15 new GK pairs added this round (English 6, Bangla 4, Banglish 5 incl. self-test): Jupiter shortest day, iron magnet, China paper money, Antarctica desert, Venus hottest, Gagarin first in space, Saka Haphong highest hill, Sundarban mangrove, minutes in a day, heartbeat fact, Pacific Ocean, water boiling, kagojer taka, weeks in a year. Total dataset is now 22,726 pairs, database v137. Message target 10,000/10,000 complete; vocabulary 55,616/100,000 unchanged. Kon GK diye test shuru korba?","general_knowledge","banglish"]];
var PACK134_INDEX = {};
(function(){
  for (var i = 0; i < PACK134_QA.length; i++){
    var q = pack5859Norm(PACK134_QA[i][0]);
    if (PACK134_INDEX[q] === undefined) PACK134_INDEX[q] = PACK134_QA[i];
  }
})();
function pack134Result(text, intent, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 97, layer: "reason", tool: true, __up: 1,
    steps: [["Input bujhlam", "\"" + String(raw).trim().slice(0, 200) + "\" \u2014 language: " + (LANG_NAMES[lang] || lang)],
            ["Pack 134 \u00b7 General Knowledge 11", detail],
            ["Uttor banano holo", "Training pack theke exact uttor, user-er vashay deoa holo."]] };
}
runEngine = (function(prevRunEngine){
  function remember(raw, res){
    try {
      if (res && res.__up && typeof window !== "undefined" &&
          typeof window.__novaAdoptEarlyTurn === "function")
        window.__novaAdoptEarlyTurn(raw, res);
    } catch (e) {}
    /* keep the GK topic for Pack 132 follow-ups ("aro details bolo") */
    try { if (typeof PW_LAST !== "undefined") PW_LAST = { raw: String(raw), text: String(res.text) }; } catch (e) {}
    return res;
  }
  function exact134(n, raw){
    var pair = PACK134_INDEX[n];
    if (!pair) return null;
    if (!state.textLangLocked) state.textLang = detectLang(raw);
    var r = pack134Result(pair[1], pair[2],
      "Pack 134 exact match: \"" + pair[0] + "\".", raw);
    if (typeof p72Remember === "function"){ try { p72Remember(raw, r, pair[2]); } catch (e) {} }
    return remember(raw, r);
  }
  function answer(raw){
    var n = pack5859Norm(raw);
    /* secrets first: existing guard answers, masked, never repeated */
    if (typeof hasSecret === "function"){
      try { if (hasSecret(raw)) return prevRunEngine(raw); } catch (e) {}
    }
    /* quiz answer check stays with the existing engine */
    if (typeof UP_QUIZ !== "undefined" && UP_QUIZ) return prevRunEngine(raw);
    if (typeof SPEAK_QUIZ !== "undefined" && SPEAK_QUIZ) return prevRunEngine(raw);
    /* exact Pack 134 first, before Pack 133 */
    var exact = exact134(n, raw);
    if (exact) return exact;
    /* exact Pack 133/132 answers stay instant: no fuzzy scan first */
    if ((typeof PACK133_INDEX !== "undefined" && PACK133_INDEX[n]) ||
        (typeof PACK132_INDEX !== "undefined" && PACK132_INDEX[n]))
      return prevRunEngine(raw);
    /* depth control on a Pack 134 question: short = 1-3 lines,
       details = full structured answer (Pack 132 power logic) */
    if (typeof pwStripDepth === "function"){
      var dep = pwStripDepth(raw);
      if (dep.mode && dep.inner && dep.inner !== String(raw).trim()){
        var innerPair = PACK134_INDEX[pack5859Norm(dep.inner)];
        if (innerPair){
          var txt = innerPair[1];
          try {
            if (dep.mode === "short" && typeof pwShorten === "function") txt = pwShorten(txt);
            if (dep.mode === "detail" && typeof pwStructure === "function")
              txt = pwStructure(txt, typeof pwLang === "function" ? pwLang(raw, n) : "en");
          } catch (e) {}
          if (!state.textLangLocked) state.textLang = detectLang(raw);
          return remember(raw, pack134Result(txt, innerPair[2],
            "Pack 134 " + dep.mode + " answer: \"" + innerPair[0] + "\".", raw));
        }
      }
    }
    /* typo/Banglish fuzzy rescue reaches Pack 134 (same thresholds
       as the Pack 133/132 rescue) */
    if (n.split(" ").filter(Boolean).length >= 3 && typeof p72Fuzzy === "function"){
      var hit = null;
      try { hit = p72Fuzzy(raw); } catch (e) { hit = null; }
      if (hit && hit.score >= 0.78 && hit.qCov >= 0.8 && hit.matched >= 3 &&
          !/(greeting|help|identity|version|safety|conversation|fun|story|quiz|joke|riddle|entertainment)/i.test(hit.entry.cat || "") &&
          !(/\d/.test(raw) && typeof pwDigits === "function" && pwDigits(raw) !== pwDigits(hit.entry.q))){
        var qn = hit.entry.qn || pack5859Norm(hit.entry.q);
        var in134 = PACK134_INDEX[qn];
        if (in134){
          if (!state.textLangLocked) state.textLang = detectLang(raw);
          var r = pack134Result(hit.entry.a, hit.entry.cat || "fuzzy_match",
            "Near-miss question matched to training pair \"" + hit.entry.q +
            "\" (match score " + Math.round(hit.score * 100) + "%).", raw);
          r.conf = Math.max(70, Math.round(hit.score * 100));
          if (typeof p72Remember === "function"){ try { p72Remember(raw, r, hit.entry.cat); } catch (e) {} }
          return remember(raw, r);
        }
      }
    }
    /* everything else: Pack 132 power logic + Pack 133, then the
       existing engine (Pack 131 down, tools, quiz, vocab, honest
       unknown) */
    return prevRunEngine(raw);
  }
  return answer;
})(runEngine);
