"use strict";
/* ===== Pack 136 final message training batch 5 =====
   2,000 Pack 136 message pairs live in lazy chunks
   msg136a-v137/msg136b-v137 and route exact + fuzzy from here,
   BEFORE Pack 135. Message target now 10,000/10,000 complete.
   Dataset: 22,726 pairs, training database v137.
   Vocabulary: 55,616/100,000 unchanged, 44,384 remain.
   Engine rules kept: Studios/Library/Gems/file attach preserved, no
   voice/mic, no brain save/import, no personal memory, Settings fully
   English with Skip, avatar, history + Clear. In-page rule engine
   only: no large cloud model, no live internet/API claim. */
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
  function exact136(n, raw){
    if (typeof PACK136_INDEX === "undefined") return null;
    var pair = PACK136_INDEX[n];
    if (!pair) return null;
    if (!state.textLangLocked) state.textLang = detectLang(raw);
    var r = pack136Result(pair[1], pair[2],
      "Pack 136 exact match: \"" + pair[0] + "\".", raw);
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
    /* exact Pack 136 first, before Pack 135 */
    var exact = exact136(n, raw);
    if (exact) return exact;
    if ((typeof PACK135_INDEX !== "undefined" && PACK135_INDEX[n]) ||
        (typeof PACK134_INDEX !== "undefined" && PACK134_INDEX[n]) ||
        (typeof PACK133_INDEX !== "undefined" && PACK133_INDEX[n]) ||
        (typeof PACK132_INDEX !== "undefined" && PACK132_INDEX[n]))
      return prevRunEngine(raw);
    if (typeof pwStripDepth === "function"){
      var dep = pwStripDepth(raw);
      if (dep.mode && dep.inner && dep.inner !== String(raw).trim()){
        var innerPair = (typeof PACK136_INDEX !== "undefined") ?
          PACK136_INDEX[pack5859Norm(dep.inner)] : null;
        if (innerPair){
          var txt = innerPair[1];
          try {
            if (dep.mode === "short" && typeof pwShorten === "function") txt = pwShorten(txt);
            if (dep.mode === "detail" && typeof pwStructure === "function")
              txt = pwStructure(txt, typeof pwLang === "function" ? pwLang(raw, n) : "en");
          } catch (e) {}
          if (!state.textLangLocked) state.textLang = detectLang(raw);
          return remember(raw, pack136Result(txt, innerPair[2],
            "Pack 136 " + dep.mode + " answer: \"" + innerPair[0] + "\".", raw));
        }
      }
    }
    if (n.split(" ").filter(Boolean).length >= 3 && typeof p72Fuzzy === "function"){
      var hit = null;
      try { hit = p72Fuzzy(raw); } catch (e) { hit = null; }
      if (hit && hit.score >= 0.78 && hit.qCov >= 0.8 && hit.matched >= 3 &&
          !/(greeting|help|identity|version|safety|conversation|fun|story|quiz|joke|riddle|entertainment)/i.test(hit.entry.cat || "") &&
          !( /\d/.test(raw) && typeof pwDigits === "function" && pwDigits(raw) !== pwDigits(hit.entry.q))){
        var qn = hit.entry.qn || pack5859Norm(hit.entry.q);
        var in136 = (typeof PACK136_INDEX !== "undefined") ? PACK136_INDEX[qn] : null;
        if (in136){
          if (!state.textLangLocked) state.textLang = detectLang(raw);
          var r = pack136Result(hit.entry.a, hit.entry.cat || "fuzzy_match",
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
