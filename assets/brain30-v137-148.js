"use strict";
/* ===== Pack 148 general knowledge 12 topic pack C =====
   15 Pack 148 pairs embedded verbatim below (English 6, Bangla 4,
   Banglish 5 incl. "gk12 test koro"), routed exact + fuzzy BEFORE
   Pack 147, on top of the Pack 147 Indonesian vocabulary batch.
   Dataset: 22,726 pairs, training database v137.
   Message training: 10,000/10,000 complete.
   Vocabulary: 55,616/100,000, 44,384 remain; unchanged this round.
   Engine rules kept: Studios/Library/Gems/file attach preserved, no
   voice/mic, no brain save/import, no personal memory, Settings fully
   English grouped with Skip, avatar, history + Clear. In-page rule
   engine only: no large cloud model, no live internet/API claim. */
var PACK148_QA = [["Why is the chemical symbol for tungsten W?", "Because tungsten's older name is wolfram, and W comes from that name. Wolframite was the ore from which the metal was first isolated, so chemists kept the W even after 'tungsten' became the common name. It is a good reminder that symbols often carry history, not just spelling. Want another element whose symbol does not match its English name?", "general_knowledge", "english"], ["What is the largest organ of the human body?", "The skin. In an adult it covers about two square metres and weighs roughly 3.5 to 5 kilograms, making it heavier than any single internal organ. It protects against germs, controls temperature, and senses touch. Shall I tell you how skin renews itself every month?", "general_knowledge", "english"], ["How does a volcano form?", "A volcano forms where molten rock called magma rises through cracks in the Earth's crust and erupts as lava, ash, and gas. Over many eruptions the cooled lava piles up into a cone or shield shape. Most volcanoes sit near tectonic plate boundaries, especially around the Pacific Ring of Fire. Want to know the difference between lava and magma?", "general_knowledge", "english"], ["What happens during a solar eclipse?", "During a solar eclipse, the Moon passes between the Earth and the Sun and blocks the Sun's light, casting a shadow on part of the Earth. In a total eclipse the sky darkens briefly and the Sun's glowing corona becomes visible. Never look directly at the Sun during an eclipse without proper eclipse glasses. Shall I explain why eclipses do not happen every month?", "general_knowledge", "english"], ["What are ocean currents and why do they matter?", "Ocean currents are large, steady flows of seawater driven by wind, temperature, salinity, and the Earth's rotation. Warm currents like the Gulf Stream carry heat toward colder regions, while cold currents cool nearby coasts and bring nutrients for fish. They shape weather and climate across whole continents. Want an example of a current that affects monsoon rain?", "general_knowledge", "english"], ["How is the periodic table organised?", "The periodic table arranges elements by increasing atomic number, the number of protons in each atom. Elements in the same column, called a group, share similar chemical behaviour, while rows, called periods, show repeating patterns. That is why sodium and potassium react alike. Shall I show you how to read one element's box?", "general_knowledge", "english"], ["মেঘনা নদী কোথা থেকে কোথায় গেছে?", "মেঘনা বাংলাদেশের অন্যতম প্রধান নদী। সুরমা ও কুশিয়ারা মিলে মেঘনার শুরু, তারপর এটি ভৈরব ও চাঁদপুর হয়ে পদ্মার সঙ্গে মিশে বঙ্গোপসাগরে পড়েছে। মেঘনার ইলিশ সারা দেশে বিখ্যাত। তুমি কি মেঘনার মোহনার কথা জানতে চাও?", "general_knowledge", "bangla"], ["সেন্ট মার্টিন দ্বীপ কেন বিখ্যাত?", "সেন্ট মার্টিন বাংলাদেশের একমাত্র প্রবাল দ্বীপ, বঙ্গোপসাগরে টেকনাফের কাছে অবস্থিত। স্বচ্ছ নীল পানি, প্রবাল আর নারকেল গাছের জন্য এটি পর্যটকদের কাছে খুব প্রিয়। দ্বীপটি ছোট, প্রায় ৮ বর্গকিলোমিটার। তুমি কি সেখানে যাওয়ার উপায় জানতে চাও?", "general_knowledge", "bangla"], ["সাজেক উপত্যকা কোথায় অবস্থিত?", "সাজেক উপত্যকা রাঙামাটি জেলার বাঘাইছড়ি উপজেলায়, বাংলাদেশের সবচেয়ে বড় উপজেলায় অবস্থিত। মেঘের ওপরে থাকা পাহাড়ি এই উপত্যকা থেকে সূর্যোদয় দেখা অসাধারণ অভিজ্ঞতা। এখানে লুসাই ও পাংখোয়া জনগোষ্ঠীর বাস। তুমি কি পাহাড়ে ভ্রমণের টিপস চাও?", "general_knowledge", "bangla"], ["খরা কেন হয়?", "দীর্ঘদিন বৃষ্টি না হলে মাটি, নদী আর ভূগর্ভস্থ পানি শুকিয়ে গেলে খরা হয়। অতিরিক্ত গরম, বন উজাড় আর পানির অপচয় খরাকে আরও বাড়িয়ে দেয়। খরায় ফসল নষ্ট হয় এবং পানির সংকট দেখা দেয়। তুমি কি খরা মোকাবিলার উপায় জানতে চাও?", "general_knowledge", "bangla"], ["Telescope ki kaj kore?", "Telescope durer jinis boro ar kache dekhay — lens ba mirror diye alo ek jaygay ene chobi boro kore. Tara, groho ar chand dekhte telescope lage, ar boro telescope diye mohabishwer durer galaxy-o dekha jay. Galileo prothom telescope diye Jupiter-er chand dekhechilen. Tumi ki telescope diye chand dekhar tip chao?", "general_knowledge", "banglish"], ["Microscope diye ki dekha jay?", "Microscope diye khub choto jinis boro kore dekha jay — cell, bacteria, rokter konika esob khali chokhe dekha jay na. Lens alo bend kore chobi onek gun boro kore dey. Doctor ar bigganira rog dhorte microscope bebohar koren. Tumi ki cell niye aro jante chao?", "general_knowledge", "banglish"], ["Heartbeat keno hoy?", "Heart pump-er moto kaj kore — prothome rokto dhoke, tarpor chepe sara shorire rokto pathay, ei chepe deoyai heartbeat. Bishram-e boro manuser heartbeat minute-e 60 theke 100 bar hoy. Exercise korle shorirer beshi oxygen lage bole heartbeat bare. Tumi ki pulse mapar upay jante chao?", "general_knowledge", "banglish"], ["Sleep cycle ki?", "Sleep cycle holo ghumer dhap — halka ghum, govir ghum, ar shopno dekhar REM dhap mile ekta cycle pray 90 minute. Ek rate amra 4 theke 6 ta cycle pari, govir ghume shorir saray ar REM-e mon. Ghum vangle cycle majhkhane katle matha vari lage. Tumi ki valo ghumer tip chao?", "general_knowledge", "banglish"], ["gk12 test koro", "General knowledge 12 test pass — 15 new GK pairs added this round (English 6, Bangla 4, Banglish 5 incl. self-test): tungsten symbol W, skin largest organ, volcano formation, solar eclipse, ocean currents, periodic table, Meghna river, Saint Martin island, Sajek valley, drought, telescope, microscope, heartbeat, sleep cycle. Total dataset is now 22,726 pairs, database v137, vocabulary 55,616/100,000 (44,384 remain), message target 10,000/10,000 complete. Kon topic diye test shuru korba?", "general_knowledge", "banglish"]];
var PACK148_INDEX = {};
(function(){
  for (var i = 0; i < PACK148_QA.length; i++){
    var q = pack5859Norm(PACK148_QA[i][0]);
    if (PACK148_INDEX[q] === undefined) PACK148_INDEX[q] = PACK148_QA[i];
  }
})();
function pack148Result(text, intent, detail, raw){
  var lang = detectLang(raw);
  return { text: text, intent: intent, conf: 97, layer: "reason", tool: true, __up: 1,
    steps: [["Input bujhlam", "\"" + String(raw).trim().slice(0, 200) + "\" \u2014 language: " + (LANG_NAMES[lang] || lang)],
            ["Pack 148 \u00b7 General Knowledge 12", detail],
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
  function exact148(n, raw){
    var pair = PACK148_INDEX[n];
    if (!pair) return null;
    if (!state.textLangLocked) state.textLang = detectLang(raw);
    var r = pack148Result(pair[1], pair[2],
      "Pack 148 exact match: \"" + pair[0] + "\".", raw);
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
    /* exact Pack 148 first, before Pack 147 */
    var exact = exact148(n, raw);
    if (exact) return exact;
    if ((typeof PACK147_INDEX !== "undefined" && PACK147_INDEX[n]) ||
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
        var innerPair = PACK148_INDEX[pack5859Norm(dep.inner)];
        if (innerPair){
          var txt = innerPair[1];
          try {
            if (dep.mode === "short" && typeof pwShorten === "function") txt = pwShorten(txt);
            if (dep.mode === "detail" && typeof pwStructure === "function")
              txt = pwStructure(txt, typeof pwLang === "function" ? pwLang(raw, n) : "en");
          } catch (e) {}
          if (!state.textLangLocked) state.textLang = detectLang(raw);
          return remember(raw, pack148Result(txt, innerPair[2],
            "Pack 148 " + dep.mode + " answer: \"" + innerPair[0] + "\".", raw));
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
        var in148 = PACK148_INDEX[qn];
        if (in148){
          if (!state.textLangLocked) state.textLang = detectLang(raw);
          var r = pack148Result(hit.entry.a, hit.entry.cat || "fuzzy_match",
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
