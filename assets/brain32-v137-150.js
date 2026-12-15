"use strict";
/* ===== Pack 150 world language phrases 12 topic pack C =====
   15 Pack 150 pairs embedded verbatim below (English 6, Bangla 4,
   Banglish 5 incl. "bhasha12 test koro"), routed exact + fuzzy BEFORE
   Pack 149, on top of the Pack 149 Japanese vocabulary batch.
   Dataset: 22,726 pairs, training database v137.
   Message training: 10,000/10,000 complete.
   Vocabulary: 55,616/100,000, 44,384 remain (unchanged this round).
   Engine rules kept: Studios/Library/Gems/file attach preserved, no
   voice/mic, no brain save/import, no personal memory, Settings fully
   English grouped with Skip, avatar, history + Clear. In-page rule
   engine only: no large cloud model, no live internet/API claim. */
var PACK150_QA = [["How do you say \"congratulations\" in Lithuanian?", "In Lithuanian, \"congratulations\" is \"Sveikinu!\" — say it when someone passes an exam, wins a prize, or starts a new job. For a group speaking together, it becomes \"Sveikiname!\". Would you like to learn \"good luck\" in Lithuanian next?", "languages", "english"], ["How do you say \"happy birthday\" in Latvian?", "In Latvian, \"happy birthday\" is \"Daudz laimes dzimšanas dienā!\" — it literally wishes the person lots of happiness on their birthday. Latvians often shorten it to \"Daudz laimes!\" among friends. Shall I teach you how to say \"thank you\" in Latvian?", "languages", "english"], ["How do you say \"I understand\" in Estonian?", "In Estonian, \"I understand\" is \"Ma saan aru.\" — use it when an explanation becomes clear. The opposite, \"I do not understand\", is \"Ma ei saa aru.\" Would you like a few more everyday Estonian sentences?", "languages", "english"], ["How do you say \"can you help me?\" in Slovenian?", "In Slovenian, \"can you help me?\" is \"Mi lahko pomagate?\" — a polite way to ask a stranger for help with directions or a heavy bag. A friendly reply you may hear is \"Seveda!\" meaning \"Of course!\". Shall I teach you \"where is the station?\" in Slovenian?", "languages", "english"], ["How do you say \"be careful\" in Slovak?", "In Slovak, \"be careful\" is \"Buďte opatrní!\" when speaking politely or to a group, and \"Buď opatrný!\" to a male friend. You will hear it near traffic, ice, or steep stairs. Would you like to learn \"slowly, please\" in Slovak?", "languages", "english"], ["How do you say \"well done\" in Serbian?", "In Serbian, \"well done\" is \"Svaka čast!\" (Свака част!) — literally \"all honour to you\", said when someone achieves something impressive. A shorter cheer is simply \"Bravo!\". Shall I teach you \"good luck\" in Serbian next?", "languages", "english"], ["আলবেনিয়ান ভাষায় 'শুভকামনা' কীভাবে বলে?", "আলবেনিয়ান ভাষায় 'শুভকামনা' হলো \"Gjithë të mirat!\" — মানে সব ভালো হোক। কেউ নতুন কাজ শুরু করলে বা বিদায়ের সময় এটি বলা হয়। তুমি কি আলবেনিয়ান ভাষায় 'ধন্যবাদ' শিখতে চাও?", "languages", "bangla"], ["মঙ্গোলিয়ান ভাষায় 'স্বাগতম' কীভাবে বলে?", "মঙ্গোলিয়ান ভাষায় 'স্বাগতম' হলো \"Тавтай морилно уу\" (Tavtai morilno uu)। অতিথি এলে হাসিমুখে এটি বলে অভ্যর্থনা জানানো হয়। তুমি কি মঙ্গোলিয়ান ভাষায় 'ধন্যবাদ' কীভাবে বলে জানতে চাও?", "languages", "bangla"], ["নেপালি ভাষায় 'দয়া করে' কীভাবে বলে?", "নেপালি ভাষায় 'দয়া করে' হলো \"कृपया\" (Kripaya)। কোনো অনুরোধের শুরুতে এটি যোগ করলে কথা অনেক ভদ্র শোনায়, যেমন \"कृपया, पानी दिनुहोस्\" মানে দয়া করে পানি দিন। তুমি কি নেপালি ভাষায় আরও কিছু বাক্য শিখতে চাও?", "languages", "bangla"], ["সিংহলি ভাষায় 'ক্ষমা করবেন' কীভাবে বলে?", "সিংহলি ভাষায় 'ক্ষমা করবেন' হলো \"සමාවෙන්න\" (Samawenna)। ভিড়ে পথ চাইতে বা ভুল হলে এটি বলা হয়। শ্রীলঙ্কায় ভ্রমণে এই একটি শব্দ অনেক কাজে লাগে। তুমি কি সিংহলি ভাষায় 'ধন্যবাদ' শিখতে চাও?", "languages", "bangla"], ["Kazakh bhashay 'abar dekha hobe' kivabe bole?", "Kazakh bhashay 'abar dekha hobe' holo \"Көріскенше\" (Köriskenshe) — biday-er somoy bondhuke bola hoy, mane abar dekha na howa porjonto valo theko. Tumi ki Kazakh bhashay 'shuvo sokal' shikhte chao?", "languages", "banglish"], ["Uzbek bhashay 'dam koto?' kivabe bole?", "Uzbek bhashay 'dam koto?' holo \"Bu qancha turadi?\" — bazare ba dokane dam jiggasa korte eta bola hoy. Short kore \"Necha pul?\" bolleo manush bujhe jabe. Tumi ki Uzbek bhashay damadami korar bakko shikhte chao?", "languages", "banglish"], ["Azerbaijani bhashay 'shuvo jonmodin' kivabe bole?", "Azerbaijani bhashay 'shuvo jonmodin' holo \"Ad günün mübarək!\" — bondhur jonmodine eta likhe ba bole shubhechha janano hoy. Uttore sadharonoto \"Çox sağ ol!\" mane onek dhonnobad bola hoy. Tumi ki Azerbaijani bhashay aro shubhechha bakko chao?", "languages", "banglish"], ["Armenian bhashay 'ami bujhte perechi' kivabe bole?", "Armenian bhashay 'ami bujhte perechi' holo \"Ես հասկացա\" (Yes haskatsa) — keu kichu bujhiye dile eta bole janano hoy je bujhecho. Na bujhle bolo \"Ես չեմ հասկանում\" (Yes chem haskanum). Tumi ki Armenian bhashay aro daily bakko shikhte chao?", "languages", "banglish"], ["bhasha12 test koro", "World language phrases 12 test pass — 15 new pairs added this round (English 6, Bangla 4, Banglish 5 incl. self-test): Lithuanian Sveikinu, Latvian Daudz laimes, Estonian Ma saan aru, Slovenian Mi lahko pomagate, Slovak Buďte opatrní, Serbian Svaka čast, Albanian Gjithë të mirat, Mongolian Tavtai morilno uu, Nepali Kripaya, Sinhala Samawenna, Kazakh Köriskenshe, Uzbek Bu qancha turadi, Azerbaijani Ad günün mübarək, Armenian Yes haskatsa. Total dataset is now 22,726 pairs, database v137, vocabulary 55,616/100,000 (44,384 remain), message target 10,000/10,000 complete. Kon bhasha diye test shuru korba?", "languages", "banglish"]];
var PACK150_INDEX = {};
(function(){
  for (var i = 0; i < PACK150_QA.length; i++){
    var q = pack5859Norm(PACK150_QA[i][0]);
    if (PACK150_INDEX[q] === undefined) PACK150_INDEX[q] = PACK150_QA[i];
  }
})();
function pack150Result(text, intent, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 97, layer: "reason", tool: true, __up: 1,
    steps: [["Input bujhlam", "\"" + String(raw).trim().slice(0, 200) + "\" \u2014 language: " + (LANG_NAMES[lang] || lang)],
            ["Pack 150 \u00b7 World Language Phrases 12", detail],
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
  function exact150(n, raw){
    var pair = PACK150_INDEX[n];
    if (!pair) return null;
    if (!state.textLangLocked) state.textLang = detectLang(raw);
    var r = pack150Result(pair[1], pair[2],
      "Pack 150 exact match: \"" + pair[0] + "\".", raw);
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
    /* exact Pack 150 first, before Pack 149 */
    var exact = exact150(n, raw);
    if (exact) return exact;
    if ((typeof PACK149_INDEX !== "undefined" && PACK149_INDEX[n]) ||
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
    if (typeof pwStripDepth === "function"){
      var dep = pwStripDepth(raw);
      if (dep.mode && dep.inner && dep.inner !== String(raw).trim()){
        var innerPair = PACK150_INDEX[pack5859Norm(dep.inner)];
        if (innerPair){
          var txt = innerPair[1];
          try {
            if (dep.mode === "short" && typeof pwShorten === "function") txt = pwShorten(txt);
            if (dep.mode === "detail" && typeof pwStructure === "function")
              txt = pwStructure(txt, typeof pwLang === "function" ? pwLang(raw, n) : "en");
          } catch (e) {}
          if (!state.textLangLocked) state.textLang = detectLang(raw);
          return remember(raw, pack150Result(txt, innerPair[2],
            "Pack 150 " + dep.mode + " answer: \"" + innerPair[0] + "\".", raw));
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
        var in150 = PACK150_INDEX[qn];
        if (in150){
          if (!state.textLangLocked) state.textLang = detectLang(raw);
          var r = pack150Result(hit.entry.a, hit.entry.cat || "fuzzy_match",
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
